export type CameraFilterMode = 'normal' | 'grayscale' | 'edge_detect';

/**
 * Applies high-contrast grayscale or real-time Sobel edge detection
 * onto a 2D destination canvas from a video or image source.
 */
export function renderFilteredFrame(
  source: HTMLVideoElement | HTMLImageElement,
  dstCanvas: HTMLCanvasElement,
  scratchCanvas: HTMLCanvasElement,
  filterMode: CameraFilterMode,
  edgeThreshold: number = 42
): boolean {
  const srcWidth =
    source instanceof HTMLVideoElement ? source.videoWidth : source.naturalWidth;
  const srcHeight =
    source instanceof HTMLVideoElement ? source.videoHeight : source.naturalHeight;

  if (!srcWidth || !srcHeight) return false;

  // Cap internal processing resolution for smooth 60fps real-time edge detection
  const maxProcWidth = 520;
  const scale = srcWidth > maxProcWidth ? maxProcWidth / srcWidth : 1;
  const procWidth = Math.max(16, Math.round(srcWidth * scale));
  const procHeight = Math.max(16, Math.round(srcHeight * scale));

  if (scratchCanvas.width !== procWidth || scratchCanvas.height !== procHeight) {
    scratchCanvas.width = procWidth;
    scratchCanvas.height = procHeight;
  }
  if (dstCanvas.width !== procWidth || dstCanvas.height !== procHeight) {
    dstCanvas.width = procWidth;
    dstCanvas.height = procHeight;
  }

  const sCtx = scratchCanvas.getContext('2d', { willReadFrequently: true });
  const dCtx = dstCanvas.getContext('2d');
  if (!sCtx || !dCtx) return false;

  sCtx.drawImage(source, 0, 0, procWidth, procHeight);

  if (filterMode === 'normal') {
    dCtx.drawImage(scratchCanvas, 0, 0, procWidth, procHeight);
    return true;
  }

  const imageData = sCtx.getImageData(0, 0, procWidth, procHeight);
  const data = imageData.data;
  const len = procWidth * procHeight;

  if (filterMode === 'grayscale') {
    // High-contrast clinical luminance conversion for enamel & gingival margin clarity
    for (let i = 0; i < data.length; i += 4) {
      const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      const contrasted = Math.min(255, Math.max(0, (lum - 128) * 1.24 + 128));
      data[i] = contrasted;
      data[i + 1] = contrasted;
      data[i + 2] = contrasted;
    }
    dCtx.putImageData(imageData, 0, 0);
    return true;
  }

  // Real-time Sobel Edge Detection
  const lumBuffer = new Float32Array(len);
  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    lumBuffer[p] = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
  }

  const outData = dCtx.createImageData(procWidth, procHeight);
  const out = outData.data;

  // Fill edges/border pixels with dark slate
  for (let i = 0; i < out.length; i += 4) {
    out[i] = 8;
    out[i + 1] = 15;
    out[i + 2] = 24;
    out[i + 3] = 255;
  }

  const thresh = Math.max(10, edgeThreshold);

  for (let y = 1; y < procHeight - 1; y++) {
    const rowOffset = y * procWidth;
    const prevRow = (y - 1) * procWidth;
    const nextRow = (y + 1) * procWidth;

    for (let x = 1; x < procWidth - 1; x++) {
      const tl = lumBuffer[prevRow + x - 1];
      const tc = lumBuffer[prevRow + x];
      const tr = lumBuffer[prevRow + x + 1];

      const ml = lumBuffer[rowOffset + x - 1];
      const mc = lumBuffer[rowOffset + x];
      const mr = lumBuffer[rowOffset + x + 1];

      const bl = lumBuffer[nextRow + x - 1];
      const bc = lumBuffer[nextRow + x];
      const br = lumBuffer[nextRow + x + 1];

      const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
      const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;

      // Fast magnitude approximation
      const mag = Math.abs(gx) + Math.abs(gy);
      const outIdx = (rowOffset + x) * 4;

      // Subtle underlying anatomy so tooth orientation stays clear
      const baseBg = mc * 0.22;

      if (mag > thresh) {
        const strength = Math.min(1, (mag - thresh) / 140);
        // Highlight incisal & contour edges in crisp clinical cyan-white
        out[outIdx] = Math.min(255, Math.round(baseBg + strength * 195));
        out[outIdx + 1] = Math.min(255, Math.round(baseBg + 45 + strength * 210));
        out[outIdx + 2] = Math.min(255, Math.round(baseBg + 40 + strength * 205));
        out[outIdx + 3] = 255;
      } else {
        out[outIdx] = Math.round(baseBg * 0.75);
        out[outIdx + 1] = Math.round(baseBg * 0.9);
        out[outIdx + 2] = Math.round(baseBg * 1.05);
        out[outIdx + 3] = 255;
      }
    }
  }

  dCtx.putImageData(outData, 0, 0);
  return true;
}
