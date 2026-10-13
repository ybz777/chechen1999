# STRANDED: CHECHNYA 1999

The existing local survival RPG now includes interruptible immediate time advancement, 24 backgrounds, 20 player portraits, 18 illustrated traffic encounters, squad equipment management with real dragging, a right-side satellite travel panel, committed one-unit loot collection and scoped developer campaigns.

The active application is game/main.tsx. Legacy src/ content is preserved but is not an application dependency. The full implementation and actual verification results are in docs/BUILD-REPORT.md.

## Run locally

From C:\Users\aaron\OneDrive\Desktop\1999-1:

    npm install
    npm run dev -- --host 127.0.0.1 --port 3000

Open the Local URL printed by Vite. The existing user development server on port 3000 is retained.

## Verify

    npm test
    npm run typecheck
    npm run validate
    npm run build

The final suite has 119 passing tests. Validation covers all 335 distinct illustration hashes, every authored/legacy event image, NPC/player portraits, 18 traffic scenes, item associations and 16 locally bundled recordings. Raw results and screenshots are under docs/.

## Playing

Create a survivor through the five stages; the first stage has four subtabs. Debug Mode can be selected at the beginning and is saved only with its own marked campaign.

Activities jump immediately to the next eligible decision or completion. Decisions pause the clock. Use the explicit Continue button for the remaining wait, search, journey, rest or service. Cancel discards unfinished work without granting rewards. Clock speeds and +1d/+3d/+7d use the same interruption rules.

Choose the final travel destination in the right panel. The route includes intermediate stops. Selecting another observation location opens travel planning with that destination already selected.

Inventory and Squad use the same management interface. Drag items onto compatible slots, portraits, shared supplies or accessible storage/cargo. Click an item for quantity-aware transfer, equipment, reload, magazine fill, repair and use controls. Access to a base or vehicle requires being at its location.

Loot is available after complete enemy elimination. Take transfers one unit or individual weapon. Take All transfers whatever fits into the 40 kg shared capacity and leaves the remainder at its encounter. Earlier unclaimed battlefields remain saved.

Press Play audio to start the historical folk playlist and contextual ambience. Music, environment and effects volumes are separately controllable. All production audio is existing recorded material. Recording sources, creator credits, CC0/public-domain evidence and checksums are in docs/AUDIO-LICENSES.json and the Settings credits disclosure.

## Map configuration and setting

The default public NASA satellite provider needs network access. Modern imagery, approximate encounter areas and fictional local scenes are clearly labeled. Optional MapTiler configuration uses VITE_SATELLITE_PROVIDER=maptiler and VITE_MAPTILER_KEY in .env.local; see .env.example. Do not commit keys.

Events, player/NPC identities and artwork are fictional within a researched historical setting. Existing research, item provenance and period limits are in docs/CHECHNYA-RESEARCH.md and game/historical-registry.json.

Prior core/UI source and retired synthesized audio are preserved under docs/before-urgent. They are excluded from production assets.
