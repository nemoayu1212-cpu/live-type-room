export default async function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).send('Webhook ready');
  }
  if (req.method !== 'POST') {
    return res.status(405).end();
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    for (const ev of (body.events || [])) {
      console.log('USER_ID:', ev?.source?.userId, 'TYPE:', ev?.type);
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(200).json({ ok: true });
  }
}
