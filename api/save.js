// Vercel Serverless Function — Save projects.json
// This is a placeholder. For full server-side saving,
// you'll need to connect to GitHub API or a database.
// For now, the admin panel downloads the JSON file as fallback.

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // TODO: When ready, connect to GitHub API to commit projects.json
  // For now, return success so the admin knows it reached the server
  res.status(200).json({ ok: true, message: 'Received. Implement GitHub commit here.' });
}
