// Updates: which release is newer than the running app, and which file in it is the installer.
// A release is what GitHub's "latest release" answer looks like; nothing here touches the network.

const parts = (v) => String(v ?? '').replace(/^v/i, '').split('-')[0].split('.').map((n) => Number.parseInt(n, 10) || 0);

/** Is version `a` newer than `b`? "v0.10.0" is newer than "0.9.3". */
export function newerThan(a, b) {
  const [x, y] = [parts(a), parts(b)];
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) > (y[i] ?? 0);
  }
  return false;
}

// Files are only ever taken from GitHub itself.
const trusted = (url) => { try { const u = new URL(url); return u.protocol === 'https:' && (u.hostname === 'github.com' || u.hostname.endsWith('.githubusercontent.com')); } catch { return false; } };

/**
 * The update a release offers to an app at version `current`, or null when there is none.
 * `sha256` is null when GitHub gave no checksum for the file; such a file must not be installed unseen.
 * @returns {null | {version: string, url: string|null, size: number, sha256: string|null, page: string|null, notes: string}}
 */
export function pickRelease(release, current, fileName = 'Exilebook-Setup.exe') {
  if (!release || release.draft || release.prerelease || !newerThan(release.tag_name, current)) return null;
  const asset = (release.assets ?? []).find((a) => a.name === fileName && trusted(a.browser_download_url));
  const digest = /^sha256:([0-9a-f]{64})$/i.exec(asset?.digest ?? '');
  return {
    version: String(release.tag_name).replace(/^v/i, ''),
    url: asset?.browser_download_url ?? null,
    size: asset?.size ?? 0,
    sha256: digest ? digest[1].toLowerCase() : null,
    page: trusted(release.html_url) ? release.html_url : null,
    notes: String(release.body ?? '').trim().slice(0, 1200),
  };
}
