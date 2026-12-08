# Portfolio

## Godot web export

The homepage reserves a 16:9 viewport for *The Forgotten Passage*.

1. Export the game as **Web** from Godot 4.3 or later, with **Thread Support** disabled. Save the entry point as `game/index.html`, relative to the repository root.
2. Keep all companion files Godot generates (including the JavaScript, WebAssembly, and PCK files) together in `game/` with their original names. Deploy them together and verify that `/game/index.html` loads directly.
3. Once the export is available, insert this iframe inside `.game-viewport` in the homepage's `#mini-game` section. The existing CSS sizes the frame to fill the viewport.

   ```html
   <iframe
     src="/game/index.html"
     title="The Forgotten Passage"
     allow="autoplay; fullscreen"
     loading="lazy"
   ></iframe>
   ```

4. Test keyboard focus into and out of the game, fullscreen, and fit on desktop and mobile.

See the [Godot Web export documentation](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html).
