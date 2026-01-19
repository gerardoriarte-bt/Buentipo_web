// Easing functions
export const easeLinear = (t: number) => t;
export const easeIn = (t: number) => t * t * t;
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeInQuad = (t: number) => t * t;
export const easeOutQuad = (t: number) => t * (2 - t);
export const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1);

export const easeInOutElastic = (t: number) =>
  t === 0
    ? 0
    : t === 1
    ? 1
    : t < 0.5
    ? -(Math.pow(2, 20 * t - 10) * Math.sin(((20 * t - 11.125) * (2 * Math.PI)) / 4.5)) / 2
    : (Math.pow(2, -20 * t + 10) * Math.sin(((20 * t - 11.125) * (2 * Math.PI)) / 4.5)) / 2 + 1;

export const easeOutElastic = (t: number) =>
  t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin(((t - 0.075) * (2 * Math.PI)) / 0.3) + 1;

export const easeInOutSmoothElastic = (t: number) => {
  if (t === 0) return 0;
  if (t === 1) return 1;

  // Ajustar la transición inicial a un easeInOutQuad
  if (t < 0.7) {
    return t < 0.5
      ? 2 * t * t // Acelera inicialmente
      : -1 + (4 - 2 * t) * t; // Suaviza hacia la mitad
  }

  // Aplicar el efecto elástico solo al final
  const elasticT = (t - 0.7) / 0.3; // Normaliza el tiempo en el rango [0.7, 1]
  return Math.pow(2, -10 * elasticT) * Math.sin(((elasticT - 0.075) * (2 * Math.PI)) / 0.3) * 0.5 + 0.5;
};

export const easeInOutFastElastic = (t: number) => {
  if (t === 0) return 0;
  if (t === 1) return 1;

  // Ajustar la transición inicial a un easeInOutQuad
  if (t < 0.6) {
    return t < 0.5
      ? 2 * t * t // Acelera inicialmente
      : -1 + (4 - 2 * t) * t; // Suaviza hacia la mitad
  }

  // Aplicar el efecto elástico solo al final
  const elasticT = (t - 0.6) / 0.4; // Normaliza el tiempo en el rango [0.6, 1]
  return Math.pow(2, -10 * elasticT) * Math.sin(((elasticT - 0.1) * (2 * Math.PI)) / 0.25) * 0.5 + 0.5;
};

export const easeOutBounce = (t: number) => {
  const n1 = 7.5625;
  const d1 = 2.75;
  if (t < 1 / d1) {
    return n1 * t * t;
  } else if (t < 2 / d1) {
    return n1 * (t -= 1.5 / d1) * t + 0.75;
  } else if (t < 2.5 / d1) {
    return n1 * (t -= 2.25 / d1) * t + 0.9375;
  } else {
    return n1 * (t -= 2.625 / d1) * t + 0.984375;
  }
};

export const animateBetween = (
  start: number,
  end: number,
  duration: number,
  callback: (value: number) => void,
  easingFunction: (t: number) => number = easeLinear // Linear easing by default
) => {
  const startTime = performance.now(); // Start time
  const distance = end - start;

  const animate = (currentTime: number) => {
    const elapsedTime = currentTime - startTime;
    const progress = Math.min(Math.max(elapsedTime / duration, 0), 1); // Normalized progress from 0 to 1

    // Apply easing
    const easedProgress = easingFunction(progress);
    const currentValue = start + distance * easedProgress;

    callback(currentValue);

    if (progress < 1) requestAnimationFrame(animate);
  };

  requestAnimationFrame(animate);
};
