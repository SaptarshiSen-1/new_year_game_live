export default async function handler(req, res) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return res.status(500).json({ error: 'Redis not connected' });
  const cmd = req.method === 'POST' ? 'incr' : 'get';
  const r = await fetch(`${url}/${cmd}/shares`, { headers: { Authorization: `Bearer ${token}` } });
  if (!r.ok) return res.status(502).json({ error: 'Redis request failed' });
  const { result } = await r.json();
  res.setHeader('Cache-Control', 'no-store');
  res.json({ count: Number(result || 0) });
}
