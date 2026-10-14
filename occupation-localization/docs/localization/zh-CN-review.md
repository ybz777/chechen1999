# Simplified Chinese locale review

Completed 14 October 2026. Scope: game/locales/zh-CN.json and this review only. No runtime, source schema, game mechanics or other language files were edited.

## Coverage

- 7582 keys, exactly matching the current English locale.
- 4234 unique phrase texts reviewed and translated, including the initial batch, supplemental traffic/equipment enums, nested dynamic fragments and full audio metadata.
- 3345 alias objects retain their exact English {ref} target.
- Three Chinese plural objects use only the other form: party.count = {count}名旅人, rounds.count = {count}发, items.count = {count}件物品.
- All 187 placeholder-bearing phrases preserve the exact {pN}/{count} token multiset. Chinese sentence order may differ naturally.

## Verification

Actual checks: valid UTF-8 JSON; exact key parity; zero missing/extra keys; zero alias or parameter mismatches; zero empty strings, U+FFFD replacement characters or NUL bytes. Source text and final file were re-read after the merge. The intermediate writer initially retained the frozen 6,262-key source; the final merge was corrected to use the current English object and all checks were rerun successfully.

English SHA256: 9672668ba779c893130235ecd006a52e9f5aacca0ab69a0cbd1dfc63cb1f0b5f

Chinese SHA256: c967d135a0ac22f6d8694384749c530515ba1fa38d54c8fa48a06cc0ab96e550

Final Chinese file: 558062 bytes.

## Terminology and preserved material

UI terms are consistent: Inventory=背包, equipment=装备, Intelligence=情报, companion=同伴, faction reputation/standing=声望, trust=信任, ambush=伏击, vehicle=载具, reload=装填, travel=旅行, journal=日志. Location names use consistent Chinese transliterations; personal names are transliterated where natural. Firearm and vehicle model designations, calibers, cited usernames, composers, technical recording filenames, license identifiers and source URLs remain intact.

There are 210 intentionally identical phrase values. They were individually reviewed: model/designation names, performer/creator usernames and proper credited names, filenames, keyboard names, currency tokens, selectors/classes, internal event prefixes, DOM event/type/attribute names, lower-case location IDs, provider identifiers and the native 简体中文 label. They are not untranslated prose or a fallback locale. Examples: AKM, GSh-18, UAZ-469, GSM 900, PPSh-41 - Soviet Submachine Gun.wav, Lubini, button:, popup:, last-loot-variant:, language.{p0}, .combat,.combat-modal.

Authored historical limits, model uncertainty, protection caveats, fuel quantities, radio/network limitations, music provenance and license-rights descriptions are translated without changing their meaning. Source claims were translated as supplied; this task does not independently certify legal or historical claims. Repeated exact catalog descriptions and composed city/traffic variants reuse already-reviewed Chinese phrase translations for consistency. No live translation API, English placeholder text or English prose fallback was used.

## Remaining review limits

No translation coverage gap remains in the supplied 7,582-key English set. Future source additions require a new key audit. Concatenated UI fragments can have less idiomatic word order than whole-sentence templates; leading/trailing separators and runtime placeholder tokens were retained. The primary agent owns in-app layout, dropdown, accessibility and gameplay-render verification, along with the integrated test suite and production build. This locale task claims file/schema checks only.
