# Casino-Kasse (Web-App)

Gemeinschaftskonto mit Kontostand, Anteilen je Spieler, Spielrunden und Slot-Ranking.
Läuft auf iPhone und Android im Browser und lässt sich wie eine App auf den Startbildschirm legen.

## Dateien
| Datei | Zweck |
|---|---|
| `index.html` | die komplette App |
| `data.json` | die gemeinsamen Daten (Stand 03.11.2026) |
| `manifest.webmanifest`, `sw.js` | machen die App installierbar und offlinefähig |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App-Symbole |

## Veröffentlichen mit GitHub Pages
1. Auf github.com ein neues Repository anlegen, z. B. `casino-kasse`.
2. Alle Dateien aus diesem Ordner hochladen (Add file, Upload files, Commit).
3. Settings, Pages: Branch `main`, Ordner `/ (root)`, Save.
4. Nach ca. 1 Minute ist die App erreichbar unter `https://DEINNAME.github.io/casino-kasse/`.

Hinweis: Mit einem kostenlosen GitHub-Konto muss das Repository öffentlich sein.
Die Daten sind damit für jeden sichtbar, der die Adresse kennt.

## Auf dem Handy installieren
- **iPhone (Safari):** Teilen-Symbol, „Zum Home-Bildschirm“.
- **Android (Chrome):** Menü mit den drei Punkten, „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.

## Gemeinsam bearbeiten (optional)
Ohne Zugang zeigt die App die Daten aus `data.json`, Änderungen bleiben nur auf dem jeweiligen Gerät.
Damit alle denselben Stand sehen, braucht jedes Gerät, das eintragen soll, einen GitHub-Token:

1. GitHub, Settings, Developer settings, Personal access tokens, Fine-grained tokens, Generate new token.
2. Repository access: nur das Repository `casino-kasse`.
3. Permissions, Repository permissions, **Contents: Read and write**.
4. In der App: Mehr, Repository eintragen (wird bei GitHub Pages meist automatisch erkannt), Token einfügen, „Zugang speichern“.

Danach werden Änderungen automatisch nach GitHub gespeichert und beim Öffnen geladen.
Wer Daten eintragen soll, braucht Schreibzugriff auf das Repository (Collaborator) und einen eigenen Token.

## Aktualisieren
Wenn du `index.html` später durch eine neue Version ersetzt, erhöhe in `sw.js` die Zahl bei `CACHE`
(z. B. `casino-kasse-v2`), damit alle Geräte die neue Version laden.
