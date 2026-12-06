// Inhalte der MuJoCo-Onboarding-Tour. `say` ist der Sprechertext (für Piper TTS optimiert).
export const CHAPTERS = [
  {
    id: 'start', title: 'Willkommen in MuJoCo', sub: 'Kapitel 1 · Steuerung & Überblick',
    body: [
      'Vor dir läuft echte MuJoCo-Physik: die offizielle WebAssembly-Version 4.1, live hier auf der Brille.',
      '• Zeigen + Trigger: Buttons drücken, Objekte greifen',
      '• Stick links/rechts: Kapitel zurück/weiter',
      '• A: Erklärung abspielen/pausieren  · B: Kapitelmenü',
      '• Grip-Taste: Objekte in der Sandbox greifen',
      '• „Zentrieren“ setzt alles vor dich, sitzend oder stehend',
      'Die Tour hat 18 Kapitel, ungefähr 45 Minuten. Rechts siehst du immer den Code bzw. das XML zur Szene, darunter Live-Werte aus der Simulation.',
    ],
    code: { title: 'Was hier läuft', text:
`// im Browser der Quest:
import loadMujoco from '@mujoco/mujoco';
const mj = await loadMujoco();      // WASM
const m  = mj.MjModel.from_xml_string(xml);
const d  = new mj.MjData(m);
// pro Frame:
mj.mj_step(m, d);                   // Physik
// d.geom_xpos / d.geom_xmat -> Three.js` },
    scene: 'falling',
    say: `Hallo Lenny, willkommen zu deinem Mujoko Onboarding. Alles, was du vor dir siehst, ist keine Animation, sondern echte Mujoko Physik. Die offizielle Web Assembly Version der Engine läuft gerade direkt im Browser deiner Quest. Kurz zur Bedienung: Du zeigst mit dem Controller auf eine Tafel und drückst den Trigger, um Buttons zu betätigen. Mit dem Stick nach links oder rechts springst du ein Kapitel zurück oder weiter. Die Taste A startet oder pausiert die Erklärung, die Taste B öffnet das Kapitelmenü. Falls die Tafeln zu hoch oder zu weit weg sind, drück auf Zentrieren, dann wird alles vor dir neu ausgerichtet, egal ob du sitzt oder stehst. Die Tour hat achtzehn Kapitel. Wir starten bei der Frage, was Mujoko überhaupt ist, gehen dann durch Modelle, Gelenke, Kontakte, Aktuatoren und Sensoren, schauen uns an, was in einem einzigen Simulationsschritt passiert, und landen am Ende bei deinem eigenen Roboterarm, dem S O hunderteins, den du hier in V R per Hand steuern kannst. Auf der rechten Tafel steht immer der Code oder das X M L zur Szene, darunter siehst du Live Werte direkt aus der Simulation. Los geht's.`,
  },
  {
    id: 'what', title: 'Was ist MuJoCo?', sub: 'Kapitel 2 · Multi-Joint dynamics with Contact',
    body: [
      'MuJoCo ist eine Physik-Engine für Robotik, Biomechanik und Machine Learning. Sie ist auf genaue, schnelle Simulation von Gelenkketten mit Kontakten ausgelegt.',
      '• 2012 von Emo Todorov, Tom Erez und Yuval Tassa vorgestellt',
      '• 2021 von DeepMind übernommen, seit 2022 Open Source (Apache 2.0)',
      '• Kern in C, Python-Bindings, JS/WASM, C#/Unity',
      '• Aktuell: Version 4.1.0 (1. Dezember 2026)',
      'Was MuJoCo besonders macht: Es rechnet in generalisierten Koordinaten (Gelenkwinkel statt freier Körper) und löst Kontakte als konvexes Optimierungsproblem. Dadurch ist es stabil, schnell und für Regelung und RL berechenbar.',
    ],
    code: { title: 'Wo es eingesetzt wird', text:
`Robotik-Regelung     MPC, Trajektorienoptimierung
Reinforcement Learn. Gymnasium, Playground, mjlab
Biomechanik          MyoSuite, Muskelmodelle
Sim-to-Real          Policies fürs echte Gerät
Systemidentifikation Parameter aus Messdaten

Leitidee: "model-based control"
-> Physik so formulieren, dass Regler
   und Optimierer gut damit arbeiten.` },
    scene: 'chain',
    say: `Mujoko steht für Multi Joint Dynamics with Contact, also Dynamik von Mehrkörpersystemen mit Gelenken und Kontakten. Genau das siehst du vor dir: eine Kette aus Gliedern, verbunden durch Kugelgelenke, die schwingt und gegen Objekte stößt. Entwickelt wurde Mujoko von Emo Todorov und seinem Team, der Paper Titel aus dem Jahr zweitausendzwölf lautet: A physics engine for model based control. Das ist wichtig, denn Mujoko war von Anfang an nicht für Spiele gedacht, sondern für Regelung und Optimierung. Zweitausendeinundzwanzig hat Deep Mind die Engine übernommen und ein Jahr später komplett als Open Source unter Apache Lizenz veröffentlicht. Seitdem kommt etwa jeden Monat ein neues Release. Seit gestern ist Version vier Punkt eins draußen. Zwei Dinge unterscheiden Mujoko von typischen Game Engines. Erstens rechnet es in generalisierten Koordinaten. Ein Roboterarm wird also durch seine Gelenkwinkel beschrieben und nicht durch sechs Freiheitsgrade pro Glied, die man mit Zwangsbedingungen zusammenkleben muss. Dadurch driften Gelenke nicht auseinander. Zweitens werden Kontakte als konvexes Optimierungsproblem gelöst, mit weichen Kontakten. Das macht die Simulation stabil, glatt und differenzierbar genug, damit Regler und Reinforcement Learning gut damit arbeiten können.`,
  },
  {
    id: 'mjcf', title: 'MJCF: Das Modell als XML', sub: 'Kapitel 3 · Alles beginnt mit einer Datei',
    body: [
      'Ein MuJoCo-Modell beschreibst du in MJCF, einem XML-Format. Die Szene vor dir ist genau das XML rechts, Zeile für Zeile.',
      '• <worldbody>: die Wurzel, der feste Weltkörper',
      '• <body>: ein starrer Körper, verschachtelbar',
      '• <joint>: gibt einem Body Freiheitsgrade gegenüber seinem Eltern-Body',
      '• <geom>: Form für Kollision und Masse (und Optik)',
      '• <option>: Zeitschritt, Schwerkraft, Integrator, Solver',
      'Masse und Trägheit rechnet der Compiler automatisch aus den Geoms (Dichte 1000 kg/m³), wenn du kein <inertial> angibst. URDF kann MuJoCo ebenfalls laden und intern nach MJCF übersetzen.',
    ],
    code: { title: 'hallo.xml', text:
`<mujoco model="hallo">
  <option timestep="0.002" gravity="0 0 -9.81"/>
  <worldbody>
    <geom name="boden" type="plane" size=".5 .5 .01"/>
    <body name="pendel" pos="0 0 .45">
      <joint name="scharnier" type="hinge"
             axis="0 1 0" damping=".005"/>
      <geom type="capsule" fromto="0 0 0 .35 0 0"
            size=".015"/>
      <geom type="sphere" pos=".35 0 0" size=".05"/>
    </body>
    <body name="wuerfel" pos="-.12 0 .05">
      <freejoint/>
      <geom type="box" size=".05 .05 .05"/>
    </body>
  </worldbody>
</mujoco>` },
    scene: 'hallo',
    say: `Jedes Mujoko Modell beginnt als Datei im Format M J C F, das ist X M L. Die Szene vor dir ist exakt das X M L auf der rechten Tafel. Oben siehst du das Element option. Dort stehen globale Dinge wie der Zeitschritt, hier zwei Millisekunden, und die Schwerkraft. Darunter kommt der worldbody, die Wurzel jedes Modells. Er ist der feste Weltkörper und kann sich nicht bewegen. Darin liegt ein Geom vom Typ plane, das ist der Boden. Dann kommt ein body namens Pendel. Ein Body ist ein starrer Körper. Damit er sich bewegen kann, braucht er ein Gelenk, hier ein Scharnier, auf Englisch hinge, mit der Drehachse Y. Am Pendel hängen zwei Geoms, eine Kapsel als Stange und eine Kugel als Gewicht. Wichtig: Geoms haben bei Mujoko zwei Aufgaben. Sie definieren die Kollisionsform, und aus ihnen berechnet der Compiler automatisch Masse und Trägheitstensor, mit einer Standarddichte wie Wasser, also tausend Kilogramm pro Kubikmeter. Der zweite Body ist ein Würfel mit einem freejoint, er kann sich also frei im Raum bewegen und fällt einfach. Das Pendel startet waagerecht, schwingt nach unten und schlägt den Würfel weg. Mehr braucht ein vollständiges Modell nicht. Übrigens: U R D F Dateien aus R O S kann Mujoko ebenfalls laden.`,
  },
  {
    id: 'modeldata', title: 'mjModel & mjData', sub: 'Kapitel 4 · Konstantes Modell, veränderlicher Zustand',
    body: [
      'Beim Laden kompiliert MuJoCo das XML in zwei C-Strukturen. Diese Trennung ist der wichtigste Architektur-Gedanke der Engine.',
      '• mjModel: alles Konstante. Geometrie, Massen, Gelenkachsen, Parameter. Ändert sich während der Simulation nicht.',
      '• mjData: der komplette Zustand und alle Zwischenergebnisse. time, qpos, qvel, act, ctrl … plus Kontakte, Kräfte, Jacobis.',
      'Folge: Ein Modell, beliebig viele Datensätze. Parallel simulieren, Zustände kopieren, zurückspulen: alles nur mjData.',
      'Der eigentliche Zustand ist klein: (time, qpos, qvel, act) plus Warmstart. Der Rest von mjData wird aus ihm neu berechnet.',
    ],
    code: { title: 'Python', text:
`import mujoco
m = mujoco.MjModel.from_xml_path("hallo.xml")
d = mujoco.MjData(m)

m.nq, m.nv, m.nbody    # Dimensionen
m.opt.timestep         # 0.002

while d.time < 2.0:
    mujoco.mj_step(m, d)

d.qpos   # Positionen   (nq)
d.qvel   # Geschwindigk. (nv)
d.body("wuerfel").xpos # benannter Zugriff` },
    scene: 'hallo', live: 'state',
    say: `Wenn Mujoko das X M L lädt, kompiliert es daraus zwei Datenstrukturen, und diese Trennung ist der wichtigste Gedanke der ganzen Architektur. M J Model enthält alles, was konstant ist: die Geometrie, Massen und Trägheiten, Gelenkachsen, Gelenkgrenzen, Reibungswerte und alle Optionen. Während der Simulation ändert sich daran nichts. M J Data enthält den Zustand und alle Zwischenergebnisse eines Schritts. Schau auf die Live Werte unten rechts. Dort läuft die Simulationszeit, und du siehst Q Pos und Q Vel, also Positionen und Geschwindigkeiten aller Freiheitsgrade. Das Pendel hat einen Winkel, der Würfel hat sieben Positionswerte, nämlich drei für den Ort und vier für ein Quaternion. Der eigentliche physikalische Zustand ist erstaunlich klein: Zeit, Q Pos, Q Vel und gegebenenfalls Aktuatorzustände. Alles andere in M J Data, etwa Kontakte, Kräfte und Jacobi Matrizen, wird daraus bei jedem Schritt neu berechnet. Das hat eine praktische Folge: Ein Modell kann beliebig viele Datensätze haben. Du kannst also tausend Simulationen parallel laufen lassen, einen Zustand speichern und später zurückspringen, oder in einer Kopie ausprobieren, was passiert, ohne die Hauptsimulation anzufassen. Genau darauf bauen Reinforcement Learning und modellprädiktive Regelung auf.`,
  },
  {
    id: 'tree', title: 'Der kinematische Baum', sub: 'Kapitel 5 · Bodies, Joints, Geoms, Sites',
    body: [
      'Bodies sind ineinander verschachtelt und bilden einen Baum mit der Welt als Wurzel. Jedes Gelenk beschreibt, wie sich ein Body relativ zu seinem Eltern-Body bewegen darf.',
      '• Body ohne Joint: fest mit dem Eltern-Body verschweißt',
      '• Mehrere Joints in einem Body: werden hintereinander ausgeführt',
      '• Geom: Form und Masse, gehört zu genau einem Body',
      '• Site: masseloser Markierungspunkt für Sensoren, Ziele, Tendons, IK',
      'Geschlossene Ketten (Parallelkinematik) baust du nicht über den Baum, sondern mit <equality>-Constraints (connect/weld).',
      'Die Achsenkreuze zeigen die Body-Frames, die Kugel ist die Site „hand“.',
    ],
    code: { title: 'arm.xml (gekürzt)', text:
`<body name="basis" pos="0 0 .05">
  <body name="schulter" pos="0 0 .05">
    <joint name="j1" axis="0 0 1"/>
    <body name="oberarm" pos="0 0 .25">
      <joint name="j2" axis="0 1 0"/>
      <body name="unterarm" pos=".22 0 0">
        <joint name="j3" axis="0 1 0"/>
        <site name="hand" pos=".18 0 0"/>
      </body>
    </body>
  </body>
</body>

world > basis > schulter > oberarm > unterarm` },
    scene: 'arm', live: 'arm',
    say: `Bodies in Mujoko sind ineinander verschachtelt, und daraus entsteht ein Baum mit der Welt als Wurzel. Vor dir steht ein kleiner Arm mit vier Bodies: Basis, Schulter, Oberarm und Unterarm. Die Achsenkreuze zeigen dir die Koordinatensysteme der Bodies. Rot ist X, grün ist Y und blau ist Z, in Mujoko zeigt Z nach oben. Ein Gelenk gehört immer zu einem Body und beschreibt, wie sich dieser Body relativ zu seinem Eltern Body bewegen darf. Die Schulter dreht sich um die Hochachse, Oberarm und Unterarm um die Y Achse. Hat ein Body kein Gelenk, ist er einfach fest mit seinem Eltern Body verschweißt, so wie die Basis mit der Welt. Neben Bodies, Joints und Geoms gibt es noch Sites. Eine Site ist ein masseloser Punkt mit Orientierung, ein Marker. Die kleine Kugel am Ende des Arms ist die Site Hand. Sites brauchst du ständig: als Montagepunkt für Sensoren, als Ziel für inverse Kinematik, als Befestigungspunkt für Seile, die bei Mujoko Tendons heißen. Was mit einem Baum nicht direkt geht, sind geschlossene Ketten, also zum Beispiel eine Parallelkinematik. Die baust du, indem du zuerst einen Baum modellierst und die Kette dann mit einer Equality Bedingung schließt, connect oder weld.`,
  },
  {
    id: 'joints', title: 'Die vier Gelenktypen', sub: 'Kapitel 6 · hinge, slide, ball, free',
    body: [
      'Jeder Gelenktyp bringt eine bestimmte Zahl an Positions- (nq) und Geschwindigkeitskoordinaten (nv) mit.',
      '• hinge: Drehung um eine Achse · nq = 1, nv = 1',
      '• slide: Verschiebung entlang einer Achse · nq = 1, nv = 1',
      '• ball: Kugelgelenk, Orientierung als Quaternion · nq = 4, nv = 3',
      '• free: frei im Raum, Position + Quaternion · nq = 7, nv = 6',
      'Deshalb ist nq ≠ nv, sobald Ball- oder Free-Joints im Modell sind. Quaternionen dürfen nicht einfach addiert werden: nutze mj_integratePos bzw. mj_differentiatePos.',
      'Joint-Attribute, die du oft brauchst: range, damping, stiffness, armature, frictionloss.',
    ],
    code: { title: 'joints.xml (Auszug)', text:
`<joint type="hinge" axis="0 0 1"/>
<joint type="slide" axis="0 0 1"
       range="0 .2"/>
<joint type="ball" damping=".001"/>
<freejoint/>

<!-- typische Parameter -->
<joint damping="0.6" armature="0.028"
       frictionloss="0.05"
       range="-1.9 1.9"/>` },
    scene: 'joints', live: 'joints',
    say: `Vor dir stehen die vier Gelenktypen von Mujoko nebeneinander. Hinten links das Scharnier, englisch hinge, eine Drehung um eine Achse, wie eine Tür. Es hat einen Positionswert und einen Geschwindigkeitswert, N Q gleich eins, N V gleich eins. Hinten rechts das Schubgelenk, slide, eine Verschiebung entlang einer Achse, wie ein Kolben, ebenfalls eins und eins. Vorne links das Kugelgelenk, ball. Es kann sich in alle Richtungen drehen. Seine Orientierung wird als Quaternion gespeichert, also mit vier Zahlen, hat aber nur drei Freiheitsgrade, deshalb ist N Q gleich vier und N V gleich drei. Vorne rechts das freie Gelenk, free. Dieser Körper fliegt frei im Raum, drei Werte für die Position plus vier für das Quaternion, also sieben Positionswerte und sechs Geschwindigkeiten. Das ist ein Klassiker, über den jeder einmal stolpert: Sobald ein Modell Kugel oder freie Gelenke hat, sind Q Pos und Q Vel unterschiedlich lang. Du kannst deshalb nicht einfach Q Pos plus Q Vel mal d t rechnen. Dafür gibt es die Funktionen integrate Pos und differentiate Pos. Bei echten Robotern brauchst du außerdem ständig ein paar Gelenkparameter: range für Gelenkgrenzen, damping für Dämpfung, armature für die reflektierte Trägheit des Motors hinter dem Getriebe und frictionloss für trockene Reibung. Genau diese Werte stehen übrigens auch im Modell deines S O hunderteins.`,
  },
  {
    id: 'eom', title: 'Generalisierte Koordinaten', sub: 'Kapitel 7 · Die Bewegungsgleichung',
    body: [
      'MuJoCo löst in jedem Schritt die Bewegungsgleichung in Gelenkkoordinaten:',
      '      M(q) · qacc + c(q, qvel) = τ + Jᵀ · f',
      '• M(q): Massenmatrix (nv × nv), hängt von der Stellung ab',
      '• c: Coriolis-, Zentrifugal- und Gravitationsterme (qfrc_bias)',
      '• τ: Antriebs-, passive und äußere Kräfte',
      '• Jᵀ f: Constraint-Kräfte: Kontakte, Gelenkgrenzen, Equalities',
      'Vor dir: ein Doppelpendel, chaotisch, ohne Dämpfung. Mit dem RK4-Integrator bleibt die Gesamtenergie (unten rechts) fast exakt konstant. Ein Test, ob deine Simulation numerisch sauber ist.',
    ],
    code: { title: 'In Python nachsehen', text:
`mujoco.mj_forward(m, d)
M = np.zeros((m.nv, m.nv))
mujoco.mj_fullM(m, M, d.qM)  # Massenmatrix
d.qfrc_bias       # c(q, qvel)
d.qfrc_actuator   # Aktuatorkräfte
d.qfrc_constraint # J^T f
d.qacc            # Ergebnis

# Energie mitrechnen:
# <option><flag energy="enable"/></option>
d.energy          # [potentiell, kinetisch]` },
    scene: 'double', live: 'energy',
    say: `Jetzt ein bisschen Mechanik, die du aus deinem Studium kennst. Mujoko löst in jedem Schritt die Bewegungsgleichung in Gelenkkoordinaten. Sie lautet: M von q mal Q Acc plus c gleich tau plus J transponiert mal f. M ist die Massenmatrix. Sie ist quadratisch, so groß wie die Anzahl der Freiheitsgrade, und hängt von der aktuellen Stellung ab. Der Term c fasst Coriolis, Zentrifugal und Gravitationskräfte zusammen, in Mujoko heißt er Q Frc Bias. Tau sind alle angewandten Kräfte, also von Aktuatoren, Federn, Dämpfern und von außen. Und J transponiert mal f sind die Zwangskräfte: Kontakte, Gelenkgrenzen und Equality Bedingungen. Diese Kräfte f kennt man vorher nicht, sie werden vom Constraint Solver bestimmt. Dazu gleich mehr. Vor dir schwingt ein Doppelpendel, das klassische Beispiel für Chaos. Die Spur der Spitze wiederholt sich nie. Ich habe hier die Energieberechnung eingeschaltet und den Integrator R K vier gewählt. Schau auf die Live Werte: Potentielle und kinetische Energie tauschen sich ständig aus, aber die Summe bleibt fast konstant. Das ist ein guter Plausibilitätstest für jede Simulation. Wenn die Energie in einem ungedämpften System wegläuft, ist dein Zeitschritt zu groß oder dein Modell steif.`,
  },
  {
    id: 'geoms', title: 'Geoms & Kollisionserkennung', sub: 'Kapitel 8 · Formen, Filter, Kontaktpunkte',
    body: [
      'Geom-Typen: plane, sphere, capsule, ellipsoid, cylinder, box, mesh, hfield, sdf. Primitive sind schnell und exakt. Meshes werden für Kollisionen als konvexe Hülle behandelt!',
      '• Konkave Teile (z. B. eine Schale) → in mehrere konvexe Geoms zerlegen',
      '• Broadphase (Bounding Boxes) → Narrowphase (exakte Paare)',
      '• Filter: zwei Geoms kollidieren, wenn (contype₁ & conaffinity₂) oder (contype₂ & conaffinity₁) ≠ 0',
      '• Eltern- und Kind-Body kollidieren standardmäßig nicht',
      'Rote Punkte = aktuelle Kontakte aus d.contact. Die durchsichtige Kugel hat contype = conaffinity = 0 und fällt deshalb durch alles hindurch.',
    ],
    code: { title: 'Kollisionen steuern', text:
`<geom type="mesh" mesh="schale"/>  <!-- Hülle! -->
<geom type="capsule" size=".02"
      fromto="0 0 0 0 0 .2"/>

<!-- nur Optik, keine Kollision -->
<geom contype="0" conaffinity="0" group="2"/>

<!-- gezielt Paare an/aus -->
<contact>
  <exclude body1="a" body2="b"/>
  <pair geom1="finger" geom2="ball"
        condim="6"/>
</contact>` },
    scene: 'bin', live: 'contacts',
    say: `Kollisionen passieren zwischen Geoms. Mujoko kennt Ebenen, Kugeln, Kapseln, Ellipsoide, Zylinder, Quader, Meshes, Höhenfelder und signierte Distanzfelder. Vor dir fallen die Primitive in eine Kiste, und die roten Punkte sind die aktuellen Kontaktpunkte, die die Engine gerade findet. Primitive sind schnell und exakt, deshalb modellieren gute Robotermodelle die Kollisionsgeometrie oft mit Kapseln und Quadern und nehmen die schönen Meshes nur für die Optik. Ganz wichtig: Ein Mesh wird für Kollisionen als konvexe Hülle behandelt. Eine Schüssel ist für Mujoko also ein voller Klumpen. Konkave Teile musst du in mehrere konvexe Stücke zerlegen. Die Kollisionserkennung läuft in zwei Phasen. Die Broadphase sortiert mit Hüllquadern schnell aus, welche Paare überhaupt nah beieinander sind, die Narrowphase berechnet für diese Paare den exakten Kontakt. Welche Geoms miteinander kollidieren, steuerst du mit den Bitmasken contype und conaffinity. Die durchsichtige Kugel hat beide auf null gesetzt, sie fällt deshalb durch alles hindurch, auch durch den Boden. So baust du reine Optik Geoms. Außerdem kollidieren Eltern und Kind Body standardmäßig nicht, sonst würden sich die Glieder eines Roboters ständig selbst blockieren.`,
  },
  {
    id: 'contact', title: 'Das weiche Kontaktmodell', sub: 'Kapitel 9 · solref, solimp, Reibung',
    body: [
      'MuJoCo-Kontakte sind bewusst „weich“: eine kleine Durchdringung ist erlaubt, Kontaktkräfte verhalten sich wie ein gedämpftes Feder-System. Das macht die Optimierung glatt und stabil.',
      '• solref = "Zeitkonstante Dämpfungsverhältnis" (Standard 0.02 1)',
      '   links 0.01 0.2 (hart, federnd) · Mitte 0.02 1 · rechts 0.05 1 mit solimp 0.5 0.95 0.05 (weich)',
      '• solimp: wie stark die Steifigkeit mit der Eindringtiefe zunimmt',
      '• friction = "gleiten rollen bohren", condim 1/3/4/6',
      '• Hinten: Reibung 0.1 / 0.4 / 1.0 auf der Rampe',
      'Faustregel: Zeitkonstante ≥ 2 × timestep, sonst wird es instabil.',
    ],
    code: { title: 'Kontaktparameter', text:
`<geom solref="0.02 1"
      solimp="0.9 0.95 0.001"
      friction="1 0.005 0.0001"
      condim="3"/>

<option cone="elliptic" impratio="10"
        noslip_iterations="0"/>

condim 1: nur Normalkraft
condim 3: + Gleitreibung (Standard)
condim 4: + Bohrreibung
condim 6: + Rollreibung` },
    scene: 'contact',
    say: `Jetzt zum Herzstück. Mujoko verwendet ein weiches Kontaktmodell. Das heißt, Körper dürfen sich minimal durchdringen, und die Kontaktkraft verhält sich wie ein gedämpftes Feder Masse System. Das klingt nach einer Schwäche, ist aber Absicht, denn dadurch wird das Optimierungsproblem glatt und eindeutig lösbar, und die Simulation bleibt stabil. Eingestellt wird das mit Sol Ref, das steht für Solver Reference. Der erste Wert ist eine Zeitkonstante, der zweite ein Dämpfungsverhältnis. Vor dir fallen drei Kugeln. Die linke hat eine sehr kleine Zeitkonstante und wenig Dämpfung, sie ist hart und springt. Die mittlere hat den Standardwert null Komma null zwei und eins, also kritisch gedämpft. Die rechte hat eine große Zeitkonstante, sie ist weich und sinkt sichtbar ein. Sol Imp legt fest, wie sich die Steifigkeit mit der Eindringtiefe ändert. Dahinter siehst du die Reibung. Drei Klötze liegen auf einer Rampe mit Reibwerten von null Komma eins, null Komma vier und eins. Der erste rutscht sofort, der letzte bleibt stehen. Mit condim legst du fest, welche Reibungsarten aktiv sind: eins heißt reibungsfrei, drei ist Gleitreibung, vier und sechs nehmen Bohr und Rollreibung dazu. Eine Faustregel noch: Die Zeitkonstante in Sol Ref sollte mindestens doppelt so groß sein wie der Zeitschritt, sonst wird es instabil.`,
  },
  {
    id: 'actuators', title: 'Aktuatoren', sub: 'Kapitel 10 · Transmission, Gain, Bias',
    body: [
      'Ein Aktuator verbindet ein Steuersignal ctrl mit einer Kraft. Alle Typen folgen einem Schema:',
      '      Kraft = gain · ctrl + bias(länge, geschw.)',
      '• motor: Kraft = gear · ctrl (direktes Moment), links',
      '• position: Kraft = kp · (ctrl − q) − kv · qvel (Servo), Mitte',
      '• velocity: Kraft = kv · (ctrl − qvel), rechts',
      '• dazu: intvelocity, damper, cylinder, muscle, adhesion, dcmotor (neu seit 3.7)',
      'Transmission: joint, tendon, site oder body. ctrlrange und forcerange begrenzen Eingang und Kraft. Der grüne Geisterarm zeigt das Positionsziel.',
    ],
    code: { title: 'actuators.xml', text:
`<actuator>
  <motor    joint="a" gear="1"
            ctrlrange="-1 1"/>
  <position joint="b" kp="8" kv="0.4"
            forcerange="-3 3"/>
  <velocity joint="c" kv="0.6"/>
</actuator>

# Python
d.ctrl[:] = [0.25, ziel, 3.0]
d.actuator_force  # tatsächliche Kraft` },
    scene: 'actuators', live: 'actuators',
    say: `Damit sich ein Roboter bewegt, braucht er Aktuatoren. Ein Aktuator nimmt ein Steuersignal, in Mujoko heißt es Control, und erzeugt daraus eine Kraft. Intern folgt jeder Aktuator demselben Schema: Kraft gleich Gain mal Control plus ein Bias Term, der von Position und Geschwindigkeit abhängen kann. Die verschiedenen Aktuatortypen sind nur Abkürzungen für bestimmte Gain und Bias Kombinationen. Links siehst du einen Motor. Er gibt direkt ein Moment vor, der Arm beschleunigt, bis die Gelenkdämpfung dagegen hält, und dreht sich dann gleichmäßig. In der Mitte ein Positionsaktuator, im Prinzip ein P D Regler. Der grüne Geisterarm zeigt das Ziel, und der echte Arm folgt mit etwas Verzögerung, weil er Masse hat und die Kraft begrenzt ist. Genau so sind die Servos deines S O hunderteins modelliert. Rechts ein Geschwindigkeitsaktuator, der eine Drehzahl vorgibt. Welche Größe der Aktuator antreibt, legt die Transmission fest. Das kann ein Gelenk sein, ein Tendon, eine Site oder ein Body. Mit ctrlrange begrenzt du das Eingangssignal, mit forcerange die Kraft. Neu seit Version drei Punkt sieben gibt es übrigens einen eigenen D C Motor Aktuator mit elektrischen Parametern.`,
  },
  {
    id: 'sensors', title: 'Sensoren', sub: 'Kapitel 11 · Was der Roboter misst',
    body: [
      'Sensoren lesen Werte aus mjData und schreiben sie nach d.sensordata. Sie sitzen meist an Sites.',
      '• jointpos, jointvel, actuatorfrc: Gelenk & Motor',
      '• accelerometer, gyro, magnetometer: IMU an einer Site',
      '• force, torque: Kraft/Moment zwischen Body und Eltern',
      '• touch: Kontaktkraft in einer Site-Zone',
      '• rangefinder: Abstandsstrahl, framepos/framequat: Posen',
      '• camera: Bilder kommen über den Renderer, nicht über sensordata',
      'Rechts unten live: Beschleunigung und Drehrate der IMU auf dem Pendel. Mit noise=… kannst du Rauschen simulieren.',
    ],
    code: { title: 'sensors.xml', text:
`<site name="imu" pos=".3 0 0"/>
...
<sensor>
  <jointpos name="winkel" joint="pendel"/>
  <accelerometer name="acc" site="imu"/>
  <gyro name="gyro" site="imu"/>
</sensor>

# Python
d.sensor("acc").data   # 3 Werte
d.sensordata           # alles am Stück` },
    scene: 'sensors', live: 'imu',
    say: `Ein Roboter kennt seinen Zustand nicht direkt, er misst ihn. Sensoren in Mujoko bilden genau das nach. Sie lesen Werte aus M J Data und schreiben sie in ein einziges Array namens Sensor Data. Die meisten Sensoren hängen an einer Site. Am Pendel vor dir sitzt eine kleine Box, die eine I M U darstellt, mit einem Beschleunigungssensor und einem Gyroskop. Unten rechts siehst du beide Signale live als Kurven. Achte auf etwas Interessantes: Der Beschleunigungssensor misst im Stillstand nicht null, sondern die Erdbeschleunigung, genau wie eine echte I M U. Neben der I M U gibt es Gelenksensoren für Position und Geschwindigkeit, Kraft und Momentsensoren zwischen zwei Bodies, Touch Sensoren für Kontaktkräfte, Rangefinder, die einen Abstandsstrahl aussenden, und Frame Sensoren für Positionen und Orientierungen. Kamerabilder sind übrigens kein Sensor im Sensor Data Array, die erzeugst du mit dem Renderer. Für Sim zu Real ist das Attribut noise praktisch, damit simulierst du Messrauschen, und deine Policy lernt nicht, sich auf perfekte Werte zu verlassen.`,
  },
  {
    id: 'step', title: 'Was in mj_step passiert', sub: 'Kapitel 12 · Die Simulationspipeline',
    body: [
      'mj_step = mj_forward (alles berechnen) + Integration. Die Stufen leuchten vor dir der Reihe nach auf:',
      '1  Kinematik: Posen aller Bodies und Geoms',
      '2  Massenmatrix M (Composite Rigid Body)',
      '3  Kollision: Broadphase → Narrowphase → Kontakte',
      '4  Kräfte: passiv, Aktuatoren, Bias c',
      '5  Constraint-Solver (Newton, CG oder PGS) → f',
      '6  Beschleunigung qacc',
      '7  Integration: Euler · implicitfast · implicit · RK4',
      'Standard-Zeitschritt 2 ms. Für Regler: mj_step1 (bis vor die Aktuatoren) → ctrl setzen → mj_step2.',
    ],
    code: { title: 'Optionen', text:
`<option timestep="0.002"
        integrator="implicitfast"
        solver="Newton"
        iterations="100"
        tolerance="1e-8"/>

# Regelung im Takt:
mujoco.mj_step1(m, d)
d.ctrl[:] = regler(d)
mujoco.mj_step2(m, d)

# Nur Zustand -> Beschleunigung:
mujoco.mj_forward(m, d)
# Kräfte aus Bewegung:
mujoco.mj_inverse(m, d)` },
    scene: 'pipeline',
    say: `Was passiert eigentlich bei einem einzigen Aufruf von M J Step? Die Stufen leuchten vor dir der Reihe nach auf. Zuerst die Kinematik: Aus den Gelenkwinkeln werden die Positionen und Orientierungen aller Bodies und Geoms berechnet. Dann die Massenmatrix mit dem Composite Rigid Body Algorithmus. Dann die Kollisionserkennung mit Broadphase und Narrowphase, daraus entsteht die Liste der Kontakte. Danach die Kräfte: Federn und Dämpfer, die Aktuatoren und der Bias Term mit Gravitation und Coriolis. Dann kommt der aufwendigste Teil, der Constraint Solver. Er bestimmt alle Kontakt und Zwangskräfte gleichzeitig, standardmäßig mit einem Newton Verfahren, alternativ mit konjugierten Gradienten oder projected Gauss Seidel. Daraus folgt die Beschleunigung Q Acc, und im letzten Schritt wird integriert, also Q Vel und Q Pos um einen Zeitschritt weitergerechnet. Als Integratoren gibt es Euler, implicit fast, implicit und Runge Kutta vier. Für Roboter mit Dämpfung und Positionsservos ist implicit fast meist die beste Wahl, so ist auch dein S O hunderteins eingestellt. Ein praktischer Trick für Regler: Du kannst den Schritt teilen. M J Step eins rechnet alles bis kurz vor die Aktuatoren, dann setzt du dein Control Signal, und M J Step zwei rechnet den Rest. Und M J Inverse rechnet umgekehrt: aus einer gewünschten Bewegung die nötigen Kräfte, das ist inverse Dynamik.`,
  },
  {
    id: 'python', title: 'Python in der Praxis', sub: 'Kapitel 13 · Dein erstes Skript',
    body: [
      'Installation: pip install mujoco (seit 4.0 aufgeteilt in mujoco-core, mujoco-studio und mujoco).',
      '• mujoco.viewer.launch_passive: eigene Schleife + interaktives Fenster',
      '• python -m mujoco.viewer: Modelle per Drag & Drop testen',
      '• mujoco.Renderer: Offscreen-Bilder, z. B. für Kamera-Policies',
      '• Benannter Zugriff: d.joint("j1").qpos, m.geom("boden").friction',
      '• MjSpec: Modelle per Code bauen und ändern statt XML zu editieren',
      'Vor dir: 24 Dominosteine, nur Boxen mit freejoint. Der erste bekommt in jeder Runde einen Stoß über d.qvel.',
    ],
    code: { title: 'erstes_skript.py', text:
`import time, mujoco, mujoco.viewer
m = mujoco.MjModel.from_xml_path("domino.xml")
d = mujoco.MjData(m)
d.qvel[0] = 1.5            # Anstoß

with mujoco.viewer.launch_passive(m, d) as v:
    while v.is_running():
        t0 = time.time()
        mujoco.mj_step(m, d)
        v.sync()
        rest = m.opt.timestep - (time.time() - t0)
        if rest > 0: time.sleep(rest)

r = mujoco.Renderer(m, 240, 320)
r.update_scene(d); bild = r.render()` },
    scene: 'domino',
    say: `Zeit für Praxis. In Python installierst du Mujoko einfach mit pip install mujoco. Seit Version vier ist das Paket aufgeteilt, in einen Kern, ein Studio und das Hauptpaket, für dich ändert sich am Befehl aber nichts. Auf der rechten Tafel steht ein komplettes erstes Skript. Modell laden, Daten anlegen, dann in einer Schleife M J Step aufrufen und den Viewer synchronisieren. Der passive Viewer ist dafür ideal: Deine Schleife hat die Kontrolle, und du siehst trotzdem ein interaktives Fenster, in dem du Körper mit der Maus anstoßen kannst. Wenn du nur schnell ein Modell anschauen willst, startest du python minus m mujoco Punkt viewer und ziehst die Datei hinein. Für Bilder, etwa für eine Kamera Policy, gibt es den Renderer, der offscreen rendert und dir ein Num Py Array liefert. Sehr angenehm ist der benannte Zugriff: Statt mit Indizes zu rechnen, schreibst du d Punkt joint, in Klammern der Name, Punkt Q Pos. Und mit M J Spec kannst du Modelle im Code zusammenbauen und verändern, statt X M L Strings zu basteln. Vor dir fallen gerade vierundzwanzig Dominosteine. Jeder ist nur eine Box mit freejoint. In jeder Runde bekommt der erste über Q Vel einen kleinen Stoß, den Rest macht die Kontaktphysik.`,
  },
  {
    id: 'eco', title: 'Das Ökosystem', sub: 'Kapitel 14 · Von der CPU bis zu tausenden GPU-Welten',
    body: [
      '• MJX: MuJoCo in JAX. Läuft auf GPU/TPU, differenzierbar, für massiv paralleles RL',
      '• MuJoCo Warp (MJWarp): GPU-Version mit NVIDIA, offiziell seit 3.5 (Feb 2026). Basis von Playground, mjlab und Isaac Lab via Newton',
      '• MuJoCo Playground: RL-Umgebungen inkl. Sim-to-Real, auch für den SO-101',
      '• mjlab: Isaac-Lab-artiges Framework auf MuJoCo Warp',
      '• Menagerie: kuratierte Robotermodelle, darunter robotstudio_so101',
      '• dm_control, Gymnasium (Ant, Humanoid …), LeRobot gym_hil',
      '• WASM/JS: genau das, was hier auf deiner Brille läuft',
      'Seit 3.17 gibt es außerdem mujoco.batch: viele CPU-Simulationen parallel auf einem Thread-Pool.',
    ],
    code: { title: 'pip-Pakete', text:
`pip install mujoco          # Kern + Python
pip install mujoco-mjx      # JAX
pip install mujoco-warp     # NVIDIA GPU
pip install playground      # RL-Umgebungen
pip install robot_descriptions

from robot_descriptions.loaders.mujoco \\
    import load_robot_description
m = load_robot_description(
        "so_arm101_mj_description")` },
    scene: 'eco',
    say: `Rund um Mujoko ist ein großes Ökosystem entstanden. Die wichtigsten Bausteine schweben gerade um den Kern herum. M J X ist Mujoko neu geschrieben in Jacks. Das läuft auf Grafikkarten und T P Us, ist differenzierbar und kann tausende Simulationen gleichzeitig rechnen. Mujoko Warp ist die zweite G P U Variante, gemeinsam von Deep Mind und Nvidia entwickelt und seit Februar offiziell veröffentlicht. Sie umgeht viele Einschränkungen von M J X und steckt inzwischen unter Playground, unter M J Lab und, über das Newton Projekt, sogar unter Isaac Lab. Das ist für dich interessant, weil ihr im Georg Projekt mit Isaac Sim arbeitet. Mujoko Playground ist eine Sammlung fertiger Reinforcement Learning Umgebungen mit Sim zu Real Transfer, inklusive einer Aufgabe für den S O hunderteins. Die Menagerie ist die kuratierte Modellsammlung von Deep Mind. Dort liegt das Modell deines Arms, das du gleich siehst. Außerdem gibt es die D M Control Suite, die bekannten Gymnasium Umgebungen wie Ant und Humanoid, und Le Robot nutzt Mujoko für seine Simulationsumgebung gym hil. Und natürlich die Web Assembly Version, mit der diese ganze Tour läuft.`,
  },
  {
    id: 'so101', title: 'Dein SO-101 in MuJoCo', sub: 'Kapitel 15 · Menagerie-Modell, live & steuerbar',
    body: [
      'Das ist das Menagerie-Modell robotstudio_so101 in Originalgröße, mit STS3215-Servos als Positionsaktuatoren (kp ≈ 998, forcerange ±2.94 Nm, implicitfast, 5 ms).',
      '• „Demo“: Pick & Place, gesteuert über inverse Kinematik (Jacobian mj_jacSite, gedämpfte kleinste Quadrate)',
      '• „Selbst steuern“: Grip-Taste halten → der Greifer folgt deiner Hand. Trigger schließt den Greifer.',
      '• Schaff es, den roten Würfel auf die blaue Ablage zu stellen!',
      'Die Joint-Namen sind dieselben wie bei LeRobot: shoulder_pan, shoulder_lift, elbow_flex, wrist_flex, wrist_roll, gripper. Ein Datensatz deines echten Arms passt also direkt aufs Modell.',
    ],
    code: { title: 'IK in 10 Zeilen (Python)', text:
`sid = m.site("gripperframe").id
jacp = np.zeros((3, m.nv))
for _ in range(20):
    mujoco.mj_kinematics(m, d)
    e = ziel - d.site_xpos[sid]
    mujoco.mj_jacSite(m, d, jacp, None, sid)
    J = jacp[:, :5]
    dq = J.T @ np.linalg.solve(
        J @ J.T + 0.05**2 * np.eye(3), e)
    d.qpos[:5] += dq
d.ctrl[:5] = d.qpos[:5]` },
    scene: 'so101', live: 'so101',
    say: `Und hier ist er: dein S O hunderteins, als Mujoko Modell aus der Menagerie, in Originalgröße. Die Servos sind als Positionsaktuatoren mit den Daten der S T S dreitausendzweihundertfünfzehn modelliert, also mit Verstärkung, Dämpfung, Armature und einem Kraftlimit von knapp drei Newtonmetern. Integrator ist implicit fast mit fünf Millisekunden Zeitschritt. Im Demo Modus siehst du einen kompletten Pick and Place Ablauf. Dahinter steckt keine Animation, sondern inverse Kinematik in Echtzeit: Ich hole mir mit M J Jac Site die Jacobi Matrix des Greiferpunkts, rechne mit gedämpften kleinsten Quadraten die Gelenkänderung aus und gebe das Ergebnis als Sollwert an die Positionsservos. Den Rest erledigt die Physik, inklusive Reibung zwischen Greiferbacken und Würfel. Drück jetzt auf Selbst steuern. Dann hältst du die Grip Taste, und der Greifer folgt deiner Hand. Mit dem Trigger schließt du den Greifer. Versuch, den roten Würfel auf die blaue Ablage zu stellen. Du wirst merken, dass das Kraftlimit und die Reibung echt sind: Packst du zu locker, rutscht der Würfel raus. Die Gelenknamen sind übrigens identisch mit denen in Le Robot, von shoulder pan bis gripper. Aufgenommene Daten deines echten Arms passen also direkt auf dieses Modell.`,
  },
  {
    id: 'sandbox', title: 'Sandbox: Greif die Physik', sub: 'Kapitel 16 · Spielen erlaubt',
    body: [
      'Greif alles an: Grip in der Nähe eines Objekts oder mit dem Strahl zielen und Trigger halten. Werfen funktioniert auch!',
      'Gegriffen wird wie im MuJoCo-Viewer: Eine Feder-Dämpfer-Kraft zieht das Objekt über d.xfrc_applied zu deiner Hand. Die Physik bleibt dabei echt.',
      'Probier die Schalter rechts: Schwerkraft wechseln (Erde / Mond / Schwerelos), Zeitlupe, Kontakte anzeigen, Reset.',
      'Tipp: Reiß den Turm um, stapel Klötze, oder lass im Schwerelos-Modus alles schweben.',
    ],
    code: { title: 'So funktioniert das Greifen', text:
`# pro Schritt, Körper b gegriffen:
F = k*m*(ziel - d.xipos[b]) - c*m*v
F[2] += m * 9.81          # Gewicht tragen
d.xfrc_applied[b, :3] = F
d.xfrc_applied[b, 3:] = -c_rot * omega

# Schwerkraft live ändern:
m.opt.gravity[:] = [0, 0, -1.62]  # Mond

# Zeitlupe = weniger Schritte pro Frame` },
    scene: 'sandbox', live: 'sandbox',
    say: `Jetzt darfst du spielen. Vor dir steht ein Tisch mit Klötzen, Kugeln, Kapseln und einem Turm. Du kannst alles greifen: Halte den Controller nah an ein Objekt und drück die Grip Taste, oder ziel mit dem Strahl darauf und halte den Trigger. Du kannst Dinge auch werfen. Technisch funktioniert das genau wie im Mujoko Viewer, wenn du dort mit der Maus an einem Körper ziehst. Ich teleportiere den Körper nicht einfach, sondern eine virtuelle Feder mit Dämpfer zieht ihn über X Frc Applied, also eine von außen angelegte Kraft, zu deiner Hand. Die Physik bleibt dabei echt: Ein Klotz, den du in den Turm schlägst, überträgt Impuls ganz normal. Auf der rechten Tafel findest du Schalter. Du kannst die Schwerkraft live umstellen, auf Mond oder komplett schwerelos, das ist nur ein Vektor im Modell. Du kannst Zeitlupe einschalten, die Kontaktpunkte anzeigen lassen oder alles zurücksetzen. Viel Spaß.`,
  },
  {
    id: 'quiz', title: 'Quiz: Sitzt es?', sub: 'Kapitel 17 · Sechs Fragen',
    body: [], code: null, scene: 'falling', quiz: true,
    say: `Kurzer Check, ob das Wichtigste hängen geblieben ist. Sechs Fragen, jeweils drei Antworten. Wähl einfach mit dem Strahl aus. Nach jeder Antwort siehst du, ob sie stimmt, und eine kurze Erklärung.`,
  },
  {
    id: 'next', title: 'Deine nächsten Schritte', sub: 'Kapitel 18 · Vom Onboarding zum eigenen Projekt',
    body: [
      '1  pip install mujoco → python -m mujoco.viewer, das SO-101-Modell aus der Menagerie hineinziehen',
      '2  Eigene Szene: Würfel/Papierknäuel + Tisch als MJCF, Arm per <include>',
      '3  Teleop in Sim: deinen Leader-Arm (COM3) auf d.ctrl mappen, ähnlich wie dein ZMQ-Setup',
      '4  Systemidentifikation: Playground hat sysid für den SO-101 (Reibung, Armature, kp)',
      '5  RL: SO101PickCube in MuJoCo Playground mit RSL-RL trainieren, dann deploy --mode=real',
      '6  Für ORKA: Kamera am Handgelenk simulieren, Domain Randomization',
      'Hinweis zu deiner GTX 1080 Ti: CUDA 13 unterstützt Pascal nicht mehr. Nimm die CUDA-12-Varianten (JAX/Warp) oder trainiere klein auf der CPU.',
    ],
    code: { title: 'Playground · SO-101', text:
`# State-basierte Policy trainieren (CPU, klein)
uvx --from "playground[rl]>=1.0" \\
  python -m mujoco_playground.rl.rsl_rl.train \\
  --env=SO101PickCube \\
  --logdir=/tmp/rslrl_logs/so101_pick_cube \\
  --overrides='{"nworld": 64}'

# Vision-Policy (Handgelenkkamera)
  --env=SO101PickCubeVision

# auf den echten Arm
uvx --from "playground[so101,rl]>=1.0" \\
  python -m mujoco_playground.tasks.\\
  manipulation.pick_cube.so101.deploy.run \\
  --mode=real --checkpoint=...` },
    scene: 'so101idle',
    say: `Zum Schluss dein Weg vom Onboarding zum eigenen Projekt. Schritt eins: pip install mujoco, dann den Viewer starten und das S O hunderteins Modell aus der Menagerie hineinziehen. Spiel mit den Aktuator Schiebereglern, bis du ein Gefühl dafür hast. Schritt zwei: Bau dir eine eigene Szene mit Tisch und einem Papierknäuel, ganz im Sinne von ORKA, und binde den Arm mit include ein. Schritt drei: Teleoperation in der Simulation. Du hast für den echten Arm schon einen Leader Follower Aufbau über Z M Q gebaut. Statt an den Pi kannst du die Gelenkwinkel des Leaders genauso an die Simulation schicken und in Control schreiben. Schritt vier: Systemidentifikation. Mujoko Playground hat dafür fertige Werkzeuge für den S O hunderteins, damit Reibung, Armature und Verstärkung zu deinem echten Arm passen. Schritt fünf: Reinforcement Learning. Die Aufgabe S O hunderteins Pick Cube kannst du mit R S L R L trainieren und mit dem Deploy Skript auf den echten Arm bringen. Es gibt sogar eine Variante mit Handgelenkkamera, also genau das, was du für ORKA geplant hast. Ein wichtiger Hinweis zu deiner Grafikkarte: C U D A dreizehn unterstützt die Pascal Generation nicht mehr, also auch deine G T X zehnachtzig T I nicht. Nimm deshalb die C U D A zwölf Varianten, oder trainiere kleine Versuche auf der C P U. Das war's. Viel Spaß beim Bauen, Lenny.`,
  },
];

