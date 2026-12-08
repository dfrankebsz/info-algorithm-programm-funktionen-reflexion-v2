"use strict";

const chapters = {
  "1": {
    "id": 1,
    "icon": "🧩",
    "title": "Funktionen planen, definieren und aufrufen",
    "subtitle": "Programme in verständliche Teilaufgaben zerlegen",
    "description": "Sie erkennen geeignete Teilalgorithmen, definieren einfache Funktionen und verstehen den Ablauf beim Funktionsaufruf.",
    "tags": [
      "Modularisierung",
      "def",
      "Funktionsaufruf"
    ],
    "intro": "<div class=\"content-card\"><h2>🏪 Roter Faden: IT-Service im Sonnenbad</h2><p>Der digitale Servicebereich des Sonnenbads automatisiert wiederkehrende Berechnungen und Ausgaben. Damit Programme übersichtlich bleiben, werden größere Abläufe in <strong>Teilalgorithmen</strong> zerlegt und als <strong>Funktionen</strong> umgesetzt.</p><div class=\"callout\"><span class=\"callout-icon\">🎯</span><div><strong>Ihr Ziel</strong><br>Sie können sinnvolle Teilaufgaben erkennen, einfache Funktionen definieren und gezielt aufrufen.</div></div></div><div class=\"content-card\"><h2>1. Modularisierung</h2><p><strong>Modularisierung</strong> bedeutet, einen großen Algorithmus in kleinere, klar benannte Teilalgorithmen zu zerlegen. Eine Funktion sollte möglichst <strong>eine fachlich zusammenhängende Aufgabe</strong> übernehmen.</p><figure class=\"explain-figure\"><img src=\"assets/uml/00_modularisierung.svg\" alt=\"Schaubild zur Modularisierung\"><figcaption>Ein Gesamtproblem wird in klar abgegrenzte Teilaufgaben zerlegt.</figcaption></figure></div><div class=\"content-card\"><h2>2. Funktionen definieren</h2><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def zeige_status():\n    print(\"Auswertung abgeschlossen\")</pre></div><p><code>def</code> beginnt die Definition. Die Kopfzeile endet mit einem Doppelpunkt; der <strong>Funktionskörper</strong> ist eingerückt.</p></div><div class=\"content-card\"><h2>3. Funktionen aufrufen</h2><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>print(\"Start\")\nzeige_status()\nprint(\"Ende\")</pre></div><p>Die Definition allein führt noch nichts aus. Erst der <strong>Funktionsaufruf</strong> mit runden Klammern startet den Funktionskörper.</p><figure class=\"explain-figure\"><img src=\"assets/uml/02_funktion_aufrufen.svg\" alt=\"UML zum Funktionsaufruf\"><figcaption>Der Hauptalgorithmus ruft einen Teilalgorithmus auf und wird danach fortgesetzt.</figcaption></figure></div><div class=\"content-card\"><h2>1.4 Ablauf und Wiederverwendung</h2><p>Der <strong>Hauptalgorithmus</strong> bestimmt, wann ein Teilalgorithmus ausgeführt wird. Nach Ende des Funktionskörpers läuft das Programm nach dem Aufruf weiter. Eine Definition kann beliebig oft aufgerufen werden.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def zeige_linie():\n    print(&quot;---&quot;)\n\nzeige_linie()\nprint(&quot;Kasse&quot;)\nzeige_linie()</pre></div><p>Ausgabe: zwei Trennlinien mit „Kasse“ dazwischen. In Thonny speichern Sie das Skript als .py-Datei und starten es über die grüne Ausführen-Schaltfläche.</p><div id=\"call-demo\"></div></div>",
    "toolcard": "<div class=\"content-card\"><h2>🧰 Werkzeugkarte</h2><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def funktionsname():\n    print(\"Aktion\")\n\nfunktionsname()</pre></div><ul><li><strong>Definition:</strong> beginnt mit <code>def</code></li><li><strong>Funktionsname:</strong> beschreibt eine Tätigkeit</li><li><strong>Funktionskörper:</strong> eingerückt</li><li><strong>Aufruf:</strong> Name mit runden Klammern</li></ul></div>",
    "tasks": [
      {
        "id": "1-e1",
        "level": "entry",
        "title": "Geeignete Funktionskandidaten",
        "xp": 10,
        "type": "multi",
        "prompt": "Welche Programmteile eignen sich als eigenständige Funktionen?",
        "options": [
          "Rabattbetrag berechnen",
          "Deckungsbeitrag berechnen",
          "Jede einzelne Variablenzuweisung zwingend auslagern",
          "Tabellenkopf mehrfach ausgeben",
          "Beliebige zwei nicht zusammenhängende Zeilen bündeln"
        ],
        "correct": [
          0,
          1,
          3
        ],
        "hint": "Suchen Sie klar abgegrenzte oder wiederkehrende Aufgaben.",
        "explanation": "Geeignet sind fachlich zusammenhängende oder wiederkehrende Teilaufgaben.",
        "afb": 1
      },
      {
        "id": "1-e2",
        "level": "entry",
        "title": "Bestandteile einer Funktion",
        "xp": 10,
        "type": "mapping",
        "prompt": "Ordnen Sie die Begriffe zu.",
        "categories": [
          "Schlüsselwort",
          "Funktionsname",
          "Funktionskörper",
          "Funktionsaufruf"
        ],
        "items": [
          [
            "def",
            "Schlüsselwort"
          ],
          [
            "zeige_status",
            "Funktionsname"
          ],
          [
            "eingerückte Anweisungen",
            "Funktionskörper"
          ],
          [
            "zeige_status()",
            "Funktionsaufruf"
          ]
        ],
        "hint": "Achten Sie auf Definition, Name, Einrückung und Aufruf.",
        "explanation": "Die vier Bestandteile erfüllen unterschiedliche Rollen.",
        "afb": 1
      },
      {
        "id": "1-e3",
        "level": "entry",
        "title": "Definition erkennen",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Kopfzeile definiert eine parameterlose Funktion?",
        "explanation": "def, Name, Klammern und Doppelpunkt bilden die Kopfzeile.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "def meldung():",
          "meldung()",
          "def meldung",
          "print(meldung)"
        ],
        "correct": 0,
        "afb": 1
      },
      {
        "id": "1-e4",
        "level": "entry",
        "title": "Definition und Ausführung",
        "xp": 10,
        "type": "single",
        "prompt": "Das Anlegen einer Funktionsdefinition führt ihren eingerückten Körper sofort aus.",
        "explanation": "Die Definition erzeugt die Funktion; erst der Aufruf führt ihren Körper aus.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 1,
        "afb": 1
      },
      {
        "id": "1-e5",
        "level": "entry",
        "title": "Funktionsname wählen",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Bezeichnung passt am besten zu einer Funktion, die eine Kassenüberschrift ausgibt?",
        "explanation": "Der Name beschreibt die Tätigkeit.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "x",
          "zeige_kassenkopf",
          "berechne_steuer",
          "print2"
        ],
        "correct": 1,
        "afb": 1
      },
      {
        "id": "1-e6",
        "level": "entry",
        "title": "Einrückung",
        "xp": 10,
        "type": "single",
        "prompt": "Einrückungen markieren in Python den Funktionskörper.",
        "explanation": "Anweisungen im Körper sind gegenüber der Kopfzeile eingerückt.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 0,
        "afb": 1
      },
      {
        "id": "1-e7",
        "level": "entry",
        "title": "Teilalgorithmus",
        "xp": 10,
        "type": "single",
        "prompt": "Was ist ein Vorteil der Modularisierung?",
        "explanation": "Teilaufgaben können einzeln entwickelt und getestet werden.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Jede Funktion muss eine Schleife enthalten.",
          "Das Programm lässt sich in verständliche, einzeln prüfbare Teile gliedern.",
          "Alle Variablen werden automatisch gelöscht."
        ],
        "correct": 1,
        "afb": 1
      },
      {
        "id": "1-t1",
        "level": "training",
        "title": "Ausgabe vorhersagen",
        "xp": 20,
        "type": "textExact",
        "prompt": "Welche Ausgabe entsteht?\ndef zeige_meldung():\n    print(\"Prüfung fertig\")\n\nprint(\"Start\")\nzeige_meldung()\nprint(\"Ende\")",
        "answers": [
          "Start\nPrüfung fertig\nEnde"
        ],
        "hint": "Die Funktion wird zwischen den beiden print-Anweisungen aufgerufen.",
        "explanation": "Der Funktionskörper läuft genau an der Aufrufstelle.",
        "afb": 2
      },
      {
        "id": "1-t2",
        "level": "training",
        "title": "Einfache Funktion schreiben",
        "xp": 20,
        "type": "code",
        "prompt": "Definieren Sie eine Funktion zeige_tagesbericht(), die zwei Überschriften ausgibt. Rufen Sie die Funktion anschließend einmal auf.",
        "starter": "",
        "required": [
          "def zeige_tagesbericht():",
          "print(",
          "zeige_tagesbericht()"
        ],
        "normalizeCode": true,
        "hint": "Definition zuerst, Aufruf danach.",
        "explanation": "Die Funktion benötigt keine Parameter.",
        "solutionCode": "def zeige_tagesbericht():\n    print(\"Tagesbericht\")\n    print(\"IT-Service Sonnenbad\")\n\nzeige_tagesbericht()",
        "afb": 2
      },
      {
        "id": "1-t3",
        "level": "training",
        "title": "Doppelten Code vermeiden",
        "xp": 20,
        "type": "code",
        "prompt": "Eine Überschrift wird dreimal benötigt. Definieren Sie zeige_tabellenkopf() und rufen Sie die Funktion dreimal auf.",
        "starter": "",
        "required": [
          "def zeige_tabellenkopf():",
          "zeige_tabellenkopf()"
        ],
        "normalizeCode": true,
        "hint": "Die Ausgabelogik steht nur einmal im Funktionskörper.",
        "explanation": "Mehrfach benötigter Code ist ein typischer Anlass für Funktionen.",
        "solutionCode": "def zeige_tabellenkopf():\n    print(\"Artikel | Bestand\")\n\nzeige_tabellenkopf()\nzeige_tabellenkopf()\nzeige_tabellenkopf()",
        "afb": 2
      },
      {
        "id": "1-t4",
        "level": "training",
        "title": "UML: Funktionsaufruf ordnen",
        "xp": 20,
        "type": "order",
        "prompt": "Bringen Sie die Schritte in die richtige Reihenfolge.",
        "items": [
          "Hauptprogramm startet",
          "Funktion wird aufgerufen",
          "Funktionskörper wird ausgeführt",
          "Hauptprogramm läuft nach dem Aufruf weiter"
        ],
        "hint": "Der Funktionskörper wird erst nach dem Aufruf ausgeführt.",
        "explanation": "Nach dem Teilalgorithmus kehrt die Ausführung in den Hauptalgorithmus zurück.",
        "bonus": true,
        "afb": 2
      },
      {
        "id": "1-t5",
        "level": "training",
        "title": "Aufruf zweimal",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\ndef signal():\n    print(\"Bereit\")\nsignal()\nsignal()",
        "explanation": "Jeder Aufruf führt den Körper erneut aus.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "Bereit\nBereit"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "1-t6",
        "level": "training",
        "title": "Nicht aufgerufene Funktion",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\ndef hinweis():\n    print(\"Kasse offen\")\nprint(\"Start\")",
        "explanation": "Die Funktion ist definiert, aber nicht aufgerufen.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "Start"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "1-t7",
        "level": "training",
        "title": "Zwei Funktionen im Wechsel",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\ndef oeffnen():\n    print(\"Offen\")\ndef schliessen():\n    print(\"Zu\")\noeffnen()\nschliessen()\noeffnen()",
        "explanation": "Die Reihenfolge der Aufrufe bestimmt die Ausgabe.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "Offen\nZu\nOffen"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "1-t8",
        "level": "training",
        "title": "Kassenstart ausgeben",
        "xp": 20,
        "type": "code",
        "prompt": "Definieren Sie zeige_start(), das die Zeilen „Kasse“ und „Bereit“ ausgibt. Rufen Sie die Funktion zweimal auf.",
        "explanation": "Erwartet: Kasse, Bereit, Kasse, Bereit (je eine Zeile).",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def zeige_start():\n    print(\"Kasse\")\n    print(\"Bereit\")\n\nzeige_start()\nzeige_start()",
        "starter": "",
        "afb": 2
      },
      {
        "id": "1-t9",
        "level": "training",
        "title": "Syntax reparieren",
        "xp": 20,
        "type": "code",
        "prompt": "Korrigieren Sie den Code und führen Sie ihn aus.\ndef meldung()\nprint(\"OK\")\nmeldung",
        "explanation": "Doppelpunkt, Einrückung und Aufrufklammern ergänzen. Ausgabe: OK.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def meldung():\n    print(\"OK\")\n\nmeldung()",
        "starter": "",
        "afb": 2
      },
      {
        "id": "1-t10",
        "level": "training",
        "title": "Funktionsdefinition aufbauen",
        "xp": 20,
        "type": "order",
        "prompt": "Ordnen Sie die Schritte beim Schreiben und anschließenden Ausführen einer Funktion.",
        "explanation": "Die Definition muss vor dem Aufruf ausgeführt worden sein.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "items": [
          "Kopfzeile mit def schreiben",
          "Funktionskörper eingerückt ergänzen",
          "Aufruf außerhalb des Körpers schreiben",
          "Programm ausführen"
        ],
        "afb": 2
      },
      {
        "id": "1-t11",
        "level": "training",
        "title": "Aufrufdiagramm zusammensetzen",
        "xp": 20,
        "type": "umlBuilder",
        "prompt": "Ordnen Sie die Bausteine dem vereinfachten Ablauf eines Kassenstarts zu. Ziehen oder tippen Sie die Karten. ",
        "explanation": "Der Aufruf übergibt die Kontrolle an den Körper; anschließend läuft das Hauptprogramm weiter.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "palette": [
          {
            "id": "c0",
            "kind": "Baustein",
            "label": "print(\"Start\")"
          },
          {
            "id": "c1",
            "kind": "Baustein",
            "label": "zeige_status()"
          },
          {
            "id": "c2",
            "kind": "Baustein",
            "label": "print(\"Bereit\")"
          },
          {
            "id": "c3",
            "kind": "Baustein",
            "label": "print(\"Ende\")"
          }
        ],
        "slots": [
          {
            "id": "s0",
            "label": "1 · Hauptprogramm"
          },
          {
            "id": "s1",
            "label": "2 · Aufruf"
          },
          {
            "id": "s2",
            "label": "3 · Funktionskörper"
          },
          {
            "id": "s3",
            "label": "4 · Fortsetzung"
          }
        ],
        "correct": {
          "s0": "c0",
          "s1": "c1",
          "s2": "c2",
          "s3": "c3"
        },
        "afb": 2
      },
      {
        "id": "1-t12",
        "level": "training",
        "title": "Ausgabe auslagern",
        "xp": 20,
        "type": "code",
        "prompt": "Lagern Sie die wiederholte Ausgabe „---“ in trennlinie() aus. Geben Sie zwischen zwei Trennlinien „Tageskasse“ aus.",
        "explanation": "Eine einzige Definition, zwei Aufrufe; Ausgabe: --- / Tageskasse / ---.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def trennlinie():\n    print(\"---\")\n\ntrennlinie()\nprint(\"Tageskasse\")\ntrennlinie()",
        "starter": "",
        "afb": 2
      },
      {
        "id": "1-t13",
        "level": "training",
        "title": "Aufruf aus einer Funktion",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\ndef zeige_kopf():\n    print(\"Bericht\")\ndef zeige_seite():\n    zeige_kopf()\n    print(\"Daten\")\nzeige_seite()",
        "explanation": "Der äußere Aufruf startet zeige_seite; diese ruft zeige_kopf auf.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "Bericht\nDaten"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "1-t14",
        "level": "training",
        "title": "Wiederholung mit Schleife",
        "xp": 20,
        "type": "code",
        "prompt": "Definieren Sie signal(), das „Kontrolle“ ausgibt. Rufen Sie die Funktion mit einer for-Schleife viermal auf.",
        "explanation": "Vier Aufrufe und vier Ausgabezeilen.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def signal():\n    print(\"Kontrolle\")\n\nfor i in range(4):\n    signal()",
        "starter": "",
        "afb": 2
      },
      {
        "id": "1-c1",
        "level": "challenge",
        "title": "Modularen Programmaufbau begründen",
        "xp": 30,
        "type": "text",
        "prompt": "Ein Programm berechnet Rabatt, Bezugspreis und Deckungsbeitrag und gibt anschließend eine Zusammenfassung aus. Schlagen Sie mindestens drei sinnvolle Funktionen vor und begründen Sie Ihre Zerlegung.",
        "multiline": true,
        "hint": "Trennen Sie fachlich eigenständige Berechnungen und Ausgabe.",
        "explanation": "Sinnvolle Teilalgorithmen sind klar abgegrenzt und gut benannt.",
        "selfCheckSolution": "Möglich wären z. B. berechne_rabatt(), berechne_bezugspreis() und berechne_deckungsbeitrag(). Eine weitere Funktion könnte die Ergebnisübersicht ausgeben. Die Zerlegung reduziert Wiederholungen, verbessert Lesbarkeit und erlaubt, Teilberechnungen einzeln zu testen.",
        "afb": 3
      },
      {
        "id": "1-c3",
        "level": "challenge",
        "title": "Sinnvolle Funktionsgrenzen",
        "xp": 30,
        "type": "text",
        "prompt": "Das IT-Team plant einen Tagesabschluss: Einnahmen addieren, Ausgaben addieren, Differenz ermitteln, Bericht ausgeben. Entwerfen Sie eine Funktionszerlegung und begründen Sie, welche Teile getrennt werden sollten.",
        "explanation": "Vier Funktionen, etwa summiere_einnahmen, summiere_ausgaben, berechne_saldo und zeige_bericht. Berechnungen und Darstellung sind getrennt und können unabhängig getestet und geändert werden.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Vier Funktionen, etwa summiere_einnahmen, summiere_ausgaben, berechne_saldo und zeige_bericht. Berechnungen und Darstellung sind getrennt und können unabhängig getestet und geändert werden.",
        "afb": 3
      },
      {
        "id": "1-c4",
        "level": "challenge",
        "title": "Verschachtelter Bericht",
        "xp": 30,
        "type": "code",
        "prompt": "Entwickeln Sie zeige_kopf(), zeige_fuss() und zeige_bericht(). Die dritte Funktion ruft die ersten beiden auf und gibt dazwischen „Bestandsprüfung“ aus. Rufen Sie nur zeige_bericht() aus dem Hauptprogramm auf.",
        "explanation": "Ausgabe: Sonnenbad / Bestandsprüfung / Ende. Die Bausteine sind separat wiederverwendbar.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def zeige_kopf():\n    print(\"Sonnenbad\")\n\ndef zeige_fuss():\n    print(\"Ende\")\n\ndef zeige_bericht():\n    zeige_kopf()\n    print(\"Bestandsprüfung\")\n    zeige_fuss()\n\nzeige_bericht()",
        "starter": "",
        "afb": 3
      },
      {
        "id": "1-c5",
        "level": "challenge",
        "title": "Aufruf vor Definition",
        "xp": 30,
        "type": "text",
        "prompt": "Analysieren Sie den Ablauf und korrigieren Sie ihn. Begründen Sie die Ursache.\nzeige_status()\ndef zeige_status():\n    print(\"OK\")",
        "explanation": "Bei einem eigenständigen Skript ist der Name beim ersten Aufruf noch nicht definiert (NameError). Verschieben Sie den Aufruf unter die vollständige Definition. Dann erscheint OK.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Bei einem eigenständigen Skript ist der Name beim ersten Aufruf noch nicht definiert (NameError). Verschieben Sie den Aufruf unter die vollständige Definition. Dann erscheint OK.",
        "afb": 3
      },
      {
        "id": "1-c6",
        "level": "challenge",
        "title": "Wartbarkeit beurteilen",
        "xp": 30,
        "type": "text",
        "prompt": "Eine Entwicklerin lagert jede einzelne print-Anweisung in eine eigene Funktion aus. Beurteilen Sie, ob das immer sinnvoll ist, und schlagen Sie ein besseres Kriterium vor.",
        "explanation": "Nicht jede einzelne Zeile verdient eine Funktion. Eine Funktion sollte eine fachlich zusammenhängende, wiederkehrende oder separat prüfbare Aufgabe erfüllen. Zu kleine Bausteine können den Lesefluss verschlechtern.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Nicht jede einzelne Zeile verdient eine Funktion. Eine Funktion sollte eine fachlich zusammenhängende, wiederkehrende oder separat prüfbare Aufgabe erfüllen. Zu kleine Bausteine können den Lesefluss verschlechtern.",
        "afb": 3
      },
      {
        "id": "1-c7",
        "level": "challenge",
        "title": "Bonus: Schichtübergabe",
        "xp": 30,
        "type": "code",
        "prompt": "Entwerfen Sie drei parameterlose Funktionen für Startmeldung, Kontrollmeldung und Abschlussmeldung. Eine vierte Funktion führt alle drei in der richtigen Reihenfolge aus. Rufen Sie diese zweimal auf.",
        "explanation": "Zweimal die Folge Start, Kontrolle, Ende. Die Übergabe ist modular aufgebaut.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def start():\n    print(\"Start\")\n\ndef kontrolle():\n    print(\"Kontrolle\")\n\ndef ende():\n    print(\"Ende\")\n\ndef schicht():\n    start()\n    kontrolle()\n    ende()\n\nschicht()\nschicht()",
        "starter": "",
        "bonus": true,
        "afb": 3
      },
      {
        "id": "1-c2",
        "level": "challenge",
        "title": "Boss: Fehlerhafte Funktion analysieren",
        "xp": 30,
        "type": "multi",
        "prompt": "Welche Probleme enthält der Code?\ndef status()\nprint(\"OK\")\nstatus",
        "options": [
          "Doppelpunkt nach der Kopfzeile fehlt",
          "Funktionskörper ist nicht eingerückt",
          "Beim Aufruf fehlen runde Klammern",
          "def darf nie verwendet werden",
          "Der Funktionsname ist grundsätzlich ungültig"
        ],
        "correct": [
          0,
          1,
          2
        ],
        "hint": "Prüfen Sie Syntax der Definition und des Aufrufs.",
        "explanation": "Es fehlen Doppelpunkt, Einrückung und korrekter Aufruf.",
        "bonus": true,
        "afb": 3
      }
    ]
  },
  "2": {
    "id": 2,
    "icon": "🎛️",
    "title": "Funktionen mit Parametern",
    "subtitle": "Werte flexibel an Funktionen übergeben",
    "description": "Sie unterscheiden Parameter und Argumente und entwickeln Funktionen, die mit unterschiedlichen Eingabewerten arbeiten.",
    "tags": [
      "Parameter",
      "Argumente",
      "Wiederverwendung"
    ],
    "intro": "<div class=\"content-card\"><h2>🔁 Eine Funktion für viele Werte</h2><p>Eine Funktion wird besonders nützlich, wenn sie nicht nur mit einem fest eingebauten Wert arbeitet. <strong>Parameter</strong> sind Platzhalter in der Funktionsdefinition; beim Aufruf werden konkrete <strong>Argumente</strong> übergeben.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def zeige_bestand(artikel, bestand):\n    print(artikel, bestand)\n\nzeige_bestand(\"Headset\", 12)\nzeige_bestand(\"Tablet\", 7)</pre></div></div><div class=\"content-card\"><h2>Parameter und Argument</h2><p>In <code>def zeige_bestand(artikel, bestand):</code> sind <strong>artikel</strong> und <strong>bestand</strong> Parameter. Im Aufruf <code>zeige_bestand(\"Headset\", 12)</code> sind <strong>\"Headset\"</strong> und <strong>12</strong> Argumente.</p><figure class=\"explain-figure\"><img src=\"assets/uml/03_parameter.svg\" alt=\"UML zu Parametern\"><figcaption>Beim Aufruf werden konkrete Werte in den Teilalgorithmus übergeben.</figcaption></figure></div><div class=\"content-card\"><h2>Allgemeine Berechnungen</h2><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def zeige_prozentwert(grundwert, prozentsatz):\n    wert = grundwert * prozentsatz / 100\n    print(wert)</pre></div><p>Die gleiche Funktionslogik kann mit vielen verschiedenen Argumenten wiederverwendet werden.</p></div><div class=\"content-card\"><h2>2.3 Argumente und Rechenwege</h2><p>Bei einem <strong>positionsgebundenen Argument</strong> entscheidet die Position über die Zuordnung. Argumente dürfen auch Variablen oder berechnete Ausdrücke sein. Fehlt ein erforderliches Argument, entsteht ein TypeError.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def zeige_wert(menge, preis):\n    print(menge * preis)\n\nanzahl = 7\nzeige_wert(anzahl, 4)</pre></div><p>Rechenweg: 7 × 4 = 28. Die Funktion verarbeitet einen Datensatz; eine Schleife kann sie für mehrere Datensätze aufrufen.</p><div id=\"parameter-demo\"></div></div>",
    "toolcard": "<div class=\"content-card\"><h2>🧰 Werkzeugkarte: Parameter</h2><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def funktion(parameter1, parameter2):\n    print(parameter1, parameter2)\n\nfunktion(argument1, argument2)</pre></div><ul><li><strong>Parameter:</strong> Platzhalter in der Definition</li><li><strong>Argument:</strong> konkreter Wert beim Aufruf</li><li>Reihenfolge und Anzahl müssen zum Funktionskopf passen.</li></ul></div>",
    "tasks": [
      {
        "id": "2-e1",
        "level": "entry",
        "title": "Parameter oder Argument?",
        "xp": 10,
        "type": "mapping",
        "prompt": "Ordnen Sie die Bestandteile zu: def berechne(preis, menge): ... berechne(12.5, 8)",
        "categories": [
          "Parameter",
          "Argument"
        ],
        "items": [
          [
            "preis",
            "Parameter"
          ],
          [
            "menge",
            "Parameter"
          ],
          [
            "12.5",
            "Argument"
          ],
          [
            "8",
            "Argument"
          ]
        ],
        "hint": "Parameter stehen in der Definition.",
        "explanation": "Argumente liefern beim Aufruf die konkreten Werte.",
        "afb": 1
      },
      {
        "id": "2-e2",
        "level": "entry",
        "title": "Richtiger Aufruf",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Zeile ruft die Funktion korrekt auf?\ndef zeige_preis(name, preis): ...",
        "options": [
          "zeige_preis",
          "zeige_preis()",
          "zeige_preis(\"Adapter\", 19.90)",
          "def zeige_preis(\"Adapter\", 19.90)"
        ],
        "correct": 2,
        "hint": "Zwei Parameter benötigen zwei Argumente.",
        "explanation": "Der Aufruf verwendet den Namen, Klammern und zwei Argumente.",
        "afb": 1
      },
      {
        "id": "2-e3",
        "level": "entry",
        "title": "Parameter erkennen",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Elemente sind Parameter?\ndef zeige_preis(artikel, preis):",
        "explanation": "Parameter sind Namen in der Kopfzeile.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "artikel und preis",
          "zeige_preis",
          "def",
          "die runden Klammern"
        ],
        "correct": 0,
        "afb": 1
      },
      {
        "id": "2-e4",
        "level": "entry",
        "title": "Argumente erkennen",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Argumente werden übergeben?\nzeige_preis(\"Saft\", 2.5)",
        "explanation": "Argumente sind konkrete Werte oder Ausdrücke am Aufruf.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "artikel und preis",
          "Saft und 2.5",
          "zeige_preis",
          "keine"
        ],
        "correct": 1,
        "afb": 1
      },
      {
        "id": "2-e5",
        "level": "entry",
        "title": "Reihenfolge",
        "xp": 10,
        "type": "single",
        "prompt": "Bei positionsgebundenen Argumenten erfolgt die Zuordnung nach ihrer Reihenfolge.",
        "explanation": "Das erste Argument wird dem ersten Parameter zugeordnet usw.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 0,
        "afb": 1
      },
      {
        "id": "2-e6",
        "level": "entry",
        "title": "Anzahl der Argumente",
        "xp": 10,
        "type": "single",
        "prompt": "Eine Funktion mit zwei erforderlichen Parametern lässt sich ohne Argumente aufrufen.",
        "explanation": "Ohne Standardwerte müssen beide Argumente übergeben werden.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 1,
        "afb": 1
      },
      {
        "id": "2-e7",
        "level": "entry",
        "title": "Flexibilität",
        "xp": 10,
        "type": "single",
        "prompt": "Warum werden Parameter verwendet?",
        "explanation": "Parameter machen die Funktion wiederverwendbar.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Um unterschiedliche Eingaben mit derselben Logik zu verarbeiten.",
          "Damit die Funktion automatisch ausgeführt wird.",
          "Damit jede Ausgabe gleich bleibt."
        ],
        "correct": 0,
        "afb": 1
      },
      {
        "id": "2-e8",
        "level": "entry",
        "title": "Lokaler Parameter",
        "xp": 10,
        "type": "single",
        "prompt": "Welchen Wert hat menge im Funktionskörper bei zeige(4), wenn die Definition def zeige(menge): lautet?",
        "explanation": "Der Wert 4 wird dem Parameter menge zugewiesen.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "0",
          "4",
          "zeige",
          "Keinen"
        ],
        "correct": 1,
        "afb": 1
      },
      {
        "id": "2-t1",
        "level": "training",
        "title": "Flexible Rabattfunktion",
        "xp": 20,
        "type": "code",
        "prompt": "Definieren Sie zeige_rabatt(listenpreis, rabatt_satz). Die Funktion soll den Rabattbetrag berechnen und ausgeben. Rufen Sie sie mit 250 und 8 auf.",
        "starter": "",
        "required": [
          "def zeige_rabatt(",
          "listenpreis",
          "rabatt_satz",
          "*",
          "/100",
          "zeige_rabatt(250,8)"
        ],
        "normalizeCode": true,
        "hint": "Rabattbetrag = Listenpreis · Rabattsatz / 100.",
        "explanation": "Parameter machen dieselbe Berechnung für verschiedene Werte nutzbar.",
        "solutionCode": "def zeige_rabatt(listenpreis, rabatt_satz):\n    rabatt = listenpreis * rabatt_satz / 100\n    print(rabatt)\n\nzeige_rabatt(250, 8)",
        "afb": 2
      },
      {
        "id": "2-t2",
        "level": "training",
        "title": "Aufrufe verfolgen",
        "xp": 20,
        "type": "textExact",
        "prompt": "Welche drei Zahlen werden ausgegeben?\ndef zeige_doppelt(wert):\n    print(wert * 2)\n\nzeige_doppelt(4)\nzeige_doppelt(7)\nzeige_doppelt(10)",
        "answers": [
          "8\n14\n20"
        ],
        "hint": "Jeder Aufruf verwendet ein neues Argument.",
        "explanation": "Der Parameter wert erhält nacheinander 4, 7 und 10.",
        "afb": 2
      },
      {
        "id": "2-t3",
        "level": "training",
        "title": "Materialkosten parametrisieren",
        "xp": 20,
        "type": "code",
        "prompt": "Definieren Sie zeige_materialkosten(menge, preis). Berechnen und drucken Sie menge * preis. Testen Sie die Funktion mit 15 und 4.80.",
        "starter": "",
        "required": [
          "def zeige_materialkosten(",
          "menge",
          "preis",
          "menge*preis",
          "zeige_materialkosten(15,4.80)"
        ],
        "normalizeCode": true,
        "hint": "Die Berechnung erfolgt im Funktionskörper.",
        "explanation": "Die Funktion ist für unterschiedliche Mengen und Preise wiederverwendbar.",
        "solutionCode": "def zeige_materialkosten(menge, preis):\n    kosten = menge * preis\n    print(kosten)\n\nzeige_materialkosten(15, 4.80)",
        "afb": 2
      },
      {
        "id": "2-t4",
        "level": "training",
        "title": "Parameter-Reihenfolge prüfen",
        "xp": 20,
        "type": "single",
        "prompt": "Gegeben ist def zeige_daten(artikel, bestand, preis): ... Welche Aussage ist richtig?",
        "options": [
          "Die Reihenfolge der Argumente ist unwichtig.",
          "Beim Aufruf sollten die Argumente in der vorgesehenen Reihenfolge übergeben werden.",
          "Parameter dürfen nur Zahlen sein.",
          "Eine Funktion darf höchstens einen Parameter besitzen."
        ],
        "correct": 1,
        "hint": "Die Position ordnet Argumente den Parametern zu.",
        "explanation": "Positionsargumente werden der Reihenfolge nach zugeordnet.",
        "bonus": true,
        "afb": 2
      },
      {
        "id": "2-t5",
        "level": "training",
        "title": "Ein Argument",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\ndef schild(name):\n    print(\"Artikel:\", name)\nschild(\"Chips\")",
        "explanation": "name wird mit Chips belegt.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "Artikel: Chips"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "2-t6",
        "level": "training",
        "title": "Zwei Argumente",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\ndef kosten(menge, preis):\n    print(menge * preis)\nkosten(6, 3)\nkosten(2, 8)",
        "explanation": "6 × 3 = 18, 2 × 8 = 16.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "18\n16"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "2-t7",
        "level": "training",
        "title": "Variable als Argument",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\ndef zeige(n):\n    print(n + 2)\nx = 5\nzeige(x)",
        "explanation": "x liefert den Wert 5; n + 2 = 7.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "7"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "2-t8",
        "level": "training",
        "title": "Ausdruck als Argument",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\ndef doppelt(n):\n    print(n * 2)\ndoppelt(3 + 4)",
        "explanation": "3 + 4 = 7 wird übergeben; 7 × 2 = 14.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "14"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "2-t9",
        "level": "training",
        "title": "Mietpreis anzeigen",
        "xp": 20,
        "type": "code",
        "prompt": "Schreiben Sie zeige_miete(anzahl, einzelpreis), die den Gesamtbetrag ausgibt. Testen Sie mit (3, 5) und (4, 6).",
        "explanation": "3 × 5 = 15; 4 × 6 = 24.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def zeige_miete(anzahl, einzelpreis):\n    print(anzahl * einzelpreis)\n\nzeige_miete(3, 5)\nzeige_miete(4, 6)",
        "starter": "",
        "afb": 2
      },
      {
        "id": "2-t10",
        "level": "training",
        "title": "Rabatt für Schwimmkurse",
        "xp": 20,
        "type": "code",
        "prompt": "Schreiben Sie zeige_rabatt(preis, satz), die den Rabattbetrag ausgibt. Testen Sie mit 120 € und 15 %, danach mit 80 € und 5 %.",
        "explanation": "120 × 15 / 100 = 18 €; 80 × 5 / 100 = 4 €.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def zeige_rabatt(preis, satz):\n    print(preis * satz / 100)\n\nzeige_rabatt(120, 15)\nzeige_rabatt(80, 5)",
        "starter": "",
        "afb": 2
      },
      {
        "id": "2-t11",
        "level": "training",
        "title": "Werte zuordnen",
        "xp": 20,
        "type": "mapping",
        "prompt": "Ordnen Sie bei zeige_ticket(\"Kind\", 3, 4) die Werte den Parametern aus def zeige_ticket(kategorie, menge, preis): zu.",
        "explanation": "Positionsgebundene Argumente werden von links nach rechts zugeordnet.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "categories": [
          "kategorie",
          "menge",
          "preis"
        ],
        "items": [
          [
            "\"Kind\"",
            "kategorie"
          ],
          [
            "3",
            "menge"
          ],
          [
            "4",
            "preis"
          ]
        ],
        "afb": 2
      },
      {
        "id": "2-t12",
        "level": "training",
        "title": "Parameterübergabe visualisieren",
        "xp": 20,
        "type": "umlBuilder",
        "prompt": "Ordnen Sie zu: def zeige_wert(name, menge, preis):; Aufruf zeige_wert(\"Ball\", 7, 5).",
        "explanation": "Die Zuordnung erfolgt nach Position.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "palette": [
          {
            "id": "c0",
            "kind": "Baustein",
            "label": "\"Ball\""
          },
          {
            "id": "c1",
            "kind": "Baustein",
            "label": "7"
          },
          {
            "id": "c2",
            "kind": "Baustein",
            "label": "5"
          }
        ],
        "slots": [
          {
            "id": "s0",
            "label": "Parameter name"
          },
          {
            "id": "s1",
            "label": "Parameter menge"
          },
          {
            "id": "s2",
            "label": "Parameter preis"
          }
        ],
        "correct": {
          "s0": "c0",
          "s1": "c1",
          "s2": "c2"
        },
        "afb": 2
      },
      {
        "id": "2-t13",
        "level": "training",
        "title": "Eintrittskarte formatieren",
        "xp": 20,
        "type": "code",
        "prompt": "Definieren Sie zeige_ticket(art, preis), das beide Werte mit print(art, preis) ausgibt. Nutzen Sie die Funktion für „Erwachsen“ mit 7 und „Kind“ mit 4.",
        "explanation": "Erwartet: Erwachsen 7; Kind 4 (zwei Zeilen).",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def zeige_ticket(art, preis):\n    print(art, preis)\n\nzeige_ticket(\"Erwachsen\", 7)\nzeige_ticket(\"Kind\", 4)",
        "starter": "",
        "afb": 2
      },
      {
        "id": "2-t14",
        "level": "training",
        "title": "Bestände in einer Schleife",
        "xp": 20,
        "type": "code",
        "prompt": "Die Liste bestaende = [5, 12, 9] soll vollständig ausgegeben werden. Definieren Sie zeige_bestand(wert) und rufen Sie sie für jeden Wert in einer for-Schleife auf.",
        "explanation": "Ausgabe: 5, 12, 9 (je eine Zeile).",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def zeige_bestand(wert):\n    print(wert)\n\nbestaende = [5, 12, 9]\nfor wert in bestaende:\n    zeige_bestand(wert)",
        "starter": "",
        "afb": 2
      },
      {
        "id": "2-t15",
        "level": "training",
        "title": "Fehlender Wert",
        "xp": 20,
        "type": "single",
        "prompt": "def zeige(a, b):\n    print(a, b)\nzeige(3)\nWas geschieht beim Aufruf?",
        "explanation": "b hat keinen Standardwert und erhält kein Argument.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Ausgabe 3 0",
          "TypeError: erforderliches Argument fehlt",
          "Ausgabe 3 3",
          "Keine Fehlermeldung"
        ],
        "correct": 1,
        "afb": 2
      },
      {
        "id": "2-t16",
        "level": "training",
        "title": "Materialkosten korrigieren",
        "xp": 20,
        "type": "code",
        "prompt": "Korrigieren Sie den Aufruf, damit 8 Matten zu je 6 € berechnet werden.\ndef zeige_kosten(menge, einzelpreis):\n    print(menge * einzelpreis)\nzeige_kosten(8)",
        "explanation": "8 × 6 = 48 €. Beide Parameter brauchen ein Argument.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def zeige_kosten(menge, einzelpreis):\n    print(menge * einzelpreis)\n\nzeige_kosten(8, 6)",
        "starter": "",
        "afb": 2
      },
      {
        "id": "2-c1",
        "level": "challenge",
        "title": "Eine Prozentfunktion für mehrere Zwecke",
        "xp": 30,
        "type": "text",
        "prompt": "Erklären Sie, warum eine allgemeine Funktion mit den Parametern grundwert und prozentsatz sowohl Rabatt, Skonto als auch Gewinnzuschlag berechnen kann. Nennen Sie jeweils passende Argumente.",
        "multiline": true,
        "hint": "Die mathematische Struktur ist jeweils Grundwert · Prozentsatz / 100.",
        "explanation": "Gleiche Rechenstruktur + unterschiedliche Argumente = Wiederverwendung.",
        "selfCheckSolution": "Rabatt, Skonto und Gewinnzuschlag folgen demselben Rechenmuster: Grundwert · Prozentsatz / 100. Deshalb kann eine Funktion mit den Parametern grundwert und prozentsatz mehrfach verwendet werden. Beim Rabatt wären z. B. Listenpreis und Rabattsatz die Argumente, beim Skonto Zielpreis und Skontosatz, beim Gewinnzuschlag Selbstkosten und Gewinnsatz.",
        "afb": 3
      },
      {
        "id": "2-c3",
        "level": "challenge",
        "title": "Reihenfolge und Bedeutung",
        "xp": 30,
        "type": "text",
        "prompt": "Eine Funktion zeige_ticket(art, menge, preis) wird mit zeige_ticket(\"Kind\", 4, 7) aufgerufen. Gemeint waren sieben Karten zu je 4 €. Warum ist der Fehler schwer zu erkennen, und wie vermeiden Sie ihn?",
        "explanation": "Die Werte 4 und 7 sind beide Zahlen; der Aufruf ist syntaktisch und hinsichtlich der Anzahl gültig. Menge und Preis wurden vertauscht. Korrekt: zeige_ticket(\"Kind\", 7, 4). Aussagekräftige Namen und Testfälle mit unterscheidbaren Ausgaben helfen; bei reiner Multiplikation bleibt der Gesamtbetrag allerdings gleich.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Die Werte 4 und 7 sind beide Zahlen; der Aufruf ist syntaktisch und hinsichtlich der Anzahl gültig. Menge und Preis wurden vertauscht. Korrekt: zeige_ticket(\"Kind\", 7, 4). Aussagekräftige Namen und Testfälle mit unterscheidbaren Ausgaben helfen; bei reiner Multiplikation bleibt der Gesamtbetrag allerdings gleich.",
        "afb": 3
      },
      {
        "id": "2-c4",
        "level": "challenge",
        "title": "Ein Prozentverfahren für mehrere Fälle",
        "xp": 30,
        "type": "code",
        "prompt": "Definieren Sie zeige_prozentwert(grundwert, satz). Verwenden Sie die Funktion für Rabatt (240 €, 5 %), Skonto (180 €, 2 %) und Zuschlag (90 €, 20 %).",
        "explanation": "12 €, 3,60 € und 18 €. Das Rechenmuster ist identisch.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def zeige_prozentwert(grundwert, satz):\n    print(grundwert * satz / 100)\n\nzeige_prozentwert(240, 5)\nzeige_prozentwert(180, 2)\nzeige_prozentwert(90, 20)",
        "starter": "",
        "afb": 3
      },
      {
        "id": "2-c5",
        "level": "challenge",
        "title": "Parallel geführte Artikellisten",
        "xp": 30,
        "type": "code",
        "prompt": "Gegeben: namen = [\"Saft\", \"Wasser\", \"Snack\"], mengen = [8, 11, 3]. Definieren Sie zeige_artikel(name, menge) und verwenden Sie die Funktion in einer indexbasierten Schleife.",
        "explanation": "Die gleich indizierten Werte bleiben zusammen. Ausgabe: Saft 8 / Wasser 11 / Snack 3.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def zeige_artikel(name, menge):\n    print(name, menge)\n\nnamen = [\"Saft\", \"Wasser\", \"Snack\"]\nmengen = [8, 11, 3]\nfor i in range(len(namen)):\n    zeige_artikel(namen[i], mengen[i])",
        "starter": "",
        "afb": 3
      },
      {
        "id": "2-c6",
        "level": "challenge",
        "title": "Funktionsschnittstelle planen",
        "xp": 30,
        "type": "text",
        "prompt": "Ein Team will die Kosten für einen beliebigen Artikel anzeigen. Entwerfen Sie eine passende Funktionssignatur, nennen Sie zwei Testaufrufe und begründen Sie die Auswahl der Parameter.",
        "explanation": "Beispiel: zeige_kosten(artikel, menge, einzelpreis). Aufrufe: zeige_kosten(\"Saft\", 3, 2) und zeige_kosten(\"Ball\", 5, 4). Die Parameter erfassen genau die variablen Eingaben für Name und Kosten; Ausgaben 6 bzw. 20 €.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Beispiel: zeige_kosten(artikel, menge, einzelpreis). Aufrufe: zeige_kosten(\"Saft\", 3, 2) und zeige_kosten(\"Ball\", 5, 4). Die Parameter erfassen genau die variablen Eingaben für Name und Kosten; Ausgaben 6 bzw. 20 €.",
        "afb": 3
      },
      {
        "id": "2-c7",
        "level": "challenge",
        "title": "Bonus: Funktion mit Bedingung",
        "xp": 30,
        "type": "code",
        "prompt": "Definieren Sie pruefe_bestand(artikel, bestand, grenze), die bei bestand <= grenze den Artikelnamen und „Nachbestellen“ ausgibt, sonst „Ausreichend“. Prüfen Sie zwei Artikel und den Grenzfall.",
        "explanation": "Saft Nachbestellen / Wasser Ausreichend / Snack Nachbestellen. Der Grenzfall gehört zur Nachbestellung.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def pruefe_bestand(artikel, bestand, grenze):\n    if bestand <= grenze:\n        print(artikel, \"Nachbestellen\")\n    else:\n        print(artikel, \"Ausreichend\")\n\npruefe_bestand(\"Saft\", 3, 5)\npruefe_bestand(\"Wasser\", 8, 5)\npruefe_bestand(\"Snack\", 5, 5)",
        "starter": "",
        "bonus": true,
        "afb": 3
      },
      {
        "id": "2-c8",
        "level": "challenge",
        "title": "Fehler bei parallelen Listen",
        "xp": 30,
        "type": "text",
        "prompt": "Die Artikelliste hat vier Elemente, die Mengenliste nur drei. Ein Programm durchläuft range(len(namen)) und übergibt namen[i], mengen[i] an eine Funktion. Analysieren Sie das Problem und geben Sie eine passende Schutzmaßnahme an.",
        "explanation": "Beim vierten Namen existiert mengen[3] nicht; ein IndexError entsteht. Vor der Schleife len(namen) == len(mengen) prüfen, bei Abweichung eine Meldung ausgeben und die Verarbeitung nicht starten. Zusammengehörige Daten müssen dieselbe Länge besitzen.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Beim vierten Namen existiert mengen[3] nicht; ein IndexError entsteht. Vor der Schleife len(namen) == len(mengen) prüfen, bei Abweichung eine Meldung ausgeben und die Verarbeitung nicht starten. Zusammengehörige Daten müssen dieselbe Länge besitzen.",
        "afb": 3
      },
      {
        "id": "2-c2",
        "level": "challenge",
        "title": "Boss: Mehrere Produkte verarbeiten",
        "xp": 30,
        "type": "code",
        "prompt": "Gegeben sind namen = [\"A\", \"B\", \"C\"], mengen = [4, 7, 3], preise = [12.5, 8.0, 15.0]. Definieren Sie zeige_wert(name, menge, preis) und rufen Sie sie in einer Schleife für alle drei Produkte auf.",
        "starter": "namen = [\"A\", \"B\", \"C\"]\nmengen = [4, 7, 3]\npreise = [12.5, 8.0, 15.0]\n",
        "required": [
          "def zeige_wert(",
          "for index in range(len(namen))",
          "zeige_wert(namen[index],mengen[index],preise[index])"
        ],
        "normalizeCode": true,
        "hint": "Die Schleife gehört ins Hauptprogramm; die Funktion verarbeitet einen Datensatz.",
        "explanation": "So wird dieselbe Funktion für mehrere Listeneinträge wiederverwendet.",
        "solutionCode": "namen = [\"A\", \"B\", \"C\"]\nmengen = [4, 7, 3]\npreise = [12.5, 8.0, 15.0]\n\ndef zeige_wert(name, menge, preis):\n    print(name, menge * preis)\n\nfor index in range(len(namen)):\n    zeige_wert(namen[index], mengen[index], preise[index])",
        "bonus": true,
        "afb": 3
      }
    ]
  },
  "3": {
    "id": 3,
    "icon": "↩️",
    "title": "Rückgabewerte und Funktionsketten",
    "subtitle": "Berechnete Ergebnisse im Hauptprogramm weiterverwenden",
    "description": "Sie unterscheiden print und return, speichern Rückgabewerte und verbinden mehrere Funktionen zu modularen Berechnungen.",
    "tags": [
      "return",
      "Rückgabewert",
      "Funktionskette"
    ],
    "intro": "<div class=\"content-card\"><h2>📦 Ein Ergebnis zurückgeben</h2><p><code>print()</code> zeigt einen Wert nur an. Mit <strong>return</strong> gibt eine Funktion ein Ergebnis an die Aufrufstelle zurück. Dieses Ergebnis kann gespeichert und weiterverarbeitet werden.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def berechne_db(preis, kosten):\n    return preis - kosten\n\ndb = berechne_db(18.0, 11.5)\nprint(db)</pre></div><figure class=\"explain-figure\"><img src=\"assets/uml/04_rueckgabewert.svg\" alt=\"UML zum Rückgabewert\"><figcaption>Der Teilalgorithmus liefert einen Wert an den Hauptalgorithmus zurück.</figcaption></figure></div><div class=\"content-card\"><h2>Funktionsketten</h2><p>Mehrere kleine Funktionen können nacheinander arbeiten. Ein Rückgabewert wird dabei zum Argument der nächsten Berechnung.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def berechne_prozentwert(preis, satz):\n    return preis * satz / 100\n\nlistenpreis = 200\nrabatt = berechne_prozentwert(listenpreis, 10)\nzielpreis = listenpreis - rabatt\nskonto = berechne_prozentwert(zielpreis, 2)\nprint(zielpreis - skonto)</pre></div><figure class=\"explain-figure\"><img src=\"assets/uml/05_funktionskette.svg\" alt=\"Funktionskette\"><figcaption>Zwischenergebnisse verbinden mehrere klar abgegrenzte Teilberechnungen.</figcaption></figure></div><div class=\"content-card\"><h2>Gültigkeitsbereich</h2><p>Variablen, die im Funktionskörper entstehen, sind dort normalerweise <strong>lokal</strong>. Der Hauptalgorithmus sollte benötigte Ergebnisse über Rückgabewerte erhalten.</p></div><div class=\"content-card\"><h2>3.4 Rückgabe, lokale Variablen und Testfälle</h2><p><strong>return</strong> beendet den Funktionsaufruf und liefert einen Wert. Ohne explizite Rückgabe ist der Rückgabewert <code>None</code>. <strong>Lokale Variablen</strong> gehören zum jeweiligen Funktionsaufruf. Eine reine Berechnungsfunktion sollte ihr Ergebnis zurückgeben und nicht nur ausgeben.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def kosten(menge, preis):\n    return menge * preis\n\nwert = kosten(5, 8)\nprint(wert)</pre></div><p>Rechenweg: 5 × 8 = 40. Prüfen Sie zusätzlich einen Nullfall und andere Werte.</p><div id=\"return-demo\"></div></div>",
    "toolcard": "<div class=\"content-card\"><h2>🧰 Werkzeugkarte: return</h2><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def berechne(a, b):\n    ergebnis = a + b\n    return ergebnis\n\nwert = berechne(4, 7)</pre></div><ul><li><strong>print:</strong> zeigt etwas an</li><li><strong>return:</strong> gibt einen Wert zurück</li><li>Rückgabewerte können Variablen zugewiesen werden.</li><li>Funktionen lassen sich über Zwischenergebnisse verketten.</li></ul></div>",
    "tasks": [
      {
        "id": "3-e1",
        "level": "entry",
        "title": "print oder return?",
        "xp": 10,
        "type": "mapping",
        "prompt": "Ordnen Sie die Aussagen zu.",
        "categories": [
          "print",
          "return"
        ],
        "items": [
          [
            "Wert nur auf dem Bildschirm anzeigen",
            "print"
          ],
          [
            "Ergebnis an die Aufrufstelle zurückgeben",
            "return"
          ],
          [
            "Ergebnis für weitere Berechnungen nutzbar machen",
            "return"
          ],
          [
            "eine Meldung unmittelbar ausgeben",
            "print"
          ]
        ],
        "hint": "Fragen Sie: anzeigen oder weiterverwenden?",
        "explanation": "return transportiert einen Wert aus der Funktion heraus.",
        "afb": 1
      },
      {
        "id": "3-e2",
        "level": "entry",
        "title": "Rückgabewert verfolgen",
        "xp": 10,
        "type": "textExact",
        "prompt": "Welche Zahl wird ausgegeben?\ndef berechne(a, b):\n    return a + b\n\nwert = berechne(6, 9)\nprint(wert)",
        "answers": [
          "15"
        ],
        "hint": "Der Aufruf liefert die Summe zurück.",
        "explanation": "Der Rückgabewert 15 wird in wert gespeichert.",
        "afb": 1
      },
      {
        "id": "3-e3",
        "level": "entry",
        "title": "Rückgabe erkennen",
        "xp": 10,
        "type": "single",
        "prompt": "Welches Schlüsselwort gibt einen Wert an die Aufrufstelle zurück?",
        "explanation": "return gibt das Ergebnis zurück.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "def",
          "print",
          "return",
          "input"
        ],
        "correct": 2,
        "afb": 1
      },
      {
        "id": "3-e4",
        "level": "entry",
        "title": "print oder return",
        "xp": 10,
        "type": "single",
        "prompt": "Eine Ausgabe mit print() kann ohne Weiteres als berechneter Zahlenwert im Hauptprogramm weiterverwendet werden.",
        "explanation": "print() gibt None zurück; eine Berechnung muss das Ergebnis mit return liefern.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 1,
        "afb": 1
      },
      {
        "id": "3-e5",
        "level": "entry",
        "title": "Rückgabe beendet Funktion",
        "xp": 10,
        "type": "single",
        "prompt": "Nach einem ausgeführten return wird der restliche Körper dieser Funktion nicht mehr ausgeführt.",
        "explanation": "return beendet den aktuellen Funktionsaufruf.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 0,
        "afb": 1
      },
      {
        "id": "3-e6",
        "level": "entry",
        "title": "Lokale Variable",
        "xp": 10,
        "type": "single",
        "prompt": "Wo ist eine nur im Funktionskörper zugewiesene Variable normalerweise verfügbar?",
        "explanation": "Sie gehört zum lokalen Gültigkeitsbereich.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Überall",
          "Im aktuellen Funktionsaufruf",
          "In jeder anderen Funktion",
          "In der Konsole ohne Aufruf"
        ],
        "correct": 1,
        "afb": 1
      },
      {
        "id": "3-e7",
        "level": "entry",
        "title": "Ergebnis speichern",
        "xp": 10,
        "type": "single",
        "prompt": "Welcher Ausdruck speichert das Ergebnis von berechne(5) in wert?",
        "explanation": "Die rechte Seite wird ausgewertet und das Ergebnis zugewiesen.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "berechne = wert(5)",
          "wert = berechne(5)",
          "print(wert)",
          "return wert"
        ],
        "correct": 1,
        "afb": 1
      },
      {
        "id": "3-e8",
        "level": "entry",
        "title": "Funktion ohne explizites return",
        "xp": 10,
        "type": "single",
        "prompt": "Wenn eine Python-Funktion ohne return endet, liefert sie None.",
        "explanation": "Python verwendet None als impliziten Rückgabewert.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 0,
        "afb": 1
      },
      {
        "id": "3-e9",
        "level": "entry",
        "title": "Funktionskette erkennen",
        "xp": 10,
        "type": "single",
        "prompt": "Was ist ein Beispiel für eine Funktionskette?",
        "explanation": "Rückgabewerte verbinden die Teilberechnungen.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Ergebnis einer Funktion wird als Argument der nächsten benutzt.",
          "Zwei Namen stehen nebeneinander.",
          "Jede Funktion druckt nur denselben Text."
        ],
        "correct": 0,
        "afb": 1
      },
      {
        "id": "3-t1",
        "level": "training",
        "title": "Rabatt zurückgeben",
        "xp": 20,
        "type": "code",
        "prompt": "Definieren Sie berechne_rabatt(listenpreis, rabatt_satz), die den Rabattbetrag zurückgibt. Speichern Sie den Aufruf für 500 und 6 in rabatt und geben Sie rabatt aus.",
        "starter": "",
        "required": [
          "def berechne_rabatt(",
          "return",
          "rabatt=berechne_rabatt(500,6)",
          "print(rabatt)"
        ],
        "normalizeCode": true,
        "hint": "Verwenden Sie return statt print im Funktionskörper.",
        "explanation": "So kann das Ergebnis im Hauptprogramm weiterverwendet werden.",
        "solutionCode": "def berechne_rabatt(listenpreis, rabatt_satz):\n    return listenpreis * rabatt_satz / 100\n\nrabatt = berechne_rabatt(500, 6)\nprint(rabatt)",
        "afb": 2
      },
      {
        "id": "3-t2",
        "level": "training",
        "title": "Gültigkeitsbereich verstehen",
        "xp": 20,
        "type": "single",
        "prompt": "Welche Aussage ist fachlich richtig?",
        "options": [
          "Eine Variable, die nur in einer Funktion angelegt wird, sollte außerhalb automatisch verfügbar sein.",
          "Benötigte Ergebnisse sollten über return zurückgegeben werden.",
          "return darf nur Text zurückgeben.",
          "Eine Funktion mit return darf keine Parameter besitzen."
        ],
        "correct": 1,
        "hint": "Lokale Variablen bleiben im Funktionskontext.",
        "explanation": "Rückgabewerte sind der saubere Weg, Ergebnisse nach außen zu geben.",
        "afb": 2
      },
      {
        "id": "3-t3",
        "level": "training",
        "title": "Deckungsbeitrag als Rückgabewert",
        "xp": 20,
        "type": "code",
        "prompt": "Definieren Sie berechne_deckungsbeitrag(preis, variable_kosten). Geben Sie preis - variable_kosten zurück und berechnen Sie den Wert für 22.50 und 14.20.",
        "starter": "",
        "required": [
          "def berechne_deckungsbeitrag(",
          "return preis-variable_kosten",
          "berechne_deckungsbeitrag(22.50,14.20)"
        ],
        "normalizeCode": true,
        "hint": "Der Rückgabewert ist die Differenz.",
        "explanation": "Die Funktion kapselt eine klar abgegrenzte Berechnung.",
        "solutionCode": "def berechne_deckungsbeitrag(preis, variable_kosten):\n    return preis - variable_kosten\n\ndb = berechne_deckungsbeitrag(22.50, 14.20)\nprint(db)",
        "afb": 2
      },
      {
        "id": "3-t4",
        "level": "training",
        "title": "Funktionskette ordnen",
        "xp": 20,
        "type": "order",
        "prompt": "Ordnen Sie eine modulare Vorwärtskalkulation.",
        "items": [
          "Listenpreis einlesen",
          "Rabattbetrag berechnen und zurückgeben",
          "Zielpreis aus Listenpreis minus Rabatt bilden",
          "Skontobetrag mit Zielpreis berechnen",
          "Bareinkaufspreis bilden",
          "Ergebnis ausgeben"
        ],
        "hint": "Jeder Schritt verwendet Daten aus einem vorherigen Schritt.",
        "explanation": "Rückgabewerte verbinden die Teilberechnungen.",
        "bonus": true,
        "afb": 2
      },
      {
        "id": "3-t5",
        "level": "training",
        "title": "Verdoppeltes Ergebnis",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\ndef doppelt(n):\n    return n * 2\nx = doppelt(6)\nprint(x + 3)",
        "explanation": "6 × 2 + 3 = 15.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "15"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "3-t6",
        "level": "training",
        "title": "Ausgabe und None",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\ndef zeige(n):\n    print(n)\nx = zeige(7)\nprint(x)",
        "explanation": "Die Funktion druckt 7; ihr impliziter Rückgabewert ist None.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "7\nNone"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "3-t7",
        "level": "training",
        "title": "Vorzeitige Rückgabe",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\ndef wert():\n    return 4\n    print(\"Test\")\nprint(wert())",
        "explanation": "Der print nach return wird nicht erreicht.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "4"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "3-t8",
        "level": "training",
        "title": "Zwei Funktionsaufrufe",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\ndef kosten(n, p):\n    return n * p\nprint(kosten(4, 6) + kosten(3, 2))",
        "explanation": "4 × 6 + 3 × 2 = 24 + 6 = 30.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "30"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "3-t9",
        "level": "training",
        "title": "Lokaler Name",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\nx = 10\ndef f():\n    x = 3\n    return x\nprint(f())\nprint(x)",
        "explanation": "Die lokale Zuweisung ändert die äußere Variable x nicht.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "3\n10"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "3-t10",
        "level": "training",
        "title": "Bestandswert zurückgeben",
        "xp": 20,
        "type": "code",
        "prompt": "Definieren Sie berechne_wert(menge, preis), geben Sie das Produkt zurück und speichern Sie das Ergebnis für 12 Flaschen zu je 3 € in wert. Geben Sie wert aus.",
        "explanation": "12 × 3 = 36 €.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def berechne_wert(menge, preis):\n    return menge * preis\n\nwert = berechne_wert(12, 3)\nprint(wert)",
        "starter": "",
        "afb": 2
      },
      {
        "id": "3-t11",
        "level": "training",
        "title": "Nettopreis und Umsatzsteuer",
        "xp": 20,
        "type": "code",
        "prompt": "Definieren Sie berechne_steuer(netto, satz), die den Steuerbetrag zurückgibt. Berechnen Sie anschließend aus 100 € netto und 19 % den Bruttobetrag.",
        "explanation": "Steuer = 100 × 19 / 100 = 19 €; brutto = 100 + 19 = 119 €.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def berechne_steuer(netto, satz):\n    return netto * satz / 100\n\nnetto = 100\nsteuer = berechne_steuer(netto, 19)\nprint(netto + steuer)",
        "starter": "",
        "afb": 2
      },
      {
        "id": "3-t12",
        "level": "training",
        "title": "Skonto mit return",
        "xp": 20,
        "type": "code",
        "prompt": "Schreiben Sie berechne_skonto(zielpreis, satz). Speichern Sie den Rückgabewert für 350 € und 2 %, ziehen Sie ihn vom Zielpreis ab und geben Sie den Zahlbetrag aus.",
        "explanation": "350 × 2 / 100 = 7 €; 350 − 7 = 343 €.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def berechne_skonto(zielpreis, satz):\n    return zielpreis * satz / 100\n\nzielpreis = 350\nskonto = berechne_skonto(zielpreis, 2)\nprint(zielpreis - skonto)",
        "starter": "",
        "afb": 2
      },
      {
        "id": "3-t13",
        "level": "training",
        "title": "Rückgabeweg legen",
        "xp": 20,
        "type": "umlBuilder",
        "prompt": "Ordnen Sie die Bausteine der Funktionskette zu: ergebnis = berechne(5, 4); die Funktion berechnet a * b.",
        "explanation": "Die Funktion erhält 5 und 4, gibt 20 zurück und die Zuweisung speichert den Wert.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "palette": [
          {
            "id": "c0",
            "kind": "Baustein",
            "label": "5, 4"
          },
          {
            "id": "c1",
            "kind": "Baustein",
            "label": "a, b"
          },
          {
            "id": "c2",
            "kind": "Baustein",
            "label": "return a * b"
          },
          {
            "id": "c3",
            "kind": "Baustein",
            "label": "ergebnis = 20"
          }
        ],
        "slots": [
          {
            "id": "s0",
            "label": "Argumente"
          },
          {
            "id": "s1",
            "label": "Parameter"
          },
          {
            "id": "s2",
            "label": "Rückgabe"
          },
          {
            "id": "s3",
            "label": "Variable im Hauptprogramm"
          }
        ],
        "correct": {
          "s0": "c0",
          "s1": "c1",
          "s2": "c2",
          "s3": "c3"
        },
        "afb": 2
      },
      {
        "id": "3-t14",
        "level": "training",
        "title": "Rechenkette für Einkauf",
        "xp": 20,
        "type": "order",
        "prompt": "Ordnen Sie die Schritte zur Berechnung des Zahlbetrags nach Rabatt und Skonto.",
        "explanation": "Skonto bezieht sich in diesem Fall auf den Zielpreis, nicht auf den ursprünglichen Listenpreis.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "items": [
          "Listenpreis und Rabattsatz festlegen",
          "Rabattbetrag berechnen",
          "Zielpreis durch Abzug des Rabatts ermitteln",
          "Skontobetrag auf Basis des Zielpreises berechnen",
          "Skonto vom Zielpreis abziehen"
        ],
        "afb": 2
      },
      {
        "id": "3-t15",
        "level": "training",
        "title": "Deckungsbeitrag summieren",
        "xp": 20,
        "type": "code",
        "prompt": "Schreiben Sie db_stueck(preis, kosten) mit return. Berechnen Sie den gesamten Deckungsbeitrag bei 20 Stück zu 9 € Verkaufspreis und 5 € variablen Stückkosten.",
        "explanation": "Stück-DB = 9 − 5 = 4 €; Gesamt-DB = 20 × 4 = 80 €.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def db_stueck(preis, kosten):\n    return preis - kosten\n\nprint(20 * db_stueck(9, 5))",
        "starter": "",
        "afb": 2
      },
      {
        "id": "3-t16",
        "level": "training",
        "title": "Rückgabewert fehlt",
        "xp": 20,
        "type": "single",
        "prompt": "def kosten(n, p):\n    print(n*p)\nx = kosten(2, 5)\nprint(x + 1)\nWas passiert?",
        "explanation": "kosten gibt 10 aus, liefert None; None + 1 ist nicht zulässig.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "11",
          "10 wird ausgegeben, danach TypeError",
          "None wird zu 0",
          "SyntaxError"
        ],
        "correct": 1,
        "afb": 2
      },
      {
        "id": "3-t17",
        "level": "training",
        "title": "Bedingte Rückgabe",
        "xp": 20,
        "type": "code",
        "prompt": "Definieren Sie status(bestand, grenze), das bei bestand <= grenze „knapp“ zurückgibt, sonst „OK“. Geben Sie die Rückgabewerte für (3,5) und (8,5) aus.",
        "explanation": "Ausgabe: knapp, OK. In jedem möglichen Zweig wird ein Text zurückgegeben.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def status(bestand, grenze):\n    if bestand <= grenze:\n        return \"knapp\"\n    return \"OK\"\n\nprint(status(3, 5))\nprint(status(8, 5))",
        "starter": "",
        "afb": 2
      },
      {
        "id": "3-t18",
        "level": "training",
        "title": "Listenwerte summieren",
        "xp": 20,
        "type": "code",
        "prompt": "Definieren Sie summe(werte) mit einer for-Schleife und return. Testen Sie mit [4, 6, 9]. Verwenden Sie nicht die eingebaute sum()-Funktion.",
        "explanation": "4 + 6 + 9 = 19; return steht nach der Schleife.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def summe(werte):\n    gesamt = 0\n    for wert in werte:\n        gesamt += wert\n    return gesamt\n\nprint(summe([4, 6, 9]))",
        "starter": "",
        "afb": 2
      },
      {
        "id": "3-c1",
        "level": "challenge",
        "title": "Funktionskette erklären",
        "xp": 30,
        "type": "text",
        "prompt": "Ein Programm verwendet berechne_rabatt(), berechne_skonto() und berechne_bezugspreis(). Erklären Sie, wie Rückgabewerte und Argumente die drei Teilberechnungen verbinden und warum diese Struktur besser wartbar ist als ein langer ungeteilter Codeblock.",
        "multiline": true,
        "hint": "Beschreiben Sie Datenfluss und Änderbarkeit.",
        "explanation": "Zwischenergebnisse koppeln klar getrennte Teilalgorithmen.",
        "selfCheckSolution": "Jede Funktion erhält nur die Werte, die sie für ihre Teilaufgabe benötigt. Ihr Rückgabewert wird im Hauptprogramm gespeichert und kann als Argument in die nächste Berechnung eingehen. Dadurch bleibt sichtbar, welcher Wert an welcher Stelle entsteht. Änderungen an einer Teilberechnung erfolgen an einer zentralen Stelle; außerdem lassen sich die Funktionen einzeln testen.",
        "afb": 3
      },
      {
        "id": "3-c3",
        "level": "challenge",
        "title": "Kalkulationskette mit drei Funktionen",
        "xp": 30,
        "type": "code",
        "prompt": "Erstellen Sie rabatt_betrag(preis, satz), nach_abzug(preis, betrag) und skonto_betrag(preis, satz). Für 600 €, 10 % Rabatt und 2 % Skonto soll der Zahlbetrag berechnet werden. Nutzen Sie nach_abzug zweimal.",
        "explanation": "Rabatt 60 €; Zielpreis 540 €; Skonto 10,80 €; Zahlbetrag 529,20 €.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def rabatt_betrag(preis, satz):\n    return preis * satz / 100\n\ndef nach_abzug(preis, betrag):\n    return preis - betrag\n\ndef skonto_betrag(preis, satz):\n    return preis * satz / 100\n\nziel = nach_abzug(600, rabatt_betrag(600, 10))\nzahl = nach_abzug(ziel, skonto_betrag(ziel, 2))\nprint(zahl)",
        "starter": "",
        "afb": 3
      },
      {
        "id": "3-c4",
        "level": "challenge",
        "title": "Gesamtkosten mehrerer Artikel",
        "xp": 30,
        "type": "code",
        "prompt": "Entwickeln Sie einzelwert(menge, preis) und gesamtwert(mengen, preise), das die erste Funktion für jedes Wertepaar aufruft und die Summe zurückgibt. Testen Sie [2,3,4] und [5,7,2] (gleich lange Listen vorausgesetzt).",
        "explanation": "2 × 5 + 3 × 7 + 4 × 2 = 39 €.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def einzelwert(menge, preis):\n    return menge * preis\n\ndef gesamtwert(mengen, preise):\n    gesamt = 0\n    for i in range(len(mengen)):\n        gesamt += einzelwert(mengen[i], preise[i])\n    return gesamt\n\nprint(gesamtwert([2, 3, 4], [5, 7, 2]))",
        "starter": "",
        "afb": 3
      },
      {
        "id": "3-c5",
        "level": "challenge",
        "title": "Lokale Variable reparieren",
        "xp": 30,
        "type": "text",
        "prompt": "Analysieren und korrigieren Sie das Programm.\ndef berechne(n):\n    ergebnis = n * 3\nberechne(5)\nprint(ergebnis)",
        "explanation": "ergebnis ist lokal; außerhalb nicht definiert. Ergänzen Sie return ergebnis innerhalb der Funktion; im Hauptprogramm: ergebnis = berechne(5), danach print(ergebnis). Ausgabe 15.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "ergebnis ist lokal; außerhalb nicht definiert. Ergänzen Sie return ergebnis innerhalb der Funktion; im Hauptprogramm: ergebnis = berechne(5), danach print(ergebnis). Ausgabe 15.",
        "afb": 3
      },
      {
        "id": "3-c6",
        "level": "challenge",
        "title": "Fehler durch zu frühes return",
        "xp": 30,
        "type": "code",
        "prompt": "Korrigieren Sie die Funktion, sodass die Summe aller Werte geliefert wird.\ndef summe(werte):\n    s = 0\n    for w in werte:\n        s += w\n        return s\nTesten Sie [2, 5, 8] sowie [].",
        "explanation": "Das return nach der Schleife liefert 15 bzw. 0. Vorher endete der Aufruf nach dem ersten Wert oder lieferte bei leerer Liste None.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def summe(werte):\n    s = 0\n    for w in werte:\n        s += w\n    return s\n\nprint(summe([2, 5, 8]))\nprint(summe([]))",
        "starter": "",
        "afb": 3
      },
      {
        "id": "3-c7",
        "level": "challenge",
        "title": "Bonus: Durchschnitt berechnen",
        "xp": 30,
        "type": "code",
        "prompt": "Entwickeln Sie summe(werte) und durchschnitt(werte), das summe aufruft. Bei leerer Liste geben Sie None zurück. Testen Sie [8, 10, 12] und [].",
        "explanation": "30 / 3 = 10; für [] ist ein Durchschnitt nicht definiert, daher None.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def summe(werte):\n    s = 0\n    for w in werte:\n        s += w\n    return s\n\ndef durchschnitt(werte):\n    if len(werte) == 0:\n        return None\n    return summe(werte) / len(werte)\n\nprint(durchschnitt([8, 10, 12]))\nprint(durchschnitt([]))",
        "starter": "",
        "bonus": true,
        "afb": 3
      },
      {
        "id": "3-c8",
        "level": "challenge",
        "title": "Ausgabe von Berechnung trennen",
        "xp": 30,
        "type": "text",
        "prompt": "Das Team soll eine Berechnung später sowohl auf dem Bildschirm anzeigen als auch in einer anderen Rechnung verwenden. Vergleichen Sie eine Funktion mit print und eine Funktion mit return und empfehlen Sie einen Aufbau.",
        "explanation": "Die reine Berechnungsfunktion gibt einen Wert mit return zurück. Das Hauptprogramm oder eine separate Ausgabefunktion entscheidet, wie dieser angezeigt wird. Eine print-Funktion liefert normalerweise None; ihre Ausgabe ist kein numerischer Rückgabewert. Die Trennung erleichtert Tests und Wiederverwendung.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Die reine Berechnungsfunktion gibt einen Wert mit return zurück. Das Hauptprogramm oder eine separate Ausgabefunktion entscheidet, wie dieser angezeigt wird. Eine print-Funktion liefert normalerweise None; ihre Ausgabe ist kein numerischer Rückgabewert. Die Trennung erleichtert Tests und Wiederverwendung.",
        "afb": 3
      },
      {
        "id": "3-c9",
        "level": "challenge",
        "title": "Bonus: Gewinnberechnung verknüpfen",
        "xp": 30,
        "type": "code",
        "prompt": "Entwerfen Sie umsatz(preis, menge), variable_kosten(stueckkosten, menge) und gewinn(ums, var, fix). Berechnen Sie bei 60 Stück, 8 € Preis, 3 € variablen Stückkosten und 120 € Fixkosten den Gewinn.",
        "explanation": "Umsatz 480 €; variable Kosten 180 €; Gewinn 480 − 180 − 120 = 180 €.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def umsatz(preis, menge):\n    return preis * menge\n\ndef variable_kosten(stueckkosten, menge):\n    return stueckkosten * menge\n\ndef gewinn(ums, var, fix):\n    return ums - var - fix\n\nprint(gewinn(umsatz(8, 60), variable_kosten(3, 60), 120))",
        "starter": "",
        "bonus": true,
        "afb": 3
      },
      {
        "id": "3-c2",
        "level": "challenge",
        "title": "Boss: Modulare Kalkulation",
        "xp": 30,
        "type": "code",
        "prompt": "Erstellen Sie zwei Funktionen: berechne_rabatt(listenpreis, satz) und berechne_zielpreis(listenpreis, rabatt). Berechnen Sie für 800 € und 12 % den Zielpreis und geben Sie ihn aus.",
        "starter": "",
        "required": [
          "def berechne_rabatt(",
          "def berechne_zielpreis(",
          "return",
          "rabatt=berechne_rabatt(800,12)",
          "zielpreis=berechne_zielpreis(800,rabatt)"
        ],
        "normalizeCode": true,
        "hint": "Die zweite Funktion nutzt den Rückgabewert der ersten.",
        "explanation": "Das ist eine einfache Funktionskette.",
        "solutionCode": "def berechne_rabatt(listenpreis, satz):\n    return listenpreis * satz / 100\n\ndef berechne_zielpreis(listenpreis, rabatt):\n    return listenpreis - rabatt\n\nrabatt = berechne_rabatt(800, 12)\nzielpreis = berechne_zielpreis(800, rabatt)\nprint(zielpreis)",
        "bonus": true,
        "afb": 3
      }
    ]
  },
  "4": {
    "id": 4,
    "icon": "🧠",
    "title": "Programme und Algorithmen reflektieren",
    "subtitle": "Syntax, Semantik, Ausführung und Algorithmusqualität beurteilen",
    "description": "Sie erklären grundlegende Begriffe hinter dem Programmieren und prüfen Algorithmen auf Ausführbarkeit, Eindeutigkeit, Allgemeingültigkeit und Endlichkeit.",
    "tags": [
      "Syntax & Semantik",
      "Interpreter",
      "Algorithmuseigenschaften"
    ],
    "intro": "<div class=\"content-card\"><h2>🔍 Nicht nur programmieren, sondern verstehen</h2><p>Zum Abschluss betrachten Sie Programme aus einer Meta-Perspektive. Dabei geht es um <strong>Syntax</strong> und <strong>Semantik</strong>, um das vereinfachte <strong>Interpreter-Modell</strong> von Python sowie um Qualitätsmerkmale von Algorithmen.</p></div><div class=\"content-card\"><h2>1. Syntax und Semantik</h2><p><strong>Syntax</strong> bezeichnet die formalen Schreibregeln einer Programmiersprache. <strong>Semantik</strong> bezeichnet die Bedeutung des Codes. Ein Programm kann syntaktisch korrekt sein und trotzdem fachlich das Falsche berechnen.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre># syntaktisch korrekt, möglicherweise fachlich falsch\nnetto = brutto * 1.19</pre></div></div><div class=\"content-card\"><h2>2. Compiler und Interpreter</h2><p>Im vereinfachten Schulmodell übersetzt ein <strong>Compiler</strong> ein Programm als Ganzes in eine ausführbare Form. Ein <strong>Interpreter</strong> verarbeitet Quellcode schrittweise. Python wird in diesem Kurs dem Interpreter-Modell zugeordnet.</p></div><div class=\"content-card\"><h2>3. Eigenschaften von Algorithmen</h2><ul><li><strong>Ausführbarkeit:</strong> Die beschriebenen Schritte können tatsächlich ausgeführt werden.</li><li><strong>Eindeutigkeit:</strong> Jeder Schritt ist klar festgelegt.</li><li><strong>Allgemeingültigkeit:</strong> Der Ablauf funktioniert für eine Klasse von Eingaben, nicht nur für einen Einzelfall.</li><li><strong>Endlichkeit:</strong> Der Ablauf endet nach endlich vielen Schritten.</li></ul><div class=\"callout\"><span class=\"callout-icon\">🧪</span><div><strong>Prüffrage</strong><br>Ist der Ablauf klar, ausführbar, übertragbar und besitzt er eine erreichbare Abbruchbedingung?</div></div></div><div class=\"content-card\"><h2>4.4 Systematisch testen</h2><p>Ein <strong>Testfall</strong> besteht aus einer konkreten Eingabe und einem vorab festgelegten Soll-Ergebnis. Neben Normalfällen sind Randfälle wie Null, Gleichheit an einer Grenze oder leere Listen wichtig, sofern sie zum Eingabebereich gehören.</p><div class=\"code-block\"><span class=\"code-label\">Python</span><pre>def bestellmenge(bestand, ziel):\n    if bestand &lt; ziel:\n        return ziel - bestand\n    return 0\n\nprint(bestellmenge(4, 9))</pre></div><p>Erwartet: 9 − 4 = 5. Weitere Fälle: (9,9) → 0, (12,9) → 0.</p><p><strong>Fachliche Präzisierung:</strong> Python wird im vereinfachten Schulmodell dem Interpreter zugeordnet. CPython übersetzt Quellcode zunächst in Bytecode, der von einer virtuellen Maschine ausgeführt wird.</p><div id=\"test-demo\"></div></div>",
    "toolcard": "<div class=\"content-card\"><h2>🧰 Reflexions-Check</h2><ol><li>Ist die <strong>Syntax</strong> korrekt?</li><li>Passt die <strong>Semantik</strong> zur fachlichen Aufgabe?</li><li>Wie wird der Quellcode im vereinfachten Modell ausgeführt?</li><li>Ist der Algorithmus <strong>ausführbar</strong>?</li><li>Ist er <strong>eindeutig</strong>?</li><li>Ist er <strong>allgemeingültig</strong>?</li><li>Ist er <strong>endlich</strong>?</li></ol></div>",
    "tasks": [
      {
        "id": "4-e1",
        "level": "entry",
        "title": "Begriffe zuordnen",
        "xp": 10,
        "type": "mapping",
        "prompt": "Ordnen Sie die Aussagen zu.",
        "categories": [
          "Syntax",
          "Semantik",
          "Compiler",
          "Interpreter"
        ],
        "items": [
          [
            "Schreibregeln der Programmiersprache",
            "Syntax"
          ],
          [
            "Bedeutung des Programms",
            "Semantik"
          ],
          [
            "übersetzt im Schulmodell das Programm als Ganzes",
            "Compiler"
          ],
          [
            "verarbeitet Quellcode schrittweise",
            "Interpreter"
          ]
        ],
        "hint": "Trennen Sie Schreibregeln, Bedeutung und Ausführungsmodelle.",
        "explanation": "Die vier Begriffe beschreiben unterschiedliche Aspekte.",
        "afb": 1
      },
      {
        "id": "4-e2",
        "level": "entry",
        "title": "Vier Eigenschaften",
        "xp": 10,
        "type": "multi",
        "prompt": "Welche Eigenschaften stehen in diesem Kurs im Mittelpunkt?",
        "options": [
          "Ausführbarkeit",
          "Eindeutigkeit",
          "Allgemeingültigkeit",
          "Endlichkeit",
          "Farbigkeit",
          "Maximalität"
        ],
        "correct": [
          0,
          1,
          2,
          3
        ],
        "hint": "Es sind vier Qualitätsmerkmale.",
        "explanation": "Ausführbarkeit, Eindeutigkeit, Allgemeingültigkeit und Endlichkeit.",
        "afb": 1
      },
      {
        "id": "4-e3",
        "level": "entry",
        "title": "Syntax",
        "xp": 10,
        "type": "single",
        "prompt": "Ein fehlender Doppelpunkt nach def verletzt eine Schreibregel.",
        "explanation": "Das ist ein Syntaxfehler.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 0,
        "afb": 1
      },
      {
        "id": "4-e4",
        "level": "entry",
        "title": "Semantik",
        "xp": 10,
        "type": "single",
        "prompt": "Syntaktisch gültiger Code ist stets fachlich korrekt.",
        "explanation": "Eine formal gültige Berechnung kann die falsche Formel nutzen.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 1,
        "afb": 1
      },
      {
        "id": "4-e5",
        "level": "entry",
        "title": "Endlichkeit",
        "xp": 10,
        "type": "single",
        "prompt": "Welches Merkmal fordert, dass der Ablauf nach endlich vielen Schritten endet?",
        "explanation": "Endlichkeit betrifft die Terminierung des Ablaufs.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Ausführbarkeit",
          "Endlichkeit",
          "Allgemeingültigkeit",
          "Eindeutigkeit"
        ],
        "correct": 1,
        "afb": 1
      },
      {
        "id": "4-e6",
        "level": "entry",
        "title": "Allgemeingültigkeit",
        "xp": 10,
        "type": "single",
        "prompt": "Was bedeutet Allgemeingültigkeit?",
        "explanation": "Die betrachtete Problemklasse legt zulässige Eingaben fest.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Ein Algorithmus gilt für jede denkbare Aufgabe.",
          "Ein Algorithmus löst eine Klasse zulässiger Eingaben.",
          "Er enthält keine Bedingungen."
        ],
        "correct": 1,
        "afb": 1
      },
      {
        "id": "4-e7",
        "level": "entry",
        "title": "Ausführbarkeit",
        "xp": 10,
        "type": "single",
        "prompt": "Was verlangt Ausführbarkeit?",
        "explanation": "Die beschriebenen Operationen müssen realisierbar sein.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Jeder Schritt muss mit den verfügbaren Mitteln umsetzbar sein.",
          "Jeder Schritt dauert gleich lange.",
          "Das Programm muss farbig sein."
        ],
        "correct": 0,
        "afb": 1
      },
      {
        "id": "4-e8",
        "level": "entry",
        "title": "Eindeutigkeit",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Anweisung ist eindeutig?",
        "explanation": "Bedingung und Handlung sind präzise definiert.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Bestellen Sie genug.",
          "Rechnen Sie irgendwie.",
          "Wenn bestand <= 5, bestellen Sie 10 Stück."
        ],
        "correct": 2,
        "afb": 1
      },
      {
        "id": "4-t1",
        "level": "training",
        "title": "Syntaxfehler erkennen",
        "xp": 20,
        "type": "single",
        "prompt": "Welcher Code enthält einen Syntaxfehler?",
        "options": [
          "if bestand < 5:\n    print(\"Bestellen\")",
          "preis = 12.5\nprint(preis)",
          "if bestand < 5\n    print(\"Bestellen\")",
          "menge = int(input(\"Menge: \"))"
        ],
        "correct": 2,
        "hint": "Bei einer if-Kopfzeile ist ein Zeichen zwingend.",
        "explanation": "Der Doppelpunkt fehlt.",
        "afb": 2
      },
      {
        "id": "4-t2",
        "level": "training",
        "title": "Formal richtig, fachlich falsch",
        "xp": 20,
        "type": "single",
        "prompt": "Ein Nettopreis soll aus einem Bruttopreis bei 19 % Umsatzsteuer berechnet werden. Welche Aussage trifft auf netto = brutto * 1.19 zu?",
        "options": [
          "Syntaxfehler",
          "Syntaktisch korrekt, aber semantisch/fachlich falsch",
          "Interpreterfehler",
          "Immer korrekt"
        ],
        "correct": 1,
        "hint": "Die Schreibweise ist gültiges Python; prüfen Sie die Formel.",
        "explanation": "Der Ausdruck ist syntaktisch korrekt, berechnet aber nicht den Nettopreis.",
        "afb": 2
      },
      {
        "id": "4-t3",
        "level": "training",
        "title": "Algorithmuseigenschaften zuordnen",
        "xp": 20,
        "type": "mapping",
        "prompt": "Ordnen Sie das Problem der verletzten Eigenschaft zu.",
        "categories": [
          "Ausführbarkeit",
          "Eindeutigkeit",
          "Allgemeingültigkeit",
          "Endlichkeit"
        ],
        "items": [
          [
            "Schritt: 'Bestellen Sie irgendwann genug.'",
            "Eindeutigkeit"
          ],
          [
            "Ablauf springt ohne Abbruchbedingung immer zurück",
            "Endlichkeit"
          ],
          [
            "Anweisung verlangt eine technisch unmögliche Aktion",
            "Ausführbarkeit"
          ],
          [
            "Ablauf funktioniert nur für exakt den fest eingebauten Wert 10",
            "Allgemeingültigkeit"
          ]
        ],
        "hint": "Fragen Sie nach Klarheit, Machbarkeit, Übertragbarkeit und Ende.",
        "explanation": "Jede Eigenschaft adressiert ein anderes Qualitätsproblem.",
        "afb": 2
      },
      {
        "id": "4-t4",
        "level": "training",
        "title": "Interpreter-Modell erklären",
        "xp": 20,
        "type": "text",
        "prompt": "Erklären Sie in eigenen Worten den Unterschied zwischen Compiler- und Interpreter-Modell und ordnen Sie Python im vereinfachten Schulmodell zu.",
        "multiline": true,
        "hint": "Ganzes Programm versus schrittweise Verarbeitung.",
        "explanation": "Python wird hier dem Interpreter-Modell zugeordnet.",
        "selfCheckSolution": "Im vereinfachten Modell übersetzt ein Compiler ein Programm als Ganzes in eine ausführbare Form. Ein Interpreter verarbeitet Quellcode dagegen schrittweise und führt ihn dabei aus. Python wird in diesem Kurs dem Interpreter-Modell zugeordnet.",
        "bonus": true,
        "afb": 2
      },
      {
        "id": "4-t5",
        "level": "training",
        "title": "Fehlerarten unterscheiden",
        "xp": 20,
        "type": "mapping",
        "prompt": "Ordnen Sie zu: Verletzung einer Schreibregel oder falsche fachliche Rechenregel.",
        "explanation": "Syntax betrifft die Form, Semantik die Bedeutung.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "categories": [
          "Syntax",
          "Semantik"
        ],
        "items": [
          [
            "def f() ohne Doppelpunkt",
            "Syntax"
          ],
          [
            "Umsatz = Preis + Menge",
            "Semantik"
          ],
          [
            "if x > 0 ohne Doppelpunkt",
            "Syntax"
          ],
          [
            "Rabatt mit Preis / Satz statt Preis * Satz / 100",
            "Semantik"
          ]
        ],
        "afb": 2
      },
      {
        "id": "4-t6",
        "level": "training",
        "title": "Syntax im Funktionskörper",
        "xp": 20,
        "type": "single",
        "prompt": "Welches Programm ist syntaktisch gültig?",
        "explanation": "Die Definition benötigt Doppelpunkt und Einrückung.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "def f():\nprint(1)",
          "def f():\n    print(1)\nf()",
          "def f()\n    print(1)"
        ],
        "correct": 1,
        "afb": 2
      },
      {
        "id": "4-t7",
        "level": "training",
        "title": "Richtige Rabattberechnung",
        "xp": 20,
        "type": "single",
        "prompt": "Welche Formel liefert bei preis=200 und satz=10 den Rabattbetrag?",
        "explanation": "200 × 10 / 100 = 20 €.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "preis * satz",
          "preis / 100",
          "preis * satz / 100",
          "preis - satz"
        ],
        "correct": 2,
        "afb": 2
      },
      {
        "id": "4-t8",
        "level": "training",
        "title": "Abbruch einer Schleife",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\nn = 3\nwhile n > 0:\n    print(n)\n    n -= 1",
        "explanation": "n wird kleiner und erreicht 0; die Schleife endet.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "3\n2\n1"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "4-t9",
        "level": "training",
        "title": "Qualitätsmerkmale im Kiosk",
        "xp": 20,
        "type": "mapping",
        "prompt": "Ordnen Sie die jeweils offensichtlich verletzte Eigenschaft zu.",
        "explanation": "Klarheit, Machbarkeit, Terminierung und Gültigkeit für Eingaben sind getrennte Kriterien.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "categories": [
          "Eindeutigkeit",
          "Ausführbarkeit",
          "Endlichkeit",
          "Allgemeingültigkeit"
        ],
        "items": [
          [
            "Bestelle eine nicht näher definierte Menge.",
            "Eindeutigkeit"
          ],
          [
            "Greife ohne vorhandene Schnittstelle auf ein fremdes Kassensystem zu.",
            "Ausführbarkeit"
          ],
          [
            "Wiederhole ununterbrochen ohne Abbruch.",
            "Endlichkeit"
          ],
          [
            "Berechne stets 4 × 5, unabhängig von den Eingaben.",
            "Allgemeingültigkeit"
          ]
        ],
        "afb": 2
      },
      {
        "id": "4-t10",
        "level": "training",
        "title": "Testfall auswählen",
        "xp": 20,
        "type": "single",
        "prompt": "Eine Funktion gibt bei bestand <= 5 „knapp“ aus. Welcher Test prüft die Grenze exakt?",
        "explanation": "5 liegt genau auf der Grenze.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "bestand = 2",
          "bestand = 5",
          "bestand = 8",
          "bestand = 100"
        ],
        "correct": 1,
        "afb": 2
      },
      {
        "id": "4-t11",
        "level": "training",
        "title": "Testfälle für eine Kostenfunktion",
        "xp": 20,
        "type": "multi",
        "prompt": "Welche Testfälle sind für berechne(menge, preis) mit nichtnegativen Eingaben sinnvoll?",
        "explanation": "Nullfall, Normalfall und Einzelfall prüfen die Multiplikation.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "(0, 5) erwartet 0",
          "(3, 5) erwartet 15",
          "(1, 5) erwartet 5",
          "(3, 5) erwartet 8"
        ],
        "correct": [
          0,
          1,
          2
        ],
        "afb": 2
      },
      {
        "id": "4-t12",
        "level": "training",
        "title": "Schulmodell differenzieren",
        "xp": 20,
        "type": "text",
        "prompt": "Erklären Sie, weshalb „Python liest jede Quelltextzeile einfach einzeln und führt sie sofort aus“ eine Vereinfachung ist. Nutzen Sie die Begriffe Interpreter und Quellcode.",
        "explanation": "Das Interpreter-Modell beschreibt die Ausführung eines Programms durch eine Laufzeitumgebung. Bei CPython wird Quellcode zunächst in Bytecode übersetzt, der von einer virtuellen Maschine ausgeführt wird. Daher ist das rein zeilenweise Modell didaktisch vereinfacht.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Das Interpreter-Modell beschreibt die Ausführung eines Programms durch eine Laufzeitumgebung. Bei CPython wird Quellcode zunächst in Bytecode übersetzt, der von einer virtuellen Maschine ausgeführt wird. Daher ist das rein zeilenweise Modell didaktisch vereinfacht.",
        "afb": 2
      },
      {
        "id": "4-t13",
        "level": "training",
        "title": "Semantischen Fehler korrigieren",
        "xp": 20,
        "type": "code",
        "prompt": "Korrigieren Sie die Funktion für den Bruttobetrag bei 19 % Steuer und testen Sie netto=50.\ndef brutto(netto):\n    return netto / 1.19",
        "explanation": "50 × 1,19 = 59,50 €. Der ursprüngliche Code war syntaktisch gültig, aber fachlich falsch.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def brutto(netto):\n    return netto * 1.19\n\nprint(brutto(50))",
        "starter": "",
        "afb": 2
      },
      {
        "id": "4-t14",
        "level": "training",
        "title": "Endlichkeit prüfen",
        "xp": 20,
        "type": "text",
        "prompt": "Erklären Sie, warum diese Schleife nicht endet, und nennen Sie eine Korrektur.\nn = 5\nwhile n > 0:\n    print(n)",
        "explanation": "n wird niemals verändert; die Bedingung bleibt wahr. Ergänzen Sie n -= 1 innerhalb der Schleife; dann endet sie nach fünf Durchläufen.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "n wird niemals verändert; die Bedingung bleibt wahr. Ergänzen Sie n -= 1 innerhalb der Schleife; dann endet sie nach fünf Durchläufen.",
        "afb": 2
      },
      {
        "id": "4-t15",
        "level": "training",
        "title": "Testablauf ordnen",
        "xp": 20,
        "type": "order",
        "prompt": "Ordnen Sie die Schritte einer systematischen Funktionsprüfung.",
        "explanation": "Erwartete Ergebnisse werden vor der Ausführung festgelegt.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "items": [
          "Zulässige Eingaben und Sollverhalten bestimmen",
          "Testeingaben und erwartete Ergebnisse notieren",
          "Programm mit den Testeingaben ausführen",
          "Ist- und Sollwerte vergleichen",
          "Bei Abweichungen Ursache suchen und erneut testen"
        ],
        "afb": 2
      },
      {
        "id": "4-t16",
        "level": "training",
        "title": "Allgemeingültigkeit verbessern",
        "xp": 20,
        "type": "text",
        "prompt": "Die Funktion kosten(menge, preis) liefert immer 20. Erläutern Sie, warum ein Test mit 4 Stück zu 5 € nicht ausreicht. Geben Sie einen weiteren Testfall an.",
        "explanation": "Der erste Test passt zufällig. Für (3, 7) wäre 21 € korrekt; die Funktion liefert weiterhin 20. Die Lösung muss menge * preis berechnen, damit sie für alle zulässigen Mengen und Preise gilt.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Der erste Test passt zufällig. Für (3, 7) wäre 21 € korrekt; die Funktion liefert weiterhin 20. Die Lösung muss menge * preis berechnen, damit sie für alle zulässigen Mengen und Preise gilt.",
        "afb": 2
      },
      {
        "id": "4-c1",
        "level": "challenge",
        "title": "Bestellalgorithmus verbessern",
        "xp": 30,
        "type": "text",
        "prompt": "Bewerten Sie den Ablauf: 1. Bestand lesen. 2. Wenn der Bestand irgendwie knapp ist, bestellen Sie eine passende Menge. 3. Gehen Sie zurück zu Schritt 2. Nennen Sie die verletzten Algorithmuseigenschaften und formulieren Sie eine bessere Variante.",
        "multiline": true,
        "hint": "Prüfen Sie besonders 'irgendwie knapp', 'passende Menge' und den Rücksprung.",
        "explanation": "Vor allem Eindeutigkeit und Endlichkeit sind problematisch.",
        "selfCheckSolution": "Die Begriffe 'irgendwie knapp' und 'passende Menge' sind nicht eindeutig. Der Rücksprung besitzt keine Abbruchbedingung, daher ist Endlichkeit nicht gesichert. Besser: Bestand und Meldebestand einlesen; wenn Bestand <= Meldebestand, eine fest definierte Bestellmenge ausgeben, sonst 'Keine Bestellung'; danach Programm beenden.",
        "afb": 3
      },
      {
        "id": "4-c3",
        "level": "challenge",
        "title": "Vier Eigenschaften am Einlass",
        "xp": 30,
        "type": "text",
        "prompt": "Prüfen Sie den Algorithmus: „Lesen Sie die Zahl gültiger Tickets ein. Solange noch Tickets vorhanden sind, ziehen Sie eines ab und geben Sie Zugang frei. Beenden Sie bei null.“ Geben Sie die Eingabevoraussetzung und prüfen Sie alle vier Eigenschaften.",
        "explanation": "Voraussetzung: eine nichtnegative ganze Zahl. Die Schritte sind ausführbar und eindeutig, sofern die Freigabe definiert und technisch möglich ist. Der Ablauf gilt für jede zulässige Ticketzahl. Weil die Zahl pro Durchlauf um eins sinkt, endet er bei null.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Voraussetzung: eine nichtnegative ganze Zahl. Die Schritte sind ausführbar und eindeutig, sofern die Freigabe definiert und technisch möglich ist. Der Ablauf gilt für jede zulässige Ticketzahl. Weil die Zahl pro Durchlauf um eins sinkt, endet er bei null.",
        "afb": 3
      },
      {
        "id": "4-c4",
        "level": "challenge",
        "title": "Algorithmus für Nachbestellung",
        "xp": 30,
        "type": "code",
        "prompt": "Entwerfen Sie eine Funktion bestellmenge(bestand, ziel), die die fehlenden Stücke bis ziel zurückgibt, bei bestand >= ziel aber 0. Testen Sie (3,10), (10,10) und (12,10).",
        "explanation": "Erwartet 7, 0, 0. Für nichtnegative Bestands- und Zielwerte ist die Regel eindeutig, ausführbar, allgemeingültig und endlich.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def bestellmenge(bestand, ziel):\n    if bestand < ziel:\n        return ziel - bestand\n    return 0\n\nprint(bestellmenge(3, 10))\nprint(bestellmenge(10, 10))\nprint(bestellmenge(12, 10))",
        "starter": "",
        "afb": 3
      },
      {
        "id": "4-c5",
        "level": "challenge",
        "title": "Teststrategie bewerten",
        "xp": 30,
        "type": "text",
        "prompt": "Ein Team testet seine Rabattfunktion nur mit 100 € und 10 %. Entwickeln Sie eine bessere Teststrategie mit drei konkreten Eingaben und Sollwerten.",
        "explanation": "Beispiele: (100,10) → 10 €, (80,0) → 0 € (Nullfall), (250,12) → 30 € (anderer Grundwert und Satz), zusätzlich (80,100) → 80 € als Obergrenze. Testfälle decken verschiedene Eingaben und Grenzen ab.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Beispiele: (100,10) → 10 €, (80,0) → 0 € (Nullfall), (250,12) → 30 € (anderer Grundwert und Satz), zusätzlich (80,100) → 80 € als Obergrenze. Testfälle decken verschiedene Eingaben und Grenzen ab.",
        "afb": 3
      },
      {
        "id": "4-c6",
        "level": "challenge",
        "title": "Interpreter und Fehlermeldungen",
        "xp": 30,
        "type": "text",
        "prompt": "Ein Skript enthält einen fehlenden Doppelpunkt und zusätzlich eine falsche Rabattformel. Erklären Sie, warum nach dem Korrigieren des Doppelpunktes noch kein korrektes Programm garantiert ist.",
        "explanation": "Der Syntaxfehler verhindert die normale Ausführung des Skripts. Nach seiner Korrektur kann das Programm laufen, aber eine falsche Formel bleibt ein semantischer Fehler. Deshalb müssen erwartete Ergebnisse mit Testfällen überprüft werden.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Der Syntaxfehler verhindert die normale Ausführung des Skripts. Nach seiner Korrektur kann das Programm laufen, aber eine falsche Formel bleibt ein semantischer Fehler. Deshalb müssen erwartete Ergebnisse mit Testfällen überprüft werden.",
        "afb": 3
      },
      {
        "id": "4-c7",
        "level": "challenge",
        "title": "Bonus: Refaktorieren und testen",
        "xp": 30,
        "type": "code",
        "prompt": "Ein Skript enthält print(4 * 3), print(8 * 2) und print(0 * 5). Ersetzen Sie die Wiederholungen durch eine Funktion mit Rückgabewert. Geben Sie die drei Ergebnisse aus und ergänzen Sie einen weiteren Test.",
        "explanation": "Sollwerte 12, 16, 0 und 42. Die Berechnung ist zentral definiert und für weitere zulässige Eingaben nutzbar.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def berechne_kosten(menge, preis):\n    return menge * preis\n\nprint(berechne_kosten(4, 3))\nprint(berechne_kosten(8, 2))\nprint(berechne_kosten(0, 5))\nprint(berechne_kosten(7, 6))",
        "starter": "",
        "bonus": true,
        "afb": 3
      },
      {
        "id": "4-c8",
        "level": "challenge",
        "title": "Grenzen der Algorithmusqualität",
        "xp": 30,
        "type": "text",
        "prompt": "Eine Funktion berechnet den Durchschnitt einer Liste: summe / len(werte). Diskutieren Sie den Sonderfall einer leeren Liste und entwickeln Sie eine eindeutige Regel.",
        "explanation": "Bei leerer Liste ist len(werte)=0; Division durch 0 ist nicht ausführbar. Definieren Sie die Eingabevoraussetzung „Liste nicht leer“ oder geben Sie für [] ausdrücklich None zurück. Testen Sie [] und beispielsweise [4,6] → 5. Die Gültigkeit muss auf den definierten Eingabebereich bezogen werden.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Bei leerer Liste ist len(werte)=0; Division durch 0 ist nicht ausführbar. Definieren Sie die Eingabevoraussetzung „Liste nicht leer“ oder geben Sie für [] ausdrücklich None zurück. Testen Sie [] und beispielsweise [4,6] → 5. Die Gültigkeit muss auf den definierten Eingabebereich bezogen werden.",
        "afb": 3
      },
      {
        "id": "4-c2",
        "level": "challenge",
        "title": "Boss: Programmqualität vollständig prüfen",
        "xp": 30,
        "type": "text",
        "prompt": "Ein Programm liest Verkaufspreis und Absatzmenge ein, berechnet umsatz = verkaufspreis * absatzmenge und gibt den Umsatz aus. Prüfen Sie Syntax/Semantik sowie die vier Algorithmuseigenschaften. Nennen Sie außerdem einen sinnvollen Testfall.",
        "multiline": true,
        "hint": "Prüfen Sie systematisch alle sieben Punkte der Werkzeugkarte.",
        "explanation": "Ein kurzer Algorithmus kann alle vier Eigenschaften erfüllen, wenn Eingaben und Rechenregel klar sind.",
        "selfCheckSolution": "Bei korrekt geschriebenem Python ist die Syntax gültig. Die Semantik passt, wenn Umsatz tatsächlich als Preis mal Menge definiert ist. Der Ablauf ist ausführbar, eindeutig, für unterschiedliche Preise und Mengen allgemeingültig und endet nach der Ausgabe. Ein Testfall wäre Verkaufspreis 10 € und Absatzmenge 3; erwartet werden 30 €.",
        "bonus": true,
        "afb": 3
      }
    ]
  },
  "5": {
    "id": 5,
    "icon": "🏆",
    "title": "Abschlusstest",
    "subtitle": "IT-Service: Abnahme des Kassenprogramms",
    "description": "Prüfen Sie Ihre Kompetenzen aus den vier Kapiteln in einem zusammenhängenden Szenario.",
    "tags": [
      "Funktionen",
      "Transfer",
      "Testfälle"
    ],
    "intro": "<div class=\"content-card\"><h2>Ihre Abschlussmission</h2><p>Das Sonnenbad möchte sein Kassenprogramm abnehmen. Sie prüfen Funktionsdefinitionen, Parameter, Rückgabewerte und die Qualität der Algorithmen. Bearbeiten Sie die Aufgaben zunächst ohne Hinweise. Vergleichen Sie freie Antworten anschließend mit der Musterlösung.</p></div>",
    "toolcard": "<div class=\"content-card\"><h2>Prüfplan</h2><p>Definition und Aufruf → Parameter und Argumente → Rückgabe und Funktionskette → Syntax, Semantik und vier Algorithmuseigenschaften.</p></div>",
    "tasks": [
      {
        "id": "5-e1",
        "level": "entry",
        "title": "Funktionskopf",
        "xp": 10,
        "type": "single",
        "prompt": "Welche Kopfzeile ist korrekt?",
        "explanation": "def, Name, Klammern und Doppelpunkt sind erforderlich.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "def ticket(preis, menge):",
          "def ticket preis, menge",
          "ticket(preis, menge):"
        ],
        "correct": 0,
        "afb": 1
      },
      {
        "id": "5-e2",
        "level": "entry",
        "title": "Rückgabewert",
        "xp": 10,
        "type": "single",
        "prompt": "return erlaubt dem Hauptprogramm, ein Ergebnis weiterzuverarbeiten.",
        "explanation": "Die Rückgabe kann gespeichert und als Argument verwendet werden.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "Richtig",
          "Falsch"
        ],
        "correct": 0,
        "afb": 1
      },
      {
        "id": "5-e3",
        "level": "entry",
        "title": "Abnahmebegriffe",
        "xp": 10,
        "type": "mapping",
        "prompt": "Ordnen Sie die Begriffe zu.",
        "explanation": "Die Begriffe beschreiben unterschiedliche Prüfbereiche.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "categories": [
          "Syntax",
          "Semantik",
          "Endlichkeit",
          "Eindeutigkeit"
        ],
        "items": [
          [
            "Schreibregeln",
            "Syntax"
          ],
          [
            "Fachliche Bedeutung",
            "Semantik"
          ],
          [
            "Ablauf endet",
            "Endlichkeit"
          ],
          [
            "Schritte klar definiert",
            "Eindeutigkeit"
          ]
        ],
        "afb": 1
      },
      {
        "id": "5-t1",
        "level": "training",
        "title": "Kassenaufruf",
        "xp": 20,
        "type": "textExact",
        "prompt": "Geben Sie die Ausgabe des folgenden Programms an.\ndef ticket(n, p):\n    return n * p\nprint(ticket(3, 7))\nprint(ticket(2, 4))",
        "explanation": "3 × 7 = 21; 2 × 4 = 8.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "answers": [
          "21\n8"
        ],
        "multiline": true,
        "afb": 2
      },
      {
        "id": "5-t2",
        "level": "training",
        "title": "Ticketwert definieren",
        "xp": 20,
        "type": "code",
        "prompt": "Schreiben Sie ticketwert(menge, preis) mit Rückgabewert. Testen Sie 6 Karten zu je 5 €.",
        "explanation": "6 × 5 = 30 €.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def ticketwert(menge, preis):\n    return menge * preis\n\nprint(ticketwert(6, 5))",
        "starter": "",
        "afb": 2
      },
      {
        "id": "5-t3",
        "level": "training",
        "title": "Kassenfluss zuordnen",
        "xp": 20,
        "type": "umlBuilder",
        "prompt": "Legen Sie die Werte auf die passenden Plätze: def ticketwert(menge, preis): return menge*preis; wert = ticketwert(3, 8).",
        "explanation": "3 × 8 = 24.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "palette": [
          {
            "id": "c0",
            "kind": "Baustein",
            "label": "3"
          },
          {
            "id": "c1",
            "kind": "Baustein",
            "label": "8"
          },
          {
            "id": "c2",
            "kind": "Baustein",
            "label": "24"
          }
        ],
        "slots": [
          {
            "id": "s0",
            "label": "menge"
          },
          {
            "id": "s1",
            "label": "preis"
          },
          {
            "id": "s2",
            "label": "Rückgabewert"
          }
        ],
        "correct": {
          "s0": "c0",
          "s1": "c1",
          "s2": "c2"
        },
        "afb": 2
      },
      {
        "id": "5-t4",
        "level": "training",
        "title": "Rabatt abziehen",
        "xp": 20,
        "type": "code",
        "prompt": "Schreiben Sie rabatt(preis, satz), das den Betrag zurückgibt. Berechnen Sie den Preis nach 5 % Rabatt auf 160 €.",
        "explanation": "Rabatt 8 €; Zielpreis 152 €.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def rabatt(preis, satz):\n    return preis * satz / 100\n\nprint(160 - rabatt(160, 5))",
        "starter": "",
        "afb": 2
      },
      {
        "id": "5-t5",
        "level": "training",
        "title": "Semantik der Kasse",
        "xp": 20,
        "type": "single",
        "prompt": "Welche Formel liefert den gesamten Deckungsbeitrag bei menge Stück, preis und var_kosten je Stück?",
        "explanation": "Stückdeckungsbeitrag mal Menge.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "options": [
          "menge * (preis - var_kosten)",
          "menge + preis - var_kosten",
          "preis - var_kosten / menge"
        ],
        "correct": 0,
        "afb": 2
      },
      {
        "id": "5-t6",
        "level": "training",
        "title": "Abbruch prüfen",
        "xp": 20,
        "type": "text",
        "prompt": "Eine Schleife wiederholt eine Prüfung, solange bestand > 0, ändert bestand aber nie. Erklären Sie die verletzte Eigenschaft.",
        "explanation": "Endlichkeit ist bei positivem Anfangsbestand nicht gegeben, da die Bedingung dauerhaft wahr bleibt. Eine passende Veränderung oder Abbruchregel ist nötig.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Endlichkeit ist bei positivem Anfangsbestand nicht gegeben, da die Bedingung dauerhaft wahr bleibt. Eine passende Veränderung oder Abbruchregel ist nötig.",
        "afb": 2
      },
      {
        "id": "5-c1",
        "level": "challenge",
        "title": "Abschlussprojekt: Tageskasse",
        "xp": 30,
        "type": "code",
        "prompt": "Schreiben Sie wert(menge, preis) sowie gesamt(mengen, preise), das wert für jedes Paar aufruft und die Summe zurückgibt. Für [3, 8, 2] und [6, 4, 9] geben Sie den Gesamtumsatz aus. Setzen Sie gleich lange Listen voraus.",
        "explanation": "3 × 6 + 8 × 4 + 2 × 9 = 18 + 32 + 18 = 68 €.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def wert(menge, preis):\n    return menge * preis\n\ndef gesamt(mengen, preise):\n    s = 0\n    for i in range(len(mengen)):\n        s += wert(mengen[i], preise[i])\n    return s\n\nprint(gesamt([3, 8, 2], [6, 4, 9]))",
        "starter": "",
        "afb": 3
      },
      {
        "id": "5-c2",
        "level": "challenge",
        "title": "Abnahmeprotokoll",
        "xp": 30,
        "type": "text",
        "prompt": "Bewerten Sie die Lösung aus der Tageskassenaufgabe anhand der vier Algorithmuseigenschaften. Formulieren Sie zwei zusätzliche Testfälle mit erwarteten Ergebnissen.",
        "explanation": "Für gleich lange Listen mit zulässigen Zahlen: Multiplikation, Addition und Indexzugriff sind ausführbar; Schritte sind eindeutig; beliebige zulässige Paare werden verarbeitet; die for-Schleife endet nach endlich vielen Elementen. Test: [], [] → 0; [2], [7] → 14. Bei ungleichen Längen ist eine Eingabeprüfung nötig.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "multiline": true,
        "selfCheckSolution": "Für gleich lange Listen mit zulässigen Zahlen: Multiplikation, Addition und Indexzugriff sind ausführbar; Schritte sind eindeutig; beliebige zulässige Paare werden verarbeitet; die for-Schleife endet nach endlich vielen Elementen. Test: [], [] → 0; [2], [7] → 14. Bei ungleichen Längen ist eine Eingabeprüfung nötig.",
        "afb": 3
      },
      {
        "id": "5-c3",
        "level": "challenge",
        "title": "Bonus: Kombinierte Abschlussmission",
        "xp": 30,
        "type": "code",
        "prompt": "Erstellen Sie umsatz(preis, menge), rabatt(betrag, satz) und zahlbetrag(preis, menge, satz), das beide anderen Funktionen verwendet. Testen Sie 10 Karten zu 6 € mit 10 % Rabatt und einen Nullfall.",
        "explanation": "Umsatz 60 €, Rabatt 6 €, Zahlbetrag 54 €; Nullfall 0 €.",
        "hint": "Prüfen Sie die beteiligten Werte und den Ablauf Schritt für Schritt.",
        "solutionCode": "def umsatz(preis, menge):\n    return preis * menge\n\ndef rabatt(betrag, satz):\n    return betrag * satz / 100\n\ndef zahlbetrag(preis, menge, satz):\n    brutto = umsatz(preis, menge)\n    return brutto - rabatt(brutto, satz)\n\nprint(zahlbetrag(6, 10, 10))\nprint(zahlbetrag(6, 0, 10))",
        "starter": "",
        "bonus": true,
        "afb": 3
      }
    ]
  }
};

