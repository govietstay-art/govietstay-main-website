import terms from "./terms.json";

export function mn(value: string) {
  return Object.hasOwn(terms, value)
    ? terms[value as keyof typeof terms]
    : value;
}
