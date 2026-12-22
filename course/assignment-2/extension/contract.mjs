export function features(raw) {
  let url;
  try { url = new URL(raw); } catch { return null; }
  if (!['http:', 'https:'].includes(url.protocol)) return null;
  return [Number(url.protocol === 'http:'), Math.min(4, url.hostname.split('-').length - 1), Math.min(1, url.pathname.length / 80)];
}
export function band(score) {
  if (!Number.isFinite(score) || score < 0 || score > 1) throw Error('Invalid score');
  if (score >= 0.75) return 'High';
  if (score >= 0.35) return 'Moderate';
  return 'Low';
}
export function reason(x) {
  const labels = ['The address uses HTTP.', 'The host contains hyphens.', 'Path length increased the model score.'];
  const contributions = [x[0], x[1] * 1.2, x[2] * 0.5];
  const maximum = Math.max(...contributions);
  return maximum > 0 ? labels[contributions.indexOf(maximum)] : 'No positive contribution.';
}
