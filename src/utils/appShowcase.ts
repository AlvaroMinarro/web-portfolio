export const nextIndex = (index: number, direction: number, count: number) =>
  (index + direction + count) % count;

export const swipeDirection = (startX: number, startY: number, endX: number, endY: number) => {
  const dx = endX - startX;
  const dy = endY - startY;
  return Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : -1) : 0;
};
