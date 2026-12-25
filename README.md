# DanMachi Companion 1.0

A panel for SillyTavern that follows the DanMachi Living World card. It reads the WORLD STATE header that the card already writes. It never calls a model, adds nothing to the prompt, costs no tokens and works offline.

## New in 1.1.0: SillyTavern and Lumiverse, and a real window

- **One folder for both apps.** The same GitHub repository installs in SillyTavern and in Lumiverse.
- **It behaves like a window.** Drag it by its top, pull any edge or corner to resize it. Double-click the top to put it back. It remembers its place and size. Maps and picture windows do the same on a wide screen.

**Lumiverse:** Extensions → Install from Source → paste the link of your repository. It needs no permissions.
**SillyTavern:** Extensions → Install extension → paste the same link.

The files must lie at the top of the repository: `spindle.json` and `manifest.json` have to be visible on its first page, not inside a folder. If Lumiverse says "No spindle.json found", that is the reason.

## Install

1. Close SillyTavern.
2. Unzip, then put the folder `DanMachi-Companion` into `SillyTavern/data/default-user/extensions/`.
3. Start SillyTavern and open a chat with the DanMachi card. The panel is at the top right.

If you closed the panel, open it from the wand menu next to the message box: **DanMachi Companion**. **DanMachi map** in the same menu opens the big map.

## What it shows

- **You:** Level, HP, Mind, your five abilities with grade and number, injuries and gear.
- **Excelia:** how close you are to the next Level. The bar fills to 80% as your best ability climbs to D 500, the lowest grade that allows a Level up. The last part needs a great feat. The white line marks that point.
- **Party:** Level, HP and Mind of everyone who came along.
- **Place:** a picture of where you are, by day or at night.
- **Small map:** the Dungeon with Babel on top and a marker on your floor, or Orario with a marker on your street or building. Click it to enlarge. Zoom with the wheel, the buttons or two fingers, drag to move, and click any pin to see that place. The cross or Escape shrinks it again.
- **This floor:** what it looks like, its monsters, who can stand there and what to remember.
- **People:** a portrait for the current arc. Click a face for every look, the outfits arc by arc, and magic and Skills. Ones from later volumes stay hidden until you get there.
- **Scene strip:** a small bar above each reply. Click it to look back at that moment.

## Good to know

- Use it with **DanMachi Living World V4.0 or V3.3**, which write the Vitals line. In an older chat HP and Mind are worked out from the injury tags, and Excelia appears after the first new reply that has the line.
- Drag the panel by its top edge. The minus folds it into a small bar.
- If a place is recognised wrongly, open the gear and pick the right one. It is remembered.
- The two arrows on a character page change the picture and pin your choice for that chat.
- Characters who were never drawn show their initial.
- Please keep the picture folder to yourself. Sources are in CREDITS.md.
