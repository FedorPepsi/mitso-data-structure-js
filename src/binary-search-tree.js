import { Node } from '../extensions/list-tree.js';

export default class BinarySearchTree {
  constructor() {
    this.rootNode = null;
  }

  root() {
    return this.rootNode;
  }

  add(data) {
    const newNode = new Node(data);
    if (this.rootNode === null) {
      this.rootNode = newNode;
      return;
    }
    let current = this.rootNode;
    while (true) {
      if (data === current.data) {
        return; // дубликаты не добавляем
      }
      if (data < current.data) {
        if (current.left === null) {
          current.left = newNode;
          return;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = newNode;
          return;
        }
        current = current.right;
      }
    }
  }

  has(data) {
    return this.find(data) !== null;
  }

  find(data) {
    let current = this.rootNode;
    while (current !== null) {
      if (data === current.data) {
        return current;
      }
      current = data < current.data ? current.left : current.right;
    }
    return null;
  }

  remove(data) {
    this.rootNode = removeNode(this.rootNode, data);
  }

  min() {
    if (this.rootNode === null) {
      return null;
    }
    let current = this.rootNode;
    while (current.left !== null) {
      current = current.left;
    }
    return current.data;
  }

  max() {
    if (this.rootNode === null) {
      return null;
    }
    let current = this.rootNode;
    while (current.right !== null) {
      current = current.right;
    }
    return current.data;
  }
}

// Рекурсивно удаляет узел и возвращает новый корень поддерева
function removeNode(node, data) {
  if (node === null) {
    return null;
  }
  if (data < node.data) {
    node.left = removeNode(node.left, data);
    return node;
  }
  if (data > node.data) {
    node.right = removeNode(node.right, data);
    return node;
  }
  // нашли узел
  if (node.left === null && node.right === null) {
    return null; // лист
  }
  if (node.left === null) {
    return node.right; // только правый потомок
  }
  if (node.right === null) {
    return node.left; // только левый потомок
  }
  // два потомка: берём минимум из правого поддерева
  let minNode = node.right;
  while (minNode.left !== null) {
    minNode = minNode.left;
  }
  node.data = minNode.data;
  node.right = removeNode(node.right, minNode.data);
  return node;
}