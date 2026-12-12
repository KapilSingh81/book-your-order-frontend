import { Component, input } from '@angular/core';

const N = 25;

/** A decorative QR-style pattern for the table card. It is an illustration, not a scannable code. */
function buildCells(): { x: number; y: number }[] {
  let seed = 20261007;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const inFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);
  const cells: { x: number; y: number }[] = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      if (!inFinder(x, y) && rnd() > 0.52) cells.push({ x, y });
    }
  }
  return cells;
}

@Component({
  selector: 'app-qr-art',
  templateUrl: './qr-art.html',
})
export class QrArt {
  readonly table = input(5);
  readonly cells = buildCells();
  readonly finders = [[0, 0], [N - 7, 0], [0, N - 7]];
}
