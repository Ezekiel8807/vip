const formatAmount = (
  value: number | string,
  decimalPlaces = 2,
  type: 'coin' | 'fiat' = 'coin',
  currency: 'USD' | 'NGN' = 'USD'
) => {
  const number = Number(value || 0);

  if (Number.isNaN(number)) return 'Invalid Value';

  if (Number.isInteger(number))
    return number.toLocaleString(type === 'fiat' ? `en-${currency.slice(0, 2)}` : undefined, {
      style: type === 'fiat' ? 'currency' : 'decimal',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  if (type === 'coin') {
    const [integer, decimal] = String(number).split('.');
    return `${integer}.${decimal.slice(0, decimalPlaces)}`;
  }

  return number.toLocaleString(`en-${currency.slice(0, 2)}`, {
    style: 'currency',
    currency,
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  });
};

export default formatAmount;
