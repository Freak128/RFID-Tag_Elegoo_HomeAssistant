# RFID-Tag_Elegoo_HomeAssistant
Home Assistant tool to generating RFID Tags for Elegoo´s Canvas

Import

elegoo-rfid-card.js nach /config/www/ kopieren, z. B. mit dem File Editor oder über Samba. Gab es den Ordner www vorher nicht, Home Assistant danach neu starten.
Einstellungen → Dashboards → Drei-Punkte-Menü → Ressourcen → Ressource hinzufügen
URL: /local/elegoo-rfid-card.js?v=1
Typ: JavaScript-Modul
Browser hart neu laden.
Im Ziel-Dashboard Bearbeiten → Drei-Punkte-Menü → Raw-Konfigurationseditor öffnen und den Inhalt der YAML-Datei als weiteren Eintrag unter views: einfügen. Die Einrückung muss zu den vorhandenen Einträgen passen.

Willst du nur die Karte ohne eigenen Tab, reicht statt Schritt 4 Karte hinzufügen → Manuell mit type: custom:elegoo-rfid-card.



Import

Copy `elegoo-rfid-card.js` to `/config/www/` (e.g., using the File Editor or via Samba). If the `www` folder did not exist previously, restart Home Assistant.
Settings → Dashboards → Three-dot menu → Resources → Add resource
URL: `/local/elegoo-rfid-card.js?v=1`
Type: JavaScript Module
Perform a hard refresh of your browser.
In the target dashboard, select Edit → Three-dot menu → Raw configuration editor, and insert the contents of the YAML file as an additional entry under `views:`. Ensure the indentation matches the existing entries.

If you only want the card without a dedicated tab, you can skip step 4 and instead select Add Card → Manual, using `type: custom:elegoo-rfid-card`.




<img width="2982" height="765" alt="Elegoo RFID" src="https://github.com/user-attachments/assets/cf3cc596-e70c-4c65-ad08-9b88771889da" />
