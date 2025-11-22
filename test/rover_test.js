import { assertEquals } from "@std/assert";
import { returnPath } from "../src/rover.js";

Deno.test("Simple Test for double instruction right", () => {
  assertEquals(returnPath("RR"), "LL");
});

Deno.test("Simple Test for double instruction left", () => {
  assertEquals(returnPath("LL"), "RR");
});

Deno.test("Simple Test for double instruction mix left and right", () => {
  assertEquals(returnPath("LR"), "LR");
});

Deno.test("Simple Test for double instruction mix left and move", () => {
  assertEquals(returnPath("LM"), "RRMRRR");
});

Deno.test("Simple Test for double instruction mix right and move", () => {
  assertEquals(returnPath("RM"), "RRMRRL");
});

Deno.test("Simple Test for double instruction mix move and left", () => {
  assertEquals(returnPath("MR"), "LRRMRR");
});

Deno.test("Test for multi instruction", () => {
  assertEquals(returnPath("RMLMMRM"), "RRMRRLRRMRRRRMRRRRRMRRL");
});
