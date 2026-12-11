# dmgbuild settings for the Jot DMG, used by scripts/make-dmg.sh (https://dmgbuild.readthedocs.io).
#
# The layout (background, window size and position, icon positions) is read from bundle.macOS.dmg in
# src-tauri/tauri.conf.json, so `tauri build` and this script produce the same window.
#
# Why not Tauri's own DMG on CI: Tauri lays out the window by scripting Finder, and when CI=true it skips that
# step (--skip-jenkins), so release DMGs came out without the background or icon positions. dmgbuild writes
# Finder's .DS_Store directly, which works the same on a headless runner and on a desktop Mac.
import json
import os.path

app = defines["app"]  # path to Jot.app
root = defines["root"]  # repository root
app_name = os.path.basename(app)

with open(os.path.join(root, "src-tauri/tauri.conf.json"), encoding="utf-8") as f:
    dmg = json.load(f)["bundle"]["macOS"]["dmg"]

format = "ULFO"  # LZFSE-compressed, read-only (macOS 10.11+)
filesystem = "HFS+"
files = [app]
symlinks = {"Applications": "/Applications"}
hide_extensions = [app_name]
icon = os.path.join(root, "src-tauri/icons/icon.icns")  # volume icon

# A multi-resolution TIFF (1x + 2x), rendered by scripts/dmg/render-background.swift.
background = os.path.join(root, "src-tauri", dmg["background"])
window_rect = (
    (dmg["windowPosition"]["x"], dmg["windowPosition"]["y"]),
    (dmg["windowSize"]["width"], dmg["windowSize"]["height"]),
)
default_view = "icon-view"
show_status_bar = False
show_tab_view = False
show_toolbar = False
show_pathbar = False
show_sidebar = False
show_icon_preview = False
include_icon_view_settings = True
include_list_view_settings = False
arrange_by = None
icon_size = 128
text_size = 13
icon_locations = {
    app_name: (dmg["appPosition"]["x"], dmg["appPosition"]["y"]),
    "Applications": (dmg["applicationFolderPosition"]["x"], dmg["applicationFolderPosition"]["y"]),
}
