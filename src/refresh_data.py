#!/usr/bin/env python3
"""
Wraps the .json data files into .js files that the app loads.

Why: browsers block fetch() of local .json files when you open index.html
directly (file:// CORS), so the app reads plain .js globals instead.
That means you can just double-click index.html — no server needed.

Edit the .json files, then run:   python3 refresh_data.py
"""
import json, os

os.chdir(os.path.dirname(os.path.abspath(__file__)))

MAP = {
    "data/cars.json": ("data/cars.js", "CARS_DATA"),
    "data/finance.json": ("data/finance.js", "FINANCE_DATA"),
    "data/upcoming.json": ("data/upcoming.js", "UPCOMING_DATA"),
}

for src, (dst, varname) in MAP.items():
    with open(src) as f:
        data = json.load(f)
    with open(dst, "w") as f:
        f.write(f"/* AUTO-GENERATED from {src} by refresh_data.py — edit the .json, not this file. */\n")
        f.write(f"window.{varname} = ")
        json.dump(data, f, indent=2)
        f.write(";\n")
    print(f"{src} -> {dst}  ({varname})")

print("Done. Reload index.html in your browser.")
