// Renders the DMG window background from its SVG source:
//   src-tauri/dmg/background.svg -> background.png (1x), background@2x.png (2x) and background.tiff (both, for Retina)
//
//   swift scripts/dmg/render-background.swift
//
// AppKit draws the SVG (fonts come from this Mac, so render on macOS with Hiragino Sans installed).
// The 2x file is marked 144 dpi so Finder and tiffutil treat it as the Retina version of the 1x file.
import AppKit

let dir = URL(fileURLWithPath: #filePath).deletingLastPathComponent().appendingPathComponent("../../src-tauri/dmg").standardized
guard let svg = NSImage(contentsOf: dir.appendingPathComponent("background.svg")) else {
    FileHandle.standardError.write("cannot read \(dir.path)/background.svg\n".data(using: .utf8)!)
    exit(1)
}
let size = svg.size
var pngs: [String] = []
for (scale, suffix) in [(1, ""), (2, "@2x")] {
    let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(size.width) * scale,
                               pixelsHigh: Int(size.height) * scale, bitsPerSample: 8, samplesPerPixel: 4,
                               hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
                               bytesPerRow: 0, bitsPerPixel: 0)!
    rep.size = size  // points, so the 2x file gets 144 dpi
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
    svg.draw(in: NSRect(origin: .zero, size: size))
    NSGraphicsContext.restoreGraphicsState()
    let out = dir.appendingPathComponent("background\(suffix).png")
    try rep.representation(using: .png, properties: [:])!.write(to: out)
    pngs.append(out.path)
    print(out.path, rep.pixelsWide, "x", rep.pixelsHigh)
}
// One multi-resolution TIFF, so a single "background" path (what Tauri's bundle.macOS.dmg takes) is sharp on Retina.
let tiff = dir.appendingPathComponent("background.tiff").path
let tiffutil = Process()
tiffutil.executableURL = URL(fileURLWithPath: "/usr/bin/tiffutil")
tiffutil.arguments = ["-cathidpicheck"] + pngs + ["-out", tiff]
try tiffutil.run()
tiffutil.waitUntilExit()
guard tiffutil.terminationStatus == 0 else { exit(1) }
print(tiff)
