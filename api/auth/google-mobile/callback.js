export default function handler(req, res) {
  const { code, state, error } = req.query;

  if (error) {
    return res.redirect(302, `agriagent://auth?error=${encodeURIComponent(error)}`);
  }

  if (!code) {
    return res.redirect(302, `agriagent://auth?error=Missing code parameter`);
  }

  const params = new URLSearchParams();
  if (code) params.append('code', code);
  if (state) params.append('state', state);

  const redirectUrl = `https://honest-mercedes-school1660440-a2fe48e2.koyeb.app/api/auth/google-mobile/callback?${params.toString()}`;

  res.writeHead(302, { Location: redirectUrl });
  res.end();
}
