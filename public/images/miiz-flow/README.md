# MiiZ flow screenshots

Every step in `src/data/miiz-flow.ts` has a screenshot slot. Export from Figma as PNG, JPG, or WebP, using the step ID as the filename. For example:

- `vm-empty.png` — VM Stores empty
- `room-scan.png` — room scanner
- `capture-preview.png` — RS Photo Preview
- `review-photo.png` — VM reviewing Front Display Left
- `retakes-ready.png` — RS submitting three replacement photos

The page discovers these files at build time; no code change is needed to fill an existing slot. Keep the complete screen aspect ratio. The website fits screenshots without cropping.

## Add screens visually

Open `/work/miiz/?editFlow=1#miiz-user-flow`. Select a step, then **Add / replace screen**. Local previews persist in this browser (IndexedDB); they do not change website files or publish anything. Normal visitors do not see the editor or browser-only screenshots.

Use **Export screen pack** to save a backup. **Import screen pack** restores it into an editor browser. To install the exported screens into this website:

```
node scripts/import-miiz-screens.mjs /path/to/miiz-flow-screens.json --dry-run
node scripts/import-miiz-screens.mjs /path/to/miiz-flow-screens.json
npm run build
```

The installer only accepts known step IDs and PNG/JPG/WebP data. Replacing a screen does not affect other slots. `Remove local preview` removes the browser override and shows the installed screen, if one exists.

## Flow conventions

- 9 displays at Seminyak Store; Miranda (VM) and Anne (RS).
- First review: 6 approved; changes requested for Front Display Left, Floor Display, Wall Display 1.
- Re-submit only those 3; final outcome is 9 approved.
- Comments/markup and thumbnail previews are branches, never mandatory preview steps.
- Finish returns from camera to Display Photos. Submit happens on the summary.
- VM decisions remain drafts until all pending photos are reviewed and the batch is submitted.
- Dashed action buttons describe walkthrough transitions (repetition/role handoffs), not literal app UI buttons.
- Screens without a Figma source are marked Proposed screen. They complete the happy path and are not presented as existing designs.
- The Figma source screen may still show older wording. Use the current flow notes when replacing it.
- Splash screens and optional states are under Other screens and optional actions.
- No daily cadence is assumed.
