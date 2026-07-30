export function apiFetch(path: string, options?: RequestInit, baseUrl = '') {
  return fetch(baseUrl + path, options);
}
