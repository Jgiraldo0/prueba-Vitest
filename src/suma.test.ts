import { suma } from "../src/suma";

test("suma de 2 + 3 = 5", () => {
  expect(suma(2, 3)).toBe(5);
});

test("suma negativa", () => {
  expect(suma(-1, -1)).toBe(-2);
});
