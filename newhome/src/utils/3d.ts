'use client';

import { createCanvas, Image as CImage } from 'canvas';
import axios from 'axios';

import { RGBPoint } from '@/interfaces';

export const loadImgFromURL = async (url: string): Promise<HTMLImageElement> => {
  const response = await axios.get(url, {
    responseType: 'blob',
    httpAgent: false,
    httpsAgent: false,
    withCredentials: false,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  });
  const imgBlob = await response.data;
  const dataUrl = URL.createObjectURL(imgBlob);

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = dataUrl;
    // img.src = url;
    img.style.objectFit = 'contain';
  });
};

export const convertToMatrix = async (url: string): Promise<RGBPoint[][]> => {
  const img = await loadImgFromURL(url);
  // const canvas = createCanvas(800, 800);
  const canvas = createCanvas(img.width, img.height);
  const ctx = canvas.getContext('2d');

  ctx.drawImage(img as unknown as CImage, 0, 0);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = imageData.data;

  const matrix: RGBPoint[][] = [];
  for (let y = 0; y < canvas.height; y++) {
    const row: RGBPoint[] = [];
    for (let x = 0; x < canvas.width; x++) {
      const pixelIndex = (y * canvas.width + x) * 4;
      const alpha = pixels[pixelIndex + 3];

      if (alpha > 1) {
        // const grayscale = pixels[pixelIndex] * 0.3 + pixels[pixelIndex + 1] * 0.59 + pixels[pixelIndex + 2] * 0.11; // Grayscale

        const [r, g, b] = [pixels[pixelIndex], pixels[pixelIndex + 1], pixels[pixelIndex + 2]];
        // const [r, g, b] = [grayscale, grayscale, grayscale];

        // console.log({ r, g, b });
        // const point = (r + g + b) / 3;
        const point = (r * 0.3 + g * 0.59 + b * 0.11) / 3;
        // row.push({ point, rgb: [255, 255, 255] });
        row.push({ point, rgb: [r, g, b] });
      } else row.push({ point: -1, rgb: [0, 0, 0] });
    }
    matrix.push(row);
  }

  return matrix;
};
