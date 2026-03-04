//  Truncates a number to specified decimal places WITHOUT rounding
//  This ensures we never accidentally round up costs
export const truncateToDecimals = (num: number, decimals: number) => {
  const multiplier = 10 ** decimals;
  return (Math.floor(num * multiplier) / multiplier).toString();
};

// Rounds up to specified decimal places
//  Use for calculating what user receives
export const ceilToDecimals = (num: number, decimals: number): number => {
  const multiplier = 10 ** decimals;
  return Math.ceil(num * multiplier) / multiplier;
};
