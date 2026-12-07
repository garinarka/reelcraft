export const EM_DASH = '\u2014';

export function findEmDashes(value: unknown, path = '$'): string[] {
  if (typeof value === 'string') {
    return value.includes(EM_DASH) ? [path] : [];
  }

  if (Array.isArray(value)) {
    const hits: string[] = [];
    for (let i = 0; i < value.length; i += 1) {
      hits.push(...findEmDashes(value[i], `${path}[${i}]`));
    }
    return hits;
  }

  if (value !== null && typeof value === 'object') {
    const hits: string[] = [];
    for (const [key, entry] of Object.entries(value)) {
      hits.push(...findEmDashes(entry, `${path}.${key}`));
    }
    return hits;
  }

  return [];
}
