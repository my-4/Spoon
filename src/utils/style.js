export function cn(...values) {
  return values.filter(Boolean).join(' ');
}

export function toneClass(tone) {
  if (tone === 'green') {
    return 'bg-brand-100 text-brand-700';
  }
  return 'bg-accent-100 text-accent-600';
}
