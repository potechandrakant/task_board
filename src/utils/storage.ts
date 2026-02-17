export const load = (key:string, fallback:any) => {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
};

export const save = (key:string, value:any) => {
  localStorage.setItem(key, JSON.stringify(value));
};
