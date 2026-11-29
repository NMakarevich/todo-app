export function getFromLocalStorage<T>(key: string, initValue: T): T {
  const storage = localStorage.getItem(key);
  if (!storage) {
    return initValue;
  }
  try {
    return JSON.parse(storage);
  } catch {
    return initValue;
  }
}

export function saveToLocalStorage(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}
