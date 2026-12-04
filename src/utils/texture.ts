import * as THREE from 'three';

export interface PortraitSample {
  targets: Float32Array;
  scattered: Float32Array;
  count: number;
}

export const createDotTexture = (): THREE.CanvasTexture => {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  if (context) {
    const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.45, 'rgba(190,250,255,0.85)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
};

export const createLabelTexture = (
  title: string,
  subtitle: string,
  index: string,
  accent = '#5df6ff',
): THREE.CanvasTexture => {
  const width = 1024;
  const height = 256;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');

  if (context) {
    context.clearRect(0, 0, width, height);
    context.fillStyle = 'rgba(4, 8, 18, 0.82)';
    context.fillRect(0, 0, width, height);

    context.strokeStyle = accent;
    context.lineWidth = 5;
    context.strokeRect(8, 8, width - 16, height - 16);

    context.fillStyle = accent;
    context.font = '700 46px "Segoe UI", system-ui, sans-serif';
    context.fillText(index, 44, 92);

    context.fillStyle = '#f2f7ff';
    context.font = '800 92px "Segoe UI", system-ui, sans-serif';
    context.fillText(title, 44, 168);

    context.fillStyle = 'rgba(190, 205, 230, 0.85)';
    context.font = '500 40px "Segoe UI", system-ui, sans-serif';
    context.fillText(subtitle.toUpperCase(), 44, 222);

    context.fillStyle = accent;
    context.fillRect(width - 200, 40, 150, 8);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
};

export const samplePortrait = (
  image: CanvasImageSource,
  columns: number,
  rows: number,
  threshold: number,
  spread = 2.5,
): PortraitSample => {
  const canvas = document.createElement('canvas');
  canvas.width = columns;
  canvas.height = rows;
  const context = canvas.getContext('2d', { willReadFrequently: true });

  if (!context) {
    return { targets: new Float32Array(0), scattered: new Float32Array(0), count: 0 };
  }

  try {
    context.drawImage(image, 0, 0, columns, rows);
  } catch {
    return { targets: new Float32Array(0), scattered: new Float32Array(0), count: 0 };
  }

  const pixels = context.getImageData(0, 0, columns, rows).data;
  const targets: number[] = [];
  const scattered: number[] = [];

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const index = (row * columns + column) * 4;
      const luminance =
        (pixels[index] * 0.299 + pixels[index + 1] * 0.587 + pixels[index + 2] * 0.114) / 255;
      if (luminance < threshold) continue;

      const x = (column / columns - 0.5) * spread;
      const y = -(row / rows - 0.5) * spread;
      targets.push(x, y, 0);
      scattered.push(
        (Math.random() - 0.5) * spread * 2.4,
        (Math.random() - 0.5) * spread * 1.8,
        (Math.random() - 0.5) * 2.2,
      );
    }
  }

  return {
    targets: new Float32Array(targets),
    scattered: new Float32Array(scattered),
    count: targets.length / 3,
  };
};