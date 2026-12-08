# Portfolio

## The Forgotten Passage

The homepage embeds the Godot Web build at `/game/index.html`.

To update it, make a copy of the Godot project for export and remove the Godot MCP add-on and its autoload from that copy. Export with the matching Godot Web template and **Thread Support** disabled. Save the entry point as `game/index.html` and keep the generated JavaScript, WebAssembly, PCK, and other companion files together in `game/` with their original names.

Test the export through an HTTP server before pushing. Verify the game loads in the homepage iframe and responds to keyboard input.

See the [Godot Web export documentation](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html) and [Godot Engine notices](game/GODOT-COPYRIGHT.txt).