Object.values(chapters).forEach(ch=>ch.tasks.forEach(t=>{t.afb=t.level==="entry"?1:t.level==="training"?2:3;}));

const levelNames = {
  entry: { label: "AFB 1 · Einstieg", icon: "🌊", className: "level-entry" },
  training: { label: "AFB 2 · Training", icon: "🏋️", className: "level-training" },
  challenge: { label: "AFB 3 · Transfer", icon: "🚀", className: "level-challenge" }
};

const state = loadState();
let currentRoute = "home";
let currentChapter = 1;
let currentTab = "intro";
let currentTaskIndex = 0;
let hintUsed = false;
let solutionViewed = false;
let pendingSolutionTask = null;
let orderState = [];
let orderSource = [];
let umlState = {};
let selectedUmlCard = null;

const view = document.getElementById("view");
const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("drawerBackdrop");
const profileDialog = document.getElementById("profileDialog");
const solutionConfirmDialog = document.getElementById("solutionConfirmDialog");
const solutionDialog = document.getElementById("solutionDialog");
const toast = document.getElementById("toast");

function defaultState() { return { solved: {}, answers: {}, checklist: {}, assistance: {}, xp: 0, badges: {}, shopSpent: 0, inventory: [], equipped: { avatar: "🧑‍💻", pet: "", outfit: "", theme: "default" }, game: { streak: 0, bestStreak: 0, clean: {}, achievements: {} } }; }
function loadState() {
  try { return { ...defaultState(), ...(JSON.parse(localStorage.getItem("sonnenbadProgressFunktionenReflexion")) || {}) }; }
  catch { return defaultState(); }
}
function saveState() {
  localStorage.setItem("sonnenbadProgressFunktionenReflexion", JSON.stringify(state));
  refreshStats();
}
function solvedCount(chapterId) { return chapters[chapterId].tasks.filter(t => state.solved[t.id]).length; }
function chapterPercent(chapterId) { return Math.round((solvedCount(chapterId) / chapters[chapterId].tasks.length) * 100); }
function totalTasks() { return Object.values(chapters).reduce((sum, c) => sum + c.tasks.length, 0); }
function totalSolved() { return Object.values(chapters).reduce((sum, ch) => sum + ch.tasks.filter(t => state.solved[t.id]).length, 0); }
function overallPercent() { return Math.round((totalSolved() / totalTasks()) * 100); }

