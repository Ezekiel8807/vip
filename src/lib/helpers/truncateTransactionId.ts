export const truncateTransactionId = (id = '', maxLength = 10): string => {
  const idLength = id.length;
  const middle = Math.floor(idLength / 2);

  return `${id.slice(0, Math.min(middle, maxLength))}....${id.slice(-Math.min(middle, maxLength))}`;
};
