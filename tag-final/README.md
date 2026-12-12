# TAG! Full Project Presentation

Open `index.html` or the deck at `/tag-final/`. The 23-slide deck uses the TAG! concept deck's 16:9 styles, animated cover, keyboard navigation and playback controller.

- Use the arrow keys or Page Up and Page Down to navigate. Home and End jump to the first and last slide.
- The cover animation loops on its own. Use Replay or Space to control the cover and stroke demonstration. F toggles fullscreen.

Edit the slide order, implementation topics, and prototype images in `content.js`. The imported concept slides, lettering interaction, and stroke animation use the original source and assets in `../vr-graffiti/`. Use a deck-relative `src` and an `alt` description for each prototype image. Screenshots keep their proportions and are framed to emphasize the relevant interface or exercise.

Run `node scripts/export_tag_final.cjs` with Playwright on `NODE_PATH` to verify navigation and regenerate the PDF, archive thumbnails, and self-contained offline HTML. Then run `python scripts/build_archive.py` to refresh archive metadata.
