// Rubik's Cube solver: two-stage two-phase search.
// Stage 1: two-phase with first:true finds a guaranteed solution (20-22 moves).
// Stage 2: two-phase with maxLength = len-1 and a 30M node budget searches for a
// shorter solution; the best found is kept. Deterministic: node counts, never the clock.
// Based on make.fun's two-phase 1.0.0 (MIT, cubejs 1.3.2); see NOTICE.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const IMPROVE_NODES = 30000000;

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  // Stage 1: guaranteed solution.
  const first = solve(cube, { maxLength: 22, first: true });
  let best = first.moves ?? [];
  // Stage 2: try to shorten it.
  if (best.length > 0) {
    const improved = solve(cube, { maxLength: best.length - 1, nodes: IMPROVE_NODES });
    if (improved.moves && improved.moves.length < best.length) best = improved.moves;
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), best.map(moveName).join(' ') + '\n');
}
