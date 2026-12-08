# TAG! Final Presentation

Open `index.html` or the deck at `/tag-final/`. The eight slides use the TAG! concept deck's 16:9 styles, animated cover, keyboard navigation and playback controller.

- Use the arrow keys or Page Up and Page Down to navigate. Home and End jump to the first and last slide.
- On the cover, use Replay, Space or the timeline to control the animation. F toggles fullscreen.

Edit the topics and image slots in `content.js`. Each slot has a `label` until an image is available. Add a deck-relative `src` such as `assets/gear-bench.webp` and an `alt` description to display the image. Images fit inside their frames at their original aspect ratio. On slides with two images, the order of the image slots corresponds to the order of the topics.

Run `node scripts/export_tag_final.cjs` with Playwright on `NODE_PATH` to verify navigation and regenerate the PDF, archive thumbnails, and self-contained offline HTML. Then run `python scripts/build_archive.py` to refresh archive metadata.
