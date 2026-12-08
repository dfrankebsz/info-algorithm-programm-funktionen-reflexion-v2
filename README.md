# Code im Sonnenbad – Funktionen & Reflexion (Version 3)

Erweiterung des vorhandenen Kurses. Der IT-Service im Sonnenbad bildet weiterhin den durchgängigen, fiktiven Praxisfall. Die vier vorhandenen Lernkapitel und die UML-Grafiken sind erhalten; die bisherigen Aufgaben-IDs bleiben bestehen. Die Inhalte beruhen auf dem hochgeladenen Kurs, nicht auf einem separat bereitgestellten Skript.

## Inhalt

| Kapitel | Aufgaben |
|---|---:|
| 1. Funktionen planen, definieren und aufrufen | 28 |
| 2. Funktionen mit Parametern | 32 |
| 3. Rückgabewerte und Funktionsketten | 36 |
| 4. Programme und Algorithmen reflektieren | 32 |
| 5. Abschlusstest | 12 |
| Gesamt | 140 |

Die Aufgaben stehen untereinander. Automatische Prüfung für eindeutige Antworten, Ausgabevorhersagen, Zuordnungen, Reihenfolgen und Diagrammbausteine; Freitext und Python-Code durch Selbstvergleich mit Musterlösung (Python in Thonny ausführen). Alle Aufgaben bieten Hinweise und Musterlösungen nach einer Rückfrage. Die vier Funktionslabore demonstrieren Aufrufablauf, Parameterübergabe, Rückgabeketten und Testfälle. Sie sind keine allgemeine Python-Ausführungsumgebung.

XP-Shop mit Avataren, Haustieren, Outfits und Hintergrundmotiven; Level, Serien, Sterne, Missionsziele, Trophäen, Boss-Aufgaben. Neun Kompetenzen können auf einer Skala von 1–5 eingeschätzt und reversibel als erledigt markiert werden. Glossar und PDF-Lernportfolio sind über die Navigation erreichbar.

## Veröffentlichung über GitHub und Netlify

1. ZIP entpacken; alle enthaltenen Dateien und Ordner einschließlich `netlify/functions`, `assets` und `icons` im GitHub-Repository ablegen. Die ZIP-Datei selbst muss nicht ins Repository.
2. In Netlify das GitHub-Repository als Site importieren. `netlify.toml` setzt Build-Befehl `npm run build`, Publish-Verzeichnis `dist` und Functions-Verzeichnis `netlify/functions`. Netlify installiert die Abhängigkeit `@netlify/blobs` aus `package.json`.
3. In Netlify unter den Projekteinstellungen → Environment variables die Variable `TEACHER_CODE` anlegen. Als Wert einen langen, zufälligen, nur Lehrkräften bekannten Code verwenden. Die Variable muss im Functions-Scope verfügbar sein. Keine weiteren AUTH-Variablen oder Supabase-Schlüssel erforderlich.
4. Deployment auslösen. Bei Änderungen des Codes erneut deployen. Kurs über die HTTPS-Adresse öffnen.
5. Lehrkraft: Registrierung → Rolle Lehrer → Klasse, Nickname, Passwort und Lehrer-Code. Schüler: Registrierung → Rolle Schüler → dieselbe Klassenbezeichnung, eigener Nickname und Passwort. Groß-/Kleinschreibung und äußere Leerzeichen werden bei der Zuordnung normalisiert. Der Code gilt für die gesamte Site; Lehrkräfte sollten sich für jede betreute Klasse separat registrieren und den Code nicht an Lernende weitergeben.

Dokumentation: https://docs.netlify.com/build/functions/environment-variables/ und https://docs.netlify.com/build/data-and-storage/netlify-blobs/.

## Konten, Speicherung und Datenschutz

