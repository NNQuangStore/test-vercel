import numeral from 'numeral';
export const formatMoney = (
  amount: number | null | undefined,
  decimalPlaces: number = 2
): string => {
  return (amount || 0)?.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  });
};

export const formatPhoneNumber = (value?: string) => {
  if (!value) return value || '';
  const phoneNumber = value.replace(/[^\d]/g, "");
  const phoneNumberLength = phoneNumber.length;
  if (phoneNumberLength < 4) return phoneNumber;
  if (phoneNumberLength < 7) {
    return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
  }
  return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(
    3,
    6
  )}-${phoneNumber.slice(6, 10)}`;
};

export const formatPercent = (
  value: number,
  multiplyBy100: boolean = true,
  decimalPlaces: number = 2
): string => {
  if (isNaN(value)) {
    throw new Error("The input value must be a number.");
  }
  const percentageValue = multiplyBy100 ? value * 100 : value;
  return `${percentageValue.toFixed(decimalPlaces)}%`;
};

export const formatNumber = (value: string | number | null | undefined,) => {
  return numeral(value || 0).format('0,0');
};

export const parseDiscountLabel = (value: number, type: string, suffix = '') => {
  if (type === 'PERCENT') return `${value || 0}%${suffix}`;
  return `${formatMoney(value || 0)}${suffix}`;
}