const requests = new Map();
const WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS = 30;

export const rateLimiter = (user) => {
  if (!user || !user.username) return;

  const key = user.username;
  const now = Date.now();

  if (!requests.has(key)) {
    requests.set(key, []);
  }

  const timestamps = requests.get(key);
  const recent = timestamps.filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  requests.set(key, recent);

  if (recent.length > MAX_REQUESTS) {
    throw new Error('Too many requests, please try again later');
  }
};
