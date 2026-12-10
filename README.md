# Portfolio

## The Forgotten Passage

The homepage embeds the Godot Web build at `/game/index.html`.

To update it, make a copy of the Godot project for export and remove the Godot MCP add-on and its autoload from that copy. Export with the matching Godot Web template and **Thread Support** disabled. Save the entry point as `game/index.html` and keep the generated JavaScript, WebAssembly, PCK, and other companion files together in `game/` with their original names.

When refreshing `game/index.html`, keep its touch-controls markup and the links to `touch-controls.css` and `touch-controls.js` from the checked-in page. Set the Godot export’s **Canvas Resize Policy** to **None**. The script sizes the canvas around the separate touch-control bar. Keep `focusCanvas` set to `false` so the embedded game waits for player input before taking focus.

Test the export through an HTTP server before pushing. Verify the game loads in the homepage iframe and responds to keyboard and touch input.

See the [Godot Web export documentation](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html) and [Godot Engine notices](game/GODOT-COPYRIGHT.txt).
