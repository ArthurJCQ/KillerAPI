export const GRADIENT_COLORS = {
  primary: {
    normal: [
      'rgba(30, 30, 35, 0.7)',
      'rgba(40, 40, 45, 0.65)',
      'rgba(50, 50, 55, 0.6)',
    ] as const,
    pressed: [
      'rgba(45, 45, 50, 0.75)',
      'rgba(55, 55, 60, 0.7)',
      'rgba(65, 65, 70, 0.65)',
    ] as const,
  },
  secondary: {
    normal: [
      'rgba(30, 50, 80, 0.7)',
      'rgba(40, 65, 100, 0.65)',
      'rgba(50, 80, 120, 0.6)',
    ] as const,
    pressed: [
      'rgba(40, 65, 100, 0.75)',
      'rgba(50, 80, 120, 0.7)',
      'rgba(60, 95, 140, 0.65)',
    ] as const,
  },
  destructive: {
    normal: [
      'rgba(80, 20, 20, 0.7)',
      'rgba(70, 15, 15, 0.65)',
      'rgba(60, 10, 10, 0.6)',
    ] as const,
    pressed: [
      'rgba(90, 25, 25, 0.75)',
      'rgba(80, 20, 20, 0.7)',
      'rgba(70, 15, 15, 0.65)',
    ] as const,
  },
  success: {
    normal: [
      'rgba(20, 80, 20, 0.7)',
      'rgba(15, 70, 15, 0.65)',
      'rgba(10, 60, 10, 0.6)',
    ] as const,
    pressed: [
      'rgba(25, 90, 25, 0.75)',
      'rgba(20, 80, 20, 0.7)',
      'rgba(15, 70, 15, 0.65)',
    ] as const,
  },
} as const;
