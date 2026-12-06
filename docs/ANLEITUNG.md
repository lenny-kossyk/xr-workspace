# XR Workspace – MuJoCo-Onboarding: Setup in 5 Minuten

Eine WebXR-Tour mit 18 Kapiteln. Die Physik ist echtes MuJoCo 4.1 als WebAssembly, die Sprachausgabe deutsch (ca. 20 Minuten). Im Kapitel zum SO-101 kannst du den Arm per Hand steuern.

## Weg A: GitHub Pages (empfohlen, ohne Kabel, ohne Developer Mode)

Die Seite liegt im Repo `lenny-kossyk/xr-workspace` im Ordner `docs/`.

1. Auf github.com im Repo **Settings → Pages** öffnen und bei *Source* „Deploy from a branch“ wählen. Dann Branch `main` und Ordner **`/docs`** einstellen und *Save* drücken. Das ist nur einmal nötig.
2. Nach etwa 1 Minute ist die Seite unter `https://lenny-kossyk.github.io/xr-workspace/` erreichbar.
3. Auf der **Quest** diese Adresse im Browser öffnen und **„VR starten“** oder **„Passthrough“** wählen. Das alte Lesezeichen auf `mujoco-xr` durch das neue ersetzen.

## Weg B: lokal per USB (falls A nicht klappt)

Dafür brauchst du den Developer Mode auf der Quest, ein USB-Kabel, `adb` und Python am PC.

```bat
cd xr-workspace\docs
adb reverse tcp:8000 tcp:8000
python -m http.server 8000
```

Danach im Quest-Browser `http://localhost:8000` öffnen. WebXR funktioniert dort, weil `localhost` als sichere Adresse gilt. Die Datei `START_LOKAL.bat` erledigt beides auf einmal.

**Nur am PC anschauen:** `python -m http.server 8000` ausführen, dann `http://localhost:8000` öffnen und „Im Browser“ wählen. Direkt per Doppelklick auf `index.html` geht es nicht, weil der Browser die WASM-Datei nur über einen Server lädt.

## Bedienung

| Aktion | Controller |
|---|---|
| Button drücken | zeigen + Trigger |
| Kapitel zurück/weiter | Stick links/rechts |
| Erklärung an/aus | A (bzw. X) |
| Kapitelmenü | B (bzw. Y) |
| Tafel/Sockel verschieben | Strahl auf den Griff unter dem Objekt, Trigger halten und ziehen; dabei Stick hoch/runter = näher/weiter, links/rechts = kleiner/größer. Oder mit der Grip-Taste den Griff direkt packen |
| Platzierung umschalten | Knopf neben dem Griff: **Raum** (bleibt stehen), **Mitlaufen** (folgt dir verzögert), **Körper** (klebt an dir) |
| Layout | Wird automatisch gemerkt. Dock: **Hierher** holt dein Layout vor dich, **Standard** setzt es zurück |
| Objekte greifen (Sandbox) | Grip in der Nähe, oder Strahl + Trigger halten |
| SO-101 steuern | „Selbst steuern“ antippen, Grip halten und die Hand bewegen; Trigger = Greifer zu, Stick links/rechts = Handgelenk drehen |

„Hierher holen“ setzt dein gespeichertes Layout vor dich, auch im Sitzen. Wo die Quest es unterstützt, bleiben Objekte im Modus „Raum“ über WebXR-Anker auch beim nächsten Start an derselben Stelle im Zimmer. Die Tour merkt sich das letzte Kapitel. Hand-Tracking funktioniert für Buttons (Pinch = Klick). Für den SO-101 brauchst du die Controller.

## Kapitel

1 Willkommen · 2 Was ist MuJoCo · 3 MJCF · 4 mjModel & mjData · 5 Kinematischer Baum · 6 Gelenktypen · 7 Bewegungsgleichung · 8 Geoms & Kollision · 9 Weiches Kontaktmodell · 10 Aktuatoren · 11 Sensoren · 12 mj_step-Pipeline · 13 Python in der Praxis · 14 Ökosystem · 15 SO-101 (IK-Demo + Teleop) · 16 Sandbox · 17 Quiz · 18 Nächste Schritte

## Technik

- Physik: `@mujoco/mujoco` 4.1.0 (offizielle WASM-Bindings von DeepMind), Rendering mit Three.js 0.187, WebXR
- SO-101-Modell: MuJoCo Menagerie `robotstudio_so101` (Apache-2.0). Die Meshes sind für die Brille vereinfacht, ein Würfel und eine Ablage sind ergänzt.
- Sprachausgabe: Piper TTS, Stimme „Thorsten“ (offline erzeugt)
