export const isTodo = (s?: string | null) => !s || /^\[TODO/i.test(s.trim());
