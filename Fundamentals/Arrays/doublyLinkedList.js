// <-- Doubly Linked List -->

/*
  Given a DoublyLinkedList class representing a doubly-linked list, implement a remove(index) method that removes an element from the list. The remove method takes 1 parameter: the 0-based index of the element in the list to be removed.

  If the removal is successful, true should be returned.
  If the removal fails (index out of bounds), then false should be returned.
  For example, if you had the following doubly-linked list:

  head --->  5 <-> 8 <-> 11 <-> 2  <--- tail
  Then list.remove(0) would return true and the modified doubly-linked list would be:

  head --->  8 <-> 11 <-> 2  <--- tail
  Calling list.remove(8) would return false, because 8 >= list.length.
*/

// <-- My Solution -->
DoublyLinkedList.prototype.remove = function (i) {
  if (i >= this.length || i < 0) {
    return false;
  }

  let c = this.head;
  for (let k = 0; k < i; k++) {
    c = c.next;
  }

  if (c.prev) {
    c.prev.next = c.next;
  } else {
    this.head = c.next;
  }

  if (c.next) {
    c.next.prev = c.prev;
  } else {
    this.tail = c.prev;
  }

  this.length--;

  return true;
};
