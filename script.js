class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor(arr) {
    const newArr = [...new Set(arr)].sort((a, b) => a - b);
    this.root = this.#buildTree(newArr, 0, newArr.length - 1);
  }

  #buildTree(array, start, end) {
    if (start > end) return null;

    let mid = start + Math.floor((end - start) / 2);
    let root = new Node(array[mid]);

    root.left = this.#buildTree(array, start, mid - 1);
    root.right = this.#buildTree(array, mid + 1, end);

    return root;
  }

  includes(value) {
    return this.#includes(this.root, value);
  }

  #includes(node, value) {
    if (node === null) return false;
    if (value === node.data) return true;

    if (value > node.data) {
      return this.#includes(node.right, value);
    }

    if (value < node.data) {
      return this.#includes(node.left, value);
    }
  }

  insert(value) {
    this.root = this.#inserts(this.root, value);
  }

  #inserts(node, value) {
    if (node === null) {
      return new Node(value);
    }

    if (node.data === value) return node;

    if (value < node.data) {
      node.left = this.#inserts(node.left, value);
      return node;
    }

    if (value > node.data) {
      node.right = this.#inserts(node.right, value);
      return node;
    }
  }

  deleteItem(value) {
    this.root = this.#deleteItem(this.root, value);
  }

  #minValue(node) {
    while (node !== null && node.left !== null) {
      node = node.left;
    }
    return node;
  }

  #deleteItem(node, value) {
    if (node === null) return node;

    if (node.data > value) {
      node.left = this.#deleteItem(node.left, value);
    } else if (node.data < value) {
      node.right = this.#deleteItem(node.right, value);
    } else {
      if (node.left === null) {
        return node.right;
      }

      if (node.right === null) {
        return node.left;
      }

      const successor = this.#minValue(node.right);
      node.data = successor.data;
      node.right = this.#deleteItem(node.right, successor.data);
    }
    return node;
  }

  levelOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback is required");
    if (this.root === null) return;
    const queue = [this.root];

    while (queue.length > 0) {
      let visitedNode = queue.shift();
      callback(visitedNode.data);

      if (visitedNode.left !== null) {
        queue.push(visitedNode.left);
      }
      if (visitedNode.right !== null) {
        queue.push(visitedNode.right);
      }
    }
  }

  inOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback is required");
    return this.#inOrderForEach(this.root, callback);
  }

  #inOrderForEach(node, callback) {
    if (node === null) return;
    this.#inOrderForEach(node.left, callback);
    callback(node.data);
    this.#inOrderForEach(node.right, callback);
  }

  postOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback is required");
    return this.#postOrderForEach(this.root, callback);
  }

  #postOrderForEach(node, callback) {
    if (node === null) return;

    this.#postOrderForEach(node.left, callback);
    this.#postOrderForEach(node.right, callback);
    callback(node.data);
  }

  preOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback is required");
    return this.#preOrderForEach(this.root, callback);
  }

  #preOrderForEach(node, callback) {
    if (node === null) return;

    callback(node.data);
    this.#preOrderForEach(node.left, callback);
    this.#preOrderForEach(node.right, callback);
  }

  height(value) {
    let foundNode = this.#findNode(this.root, value);
    if (foundNode === null) return undefined;
    return this.#getHeight(foundNode);
  }

  #getHeight(node) {
    if (node === null) return -1;
    let leftNode = this.#getHeight(node.left);
    let rightNode = this.#getHeight(node.right);
    let maxValue = Math.max(leftNode, rightNode) + 1;
    return maxValue;
  }

  #findNode(node, value) {
    if (node === null) return null;
    if (value === node.data) return node;

    if (value > node.data) {
      return this.#findNode(node.right, value);
    }
    if (value < node.data) {
      return this.#findNode(node.left, value);
    }
  }

  depth(value) {
    let foundDepth = this.#findDepth(this.root, value, 0);
    return foundDepth;
  }

  #findDepth(node, value, count) {
    if (node === null) return undefined;
    if (value === node.data) return count;

    if (value > node.data) {
      return this.#findDepth(node.right, value, count + 1);
    }
    if (value < node.data) {
      return this.#findDepth(node.left, value, count + 1);
    }
  }

  isBalanced() {
    return this.#checkBalanced(this.root);
  }

  #checkBalanced(node) {
    if (node === null) return true;
    const leftHeight = this.#getHeight(node.left);
    const rightHeight = this.#getHeight(node.right);
    if (Math.abs(leftHeight - rightHeight) > 1) {
      return false;
    } else {
      return this.#checkBalanced(node.left) && this.#checkBalanced(node.right);
    }
  }

  rebalance() {
    const values = [];
    this.inOrderForEach((value) => values.push(value));
    this.root = this.#buildTree(values, 0, values.length - 1);
  }
}

function randomNumbers() {
  const array = [];
  while (array.length < 20) {
    let randomNum = Math.floor(Math.random() * 100);
    array.push(randomNum);
  }
  return array;
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
const newTree = new Tree(randomNumbers());
console.log(newTree);
console.log(newTree.isBalanced());
newTree.levelOrderForEach(console.log);
newTree.preOrderForEach(console.log);
newTree.postOrderForEach(console.log);
newTree.inOrderForEach(console.log);
newTree.insert(178);
newTree.insert(234);
newTree.insert(848);
newTree.insert(172);
newTree.insert(474);
newTree.insert(736);
newTree.insert(988);
console.log(newTree.isBalanced());
newTree.rebalance();
console.log(newTree.isBalanced());
newTree.levelOrderForEach(console.log);
newTree.preOrderForEach(console.log);
newTree.postOrderForEach(console.log);
newTree.inOrderForEach(console.log);

// prettyPrint(tree.root);

// console.log(tree.includes(23)); // true
// console.log(tree.includes(1000)); // false

// tree.insert(6);
// prettyPrint(tree.root);
// console.log(tree.includes(6)); // true

// tree.insert(8); // duplicate, should change nothing
// tree.deleteItem(6); // case 1: leaf node
// tree.deleteItem(4); // case 2: one child (5 should get promoted)
// tree.deleteItem(8); // case 3: two children (in-order successor takes over)
// prettyPrint(tree.root); // after deletions
// console.log(tree.depth(6345));
// console.log(tree.height(6345));
