// The lasso's geometry for sketch mode: cut a loop of picture and ink out, and set it down moved. A move leaves a faint
// ghost of the picture where the piece came from, and near-white paper is dropped from the piece so it carries no
// white patch over what it lands on.
export const GHOST = 'rgba(255,255,255,0.82)';

export function bboxOf(P) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of P) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  return [Math.floor(x0), Math.floor(y0), Math.ceil(x1) - Math.floor(x0) + 1, Math.ceil(y1) - Math.floor(y0) + 1];
}
export function insidePoly(P, x, y) {           // even-odd ray test
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++)
    if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c;
  return c;
}
export function polyPath(ctx, P, ox = 0, oy = 0) {
  ctx.beginPath(); P.forEach(([x, y], i) => (i ? ctx.lineTo(x - ox, y - oy) : ctx.moveTo(x - ox, y - oy))); ctx.closePath();
}
// the piece of some layers inside the loop, on a canvas of its own
export function pieceOf(srcs, P, keyWhite) {
  const [bx, by, bw, bh] = bboxOf(P), c = document.createElement('canvas');
  c.width = Math.max(1, bw); c.height = Math.max(1, bh);
  const x = c.getContext('2d');
  polyPath(x, P, bx, by); x.clip();
  for (const s of srcs) x.drawImage(s, -bx, -by);
  if (keyWhite) {
    const im = x.getImageData(0, 0, c.width, c.height), d = im.data;
    for (let i = 0; i < d.length; i += 4) if (d[i] > 244 && d[i + 1] > 244 && d[i + 2] > 244) d[i + 3] = 0;
    x.putImageData(im, 0, 0);
  }
  return { c, bx, by };
}
// one move on one layer: lift the piece, leave a hole (ink cleared, picture ghosted), set it down moved
export function applyMove(ctx, op, ghost) {
  const { c, bx, by } = pieceOf([ctx.canvas], op.poly, ghost);
  ctx.save(); polyPath(ctx, op.poly);
  if (ghost) { ctx.fillStyle = GHOST; ctx.fill(); } else { ctx.globalCompositeOperation = 'destination-out'; ctx.fill(); }
  ctx.restore();
  ctx.drawImage(c, bx + op.dx, by + op.dy);
}
