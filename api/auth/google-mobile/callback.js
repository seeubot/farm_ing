export default function handler(req, res) {
  const { code, state: codeVerifier, error: googleError } = req.query;

  if (googleError) {
    return res.redirect(302, `agriagent://auth?error=${encodeURIComponent(googleError)}`);
  }

  if (!code || !codeVerifier) {
    return res.redirect(302, `agriagent://auth?error=Missing parameters`);
  }

  const koyebUrl = process.env.KOYEB_URL || 'https://honest-mercedes-school1660440-a2fe48e2.koyeb.app';
  const queryString = new URLSearchParams(req.query).toString();

  return res.redirect(302, `${koyebUrl}/api/auth/google-mobile/callback?${queryString}`);
}