export const QUIZ = [
  { q: 'Wo stehen Massen, Gelenkachsen und der Zeitschritt?', a: ['mjData', 'mjModel', 'sensordata'], ok: 1,
    why: 'mjModel enthält alles Konstante. mjData enthält Zustand und Zwischenergebnisse.' },
  { q: 'Ein Modell hat einen freejoint und ein hinge-Gelenk. Wie groß sind nq und nv?', a: ['nq = 8, nv = 7', 'nq = 7, nv = 7', 'nq = 2, nv = 2'], ok: 0,
    why: 'free: 7 Positionen (Ort + Quaternion), 6 Geschwindigkeiten. Dazu hinge 1/1.' },
  { q: 'Wie behandelt MuJoCo ein Mesh-Geom bei Kollisionen?', a: ['Exakt, auch konkav', 'Als konvexe Hülle', 'Gar nicht, nur Optik'], ok: 1,
    why: 'Konkave Formen musst du in mehrere konvexe Geoms zerlegen.' },
  { q: 'Was bewirkt eine größere Zeitkonstante in solref?', a: ['Härtere Kontakte', 'Weichere Kontakte, mehr Einsinken', 'Mehr Reibung'], ok: 1,
    why: 'solref = (Zeitkonstante, Dämpfungsverhältnis). Größer = langsamer, weicher.' },
  { q: 'Dein Regler soll ctrl genau vor der Aktuatorberechnung setzen. Was nutzt du?', a: ['mj_forward', 'mj_inverse', 'mj_step1 → ctrl → mj_step2'], ok: 2,
    why: 'mj_step1 rechnet bis vor die Aktuatoren, mj_step2 den Rest inkl. Integration.' },
  { q: 'Zwei Geoms: A contype=1 conaffinity=0, B contype=0 conaffinity=1. Kollidieren sie?', a: ['Ja', 'Nein', 'Nur mit condim=6'], ok: 0,
    why: '(contype_A & conaffinity_B) = 1 & 1 ≠ 0 → Kollision. Eine der beiden Richtungen reicht.' },
];
