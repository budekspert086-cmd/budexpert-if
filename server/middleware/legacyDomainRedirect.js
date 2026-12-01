// Enable only after the destination domain is reachable and has valid HTTPS.
export function legacyDomainRedirect({ destination, hosts = '' }) {
  const target = new URL(destination);
  const legacyHosts = new Set(hosts.split(',').map(host => host.trim().toLowerCase()).filter(Boolean));
  legacyHosts.delete(target.hostname.toLowerCase());

  return (req, res, next) => {
    // Use Host, rather than client-supplied forwarded host headers.
    const host = (req.get('host') || '').toLowerCase().split(':')[0];
    if (!['GET', 'HEAD'].includes(req.method) || !legacyHosts.has(host)) return next();
    // Concatenate to the fixed origin so even a //path cannot change the host.
    return res.redirect(301, target.origin + req.originalUrl);
  };
}
