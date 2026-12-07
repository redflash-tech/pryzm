# Pryzm – Kraft & Laufen

Deine persönliche Trainings-App als Web-App (PWA) für das iPhone.
Alle Daten bleiben auf deinem iPhone. Es wird nichts hochgeladen.

## Dateien (alle gehören zusammen in denselben Ordner)

| Datei | Wofür |
|---|---|
| index.html | die App selbst |
| manifest.json | Name, Icon und Farben für den Home-Bildschirm |
| sw.js | Service Worker: die App startet damit auch offline |
| apple-touch-icon.png | Icon auf dem iPhone (180 × 180) |
| icon-192.png, icon-512.png, icon-maskable-512.png | Icons für andere Geräte |
| favicon-32.png | kleines Icon im Browser-Tab |
| splash-….png | Startbildschirme für verschiedene iPhone-Größen |

## Online stellen mit GitHub Pages (kostenlos)

1. Auf github.com ein kostenloses Konto anlegen.
2. Oben rechts auf **+** und dann **New repository** tippen. Als Namen `pryzm` eintragen, **Public** auswählen und auf **Create repository** tippen.
3. Auf **uploading an existing file** tippen (oder **Add file**, dann **Upload files**) und **alle Dateien aus diesem Ordner** auswählen, nicht den Ordner selbst. Danach auf **Commit changes** tippen.
4. Im Repository **Settings** öffnen, links **Pages** wählen. Unter „Build and deployment“ bei **Source** die Option **Deploy from a branch** auswählen, bei **Branch** `main` und `/ (root)` einstellen und auf **Save** tippen.
5. 1–3 Minuten warten. Die App ist dann erreichbar unter `https://DEIN-NAME.github.io/pryzm/`.

## Auf dem iPhone installieren

1. Die Adresse in **Safari** öffnen.
2. Auf **•••** neben der Adressleiste tippen, dann **Teilen** und **Zum Home-Bildschirm** wählen.
3. **Als Web-App öffnen** eingeschaltet lassen und auf **Hinzufügen** tippen.
4. Die App einmal mit Internet öffnen. Danach startet sie auch offline.

## Von Ironpace auf Pryzm umsteigen (falls schon installiert)

iOS übernimmt Name und Icon einer installierten Web-App nicht nachträglich. Beim Löschen des alten Icons löscht iOS außerdem die Daten. Deshalb in dieser Reihenfolge:

1. In Ironpace: **Einstellungen → Backup exportieren** und die Datei in iCloud Drive sichern.
2. Im Repository alle Dateien durch diese hier ersetzen.
3. Das alte Ironpace-Icon vom Home-Bildschirm löschen und Pryzm neu hinzufügen (siehe oben).
4. In Pryzm: **Einstellungen → Backup importieren**.

## Daten aus der Claude-Version übernehmen

1. In der Claude-Version: **Übersicht → Einstellungen (Regler-Symbol) → Backup speichern** und die Datei z. B. in iCloud Drive sichern.
   Wenn das nicht klappt, stattdessen **Backup als Text kopieren** nehmen.
2. In Pryzm: **Einstellungen → Backup importieren** und die Datei auswählen.
   Wenn du den Text kopiert hast, stattdessen **Backup-Text einfügen** nehmen.

## Updates einspielen

Die geänderten Dateien im Repository ersetzen: **Add file → Upload files**, dann **Commit changes**.
Am besten erhöhst du dabei in `sw.js` die Zeile `const VERSION = 'pryzm-1.2.0'` (z. B. auf `1.2.1`).
Die App zeigt danach beim Öffnen **„Neue Version verfügbar“** an. Deine Daten bleiben dabei erhalten.

## Wichtig

Wenn du die App vom Home-Bildschirm löschst, löscht iOS auch ihre Daten.
Exportiere deshalb regelmäßig ein Backup (**Einstellungen → Backup exportieren**).
Die App erinnert dich daran, wenn dein letztes Backup älter als 14 Tage ist.
