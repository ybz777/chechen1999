# Merchant portrait package 1

All **32 exact canonical merchant identities** from `core/docs/media-market-expansion/portrait-chunk-1.json` now have separate portraits. Every filename supplied by that roster is preserved under `public/art/`. Madina is excluded as requested; no existing character portrait was replaced or packaged here.

Each image was generated in a separate built-in `image_gen.imagegen` call with an original fictional-person prompt. Existing `1999-1/public/art/npc-aisa.png` and `npc-adam-v2.png` were inspected for the restrained realistic photographic style only. They were not fed into generation or used as face templates. No third-party photographic pixels, downloaded portraits, CLI image-generation runner, or API fallback are included.

The 32 subjects use distinct faces with varied adult ages, face geometry, hairstyles, facial hair, complexion and ordinary period clothing. This chunk contains 16 women and 16 men with authored approximate adult ages from 24 to 70. Differences remain present between merchants of the same specialty in different cities. Portraits contain a single head and shoulders against a muted olive/charcoal backdrop, realistic texture and restrained lighting. No text, logos, weapons, trade props, insignia, modern tactical accessories or adversarial regional stereotypes appear.

All actual generation outputs were visually inspected. Final 512-square RGB PNGs use LANCZOS downscaling of the entire square source frame without cropping the person. The completed contact sheets were inspected at 160 px and 80 px, confirming readable faces, full heads, consistent framing and distinct identities. These sheets are QA documents rather than merchant runtime portraits.

Validation: **32/32 decoded PNGs, 32 unique output paths, 32 unique output SHA-256 hashes, 32 different generation source files and hashes, exact roster match, no Madina record**. Runtime portrait files total 12,019,405 bytes. No live runtime source or merchant state was edited by this asset task.

Files:

- `public/art/merchant-*.png`: the 32 final portraits.
- `manifest.json`: exact per-person ID, city, specialty, final filename, full prompt, fictional identity specification, generation tool/date, original source output path/hash, final hash, dimensions and byte count.
- `prompts.json`: complete original prompt set.
- `sources.json`: built-in tool output hints and saved generation paths, maintained after every completed group.
- `validation.json`: numeric decode/uniqueness summary.
- `contact-sheet.png` and `contact-sheet-80px.png`: visually reviewed comparison sheets.
- `prepare.py`: repeatable whole-frame downscale, PNG decode, manifest creation, SHA-256 uniqueness and contact-sheet preparation.

The owner integrates these exact paths into canonical merchant identities, verifies stability across list/trade/dialogue views, and performs the final combined-game build and browser checks. This package does not claim that runtime integration or those UI tests have already happened.
