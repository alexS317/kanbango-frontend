export default function <T>(list: T[], sortBy: keyof T, order: 'asc' | 'desc' = 'asc') {
  list.sort((a, b) => {
    const valueA = a[sortBy];
    const valueB = b[sortBy];

    if (valueA === null && valueB === null) return 0;
    if (valueA === null) return 1;
    if (valueB === null) return -1;

    let result: number;

    if (typeof valueA === 'number' && typeof valueB === 'number') {
      result = valueA - valueB;
    } else if (typeof valueA === 'string' && typeof valueB === 'string') {
      result = valueA.localeCompare(valueB);
    } else {
      result = 0;
    }

    return order === 'asc' ? result : -result;
  });

  return list;
}
