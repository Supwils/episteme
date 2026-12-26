export function getQuery() {
  const params = new URLSearchParams(window.location.search);
  const obj = {};
  for (const [k, v] of params) obj[k] = v;
  return obj;
}
