class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
  getLeft() {
    return this.left;
  }
  getRight() {
    return this.right;
  }
}

export class Tree {
  constructor(array) {
    this.root = this.buildTree(array);
  }

  buildTree(array) {
    const uniqueSortedArray = [...new Set(array)].sort();

    if (uniqueSortedArray.length === 0) return null;
    return this._buildBalanced(uniqueSortedArray);
  }

  _buildBalanced(array) {
    if (array.length === 0) return null;
    // Find middle element
    const mid = Math.floor(array.length / 2);
    const root = new Node(array[mid]);

    // Build left and right subtrees recursively
    if (mid > 0) {
      root.left = this._buildBalanced(array.slice(0, mid));
    }
    if (mid < array.length - 1) {
      root.right = this._buildBalanced(array.slice(mid + 1));
    }

    return root;
  }

  includes(value) {
    let current = this.root;

    while (current !== null) {
      if (value === current.data) {
        return true;
      } else if (value < current.data) {
        current = current.left;
      } else {
        current = current.right;
      }
    }
    return false;
  }

  insert(value) {
    if (this.includes(value)) {
      return;
    }

    const newNode = new Node(value);

    let current = this.root;

    while (current !== null) {
      if (value < current.data) {
        if (current.left === null) {
          current.left = newNode;
          break;
        } else {
          current = current.left;
        }
      } else {
        if (current.right === null) {
          current.right = newNode;
          break;
        } else current = current.right;
      }
    }
  }

  deleteItem(value) {
    this.root = this._deleteNode(this.root, value);
  }

  _deleteNode(node, value) {
    if (node === null) return null;
    if (value < node.data) {
      node.left = this._deleteNode(node.left, value);
      return node;
    } else if (value > node.data) {
      node.right = this._deleteNode(node.right, value);
      return node;
    } else if (node.left === null) {
      return node.right;
    } else if (node.right === null) {
      return node.left;
    } else {
      let successor = node.right;
      while (successor.left !== null) {
        successor = successor.left
      }
      node.data = successor.data;
      node.right = this._deleteNode(node.right, successor.data);
      return node;
    }
  }

  levelOrderForEach(callback) {
    if (this.root === null) return;
    const current = this.root;
    let queue = [current];
    for (let head = 0; head < queue.length; queue++) {
      const node = queue[head];
      callback(node);
    }
  }

}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null) return;
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  }
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
  }
};
const newTree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);

prettyPrint(newTree.root);
