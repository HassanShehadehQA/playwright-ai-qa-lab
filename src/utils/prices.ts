const toNumber = (price: string): number => Number(price.replace('$', ''));

export const sortByPriceAscending = (prices: string[]): string[] =>
  [...prices].sort((a, b) => toNumber(a) - toNumber(b));

export const sortByPriceDescending = (prices: string[]): string[] =>
  [...prices].sort((a, b) => toNumber(b) - toNumber(a));
