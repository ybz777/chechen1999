# Starter weapon and occupation audit

Read-only audit of the active `1999-1/game` catalog and 24 occupations. The original `src/data` weapon IDs belong to an older parallel implementation and must not produce duplicate current catalog entries. No source or locale files were edited.

## Canonical weapons and dates

| Active ID | Selected variant and existing ammo | Feed | Global rarity/startEligible | Historical and starter gate |
|---|---|---:|---|---|
| `mp443` | Original MP-443/PYa Grach; `9x19` | 17 | 4 / false |Current game gate 2003: disallow 1999/2000 starts; only an explicit rare starter exception in 2003/2006. |
| `kedr` | Original PP-91 Kedr; `9x18` Makarov | 30 | 4 / false |Serial production1994: historically exists 1999; any later-only starter gate is balance policy. |
| `skorpion` | Original vz.61 in 7.65×17 Browning/.32ACP; `765x17` | 20 | 5 / false |Introduced1961: historically exists 1999; exceptional foreign/private provenance, no assumed faction issue. |
| `tt33` | Original TT-33; `762x25` | 8 | 4 / false |Legacy rarity is already too high for guaranteed low-tier starter eligibility. |
| `nagant1895` | Original M1895; `762x38r` | 7 | 5 / false |Preserve legacy rarity and single-cartridge reload; do not make it a guaranteed common starter. |

