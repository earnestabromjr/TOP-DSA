import { test } from "node:test";
import assert from "node:assert/strict";
import { Tree } from "./bst2.js";

// bst2.js currently prints a demonstration tree when imported. Keep the test
// output focused while still exercising the exported Tree implementation.
const originalLog = console.log;
console.log = () => {};
try {
  await import("./bst2.js");
} finally {
  console.log = originalLog;
}

test("buildTree returns null for an empty array", () => {
  const tree = new Tree([]);
  assert.equal(tree.root, null);
});

test("buildTree removes duplicates and creates a balanced tree", () => {
  const tree = new Tree([7, 1, 4, 3, 5, 4, 7]);

  assert.equal(tree.root.data, 4);
  assert.equal(tree.root.left.data, 3);
  assert.equal(tree.root.left.left.data, 1);
  assert.equal(tree.root.right.data, 7);
  assert.equal(tree.root.right.left.data, 5);
});

test("includes finds values and returns false for missing values", () => {
  const tree = new Tree([1, 3, 5, 7, 9]);

  assert.equal(tree.includes(5), true);
  assert.equal(tree.includes(2), false);
});

test("insert adds a value while leaving an existing value unchanged", () => {
  const tree = new Tree([2, 4, 6]);

  tree.insert(5);
  assert.equal(tree.includes(5), true);
  assert.equal(tree.root.right.left.data, 5);

  tree.insert(5);
  assert.equal(tree.root.right.left.data, 5);
  assert.equal(tree.root.right.left.left, null);
  assert.equal(tree.root.right.left.right, null);
});

test("deleteItem removes a leaf, a node with one child, and the root with one child", () => {
  const tree = new Tree([1, 2, 3, 4, 5, 6, 7]);

  tree.deleteItem(1);
  assert.equal(tree.includes(1), false);

  // The node 6 has one child (7).
  tree.deleteItem(6);
  assert.equal(tree.includes(6), false);
  assert.equal(tree.includes(7), true);

  const rootWithOneChild = new Tree([1, 2]);
  rootWithOneChild.deleteItem(2);
  assert.equal(rootWithOneChild.root.data, 1);
});

test("deleteItem removes the root when it has two children", () => {
  const tree = new Tree([1, 2, 3, 4, 5, 6, 7]);

  tree.deleteItem(4);

  assert.equal(tree.includes(4), false);
  assert.equal(tree.root.data, 5);
  assert.equal(tree.root.left.data, 2);
  assert.equal(tree.root.right.data, 6);
  assert.equal(tree.root.right.left, null);
  assert.equal(tree.includes(6), true);
  assert.equal(tree.includes(7), true);
});

test("deleteItem leaves the tree unchanged when deleting a missing value", () => {
  const tree = new Tree([1, 2, 3, 4, 5, 6, 7]);

  tree.deleteItem(10);

  assert.equal(tree.root.data, 4);
  assert.equal(tree.root.left.data, 2);
  assert.equal(tree.root.right.data, 6);
  assert.equal(tree.includes(10), false);
});

test("deleteItem removes a non-root node with two children", () => {
  const tree = new Tree([1, 2, 3, 4, 5, 6, 7]);

  tree.deleteItem(2);

  assert.equal(tree.includes(2), false);
  assert.equal(tree.root.left.data, 3);
  assert.equal(tree.root.left.left.data, 1);
  assert.equal(tree.root.left.right, null);
});
