# ZevRo / Release status
Edit `catalog.json` in this directory, find the module's name and change its `releaseStatus` to:
- `up-to-date`: green Up To Date; current designated archive build.
- `update-available`: amber Update Available; replacement is needed.
- `archived`: gray Archived; no longer current.
- `review`: Needs Review.

Status is deliberately manual, not a live version check. When publishing a replacement release, update the version, package filename, bytes, SHA256, version history, docs and status together. This affects cards, recent release tiles, manuals and Oracle. Relic Foundry foundation and visual update remain separately documented but now share the same Complete ZIP. When replacing a suite ZIP, update filename, bytes and SHA256 for every card that references it; module-specific versions and options remain independent. Keep older standalone archives in version history; publish the new ZIP alongside updated catalog and docs.
Artwork lives in `art/`; each catalog entry's `art` and `artCaption` reference its illustrative scene. `originalArt` and `originalCaption` are optional package artwork. Do not describe concept art as an in-game screenshot. 