function refreshStats() {
  document.getElementById("xpValue").textContent = state.xp;
  Object.values(chapters).forEach(ch => {
    const el = document.getElementById(`navProgress${ch.id}`);
    if (el) el.textContent = `${chapterPercent(ch.id)}%`;
  });
  updateBadges();
}
function updateBadges() {
  const badges = {
    first: totalSolved() >= 1,
    chapter1: chapterPercent(1) === 100,
    chapter2: chapterPercent(2) === 100,
    chapter3: chapterPercent(3) === 100,
    chapter4: chapterPercent(4) === 100,
    chapter5: chapterPercent(5) === 100,
    xp500: state.xp >= 500,
    xp1500: state.xp >= 1500,
    course: Object.values(chapters).every(ch => chapterPercent(ch.id) === 100)
  };
  state.badges = badges;
}

function navigate(route) {
  currentRoute = route;
  document.querySelectorAll(".nav-item").forEach(btn => btn.classList.toggle("active", btn.dataset.route === route));
  closeDrawer();
  if (route === "home") renderHome();
  const match = route.match(/^chapter-(\d+)$/);
  if (match && chapters[Number(match[1])]) openChapter(Number(match[1]));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHome() {
  const percent = overallPercent();
  view.innerHTML = `
    <section class="hero"><div><span class="eyebrow">🧩↩️🧠 Python-Lernkurs</span><h1>Funktionen entwickeln und Programme reflektieren.</h1><p>Vier Lernkapitel und ein Abschlusstest führen von Modularisierung und Funktionsaufrufen über Parameter und Rückgabewerte bis zur Reflexion über Syntax, Semantik, Interpreter und Algorithmusqualität. Der Kurs enthält ${totalTasks()} interaktive Aufgaben und einen durchgängigen IT-Service-Fall.</p><div class="hero-actions"><button class="button primary" data-start="1">Kurs starten</button><button class="button secondary" data-start="4">Zur Reflexion</button></div></div><div class="hero-art" aria-hidden="true"><div class="pool-scene"><span>🧩↩️🧠</span></div></div></section>
    <div class="section-head"><div><h2>Ihre Lernroute</h2><p>Funktionen verstehen, anwenden und anschließend Programmierlösungen systematisch reflektieren.</p></div><div class="overall-progress"><div class="progress-label"><span>Gesamtfortschritt</span><strong>${percent}%</strong></div><div class="progress"><span style="width:${percent}%"></span></div></div></div>
    <section class="chapter-grid">${Object.values(chapters).map(ch => chapterCard(ch)).join("")}</section>
    <section class="info-strip"><div class="info-item"><span>🎮</span><div><strong>Gamifiziert</strong><small>XP, Serien, Boss-Missionen, Shop, Avatare, Haustiere und Themes.</small></div></div><div class="info-item"><span>🧠</span><div><strong>Faire Selbstkontrolle</strong><small>Längere Begründungen werden von Ihnen selbst mit einer Musterlösung verglichen.</small></div></div><div class="info-item"><span>📱</span><div><strong>Mobil und installierbar</strong><small>Responsive PWA für Android, iPhone, iPad, Windows und macOS.</small></div></div></section>`;
  view.querySelectorAll("[data-start]").forEach(btn => btn.addEventListener("click", () => navigate(`chapter-${btn.dataset.start}`)));
  view.querySelectorAll("[data-open-chapter]").forEach(btn => btn.addEventListener("click", () => navigate(`chapter-${btn.dataset.openChapter}`)));
}
function chapterCard(ch) {
  const percent = chapterPercent(ch.id);
  return `<article class="chapter-card" data-icon="${ch.icon}">
    <div class="chapter-icon">${ch.icon}</div><h3>${ch.id}. ${ch.title}</h3><p>${ch.description}</p>
    <div class="chapter-meta">${ch.tags.map(tag => `<span class="tag">✓ ${tag}</span>`).join("")}</div>
    <div class="chapter-card-footer"><div class="mini-progress">
      <div class="progress-label"><span>${solvedCount(ch.id)} von ${ch.tasks.length} Aufgaben</span><strong>${percent}%</strong></div>
      <div class="progress"><span style="width:${percent}%"></span></div>
    </div><button class="button primary small" data-open-chapter="${ch.id}">${percent ? "Fortsetzen" : "Öffnen"}</button></div>
  </article>`;
}
function openChapter(id) { currentChapter = id; currentTab = "intro"; currentTaskIndex = 0; renderChapter(); }
function renderChapter() {
  const ch = chapters[currentChapter], percent = chapterPercent(currentChapter);
  view.innerHTML = `
    <section class="chapter-header"><div>
      <span class="eyebrow" style="background:#dff7fb;color:#155e75">Kapitel ${ch.id}</span>
      <h1>${ch.title}</h1><p>${ch.subtitle}. ${ch.description}</p>
      <div class="chapter-toolbar"><div class="progress-wrap">
        <div class="progress-label"><span>${solvedCount(ch.id)} von ${ch.tasks.length} Aufgaben gelöst</span><strong>${percent}%</strong></div>
        <div class="progress"><span style="width:${percent}%"></span></div>
      </div></div></div><div class="chapter-badge">${ch.icon}</div>
    </section>
    <div class="tabbar">
      <button class="tab-button ${currentTab === "intro" ? "active" : ""}" data-tab="intro">📖 Erklärung</button>
      <button class="tab-button ${currentTab === "tasks" ? "active" : ""}" data-tab="tasks">🎮 Übungen</button>
      <button class="tab-button ${currentTab === "toolcard" ? "active" : ""}" data-tab="toolcard">🧰 Werkzeugkarte</button>
    </div><section id="chapterBody"></section>`;
  view.querySelectorAll("[data-tab]").forEach(btn => btn.addEventListener("click", () => { currentTab = btn.dataset.tab; renderChapter(); }));
  renderChapterBody();
}
function renderChapterBody() {
  const body = document.getElementById("chapterBody"), ch = chapters[currentChapter];
  if (currentTab === "intro") {
    body.innerHTML = ch.intro + `<div class="content-card"><h2>🎮 Bereit für die Übungen?</h2>
      <div class="level-overview">
        <div class="level-card"><span class="level-icon">🌊</span><h3>Einstieg</h3><p>Syntax erkennen, Abläufe vorhersagen und Begriffe zuordnen.</p></div>
        <div class="level-card"><span class="level-icon">🏋️</span><h3>Training</h3><p>Kurze Programme schreiben und bekannte VBWL-Verfahren automatisieren.</p></div>
        <div class="level-card"><span class="level-icon">🚀</span><h3>Challenge</h3><p>Komplexere Algorithmen entwickeln, prüfen und fachlich auswerten.</p></div>
      </div><button class="button primary" id="startTasks">Übungen starten</button></div>`;
    document.getElementById("startTasks").addEventListener("click", () => {
      currentTab = "tasks"; currentTaskIndex = firstUnsolvedIndex(ch.tasks); renderChapter();
    });
  } else if (currentTab === "tasks") renderTask();
  else body.innerHTML = chapters[currentChapter].toolcard;
}
function firstUnsolvedIndex(tasks) { const i = tasks.findIndex(t => !state.solved[t.id]); return i === -1 ? 0 : i; }

function renderTask() {
  const body = document.getElementById("chapterBody"), ch = chapters[currentChapter], task = ch.tasks[currentTaskIndex], level = levelNames[task.level];
  hintUsed = false; solutionViewed = false; orderState = []; orderSource = []; umlState = {}; selectedUmlCard = null;
  body.innerHTML = `<div class="task-shell"><article class="task-main">
    <div class="task-topline"><span class="level-pill ${level.className}">${level.icon} ${level.label}</span>
    <span class="task-count">Aufgabe ${currentTaskIndex + 1} von ${ch.tasks.length} · ${task.xp} XP</span></div>
    <h2 class="task-title">${task.title}</h2><div class="task-prompt">${formatPrompt(task.prompt)}</div>
    <div class="answer-area" id="answerArea"></div>
    <div class="task-actions">
      <button class="button primary" id="checkAnswer">Antwort prüfen</button>
      <button class="button secondary" id="showHint">💡 Hinweis</button>
      <button class="button solution-button" id="showSolution">👁️ Lösung anzeigen</button>
      <button class="button ghost" id="showTheory">📖 Erklärung öffnen</button>
    </div>
    <div class="feedback" id="feedback"></div>
    <div class="task-nav"><button class="button ghost" id="prevTask" ${currentTaskIndex === 0 ? "disabled" : ""}>← Zurück</button>
    <button class="button ghost" id="nextTask" ${currentTaskIndex === ch.tasks.length - 1 ? "disabled" : ""}>Weiter →</button></div>
    </article><aside class="task-aside"><h3>Kapitel-Fortschritt</h3>
      <div class="progress-label"><span>Gelöst</span><strong>${chapterPercent(ch.id)}%</strong></div>
      <div class="progress"><span style="width:${chapterPercent(ch.id)}%"></span></div>
      <div class="task-dots">${ch.tasks.map((t,i) => `<button class="task-dot ${i === currentTaskIndex ? "current" : ""} ${state.solved[t.id] ? "done" : ""}" data-task-index="${i}">${state.solved[t.id] ? "✓" : i+1}</button>`).join("")}</div>
      <small>Hinweise und angezeigte Lösungen entfernen den Bonus für eine Lösung ohne Hilfe.</small>
    </aside></div>`;
  renderAnswer(task);
  document.getElementById("checkAnswer").addEventListener("click", () => checkAnswer(task));
  document.getElementById("showHint").addEventListener("click", () => showHint(task));
  document.getElementById("showSolution").addEventListener("click", () => requestSolution(task));
  document.getElementById("showTheory").addEventListener("click", () => { currentTab = "intro"; renderChapter(); });
  document.getElementById("prevTask").addEventListener("click", () => { if (currentTaskIndex > 0) { currentTaskIndex--; renderTask(); }});
  document.getElementById("nextTask").addEventListener("click", () => { if (currentTaskIndex < ch.tasks.length - 1) { currentTaskIndex++; renderTask(); }});
  body.querySelectorAll("[data-task-index]").forEach(btn => btn.addEventListener("click", () => { currentTaskIndex = Number(btn.dataset.taskIndex); renderTask(); }));
}
function formatPrompt(text) { return escapeHtml(text); }
function renderAnswer(task) {
  const area = document.getElementById("answerArea");
  if (task.type === "single") area.innerHTML = task.options.map((o,i) => `<label class="option"><input type="radio" name="answer" value="${i}"><span><pre class="option-code">${escapeHtml(o)}</pre></span></label>`).join("");
  if (task.type === "multi") area.innerHTML = task.options.map((o,i) => `<label class="option"><input type="checkbox" name="answer" value="${i}"><span>${escapeHtml(o)}</span></label>`).join("");
  if (task.type === "mapping") area.innerHTML = `<div class="mapping-list">${task.items.map((item,i) => `<label class="mapping-row"><span>${escapeHtml(item[0])}</span><select class="select-input" data-map-index="${i}"><option value="">Bitte auswählen</option>${task.categories.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("")}</select></label>`).join("")}</div>`;
  if (task.type === "order") {
    orderSource = task.shuffled ? [...task.shuffled] : shuffle([...task.items]);
    area.innerHTML = `<div class="order-label">Verfügbare Schritte – antippen</div><div class="order-bank" id="orderBank"></div><div class="order-label">Ihre Reihenfolge</div><div class="order-result" id="orderResult"></div><button class="button ghost small" id="resetOrder">Zurücksetzen</button>`;
    renderOrderControls(); document.getElementById("resetOrder").addEventListener("click", () => { orderState=[]; orderSource=shuffle([...task.items]); renderOrderControls(); });
  }
  if (task.type === "text" || task.type === "textExact") area.innerHTML = `<textarea class="${task.multiline ? "code-input" : "text-input"}" id="textAnswer" rows="6" placeholder="Ihre Antwort oder Begründung …"></textarea>`;
  if (task.type === "code") area.innerHTML = `<textarea class="code-input" id="codeAnswer" spellcheck="false">${escapeHtml(task.starter || "")}</textarea><p class="code-check-note">Die Prüfung bewertet zentrale Syntax- und Fachbestandteile. Andere sachlich korrekte Formulierungen können ebenfalls möglich sein; vergleichen Sie bei Bedarf mit der Musterlösung.</p>`;
  if (task.type === "umlBuilder") renderUmlBuilder(task);
  if (task.type === "umlDraw") area.innerHTML = renderUmlDrawChecklist(task, false);
  if (task.type === "umlDrawCode") area.innerHTML = renderUmlDrawChecklist(task, true);
}
function renderOrderControls() {
  const bank = document.getElementById("orderBank"), result = document.getElementById("orderResult");
  bank.innerHTML = ""; result.innerHTML = "";
  orderSource.forEach((text,i) => {
    const b = document.createElement("button"); b.type="button"; b.className="order-chip"; b.textContent=text;
    b.addEventListener("click", () => { orderState.push(text); orderSource.splice(i,1); renderOrderControls(); }); bank.appendChild(b);
  });
  orderState.forEach((text,i) => {
    const b = document.createElement("button"); b.type="button"; b.className="order-chip"; b.textContent=`${i+1}. ${text}`;
    b.addEventListener("click", () => { orderSource.push(text); orderState.splice(i,1); renderOrderControls(); }); result.appendChild(b);
  });
}
function renderUmlBuilder(task) {
  const area = document.getElementById("answerArea");
  area.innerHTML = `<div class="uml-builder-info"><strong>🧩 Bedienung:</strong> Ziehe eine Karte auf ein Ziel. Auf Touch-Geräten können Sie zuerst die Karte und anschließend das Ziel antippen.</div>
    <div class="uml-palette" id="umlPalette"></div><div class="uml-slot-grid" id="umlSlots"></div>
    <button class="button ghost small" id="resetUml">Diagramm zurücksetzen</button>`;
  drawUmlBuilder(task);
  document.getElementById("resetUml").addEventListener("click", () => { umlState={}; selectedUmlCard=null; drawUmlBuilder(task); });
}
function drawUmlBuilder(task) {
  const palette = document.getElementById("umlPalette"), slots = document.getElementById("umlSlots");
  palette.innerHTML = ""; slots.innerHTML = "";
  const placed = new Set(Object.values(umlState));
  task.palette.filter(card => !placed.has(card.id)).forEach(card => {
    const el = document.createElement("button"); el.type="button"; el.className=`uml-card ${selectedUmlCard===card.id?"selected":""}`;
    el.draggable=true; el.dataset.cardId=card.id; el.innerHTML=`<small>${escapeHtml(card.kind)}</small><span>${escapeHtml(card.label)}</span>`;
    el.addEventListener("dragstart", e => e.dataTransfer.setData("text/plain", card.id));
    el.addEventListener("click", () => { selectedUmlCard = selectedUmlCard===card.id ? null : card.id; drawUmlBuilder(task); });
    palette.appendChild(el);
  });
  task.slots.forEach(slot => {
    const wrap=document.createElement("div"); wrap.className="uml-slot"; wrap.dataset.slotId=slot.id;
    const cardId=umlState[slot.id], card=task.palette.find(c=>c.id===cardId);
    wrap.innerHTML=`<strong>${escapeHtml(slot.label)}</strong><div class="uml-dropzone">${card ? `<small>${escapeHtml(card.kind)}</small><span>${escapeHtml(card.label)}</span>` : "Element hier ablegen"}</div>`;
    wrap.addEventListener("dragover",e=>{e.preventDefault();wrap.classList.add("dragover")});
    wrap.addEventListener("dragleave",()=>wrap.classList.remove("dragover"));
    wrap.addEventListener("drop",e=>{e.preventDefault();wrap.classList.remove("dragover");placeUmlCard(task,slot.id,e.dataTransfer.getData("text/plain"))});
    wrap.addEventListener("click",()=>{if(selectedUmlCard)placeUmlCard(task,slot.id,selectedUmlCard);else if(cardId){delete umlState[slot.id];drawUmlBuilder(task)}});
    slots.appendChild(wrap);
  });
}
function placeUmlCard(task, slotId, cardId) {
  if (!task.palette.some(c=>c.id===cardId)) return;
  Object.keys(umlState).forEach(s => { if (umlState[s]===cardId) delete umlState[s]; });
  umlState[slotId]=cardId; selectedUmlCard=null; drawUmlBuilder(task);
}
function renderUmlDrawChecklist(task, withCode) {
  return `<div class="uml-draw-panel"><div class="callout"><span class="callout-icon">✏️</span><div><strong>Externe Bearbeitung</strong><br>Erstellen Sie das Diagramm auf Papier oder in draw.io. Hake anschließend die Kriterien ab.</div></div>
    <div class="uml-checklist">${task.checklist.map((x,i)=>`<label class="option"><input type="checkbox" class="uml-check" value="${i}"><span>${escapeHtml(x)}</span></label>`).join("")}</div>
    <label class="option confirm-work"><input type="checkbox" id="umlWorkConfirmed"><span>Ich habe mein Diagramm vollständig erstellt und anhand der Kriterien geprüft.</span></label>
    ${withCode ? `<h3>Passender Python-Code</h3><textarea class="code-input" id="codeAnswer" spellcheck="false">${escapeHtml(task.starter || "")}</textarea>` : ""}
  </div>`;
}

function checkAnswer(task) {
  let correct=false;
  if (task.type==="single") { const s=document.querySelector('input[name="answer"]:checked'); correct=!!s&&Number(s.value)===task.correct; }
  if (task.type==="multi") { const s=[...document.querySelectorAll('input[name="answer"]:checked')].map(x=>Number(x.value)).sort((a,b)=>a-b); correct=JSON.stringify(s)===JSON.stringify([...task.correct].sort((a,b)=>a-b)); }
  if (task.type==="mapping") { const v=[...document.querySelectorAll("[data-map-index]")].map(x=>x.value); correct=v.every((x,i)=>x===task.items[i][1]); }
  if (task.type==="order") correct=JSON.stringify(orderState)===JSON.stringify(task.items);
  if (task.type==="text") { const v=normalize(document.getElementById("textAnswer").value); correct=task.required.every(w=>v.includes(normalize(w))); }
  if (task.type==="textExact") { const v=normalizeLines(document.getElementById("textAnswer").value); correct=task.answers.some(a=>normalizeLines(a)===v); }
  if (task.type==="code") { let v=document.getElementById("codeAnswer").value; v=task.normalizeCode?normalizeCode(v):normalize(v); correct=task.required.every(r=>v.includes(task.normalizeCode?normalizeCode(r):normalize(r))); }
  if (task.type==="umlBuilder") correct=Object.entries(task.correct).every(([slot,card])=>umlState[slot]===card);
  if (task.type==="umlDraw") correct=!!document.getElementById("umlWorkConfirmed")?.checked;
  if (task.type==="umlDrawCode") {
    const confirmed=!!document.getElementById("umlWorkConfirmed")?.checked;
    const v=normalizeCode(document.getElementById("codeAnswer").value);
    correct=confirmed&&task.required.every(r=>v.includes(normalizeCode(r)));
  }
  const feedback=document.getElementById("feedback"); feedback.className=`feedback show ${correct?"correct":"wrong"}`;
  if (correct) {
    if (!state.solved[task.id]) {
      state.solved[task.id]=true; state.xp+=task.xp+((hintUsed||solutionViewed)?0:5); saveState();
      showToast(`✅ Gelöst! +${task.xp}${(hintUsed||solutionViewed)?"":" + 5 Bonus"} XP`);
    }
    feedback.innerHTML=`<strong>✅ Richtig beziehungsweise vollständig bestätigt.</strong><br>${task.explanation}`;
    if (currentTaskIndex<chapters[currentChapter].tasks.length-1) document.getElementById("nextTask").classList.add("primary");
  } else {
    feedback.innerHTML = task.type.startsWith("umlDraw")
      ? `<strong>❌ Noch nicht vollständig.</strong><br>Erstellen Sie das Diagramm, prüfen Sie alle Kriterien und bestätigen Sie anschließend Ihre Arbeit.`
      : `<strong>❌ Noch nicht korrekt.</strong><br>Prüfen Sie Ihre Antwort. Bei Codeaufgaben sind insbesondere die genannten Variablen, Operatoren und Kontrollstrukturen relevant.`;
  }
}
function showHint(task) {
  hintUsed=true; const f=document.getElementById("feedback"); f.className="feedback show hint"; f.innerHTML=`<strong>💡 Hinweis</strong><br>${task.hint}`;
}
function requestSolution(task) {
  pendingSolutionTask=task;
  solutionConfirmDialog.showModal();
}
function showPendingSolution() {
  if (!pendingSolutionTask) return;
  solutionViewed=true; hintUsed=true;
  solutionConfirmDialog.close();
  document.getElementById("solutionDialogTitle").textContent = pendingSolutionTask.title;
  document.getElementById("solutionContent").innerHTML = getSolutionHtml(pendingSolutionTask);
  solutionDialog.showModal();
}
function getSolutionHtml(task) {
  let html = `<div class="solution-intro"><strong>Eine mögliche Lösung</strong><p>${escapeHtml(task.explanation || "")}</p></div>`;
  if (task.solutionHtml) html += task.solutionHtml;
  if (task.solutionImage) html += `<figure class="uml-figure solution-uml"><img src="assets/uml/${escapeHtml(task.solutionImage)}.svg" alt="Grafische UML-Musterlösung" loading="lazy"><figcaption>Grafische UML-Musterlösung</figcaption></figure>`;
  if (task.type==="single") html += `<div class="solution-answer"><strong>Richtige Antwort:</strong><pre>${escapeHtml(task.options[task.correct])}</pre></div>`;
  if (task.type==="multi") html += `<div class="solution-answer"><strong>Richtige Auswahl:</strong><ul>${task.correct.map(i=>`<li>${escapeHtml(task.options[i])}</li>`).join("")}</ul></div>`;
  if (task.type==="mapping") html += `<div class="solution-answer"><strong>Zuordnung:</strong><table class="data-table">${task.items.map(x=>`<tr><td>${escapeHtml(x[0])}</td><td>${escapeHtml(x[1])}</td></tr>`).join("")}</table></div>`;
  if (task.type==="order") html += `<div class="solution-answer"><strong>Reihenfolge:</strong><ol>${task.items.map(x=>`<li>${escapeHtml(x)}</li>`).join("")}</ol></div>`;
  if (task.type==="textExact") html += `<div class="solution-answer"><strong>Erwartete Ausgabe:</strong><pre>${escapeHtml(task.answers[0])}</pre></div>`;
  if (task.solutionCode) html += `<div class="code-block"><span class="code-label">Musterlösung</span><pre>${escapeHtml(task.solutionCode)}</pre></div>`;
  else if ((task.type==="code"||task.type==="text") && task.required) html += `<div class="solution-answer"><strong>Erwartungshorizont:</strong><ul>${task.required.map(x=>`<li><code>${escapeHtml(x)}</code></li>`).join("")}</ul></div>`;
  if (task.type==="umlBuilder") html += `<div class="solution-answer"><strong>Richtige Platzierung:</strong><table class="data-table">${task.slots.map(s=>{const card=task.palette.find(c=>c.id===task.correct[s.id]);return `<tr><td>${escapeHtml(s.label)}</td><td>${escapeHtml(card?.label||"")}</td></tr>`}).join("")}</table></div>`;
  if (task.type==="umlDraw"||task.type==="umlDrawCode") html += `<div class="solution-answer"><p>Vergleichen Sie insbesondere Entscheidungsknoten, Guards, Rücksprung, Initialisierung und die Position der Ergebnis-Ausgabe.</p></div>`;
  return html;
}

function openProfile() {
  updateBadges();
  const badgeData=[["first","🌟","Erste Mission","Mindestens eine Aufgabe gelöst"],["chapter1","🧺","Funktions-Profi","Kapitel 1 vollständig"],["chapter2","📊","Parameter-Profi","Kapitel 2 vollständig"],["chapter3","🔎","Rückgabe-Profi","Kapitel 3 vollständig"],["chapter4","↕️","Reflexions-Profi","Kapitel 4 vollständig"],["xp500","🥉","500-XP-Club","Mindestens 500 XP"],["xp1500","🥈","1500-XP-Club","Mindestens 1500 XP"],["course","🏆","Python-Champion","Alle Aufgaben abgeschlossen"]];
  document.getElementById("profileContent").innerHTML=`<div class="content-card" style="margin:0 0 16px;padding:18px"><div class="progress-label"><span>Gesamtfortschritt</span><strong>${overallPercent()}%</strong></div><div class="progress"><span style="width:${overallPercent()}%"></span></div><p style="margin-bottom:0;color:var(--muted)">${totalSolved()} von ${totalTasks()} Aufgaben · ${state.xp} XP</p></div><div class="badge-grid">${badgeData.map(([k,i,t,d])=>`<div class="badge-card ${state.badges[k]?"unlocked":""}"><span class="badge-icon">${i}</span><div><strong>${t}</strong><small>${d}</small></div></div>`).join("")}</div>`;
  profileDialog.showModal();
}
function resetProgress() { if (!confirm("Soll der gesamte Fortschritt auf diesem Gerät wirklich gelöscht werden?")) return; state.solved={};state.xp=0;state.badges={};saveState();profileDialog.close();navigate("home");showToast("Fortschritt wurde zurückgesetzt."); }
function normalize(text) { return String(text).toLowerCase().replace(/[ä]/g,"ae").replace(/[ö]/g,"oe").replace(/[ü]/g,"ue").replace(/ß/g,"ss").replace(/[–—]/g,"-").replace(/\s+/g," ").trim(); }
function normalizeLines(text) { return String(text).replace(/\r/g,"").split("\n").map(x=>x.trim()).filter((x,i,a)=>x!==""||a.length===1).join("\n").trim(); }
function normalizeCode(text) { return normalize(text).replace(/\s+/g,""); }
function escapeHtml(text) { return String(text).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[ch])); }
function shuffle(arr) { for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr; }
let toastTimer; function showToast(message){clearTimeout(toastTimer);toast.textContent=message;toast.classList.add("show");toastTimer=setTimeout(()=>toast.classList.remove("show"),2600);}
function closeDrawer(){sidebar.classList.remove("open");backdrop.classList.remove("show");}

document.getElementById("menuButton").addEventListener("click",()=>{sidebar.classList.toggle("open");backdrop.classList.toggle("show")});
backdrop.addEventListener("click",closeDrawer);
document.getElementById("homeButton").addEventListener("click",()=>navigate("home"));
document.querySelectorAll(".nav-item[data-route]").forEach(btn=>btn.addEventListener("click",()=>navigate(btn.dataset.route)));
document.getElementById("profileButton").addEventListener("click",openProfile);
document.getElementById("closeProfile").addEventListener("click",()=>profileDialog.close());
document.getElementById("closeProfileBottom").addEventListener("click",()=>profileDialog.close());
document.getElementById("resetProgress").addEventListener("click",resetProgress);
document.getElementById("closeSolutionConfirm").addEventListener("click",()=>solutionConfirmDialog.close());
document.getElementById("keepTryingSolution").addEventListener("click",()=>solutionConfirmDialog.close());
document.getElementById("confirmShowSolution").addEventListener("click",showPendingSolution);
document.getElementById("closeSolution").addEventListener("click",()=>solutionDialog.close());
document.getElementById("closeSolutionBottom").addEventListener("click",()=>solutionDialog.close());

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
}
refreshStats();navigate("home");
