import { Ship } from "./ship.js";

let ship;

beforeEach(() => {
  ship = new Ship(3);
});

test("ship has correct length", () => {
  expect(ship.length).toBe(3);
});

test("new ship starts with zero hits", () => {
  expect(ship.hits).toBe(0);
});

test("hit increments the ship's hit count by one", () => {
  ship.hit();
  expect(ship.hits).toBe(1);
});

test("isSunk returns false when the number of hits is less than ship's length", () => {
  ship.hit();
  ship.hit();
  expect(ship.isSunk()).toBe(false);
});

test("isSunk returns true when the number of hits is equal to ship's length", () => {
  ship.hit();
  ship.hit();
  ship.hit();
  expect(ship.isSunk()).toBe(true);
});

test("isSunk returns true when the number of hits is greater than ship's length", () => {
  ship.hit();
  ship.hit();
  ship.hit();
  ship.hit();
  expect(ship.isSunk()).toBe(true);
});
