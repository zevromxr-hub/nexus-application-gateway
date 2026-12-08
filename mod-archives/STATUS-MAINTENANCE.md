# ZevRo / Release status
Edit `catalog.json` in this directory, find the module's name and change its `releaseStatus` to:
- `up-to-date`: green Up To Date; current designated archive build.
- `update-available`: amber Update Available; replacement is needed.
- `archived`: gray Archived; no longer current.
- `review`: Needs Review.

Status is deliberately manual, not a live version check. When publishing a replacement release, update the version, package filename, bytes, SHA256, version history, docs and status together. This affects cards, recent release tiles, manuals and Oracle. The foundation and visual update for Relic Foundry are separate intended entries.
Artwork lives in `art/`; each catalog entry's `art` and `artCaption` reference its illustrative scene. `originalArt` and `originalCaption` are optional package artwork. Do not describe concept art as an in-game screenshot. 
