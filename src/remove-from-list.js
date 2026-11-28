export default function removeKFromList(l, k) {
  // 1. Пока голова списка равна k - сдвигаем голову
  while (l !== null && l.value === k) {
    l = l.next;
  }

  // 2. Идём по остальным узлам и вырезаем нужные
  let current = l;
  while (current !== null && current.next !== null) {
    if (current.next.value === k) {
      current.next = current.next.next; // пропускаем узел
    } else {
      current = current.next;
    }
  }

  return l;
}