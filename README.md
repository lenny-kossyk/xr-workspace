# XR Workspace

WebXR-Arbeitsraum für die **Meta Quest 3**, der direkt im Quest-Browser läuft. Es gibt nichts zu installieren und es läuft kein Store-Prozess.

Erster Inhalt ist eine **MuJoCo-Onboarding-Tour** mit 18 Kapiteln. Die Physik läuft als echtes MuJoCo 4.1 in WebAssembly, die Erklärungen sind deutsch vertont. Dazu kommt ein steuerbarer SO-101-Arm.

**Live:** https://lenny-kossyk.github.io/xr-workspace/

## Aufbau

```
src/            Quellcode (Three.js + @mujoco/mujoco)
  main.js         Einstieg: Szene, Eingabe, Kapitel-Logik
  workspace.js    Fenster-System: verschieben, skalieren, Modi Raum/Mitlaufen/Körper, Anker, Layout speichern
  panel.js        Canvas-Panels im Bauhaus-Stil (Buttons, Karten, Labels)
  mjscene.js      MuJoCo-Modell → Three.js-Meshes, Greifen per xfrc_applied
  scenes.js       Die Simulationsszenen der Kapitel
  ik.js           Inverse Kinematik (Damped Least Squares) für den SO-101
  content.js      Kapiteltexte, Code-Beispiele, Quiz
index.html      Startseite (wird nach docs/ kopiert)
docs/           Gebaute Seite = GitHub Pages (Branch main, Ordner /docs)
  models/so101/   SO-101 aus MuJoCo Menagerie (Apache-2.0, siehe LICENSE dort)
  audio/          Sprachausgabe (Piper TTS, Stimme Thorsten)
tools/          Testskripte (IK-Test in Node, TTS-Texte erzeugen)
```

## Entwickeln

```bash
npm install
npm run build     # bündelt src/ → docs/app.js
npm run serve     # http://localhost:8765
```

Die Bedienung in der Brille steht in [`docs/ANLEITUNG.md`](docs/ANLEITUNG.md).

## Ausblick

- Basis auf Metas [Immersive Web SDK](https://developers.meta.com/vr/develop/iwsdk/) umstellen, statt das Fenster-System selbst zu pflegen
- Weitere Räume: Modern-Robotics-Kurs (Kap. 8–11), Roadmap-Pyramide und ROS-2-Paketgraph für Georg
- Mac-Bildschirm als Panel (WebRTC), live von Claude befüllte Boards
