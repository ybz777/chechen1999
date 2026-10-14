# Occupations and localization

The active entry point is game/main.tsx. The older src prototype is not loaded by index.html and was left unchanged.

## Text architecture

Four bundled locale dictionaries use stable phrase keys and semantic keys based on canonical item, event/stage/choice, location/site, merchant, faction, background and audio IDs. Alias objects refer to shared phrases, keeping terminology consistent. English remains the mechanics source: category comparisons, spawn pools, saved IDs and enum values never become translated strings. Explicit view calls project known catalog bindings and authored message descriptors into the selected locale. The implementation does not replace DOM text or call an online translation service.

Dynamic engine messages call english(key,params), retaining their canonical text while registering the key and values. Player-entered identity values are marked literal; nested authored messages and item/place references retain descriptors. Only descriptors used in a snapshot are included in the optional save-envelope messages field; the campaign state retains an exact roundtrip. Pre-localization saved message fields can be registered against compiled authored schemas once, without matching arbitrary user text. Locale preference uses stranded-chechnya-v1-language alongside existing settings and remains outside campaign state.

The React provider updates the existing component tree without changing its key or campaign state. Title, creation, active game, dialogs and settings share the top-right selector. Select option values keep canonical labels/IDs explicitly, preventing translated option labels from changing commands. Intl number, date, RUB currency and plural formatters affect display only. Search includes both canonical and translated catalog/journal fields.

## Occupations

Eight records extend the existing Background schema through optional bag, supplies and wear fields. Existing24 IDs remain stable. Five new backgrounds are unarmed; three start with worn PM or double-barrel shotgun records. Seven distinct carrying models range from18 to30 kg total player capacity. No new item or ammunition record is created. Purchases are checked against real bag capacity and cash.

The creator carries a stable kit seed and selected chapter into fresh(). The rare personal variant draw uses a separate deterministic stream and cannot advance world RNG. Later variants are restricted to appropriate police/guard/supply/clandestine backgrounds, with individual probabilities0.3–0.8% and combined probability at most1.3%. All exceptions require2003 orlater; MP443 additionally respects its canonical2003 date. Global weapon rarity and distribution do not change. See research/starter-weapons-and-occupations.md for primary sources and early-PYa configuration uncertainty.

## Fonts

Full, unmodified Noto Sans and Noto Sans SC fonts are bundled locally with both SIL OFL1.1 notices. The validation script decodes their character maps and checks every locale's visible glyphs. Full fonts also cover player-entered Chinese/Cyrillic names, without an external font provider.

## Checks

occupation-localization.test.mjs verifies preview/actual inventory equality for32 backgrounds and three chapters, all origin/preparation/circumstance combinations, wear/ammunition/capacity,240000 later-year seeded draws, complete locale/reference/parameter parity, plural/number/date/currency formatting, language preference persistence, and campaign state preservation. Existing preview tests now include32 roles. validate-localization.mjs writes coverage/font evidence. Full repository checks and browser results are recorded in REPORT.md after completion.
