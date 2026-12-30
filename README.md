# RFID-Tag_Elegoo_HomeAssistant
## Home Assistant tool to generating RFID Tags for Elegoo´s Canvas

<br/>
<br/>

<ins> ### **Neue Version! Mehr Farben und Filamentvarianten zur auswahl. Herstellerauswahl (Elegoo; Generic)** </ins>

<br/>
<br/>
<br/>
<br/>



![Elegoo RFID Card](images/screenshot.png)

<ins> ***Installation über den Marketplace*** </ins>

1. In Home Assistant (ab 2026.11) **Einstellungen → Marketplace** öffnen, dort GitHub verbinden und dieses Repository per Link hinzufügen: `https://github.com/Freak128/RFID-Tag_Elegoo_HomeAssistant`, Typ **Dashboard**.
2. Installieren und den Browser hart neu laden.
3. Im Dashboard **Karte hinzufügen → Elegoo RFID** wählen oder manuell `type: custom:elegoo-rfid-card` eintragen. Für einen eigenen Tab siehe `rfid-tag-ansicht.yaml`.

Wurde die Karte vorher von Hand eingetragen, die alte Ressource danach löschen, sonst ist sie doppelt geladen.

Optional: `accent_entity` nennt einen Helfer, dessen Zustand einen Hex-Wert enthält (z. B. `Blau #3d8bff`). Die Karte übernimmt ihn als Akzentfarbe. Standard ist `input_select.p3d_farbschema`, ohne Helfer ist sie orange.

<ins> ***Installation via the Marketplace*** </ins>

1. In Home Assistant (2026.11 or later) open **Settings → Marketplace**, connect GitHub and add this repository by link, type **Dashboard**.
2. Install it and hard-refresh your browser.
3. Add the card **Elegoo RFID**, or manually with `type: custom:elegoo-rfid-card`.

If you added the card by hand before, delete the old resource afterwards.

<br/>

<ins> ***Manuell importieren*** </ins>

dist/elegoo-rfid-card.js nach /config/www/ kopieren, z. B. mit dem File Editor oder über Samba. Gab es den Ordner www vorher nicht, Home Assistant danach neu starten.
Einstellungen → Dashboards → Drei-Punkte-Menü → Ressourcen → Ressource hinzufügen
URL: /local/elegoo-rfid-card.js?v=1
Typ: JavaScript-Modul
Browser hart neu laden.
Im Ziel-Dashboard Bearbeiten → Drei-Punkte-Menü → Raw-Konfigurationseditor öffnen und den Inhalt der YAML-Datei als weiteren Eintrag unter views: einfügen. Die Einrückung muss zu den vorhandenen Einträgen passen.

Willst du nur die Karte ohne eigenen Tab, reicht statt Schritt 4 Karte hinzufügen → Manuell mit type: custom:elegoo-rfid-card.

Das NFC Tag beschreibe ich mit der IOS App von "Wakdev" namens "NFC Tools" herunterzuladen im IOS Appstore (freeware)

Schritte:

1. In Home Assistant 3D-Druck → RFID-Tag am iPhone öffnen, Filament einstellen und Code kopieren tippen.
2. In NFC Tools Andere → Erweiterte NFC-Befehle öffnen. Die Bezeichnung kann je nach Version leicht abweichen.
3. Den kompletten Code ins Feld Daten einfügen. Er beginnt mit A2:10:36EEEEEE. Gibt es ein Feld für die I/O-Klasse, wähle NfcA bzw. Mifare Ultralight.
4. Ausführen und den leeren NTAG213-Sticker an die obere Rückseite des iPhones halten, bis der Haken erscheint. Nicht vorher wegziehen.
5. Zur Kontrolle Andere → Speicher lesen ausführen. Die Seiten 16 bis 24 (hex 10 bis 18) müssen mit „Speicherseiten anzeigen“ in Home Assistant übereinstimmen.
6. Sticker auf die Spule kleben, wo bei Elegoo-Spulen das RFID-Logo sitzt, und am Canvas einlesen.

<br/>
<br/>
<br/>

<ins> ***Import*** </ins>

Copy `dist/elegoo-rfid-card.js` to `/config/www/` (e.g., using the File Editor or via Samba). If the `www` folder did not exist previously, restart Home Assistant.
Settings → Dashboards → Three-dot menu → Resources → Add resource
URL: `/local/elegoo-rfid-card.js?v=1`
Type: JavaScript Module
Perform a hard refresh of your browser.
In the target dashboard, select Edit → Three-dot menu → Raw configuration editor, and insert the contents of the YAML file as an additional entry under `views:`. Ensure the indentation matches the existing entries.

If you only want the card without a dedicated tab, you can skip step 4 and instead select Add Card → Manual, using `type: custom:elegoo-rfid-card`.

I write to the NFC tag using the iOS app "NFC Tools" by "Wakdev," which can be downloaded from the iOS App Store (freeware).

Steps:

1. In Home Assistant, go to 3D Printing → RFID Tag on your iPhone, select the filament type, and tap "Copy code."
2. In the NFC Tools app, navigate to "Other" → "Advanced NFC commands." (The exact label may vary slightly depending on the version.)
3. Paste the entire code into the "Data" field. It will begin with `A2:10:36EEEEEE`. If there is a field for "I/O class," select "NfcA" or "Mifare Ultralight."
4. Execute the command and hold the blank NTAG213 sticker against the upper back of your iPhone until a checkmark appears. Do not move the sticker away before this happens.
5. To verify, select "Other" → "Read memory." The data in pages 16 through 24 (hex 10 through 18) must match the information shown under "View memory pages" in Home Assistant.
6. Affix the sticker to the filament spool—on Elegoo spools, this is where the RFID logo is located—and scan it using the Canvas interface.




<img width="1656" height="925" alt="Screenshot 2026-12-30 120818" src="https://github.com/user-attachments/assets/a5f05580-33ed-426a-a5dd-e620464aebd9" />





3D Dateien hinzugefügt zum drucken eines RFID Tag Gehäuse, zum einklipsen in die Elegoo Papprolle.

3D files added for printing an RFID tag housing that clips into the Elegoo cardboard spool.

<img width="2268" height="4032" alt="IMG_7837" src="https://github.com/user-attachments/assets/1503fc24-f282-416b-8daa-4dfa0f0fdf09" />
<img width="2268" height="4032" alt="IMG_7838" src="https://github.com/user-attachments/assets/a3fdbf41-ad6a-4cf9-b1b5-2b9062041023" />

<br/>

<ins> ***Hinweise / Notes*** </ins>

- Das Tag-Format stammt aus ausgelesenen Originalspulen und Community-Projekten und ist nicht von Elegoo bestätigt. Zuerst einen einzelnen Sticker testen. / The tag format is based on community findings, not confirmed by Elegoo. Test a single sticker first.
- Den Tag nicht sperren und kein Passwort setzen. / Do not lock the tag or set a password.
- Quellen / Sources: [ELG-RFID](https://github.com/DnG-Crafts/ELG-RFID), [canvas-rfid-tool](https://github.com/cjtallman/canvas-rfid-tool), [centauri-carbon-2-community](https://github.com/Neme77/centauri-carbon-2-community), [3D Filament Profiles](https://3dfilamentprofiles.com/filaments/elegoo) (Teil der Farbwerte), weitere Farbdaten siehe [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- Inoffizielles Projekt, nicht mit ELEGOO verbunden. / Unofficial project, not affiliated with ELEGOO.
