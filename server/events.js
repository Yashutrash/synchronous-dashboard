const clients = new Set();

export function addSseClient(res) {
  clients.add(res);
  res.on('close', () => {
    clients.delete(res);
  });
}

export function broadcastEvent(type, payload = {}) {
  const data = JSON.stringify({
    type,
    payload,
    timestamp: new Date().toISOString()
  });
  for (const res of clients) {
    try {
      res.write(`event: ${type}\ndata: ${data}\n\n`);
    } catch {
      clients.delete(res);
    }
  }
}
