<p align="center"><img src="docs/banner.svg" alt="Ares Atlas — Mars, mapped. Now hear it." width="100%"></p>

# Ares Atlas 1.1.0 — Sounds of Mars 🔴🔊

**Mars, mapped. Now hear it.** Offline Mars atlas for Android phones, tablets and Android TV — real NASA orbital imagery plus **12 real NASA Mars surface recordings**, everything bundled, zero network needed.

![Release](https://img.shields.io/badge/release-v1.1.0-C1613B) ![Platform](https://img.shields.io/badge/Android-8.0%2B-35D3E8) ![Offline](https://img.shields.io/badge/offline-100%25-14100E) ![Audio](https://img.shields.io/badge/NASA_audio-12_clips-E8A87C)

⬇️ **[Download AresAtlas-1.1.0.apk](https://github.com/Superdrizzle/ares-atlas/releases)** · 📸 [Instagram](https://www.instagram.com/atlas.orbital.scanning/) · 𝕏 [@Atlasorbitalsc](https://x.com/Atlasorbitalsc) · [Facebook](https://www.facebook.com/profile.php?id=61598237638947)

## 🎬 Demo — hear Mars



https://github.com/user-attachments/assets/dbf6e5c6-5e52-4991-abf3-3f5abccb4fe1



An offline-first Mars atlas for Android phones, tablets and Android TV. Built by [Ares Atlas](https://example.invalid) with real NASA orbital imagery and **real NASA Mars surface audio**.

## Deliverable

- [`AresAtlas-1.1.0.apk`](https://github.com/Superdrizzle/ares-atlas/releases/download/v1.1.0/AresAtlas-1.1.0.apk) — signed release APK (~59 MB, universal, minSdk 26 / Android 8.0+, targetSdk 35). Published on the GitHub Releases page.
- Package: `com.aresatlas.app` · versionName `1.1.0` · versionCode `2`.
- **New**: 12 real NASA Mars surface audio clips bundled offline (~4.5 MB total).

## Audio Feature (v1.1.0)

### Real Mars Recordings

All audio clips are genuine NASA field recordings from Mars surface missions, processed to consistent playback levels and bundled for offline use:

#### Perseverance Rover (7 clips)
| # | Clip ID | Instrument | Date (Sol) | Duration | Description |
|---|---------|------------|------------|----------|-------------|
| 1 | wind-sol1 | EDL microphone | Sol 1 · Feb 19, 2021 | 20.0 s | Landing wind and rover systems |
| 2 | wind-sol4 | EDL microphone | Sol 4 · Feb 22, 2021 | 40.0 s | Early surface wind activity |
| 3 | laser-sol12 | SuperCam mic | Sol 12 · Mar 2, 2021 | 10.8 s | First acoustic laser zap recording |
| 4 | drive-sol16 | Chassis microphone | Sol 16 · Mar 7, 2021 | 85.0 s | Rover driving over rocky terrain |
| 5 | ingenuity | SuperCam mic | Sol 69 · Apr 30, 2021 | 90.0 s | Helicopter flight 4 (blade hum isolated) |
| 6 | dust-devil | SuperCam mic | Sol 70 · Apr 30, 2021 | 18.6 s | Dust devil passing overhead |
| 7 | mic-sol2 | SuperCam microphone | Sol 2 · Feb 20, 2021 | 17.8 s | Filtered rover sounds (wind reduced) |

#### InSight Lander (5 clips)
| # | Clip ID | Instrument | Date (Sol) | Duration | Description |
|---|---------|------------|------------|----------|-------------|
| 8 | quake-sol173 | SEIS | Sol 173 | 46.5 s | Local marsquake event |
| 9 | quake-sol235 | SEIS | Sol 235 | 15.5 s | Distant marsquake detection |
| 10 | dinks-donks | Lander systems | Sol 71 | 40.0 s | Deployable antenna mechanism sounds |
| 11 | insight-wind | Wind sensor | Sol 98 | 20.0 s | Persistent wind noise on lander |
| 12 | insight-arm | Robotic arm | Sol 98 | 48.0 s | Arm deployment and operation |

### Audio Panel

- **Docked player** at top-right, mutually exclusive with layers/search/about panels
- **Now-playing display** with waveform visualization and time counter
- **Playlist** that auto-advances on clip end; last clip stops and resets
- **Place integration**: Perseverance and InSight cards show "Hear …" listen row that opens the panel and plays that place's clips

### Playback Controls

- **Play/Pause**: Tap play button or wave visualization
- **Seek**: Drag waveform or use time counter
- **Auto-advance**: Playlist progresses to next clip on completion

## What's Inside

### Imagery (v1.0.0 features retained)

- **Global map (offline)** — NASA Viking Orbiter MDIM 2.1 color mosaic (21339×10670 source, ~232 m/px), repacked as 682 WebP tiles across zoom folders 1–5, ~1.3 km/px at the native max zoom.
- **Jezero Crater detail (offline)** — NASA/JPL-Caltech/University of Arizona HiRISE SOC 006 orthomosaic (25 cm/px source) via NASA Mars Trek, zoom levels 11–15 over the crater and landing site (1.3 m/px at z14, extra detail over the landing ellipse at z15), plus a JPL CTX context mosaic around the crater so there are no abrupt edges.
- **15 curated sites** — Perseverance, Curiosity, InSight, Opportunity, Spirit, Viking 1, Viking 2, Phoenix, Jezero Crater, Olympus Mons, Valles Marineris, Hellas Planitia, Tharsis Montes, Elysium Mons, Planum Boreum.
- **Map UX** — smooth pan/zoom (mouse wheel, pinch, on-screen controls), pointer + keyboard + mouse, place cards with facts and description, fly-to animations, Mars-calibrated metric scale bar (Mars radius 3,389.5 km), live coordinate readout, search with category chips (`All` / `Missions` / `Landmarks`), keyboard navigation (`/` to search, arrows, Enter, Esc), and share via the Android share sheet.

### Layers Panel

- Surface styles (Natural / Vivid / Mono scan), HiRISE Jezero toggle, mission & landmark pins toggle, all persisted in `localStorage`.

### About & Sources

- Attribution modal reachable from the layers panel or NASA attribution strip
- Android TV banner and adaptive launcher icon
- **Audio credits**: [NASA](https://www.nasa.gov), [JPL-Caltech](https://www.jpl.nasa.gov), [LANL](https://www.lanl.gov), [CNES](https://www.cnes.fr), [CNRS](https://www.cnrs.fr), [ISAE-Supaéro](https://www.supaero.fr), [InSight SEIS partners](https://insight.jpl.nasa.gov/science/seis/)

- **Imagery**: NASA public domain (Viking, HiRISE, CTX)
- **Audio**: NASA field recordings (public domain)

### No Network Permission

Every tile, script, style, image, and audio clip is bundled in the APK. The app works completely offline.

## Controls

| Action | Input |
| --- | --- |
| Pan / zoom | Drag, scroll wheel, pinch, or +/- buttons |
| Search | Click the search pill or press `/` |
| Open a place | Tap a pin or pick a search result |
| Return to Jezero | Tap the Ares Atlas logo |
| Recenter on Perseverance | Tap the crosshair button |
| Layers / styles | Tap the stacked-layers button (top right) |
| Audio | Tap the audio button (top right) |
| Back | Android Back closes the topmost open sheet/card first, then exits |

## Build from Source

```bash
./gradlew :app:assembleRelease --offline   # or omit --offline
# APK: app/build/outputs/apk/release/app-release.apk
```

**Requirements**: JDK 17, Android SDK platform 35 and build-tools 35.0.0 (create a local `local.properties` with `sdk.dir` pointing to your Android SDK), Gradle 8.9 wrapper (bundled), AGP 8.7.3. Signing is read from a local `keystore.properties` + keystore file, which are not included in this repository.

**Project layout**:

```
app/src/main/
  AndroidManifest.xml
  java/com/aresatlas/app/MainActivity.java   # platform Activity hosting a full-screen WebView
  assets/
    index.html                # app shell + modals/panels
    css/app.css               # responsive dark "basalt glass" theme
    js/places.js              # icons + 15-site dataset
    js/audio.js               # Mars audio metadata + waveform peaks (generated)
    js/app.js                 # Leaflet controller, search, layers, place card, audio, bridge
    vendor/leaflet.js|css     # Leaflet 1.9.4 (BSD-2-Clause)
    tiles/global/{1..5}/…     # Viking MDIM 2.1 WebP tiles (512 px)
    tiles/jezero/{11..15}/…   # HiRISE orthomosaic WebP tiles (256 px)
    tiles/jezero_context/{8..11}/…  # CTX context WebP tiles
    img/…                     # hero art, style swatches, launcher art
    sounds/                   # 12 MP3 audio clips (stored, uncompressed)
scripts/                      # tile build/fetch scripts (not packaged)
  build_sounds.py            # Audio encoder + waveform generator (regenerates js/audio.js)
```

Release APKs are built into `dist/` locally and published on the [GitHub Releases](https://github.com/Superdrizzle/ares-atlas/releases) page.

## Verification

Tested on the connected Android 9 device (1920×1080 @ 320 dpi, Android System WebView 138):

### Imagery Tests
- `apksigner verify` passes (APK Signature Scheme v2, signed with the project's release keystore, which is kept private).
- Fresh install, cold launch, loader dismissal, offline tile loading at Jezero (z14/15) and global views (Olympus Mons, Opportunity).
- Search for "rover" and "olympus", Enter-to-select, fly-to, place card, center, layers panel, style switching, about modal, home reset.
- Device-level input: tapping the Perseverance button opens the card; Back closes the card first and exits on the second press.
- No `AresAtlas` console errors in logcat.

### Audio Tests
- **Panel open**: Tap audio button opens panel, panel closes when opening search/layers/about/home or pressing Back/Esc.
- **Play/Pause**: Play button advances playback, pause button or document hidden state pauses audio.
- **Seek**: Dragging waveform or time counter seeks to new position; resume works after pause.
- **Auto-advance**: Playlist progresses to next clip on completion; last clip stops and resets progress to 0:00.
- **Place integration**: Perseverance card "Hear Perseverance" row opens panel and plays index 0; InSight search results "Hear InSight" row plays index 7 and scrolls list.
- **Visibility**: Audio pauses when device screen sleeps; resumes when woken.

### CDP Verification
- 12 `.ap-item` entries in audio playlist
- `window.aresAudioState()` returns `{index,id,playing,currentTime,duration,readyState,paused,error}`
- Real device tap tests verified: panel open, play advances time, waveform updates, pause holds state, seek works, close pauses and clears state
- Perseverance card CDP: row title "Hear Perseverance", sub "7 recordings · wind, lasers & helicopter", click opens panel and plays index 0, CTA switches "Playing" → "Listen" after close
- InSight search: "Hear InSight", sub "5 recordings · marsquakes, wind & lander", click plays index 7, scrolls list, CTA switches

### Known Behavior
- Document visibility state (`hidden`) pauses audio via `visibilitychange` listener
- Home key pauses audio before app resume (Android activity transition)
- Audio panel uses `setMediaPlaybackRequiresUserGesture(false)` for reliable local playback

## Audio Processing Pipeline

```bash
# Download NASA source WAV files
wget -q https://www.nasa.gov/sounds-from-beyond/... -O /tmp/marsaudio2/

# Build: encode WAV → MP3 (mono, 44.1 kHz, 80 kbps), apply gain balancing, generate waveform peaks
FFMPEG=/path/to/ffmpeg SRC_DIR=/tmp/marsaudio2 python3 scripts/build_sounds.py

# Output:
# - 12 MP3 clips in app/src/main/assets/sounds/
# - audio.js with metadata (id, name, duration, rms, peak, gain, instrument, when) and 72-bar waveform peaks
```

### Gain Balancing
- RMS target: **-20 dBFS** (consistent loudness across clips)
- Peak limit: **-2 dBFS** (leaves headroom for MP3 decoding overshoot)
- Applied via FFmpeg `volumed` filter with dynamic gain calculation

### Waveform Generation
- 72-bar peak extraction from waveform data
- Used for visual playback progress and seek interaction

## Notes & Limitations

- Imagery is repacked at modest resolutions to fit offline APK; the global mosaic saturates at zoom folder 5 (~1.3 km/px) and Jezero detail at zoom 15, so zooming beyond those levels upscales rather than revealing new detail.
- Surface styles apply CSS filters to tiles; they are rendering presets, not different spectral data.
- Coordinates are stored in −180…180° for the map; place-card fact text keeps the conventional 0…360°E Gazetteer longitudes for some sites (e.g. Olympus Mons 226.20°E = 133.80°W).
- Share uses the system share sheet via `Android.share`; on devices with no share targets a toast is shown.
- Not intended for real navigation. Imagery and audio are public domain (NASA/JPL-Caltech/USGS/University of Arizona/ISAE-Supaéro/LANL/CNRS); Leaflet © Volodymyr Agafonkin, BSD-2-Clause.

## Changelog

### 1.1.0 (December 2026)
- **New**: Sounds of Mars feature with 12 real NASA surface audio clips
- **New**: Audio panel (dock player) with now-playing display, waveform, playlist, and place integration
- **New**: "Hear …" listen rows on Perseverance and InSight place cards
- **Updated**: Version bumped to 1.1.0 (versionCode 2)
- **Updated**: APK size ~59 MB (includes audio assets ~4.5 MB)
- **Updated**: README with audio feature documentation and credits

### 1.0.0
- Initial release with offline global and Jezero imagery, 15 curated sites, layers panel, search, place cards, about modal

---

**Built by**: Ares Atlas Team  
**Data sources**: NASA, JPL-Caltech, USGS, University of Arizona, LANL, CNES, CNRS, InSight SEIS partners  
**License**: Imagery and audio public domain; Leaflet BSD-2-Clause

---

## ☕ Support

If this project helped you, support future releases: **[buymeacoffee.com/Superdrizzle](https://buymeacoffee.com/Superdrizzle)**

<p align="center"><a href="https://buymeacoffee.com/Superdrizzle"><img src="docs/bmc-qr.svg" alt="Buy Me a Coffee QR code" width="180"></a></p>
