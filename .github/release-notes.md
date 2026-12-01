**Testversion – nicht für den produktiven Einsatz.** Diese Fassung dient zum Ausprobieren. Prüfen Sie jedes geschwärzte Dokument selbst, bevor Sie es weitergeben.

LocalRedact @VERSION schwärzt personenbezogene Daten in PDF- und DOCX-Dateien vollständig auf Ihrem Rechner. Die App baut keine Verbindung ins Internet auf.

## Herunterladen

| System | Datei |
|---|---|
| macOS (Apple Silicon, M1 und neuer) | die Datei mit der Endung `.dmg` |
| Windows 10/11 (64 Bit) | die Datei mit der Endung `.exe` |
| Linux (64 Bit) | die Datei mit der Endung `.AppImage` |

Jede Datei ist rund 1 GB groß, weil das Erkennungsmodell enthalten ist. Mit `SHA256SUMS.txt` können Sie prüfen, ob der Download vollständig ist.

## Installieren

Die Testversion ist **nicht mit einem Entwicklerzertifikat signiert**. Ihr System warnt deshalb beim ersten Start; das ist bei dieser Fassung zu erwarten.

**macOS**
1. Die `.dmg`-Datei öffnen und LocalRedact in den Ordner „Programme" ziehen.
2. LocalRedact starten. macOS meldet, dass die App nicht überprüft werden kann; auf „Fertig" klicken.
3. Systemeinstellungen → Datenschutz & Sicherheit öffnen, nach unten scrollen und bei LocalRedact „Dennoch öffnen" wählen.

**Windows**
1. Die `.exe`-Datei starten.
2. Erscheint „Der Computer wurde durch Windows geschützt", auf „Weitere Informationen" und dann „Trotzdem ausführen" klicken.
3. Dem Installationsassistenten folgen.

**Linux**
1. Die `.AppImage`-Datei ausführbar machen: `chmod +x LocalRedact-*.AppImage`
2. Starten. Je nach Distribution ist dafür das Paket `libfuse2` nötig.

## Was diese Fassung kann

- PDF und DOCX öffnen, auch mehrere gleichzeitig
- Personen, Adressen, Telefonnummern, E-Mail-Adressen und IBAN automatisch erkennen
- unsichtbaren Text (z. B. weiß auf weiß) erkennen und zur Schwärzung vorschlagen
- von Hand schwärzen, IFG-Modus mit Rechtsgründen
- Vorschau-Export und geschwärzter Export mit Prüfbericht

## Was fehlt

- Der Chat-Assistent ist noch nicht enthalten.
- Keine Intel-Macs, keine Windows- oder Linux-Rechner mit ARM-Prozessor.
- Keine automatischen Updates; neue Fassungen werden von Hand installiert.
- Text in Bildern und gescannten Seiten wird nicht erkannt.

Bekannte Lücken und der weitere Plan: [PLAN.md](https://github.com/christian-klng/localredact/blob/main/PLAN.md)

LocalRedact ist freie Software unter der AGPL-3.0. Der Quellcode liegt unter https://github.com/christian-klng/localredact. LocalRedact beruht auf EasyRedact vom BMZ-Datenlabor.
