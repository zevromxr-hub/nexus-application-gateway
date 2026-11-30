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

## v1.2 Obsidian Infinity
Authenticated .obsidian archive includes encrypted manifest and original encrypted chunks. Restore adds copies encrypted with current vault key; original backup password required. Original items never replaced. Handled failure attempts rollback of newly restored items; abrupt termination may leave partial items. Current visual settings preserved, optional playlist recovery. Direct-to-disk large exports where supported, otherwise 128 MiB cap. Close other tabs, test on nonessential files, keep originals. No independent audit.

Video Master cover preview/reset and individual hover start; independent premiere brightness/saturation. Bulk catalog/favorite updates. Duplicate candidates match title and byte size only; never automatically delete.

## v1.3 Elite
Appearance Studio supports encrypted home backgrounds and independent cover clips. Locked entrance artwork is intentionally unencrypted in a separate local database, with explicit consent. Use only non-sensitive clips; up to 128 MiB each, not included in encrypted backups. Local entrance artwork does not publish to visitors. No developer clip supplied. Existing encrypted database unchanged. Device tests pending.

## v1.5 Sovereign Cinema
Custom hero emblem is separate from background and card covers. Private images live in encrypted preferences; private videos are encrypted media references. Locked images/videos use the existing unencrypted entrance-art store and are excluded from backups. Only use non-sensitive clips. Emblem preview is muted and bounded, suspending background playback. Featured catalog, recent rail, quick filters, wall focus and accent choices. Theater shows available resolution and browser-reported dropped frames, not a benchmark. Current preferences are not automatically restored from backup; reselect emblem after restore. No DB migration. Device testing pending.

## v1.5.1 Winter Cinema
Locked emblem artwork is separate and deliberately unencrypted. Copy current image requires explicit consent; video posters copy as still images, not video bytes. Upload locked video separately. Snow and motion budget are nonsensitive local preferences shared across access states, default soft. Canvas limited to approximately one million pixels, 15/24 fps, 10–44 flakes; suspended during playback, previews, imports, dialogs, hidden tabs and reduced motion. Eco disables automatic previews and snow. No database or encryption migration. Browser/device tests pending.

## v1.6 Eclipse
Entrance Director previews only public-safe local entrance media while vault remains unlocked, with separate desktop/phone layout and single shared video. It is an illustrative entrance layout, not a real lock. Lock closes preview and clears media. Locked-only fit, darkness, brightness, duration and hover preference stored locally outside encrypted metadata; manual previews do not stop merely on pointer leave. Actual lock remains separate. Existing encrypted database unchanged. Browser validation pending.

Snow rendering uses paced frame scheduling instead of checking every display refresh. The preview window suspends snowfall and main background playback to keep resource use low; snowfall remains on actual locked/unlocked screens.

## v1.7 Dominion
Discovery is local; custom catalog art and banner references live in encrypted preferences. Frame picker saves only when editor is saved. Storage inspection and sequential authenticated block verification are read-only. No database migration. Browser testing pending; keep originals. Catalog/banner visual preferences are not restored automatically by archive restore.

## v1.8 Ascension
Tags are encrypted per item. Smart collection rules and catalog descriptions use encrypted preferences. Smart rules save tag, catalog, watch state, duration and favorite filters, not search or playlists. Recovery creates missing covers only, skips custom animated artwork, handles one video at a time and supports cancellation; completed repairs remain saved. Show more appends cards without rebuilding the existing gallery. Existing encryption schema unchanged. Browser/device tests pending; smart collection and catalog preferences not automatically restored by archive restore.

## v2.0 Transcendence
Cinema OS routes between existing sections without changing URL/origin or storage. Dashboard uses encrypted last-played metadata, not a full event log. Mobile dock and private density/corner/opacity settings. Adaptive profile limits automatic hover and snowfall on touch devices; battery saver pauses background. Recovery 2.0 merges smart rules and optionally replaces supported private visual preferences with remapped restored media references. Archive format unchanged; locked entrance media and local atmospheric preferences excluded. Browser fallback remains 128 MiB; large backups require supported direct-to-disk desktop browser. No database migration. Device verification pending.

## v2.1 Infinity
CSS playback picture tuning (not transcoding), session-only scene loops, on-demand seek frame preview pauses main playback; favorites showcase rotates stills only, optional single animation. Themes affect appearance only. Four ambient effects retain existing resource caps. Device tests pending.

Read-only storage scan verifies completed, readable local video records and reports failed encrypted blocks; unreadable metadata/incomplete records remain listed separately. Duplicate detection compares same-size plaintext videos with sequential SHA-256 block-chain fingerprints (not standard whole-file SHA-256). No automatic removal. Cancellation and locking stop new block reads. Recovery recognizes Crimson and cover size. No import resumption or new bulk metadata editor in this release.

## v2.2 Apex
Bulk metadata changes only selected fields, sequentially, with cancellation and partial progress. Interrupted import recovery checks contiguous saved encrypted prefix blocks against a reselected source, then creates a fresh encrypted copy; it does not resume from byte offset or delete the interrupted record. Normal cancellation usually removes incomplete entries. Unstored bytes cannot be verified. New gallery setting and hover delay stored in encrypted prefs. Manual previews survive pointer exit; playback timer starts when playback begins, with startup timeout. Browser testing pending.

## v3.0 Sovereign
Cinema Rooms reference local encrypted videos and existing playlists, use independent palette, atmosphere and optional shared hero background; no duplicate media. Motion Gallery pages 12 tiles, one existing decoder, speed and bounded loop, explicit automatic sequential previews. Atmosphere uses the existing paced bounded canvas, new soft glows and secondary layers. Theater Ultra uses equal-duration timestamp jumps, a dedicated swipe strip, saved picture preset, temporary queue, sleep pause and local low-resolution color sampling. Identity is split between encrypted unlocked and explicitly consented unencrypted locked identity; public-safe logo alone can be a tab favicon. Installed Home Screen icons and native fullscreen are browser/OS dependent. Eight saved visual profiles preserve media references. Row lookup indexed by current array identity. Existing database and archive formats unchanged. Browser and iPhone regression testing pending.

Recovery 2.0 optional private visual restoration also restores supported private identity, picture and appearance presets, and merges rooms with remapped media IDs. Playlist rooms are restored only when their playlist was restored; locked identity is excluded. Aurora/rays use soft gradients; storm lighting is gentle, not flashing. Automatic Motion Gallery previews are restricted to onscreen tiles and stop on route changes.
