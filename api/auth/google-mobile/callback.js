export default function handler(req, res) {
  const { code, state: codeVerifier, error: googleError } = req.query;

  if (googleError) {
    return res.redirect(302, `agriagent://auth?error=${encodeURIComponent(googleError)}`);
  }

  if (!code || !codeVerifier) {
    return res.redirect(302, `agriagent://auth?error=Missing parameters`);
  }

  const queryString = new URLSearchParams(req.query).toString();

  return res.redirect(302, `https://honest-mercedes-school1660440-a2fe48e2.koyeb.app/api/auth/google-mobile/callback?${queryString}`);
}
