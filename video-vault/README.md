# PROXIMUS | OBSIDIAN VAULT v1.0
Standalone HTTPS local-first video vault. No file uploads, cloud sync or transcoding.

## Security
PBKDF2-SHA256, 600,000 iterations and random salt; nonextractable AES-256-GCM key; fresh 96-bit IVs and authenticated item/block identities. 2 MiB encrypted blocks and encrypted metadata. Service worker requests key from matching unlocked page and decrypts byte ranges without caching plaintext. Item ID, size, kind and block count remain visible locally. Not a security boundary against malicious same-origin code, extensions, malware, unlocked devices or screen capture. No security audit. Keep originals and separate backups; clearing site storage, eviction or forgetting your passphrase may permanently lose access. Avoid editing in multiple tabs. Canceled imports attempt atomic cleanup; abruptly interrupted imports can leave encrypted partial records. No encrypted backup/export yet.

## Playback
No fixed per-video application size cap. Browser quota, codec support and media range behavior determine practical limits. MP4 H.264/AAC recommended. HTTPS bookmarks are encrypted; compatible direct links play when the hosting server permits, otherwise open the original website. No extraction, proxy, login or DRM bypass. Use authorized media only.

## Developer premiere
Set premiere.json video to assets/intro.mp4 and add a public, licensed clip at that path. Never publish private media. Until supplied the cinematic scene is static. For private premiere, import a video, click Set premiere; playback after unlock. Muted autoplay is subject to browser policy. Settings control cover fit, opacity, theme, previews, density and auto-lock. 

## Tests
node tests/check.mjs covers range, URL validation and authenticated encryption. Real browser/device playback, multi-gigabyte performance, storage durability and security review remain to be verified.
## v1.1 Cinema Ascension
Named playlists are stored inside encrypted preferences. Playlist deletion does not delete media. Play collection queues local videos in current filter order; remote links are never opened automatically. Continue Watching, custom image covers, drag-and-drop import, wide theater, preview length and home video fit. No full backup/restore yet; keep originals. Existing database format unchanged.
