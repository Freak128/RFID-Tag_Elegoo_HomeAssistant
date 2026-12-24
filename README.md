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