[Rostec’s manufacturer-group history](https://rostec.ru/media/news/izhevskiy-viking/) dates PYa adoption to March 2003 and identifies the 9×19 cartridge project. [Zlatmash’s own history](https://zmgun.ru/history) dates PP-91 serial production to 1994 and describes police/MVD use plus limited special-unit supply. Neither is a conflict-specific inventory list for a particular Chechen occupation, city or unit.

The [Rosoboronexport PP-91 product sheet](https://roe.ru/pdfs/pdf_6553.pdf) supports9×18PM and 20/30-round magazines. The [Czech Ministry of Defence history](https://www.army.cz/assets/files/9954/vysadkari.pdf), PDFpage 41/printed 42, places the 7.65mm vz.61 introduction in 1961. Its [weapons handbook](https://www.army.cz/assets/files/9334/zbrane_definit.pdf), PDFpages 21–24, explicitly lists 7.65×17Browning and 10/20-round options.

The [Ministry’s A-report1/2016](https://www.army.cz/assets/multimedia-a-knihovna/casopisy/a-report/ar1_2016.pdf), PDFpage 15/printed 28–29 spread, distinguishes the original 7.65mm vz.61 from a separate small-production CZ Scorpion9×19 marketed in 2003. Do not use that date/cartridge combination for the existing `skorpion` record and do not confuse either with EVO3.

The contemporary [PYa exporter sheet](https://roe.ru/pdfs/pdf_1053.pdf) lists an 18-round magazine, while the current active entry uses 17. This contemporary table does not resolve the original 2003 magazine. Preserve the current feed value for this bounded task and record that exact early-capacity claim as unresolved; do not silently restat it from a contemporary brochure. Several generic mechanism sentences in that brochure appear inconsistent with PYa and are not used as technical evidence here.

## Eight distinct civilian roles

All eight proposed IDs/names are absent from the existing 24. The following are design suggestions, not a claim that specific historical people had these kits. Skill order is survival/combat/social/medical/scouting/negotiation.

| ID | Suggested occupation | Distinct focus | Skill vector/total | Cash | Modest kit |
|---|---|---|---|---:|---|
| `railway-porter` | Former railway porter | Baggage handling and rail-yard observation, distinct from driving, mechanics and warehouse stock work. | 5/1/3/2/4/3 / 18 | 420 | `rope`, `cloth`, `map` |
| `bakery-worker` | Former bakery worker | Household-scale food preparation and neighborhood exchange, distinct from rural farming and market transport. | 4/1/4/2/2/4 / 17 | 380 | `bread`, `rye`, `pot` |
| `postal-runner` | Former postal runner | Delivery routes and civilian correspondence, distinct from the displaced teacher and military checkpoint clerk. | 3/1/5/2/5/3 / 19 | 340 | `letter`, `map`, `torch` |
| `river-worker` | Former river worker | Riverbank labor and crossing familiarity, distinct from shepherding, hunting and mountain guiding. | 5/2/2/2/4/2 / 17 | 280 | `rope`, `pot`, `tea` |
| `shopkeeper` | Former neighborhood shopkeeper | Fixed-store retail and household supply contacts, distinct from market transporter logistics. | 3/1/5/2/2/5 / 18 | 660 | `soap`, `cloth`, `tea` |
| `backroom-runner` | Former wholesale errand runner | Delivery of orders between private storerooms and counters, distinct from warehouse labor and public market transport. | 3/2/4/2/4/4 / 19 | 320 | `map`, `cloth`, `torch` |
| `supplyroom-clerk` | Former civilian supply-room clerk | Counts, forms and receipts, distinct from physical warehouse labor and checkpoint processing. | 3/1/4/2/3/5 / 18 | 460 | `gauze`, `cloth`, `torch` |
| `forestry-warden` | Former forestry warden | Woodland stewardship and foot patrol work, distinct from the hunting occupation’s firearm emphasis. | 5/2/2/2/5/2 / 18 | 300 | `axe`, `compass`, `rope` |

- **Former railway porter:** Physical endurance and station familiarity; weak combat and no train or vehicle.
- **Former bakery worker:** Modest prepared food; no firearm, weak scouting and ordinary medical skills.
- **Former postal runner:** People and street observation; little combat training or capital.
- **Former river worker:** Endurance and basic boiling/camping kit; no boat, transport grant or new river mechanic promised.
- **Former neighborhood shopkeeper:** Retail negotiation and savings; weak combat and route observation; no shop income or merchandise refill.
- **Former wholesale errand runner:** Private introduction familiarity; little capital, no guaranteed dealer access and no assumed criminal or faction affiliation.
- **Former civilian supply-room clerk:** Practical negotiation and inventory familiarity; no military quartermaster authority, free rare stock or firearm.
- **Former forestry warden:** Observation and ordinary woodland tools; no automatic police weapon, faction standing or service history.

Shopkeeper must emphasize fixed-store retail rather than copy `market-trader`. Supply-room clerk must emphasize forms/counts rather than copy `warehouse`. Postal runner is civilian correspondence rather than military paperwork; forestry warden carries woodland tools rather than copying the armed hunter. Backroom runner’s suggested display name is former wholesale errand runner, which states an actual civilian function without implying a criminal or faction identity.

## Balance and integration constraints

- Preserve all global rarities and global `startEligible:false` flags. Introduce only the requested scoped, year-gated exceptional starter path. TT-33 and Nagant do not become guaranteed low-tier equipment by changing their world rarity.
- A rare alternative replaces the ordinary firearm rather than adding a second one. Quantity 1, unloaded. Compatible cartridges stay separate and limited; do not bundle a filled extra magazine or broad free-ammunition collection.
- Keep rare-kit probabilities modest (for example at most 1–3% for eligible backgrounds) and document them as gameplay probabilities, not measured historical frequencies. Avoid civilian defaults that automatically confer specialist weapons.
- Persist one creation seed/selection. Preview, React rerender, going back through creation and final `fresh()` must resolve the identical kit. Chapter changes should invalidate an impossible2003 weapon in a 1999 preview.
- Current `Creator` does not receive `startYear`; `startingLoadout(profile)` has no date parameter; `fresh(profile,startYear)` calls it without a date. Both preview and final creation need the same year/seed inputs before date-dependent kits are added.
- Current `startingLoadout` trusts `bg.kit` without rarity/startEligible validation. Validate ordinary starter kits separately from the narrowly authorized rare exception rather than weakening catalog gates.
- The common starting-purchase whitelist omits `765x17`. If a rare Škorpion starter is selected, allow only its actual compatible loose ammunition, using the same cash and capacity checks. No broad historical-ammunition purchase unlock.
- Reuse the existing six skills, ordinary item records and narrative routes. Suggested totals 17–19 avoid dominating current specialists; no boat, vehicle, business income or new route mechanic is promised by a job label.

Machine-readable catalog audit, sources, role suggestions and constraints are in `starter-weapons-and-occupations.json`. Browser, implementation and localization validation remain the owner’s task.

The base loadout already supplies identity papers and matches. Suggestions avoid duplicate nonconsumable document sets; added food/medical quantities are intentional.
