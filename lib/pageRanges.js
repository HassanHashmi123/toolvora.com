// "1-3, 5, 8-" -> [[1,2,3],[5],[8,...,total]] (page numbers start at 1). Returns null when the text is not valid
export function parseRanges(text, total) {
  const groups = [];
  for (const part of text.split(',')) {
    const m = /^\s*(\d+)\s*(?:(-)\s*(\d*))?\s*$/.exec(part);
    if (!m) return null;
    const from = +m[1], to = m[2] ? (m[3] ? +m[3] : total) : from;
    if (from < 1 || to > total || from > to) return null;
    groups.push(Array.from({ length: to - from + 1 }, (_, i) => from + i));
  }
  return groups;
}
