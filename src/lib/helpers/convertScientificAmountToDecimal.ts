const convertScientificToDecimal = (num: number, decimalPlaces = 8) => {
  if (num.toString().includes('e')) {
    return num.toFixed(decimalPlaces).replace(/\.?0+$/, '');
  }

  if (Number.isInteger(num)) return num;

  return num.toLocaleString(undefined, {
    maximumFractionDigits: decimalPlaces,
    minimumFractionDigits: 0,
  });
};

export default convertScientificToDecimal;
