# **App Name**: Wetterblick

## Core Features:

- Aktuelles Wetter Widget: Anzeige des aktuellen Wetters mit Standort, Temperatur, Bedingungen (z.B. sonnig, bewölkt, regnerisch) und animierten Icons. Der Standort wird automatisch per IP-Adresse bestimmt, kann aber auch manuell eingegeben werden.
- 7-Tage-Vorhersage: Anzeige der Wettervorhersage für die nächsten 7 Tage, inklusive Datum, Tageshöchst- und Tiefsttemperatur, Wetterbedingungen mit animierten Icons und Niederschlagswahrscheinlichkeit.
- Detaillierte Wetterinformationen: Anzeige zusätzlicher Wetterinformationen wie UV-Index, Luftfeuchtigkeit, Windgeschwindigkeit, Sonnenaufgangs- und -untergangszeiten, Gefühlte Temperatur und Luftdruck.
- Standort-Suchfunktion: Ermöglicht es dem Benutzer, das Wetter für einen bestimmten Ort zu suchen und anzuzeigen.  Die letzten Suchanfragen des Benutzers werden gespeichert, so dass frühere Orte schnell wieder abgerufen werden können.  Nutzt die Geocoding-API, um Ortsnamen in geografische Koordinaten umzuwandeln.
- Intelligente Icon-Auswahl: Generative AI tool, dass kontextabhängig das passende animierte Wetter-Icon aus einer Bibliothek auswählt und optimiert.

## Style Guidelines:

- Primärfarbe: Ruhiges Blau (#64B5F6) zur Vermittlung von Vertrauen und Ruhe.
- Hintergrundfarbe: Sehr entsättigtes, helles Blau (#E3F2FD).
- Akzentfarbe: Warmes Orange (#FFAB40) für Hervorhebungen und interaktive Elemente.
- Headline Font: 'Poppins' (sans-serif) für moderne Überschriften.
- Body Font: 'PT Sans' (sans-serif) für eine gute Lesbarkeit des Textes.
- Animierte Vektoricons, die den aktuellen Wetterzustand klar und ansprechend darstellen. Lucide React Icons verwenden.
- Modernes und übersichtliches Layout mit Relume-Komponenten und Tailwind CSS für ein responsives Design.
- Subtile Animationen für Icons und Übergänge, um die Benutzererfahrung aufzuwerten.