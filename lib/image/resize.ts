// Räknar ut nya mått så att den längsta sidan blir högst maxSide.
// Förstorar aldrig, och ingen sida blir mindre än 1 px.
export function fitWithin(
  width: number,
  height: number,
  maxSide: number,
): { width: number; height: number } {
  if (
    !(width > 0 && height > 0 && maxSide > 0) ||
    ![width, height, maxSide].every(Number.isFinite)
  ) {
    throw new RangeError(
      `Ogiltiga mått: ${width}×${height}, maxSide ${maxSide}`,
    );
  }
  const scale = Math.min(1, maxSide / Math.max(width, height));
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

export async function resizeImage(file: File, maxSide = 1024): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  try {
    const size = fitWithin(bitmap.width, bitmap.height, maxSide);
    const canvas = document.createElement('canvas');
    canvas.width = size.width;
    canvas.height = size.height;
    canvas.getContext('2d')!.drawImage(bitmap, 0, 0, size.width, size.height);
    return await new Promise((resolve, reject) =>
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('resize failed'))),
        'image/jpeg',
        0.8,
      ),
    );
  } finally {
    bitmap.close();
  }
}
