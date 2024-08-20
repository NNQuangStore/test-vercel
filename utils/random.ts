
// randomUtils.ts
const getRandomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const generateRandomNumberCode = (length: number): string => {
  if (length <= 0) {
    throw new Error('Độ dài chuỗi phải lớn hơn 0');
  }

  let randomNumberString = '';
  for (let i = 0; i < length; i++) {
    const randomNumber = getRandomNumber(0, 9); // Số ngẫu nhiên từ 0 đến 9
    randomNumberString += randomNumber.toString();
  }
  return randomNumberString;
};

