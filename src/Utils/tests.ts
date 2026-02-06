const squares = () => {
  const num = Math.floor(Math.random() * 40) + 1;
  const question = `What is ${num} squared (${num}²)?`;
  const answer = num ** 2;
  return { question, answer };
};

const sumOfSingleDigits = () => {
  const num1 = Math.floor(Math.random() * 90) + 10;
  const num2 = Math.floor(Math.random() * 90) + 10;
  const question = `${num1} + ${num2}`;
  const answer = num1 + num2;
  return { question, answer };
};

const cubes = () => {
  const num = Math.floor(Math.random() * 20) + 1;
  const question = `What is ${num} cubed (${num}³)?`;
  const answer = num ** 3;
  return { question, answer };
};

const power4 = () => {
  const num = Math.floor(Math.random() * 6) + 1;
  const question = `What is ${num} to the power of 4 (${num}⁴)?`;
  const answer = num ** 4;
  return { question, answer };
};

export { squares, cubes, power4, sumOfSingleDigits };
