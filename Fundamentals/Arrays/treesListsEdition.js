// <-- Fun with trees: lists edition -->

/*
  You are given a binary tree, where every node points to a head of an integer linked list. Implement the method flatten which returns a sorted linked list from the values of all the lists, without duplicates.

  For example, given the following tree:

      17->1
    /  \
    3    1
  /    / \
  2    16  7->3
  The method should return 1 -> 2 -> 3 -> 7 -> 16 -> 17.

  The classes TreeNode & ListNode are available for you:

  function TreeNode(value, left, right) {
    this.value = value;
    this.left = left;
    this.right = right;
  };

  function ListNode(data, next = null) {
    this.data = data;
    this.next = next;
  };
*/

// <-- My Solution -->
function flatten(root) {
  const lstToArr = (head) => (!head ? [] : [head.data].concat(lstToArr(head.next)));
  const arrToList = (x) => (!x || !x.length ? null : new ListNode(x[0], arrToList(x.slice(1))));
  const treeToArr = (root) => (!root ? [] : lstToArr(root.value).concat(treeToArr(root.left), treeToArr(root.right)));

  return arrToList(
    treeToArr(root)
      .filter((x, i, arr) => arr.indexOf(x) === i)
      .sort((a, b) => a - b),
  );
}