- Gastmodus: lokal im Browser; Daten können durch Löschen der Browserdaten verloren gehen. Nach Anmeldung werden beantwortete Aufgaben, Lösungsstatus, XP, Inventar und Checkliste in Netlify Blobs gespeichert. Beim Erstellen eines neuen Schülerkontos kann der Gaststand übernommen werden.
- Schüler/Lehrer-Zugänge werden klassenbezogen serverseitig kontrolliert. Passwörter werden mit scrypt und individuellem Salt gehasht, Sitzungen durch zufällige HttpOnly-/Secure-Cookies geschützt. Der Lehrer-Code steht ausschließlich in Netlify Functions.
- Blob-Speicher in `eu-central-1` (Frankfurt). Die vorhandenen Store-Namen werden beibehalten, sodass bei einem Update derselben Netlify-Site bestehende Konten und Lernstände grundsätzlich erhalten bleiben. Bei einer neuen Site werden neue Stores angelegt. Es erfolgt keine automatische Übertragung zwischen Sites.
- Der Lehrerbereich zeigt je Schüler die Gesamt- und Kapitelstände an. Er kann die Lernstände eines Schülers oder der gesamten eigenen Klasse zurücksetzen, Schülerkonten löschen und Passwörter neu setzen. Zurücksetzen und Passwortänderung beenden vorhandene Sitzungen. Schüler melden sich danach erneut an.
- Die Cloud-Speicherung ist für nacheinander verwendete Geräte vorgesehen. Vor einem Gerätewechsel auf „Online gespeichert“ achten. Gleichzeitige Bearbeitung auf mehreren Geräten kann zum Überschreiben des jeweils früheren vollständigen Lernstands führen. Ohne Online-Synchronisation sind lokale Änderungen nicht auf anderen Geräten verfügbar. Offline-Bearbeitung als angemeldeter Nutzer über einen Browser-Neustart ist nicht garantiert.
- XP und Selbstkontrolle sind motivierende Lernhilfen, keine manipulationssichere Leistungsbewertung. Lernende können technisch ihren eigenen Browserzustand verändern; Musterlösungen sind clientseitig verfügbar. Der Abschlusstest ist daher eine Lernkontrolle, keine abgesicherte Prüfung.
- Für die Schule: Datenschutzhinweise, Rechtsgrundlage, Auftragsverarbeitung, Löschkonzept, Zugangsschutz und Einsatzfreigabe prüfen. Keine echten Namen oder sonstige personenbezogene Daten in Aufgaben eingeben. Die Speicherung in Frankfurt allein garantiert keine vollständige Datenschutzkonformität. Die fachliche und redaktionelle Freigabe steht bei der Lehrkraft.

## PDF-Lernportfolio

Im Menü „Antworten als PDF“ auswählen. Die Druckansicht enthält Aufgabenstellung, eigenen Antworttext (oder Auswahl), Status und Selbsteinschätzung für alle bearbeiteten Aufgaben. Im Druckdialog „Als PDF speichern“ wählen. Auf Mobilgeräten ggf. das Teilen-/Drucken-Menü des Browsers verwenden. Bestehende alte Lösungsstatus ohne gespeicherte Antworten können nicht nachträglich rekonstruiert werden.

## Lokale Prüfung

`npm run build` erstellt `dist`. Die statischen Dateien können über einen lokalen Webserver geöffnet werden; Konten funktionieren erst mit Netlify Functions/Blobs (Netlify Dev oder echtes Deployment). JavaScript-Syntax, Python-Musterlösungen, Ausgabevorhersagen, Browseroberfläche und mobile Einspaltenansicht wurden lokal geprüft. Das echte Netlify-Deployment und die Online-Synchronisation müssen auf der Ziel-Site mit Testkonten verifiziert werden.

Check vor Unterricht: zwei Schülerkonten in unterschiedlichen Klassen, ein Lehrerkonto in einer Klasse anlegen. Aufgaben lösen, Antwort und XP speichern, auf einem zweiten Gerät mit demselben Konto anmelden, Klassenfilter prüfen. Danach Rücksetzen, Löschen und Passwortänderung mit Testkonten prüfen. Keine echten Schülerdaten für den technischen Ersttest verwenden.
