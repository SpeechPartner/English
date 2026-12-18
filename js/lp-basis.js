// Stap 0 "Eerst de basis" per gespreksonderwerp (Leren), voor de app in het Engels. Gemaakt met
// tests/indeling/basis/patch-basis-talen.py uit talen/en.txt. Zelfde opbouw als in de Spaanse app:
// LP_BASIS_W = stukje -> betekenis; LP_BASIS = per onderwerp de regels (nummers in RULES) en de zinnen.
var LP_BASIS_W = {
"Hello!": {
"nl": "hallo",
"en": "hallo",
"de": "hallo",
"fr": "bonjour",
"es": "hola"
},
"I'm": {
"nl": "ik ben (I am)",
"en": "ik ben (I am)",
"de": "ich bin (I am)",
"fr": "je suis (I am)",
"es": "soy, estoy (I am)"
},
"My name is": {
"nl": "mijn naam is",
"en": "mijn naam is",
"de": "mein Name ist",
"fr": "je m'appelle (littéralement : mon nom est)",
"es": "me llamo (literalmente: mi nombre es)"
},
"What's": {
"nl": "wat is (what is)",
"en": "wat is (what is)",
"de": "was ist (what is)",
"fr": "quel est (what is)",
"es": "cuál es (what is)"
},
"your name?": {
"nl": "je naam",
"en": "je naam",
"de": "dein Name",
"fr": "ton nom",
"es": "tu nombre"
},
"from": {
"nl": "uit, van",
"en": "uit, van",
"de": "aus",
"fr": "de",
"es": "de"
},
"the Netherlands": {
"nl": "Nederland",
"en": "Nederland",
"de": "die Niederlande",
"fr": "les Pays-Bas",
"es": "los Países Bajos"
},
"Nice to meet you": {
"nl": "aangenaam (letterlijk: fijn je te ontmoeten)",
"en": "aangenaam (letterlijk: fijn je te ontmoeten)",
"de": "freut mich (wörtlich: schön, dich zu treffen)",
"fr": "enchanté(e) (littéralement : content de te rencontrer)",
"es": "mucho gusto (literalmente: un placer conocerte)"
},
"A": {
"nl": "een",
"en": "een",
"de": "ein, eine",
"fr": "un, une",
"es": "un, una"
},
"a": {
"nl": "een",
"en": "een",
"de": "ein, eine",
"fr": "un, une",
"es": "un, una"
},
"ticket,": {
"nl": "kaartje",
"en": "kaartje",
"de": "Fahrkarte",
"fr": "billet",
"es": "billete"
},
"please": {
"nl": "alstublieft, graag",
"en": "alstublieft, graag",
"de": "bitte",
"fr": "s'il vous plaît",
"es": "por favor"
},
"return": {
"nl": "retour (heen en terug)",
"en": "retour (heen en terug)",
"de": "Hin- und Rückfahrt",
"fr": "aller-retour",
"es": "ida y vuelta"
},
"What time": {
"nl": "hoe laat",
"en": "hoe laat",
"de": "um wie viel Uhr",
"fr": "à quelle heure",
"es": "a qué hora"
},
"does": {
"nl": "hulpwerkwoord voor een vraag (do/does)",
"en": "hulpwerkwoord voor een vraag (do/does)",
"de": "Hilfsverb für eine Frage (do/does)",
"fr": "verbe auxiliaire pour une question (do/does)",
"es": "verbo auxiliar para una pregunta (do/does)"
},
"the train": {
"nl": "de trein",
"en": "de trein",
"de": "der Zug",
"fr": "le train",
"es": "el tren"
},
"leave?": {
"nl": "vertrekken (na does: zonder -s)",
"en": "vertrekken (na does: zonder -s)",
"de": "abfahren (nach does: ohne -s)",
"fr": "partir (après does : sans -s)",
"es": "salir (después de does: sin -s)"
},
"Thank you very much": {
"nl": "heel erg bedankt",
"en": "heel erg bedankt",
"de": "vielen Dank",
"fr": "merci beaucoup",
"es": "muchas gracias"
},
"Excuse me,": {
"nl": "pardon",
"en": "pardon",
"de": "Entschuldigung",
"fr": "pardon",
"es": "perdone"
},
"where is": {
"nl": "waar is",
"en": "waar is",
"de": "wo ist",
"fr": "où est",
"es": "dónde está"
},
"the museum?": {
"nl": "het museum",
"en": "het museum",
"de": "das Museum",
"fr": "le musée",
"es": "el museo"
},
"Straight on": {
"nl": "rechtdoor",
"en": "rechtdoor",
"de": "geradeaus",
"fr": "tout droit",
"es": "todo recto"
},
"Left": {
"nl": "links",
"en": "links",
"de": "links",
"fr": "à gauche",
"es": "a la izquierda"
},
"or": {
"nl": "of",
"en": "of",
"de": "oder",
"fr": "ou",
"es": "o"
},
"right": {
"nl": "rechts",
"en": "rechts",
"de": "rechts",
"fr": "à droite",
"es": "a la derecha"
},
"Is it": {
"nl": "is het (vraag: is vooraan)",
"en": "is het (vraag: is vooraan)",
"de": "ist es (Frage: is vorne)",
"fr": "est-ce que c'est (question : is en premier)",
"es": "está (pregunta: is primero)"
},
"far?": {
"nl": "ver",
"en": "ver",
"de": "weit",
"fr": "loin",
"es": "lejos"
},
"To the hotel,": {
"nl": "naar het hotel",
"en": "naar het hotel",
"de": "zum Hotel",
"fr": "à l'hôtel",
"es": "al hotel"
},
"not": {
"nl": "niet",
"en": "niet",
"de": "nicht",
"fr": "pas",
"es": "no"
},
"in a hurry": {
"nl": "gehaast (letterlijk: in een haast)",
"en": "gehaast (letterlijk: in een haast)",
"de": "in Eile",
"fr": "pressé(e)",
"es": "con prisa"
},
"How much": {
"nl": "hoeveel",
"en": "hoeveel",
"de": "wie viel",
"fr": "combien",
"es": "cuánto"
},
"is it?": {
"nl": "is het",
"en": "is het",
"de": "ist es",
"fr": "c'est",
"es": "es"
},
"is it": {
"nl": "is het",
"en": "is het",
"de": "ist es",
"fr": "c'est",
"es": "es"
},
"Thanks.": {
"nl": "bedankt",
"en": "bedankt",
"de": "danke",
"fr": "merci",
"es": "gracias"
},
"Thanks": {
"nl": "bedankt",
"en": "bedankt",
"de": "danke",
"fr": "merci",
"es": "gracias"
},
"Goodbye!": {
"nl": "dag, tot ziens",
"en": "dag, tot ziens",
"de": "auf Wiedersehen",
"fr": "au revoir",
"es": "adiós"
},
"coffee,": {
"nl": "koffie",
"en": "koffie",
"de": "Kaffee",
"fr": "café",
"es": "café"
},
"With": {
"nl": "met",
"en": "met",
"de": "mit",
"fr": "avec",
"es": "con"
},
"milk": {
"nl": "melk",
"en": "melk",
"de": "Milch",
"fr": "lait",
"es": "leche"
},
"To take away": {
"nl": "om mee te nemen",
"en": "om mee te nemen",
"de": "zum Mitnehmen",
"fr": "à emporter",
"es": "para llevar"
},
"To have here": {
"nl": "om hier op te drinken of op te eten",
"en": "om hier op te drinken of op te eten",
"de": "für hier",
"fr": "sur place",
"es": "para tomar aquí"
},
"table": {
"nl": "tafel",
"en": "tafel",
"de": "Tisch",
"fr": "table",
"es": "mesa"
},
"for two,": {
"nl": "voor twee",
"en": "voor twee",
"de": "für zwei",
"fr": "pour deux",
"es": "para dos"
},
"I'd like": {
"nl": "ik wil graag (I would like, beleefd)",
"en": "ik wil graag (I would like, beleefd)",
"de": "ich möchte (I would like, höflich)",
"fr": "je voudrais (I would like, poli)",
"es": "quisiera (I would like, cortés)"
},
"some water": {
"nl": "wat water",
"en": "wat water",
"de": "etwas Wasser",
"fr": "de l'eau",
"es": "agua"
},
"It's": {
"nl": "het is (it is)",
"en": "het is (it is)",
"de": "es ist (it is)",
"fr": "c'est (it is)",
"es": "es, está (it is)"
},
"delicious!": {
"nl": "heerlijk",
"en": "heerlijk",
"de": "köstlich",
"fr": "délicieux",
"es": "delicioso"
},
"The bill,": {
"nl": "de rekening",
"en": "de rekening",
"de": "die Rechnung",
"fr": "l'addition",
"es": "la cuenta"
},
"it cost?": {
"nl": "kost het (na does: cost zonder -s)",
"en": "kost het (na does: cost zonder -s)",
"de": "kostet es (nach does: cost ohne -s)",
"fr": "ça coûte (après does : cost sans -s)",
"es": "cuesta (después de does: cost sin -s)"
},
"By card,": {
"nl": "met de (bank)kaart",
"en": "met de (bank)kaart",
"de": "mit Karte",
"fr": "par carte",
"es": "con tarjeta"
},
"In cash": {
"nl": "contant",
"en": "contant",
"de": "bar",
"fr": "en espèces",
"es": "en efectivo"
},
"bag,": {
"nl": "tas, tasje",
"en": "tas, tasje",
"de": "Tüte",
"fr": "sac",
"es": "bolsa"
},
"Good afternoon": {
"nl": "goedemiddag",
"en": "goedemiddag",
"de": "guten Tag",
"fr": "bonjour",
"es": "buenas tardes"
},
"I have": {
"nl": "ik heb",
"en": "ik heb",
"de": "ich habe",
"fr": "j'ai",
"es": "tengo"
},
"booking": {
"nl": "reservering",
"en": "reservering",
"de": "Reservierung",
"fr": "réservation",
"es": "reserva"
},
"Here's": {
"nl": "hier is (here is)",
"en": "hier is (here is)",
"de": "hier ist (here is)",
"fr": "voici (here is)",
"es": "aquí tiene (here is)"
},
"my passport": {
"nl": "mijn paspoort",
"en": "mijn paspoort",
"de": "mein Pass",
"fr": "mon passeport",
"es": "mi pasaporte"
},
"Is there": {
"nl": "is er",
"en": "is er",
"de": "gibt es",
"fr": "il y a",
"es": "hay"
},
"wifi?": {
"nl": "wifi",
"en": "wifi",
"de": "WLAN",
"fr": "wifi",
"es": "wifi"
},
"the matter?": {
"nl": "het probleem (what's the matter = wat is er?)",
"en": "het probleem (what's the matter = wat is er?)",
"de": "das Problem (what's the matter = was ist los?)",
"fr": "le problème (what's the matter = qu'est-ce qui ne va pas ?)",
"es": "el problema (what's the matter = ¿qué pasa?)"
},
"I": {
"nl": "ik",
"en": "ik",
"de": "ich",
"fr": "je",
"es": "yo"
},
"don't": {
"nl": "niet (do not)",
"en": "niet (do not)",
"de": "nicht (do not)",
"fr": "ne … pas (do not)",
"es": "no (do not)"
},
"feel well": {
"nl": "me goed voelen",
"en": "me goed voelen",
"de": "mich gut fühlen",
"fr": "me sentir bien",
"es": "sentirme bien"
},
"headache": {
"nl": "hoofdpijn",
"en": "hoofdpijn",
"de": "Kopfschmerzen",
"fr": "mal de tête",
"es": "dolor de cabeza"
},
"fever": {
"nl": "koorts",
"en": "koorts",
"de": "Fieber",
"fr": "fièvre",
"es": "fiebre"
},
"an": {
"nl": "een (voor een klinker: an)",
"en": "een (voor een klinker: an)",
"de": "ein, eine (vor einem Vokal: an)",
"fr": "un, une (devant une voyelle : an)",
"es": "un, una (delante de vocal: an)"
},
"appointment": {
"nl": "afspraak",
"en": "afspraak",
"de": "Termin",
"fr": "rendez-vous",
"es": "cita"
},
"Do you have": {
"nl": "heeft u, heb je (vraag met do)",
"en": "heeft u, heb je (vraag met do)",
"de": "haben Sie, hast du (Frage mit do)",
"fr": "vous avez, tu as (question avec do)",
"es": "tiene, tienes (pregunta con do)"
},
"anything": {
"nl": "iets",
"en": "iets",
"de": "etwas",
"fr": "quelque chose",
"es": "algo"
},
"on Monday?": {
"nl": "op maandag",
"en": "op maandag",
"de": "am Montag",
"fr": "lundi",
"es": "el lunes"
},
"on Monday": {
"nl": "op maandag",
"en": "op maandag",
"de": "am Montag",
"fr": "lundi",
"es": "el lunes"
},
"can't": {
"nl": "kan niet (cannot)",
"en": "kan niet (cannot)",
"de": "kann nicht (cannot)",
"fr": "ne peux pas (cannot)",
"es": "no puedo (cannot)"
},
"In the morning": {
"nl": "'s ochtends",
"en": "'s ochtends",
"de": "am Vormittag",
"fr": "le matin",
"es": "por la mañana"
},
"do you open?": {
"nl": "gaat u open (vraag met do)",
"en": "gaat u open (vraag met do)",
"de": "öffnen Sie (Frage mit do)",
"fr": "vous ouvrez (question avec do)",
"es": "abren (pregunta con do)"
},
"do you close?": {
"nl": "gaat u dicht (vraag met do)",
"en": "gaat u dicht (vraag met do)",
"de": "schließen Sie (Frage mit do)",
"fr": "vous fermez (question avec do)",
"es": "cierran (pregunta con do)"
},
"closed": {
"nl": "gesloten",
"en": "gesloten",
"de": "geschlossen",
"fr": "fermé",
"es": "cerrado"
},
"today": {
"nl": "vandaag",
"en": "vandaag",
"de": "heute",
"fr": "aujourd'hui",
"es": "hoy"
},
"Tomorrow": {
"nl": "morgen",
"en": "morgen",
"de": "morgen",
"fr": "demain",
"es": "mañana"
},
"looking for": {
"nl": "aan het zoeken naar (am + -ing: nu bezig)",
"en": "aan het zoeken naar (am + -ing: nu bezig)",
"de": "suche gerade (am + -ing: gerade dabei)",
"fr": "en train de chercher (am + -ing : en cours)",
"es": "buscando (am + -ing: ahora)"
},
"room": {
"nl": "kamer",
"en": "kamer",
"de": "Zimmer",
"fr": "chambre",
"es": "habitación"
},
"a month?": {
"nl": "per maand",
"en": "per maand",
"de": "im Monat",
"fr": "par mois",
"es": "al mes"
},
"Can I": {
"nl": "mag ik, kan ik",
"en": "mag ik, kan ik",
"de": "kann ich, darf ich",
"fr": "je peux",
"es": "puedo"
},
"see it?": {
"nl": "het zien",
"en": "het zien",
"de": "es sehen",
"fr": "le voir",
"es": "verlo"
},
"That's": {
"nl": "dat is (that is)",
"en": "dat is (that is)",
"de": "das ist (that is)",
"fr": "c'est (that is)",
"es": "eso es (that is)"
},
"fine": {
"nl": "goed, prima",
"en": "goed, prima",
"de": "gut, in Ordnung",
"fr": "bien",
"es": "bien"
},
"Are you coming": {
"nl": "kom je (are + -ing)",
"en": "kom je (are + -ing)",
"de": "kommst du (are + -ing)",
"fr": "tu viens (are + -ing)",
"es": "vienes (are + -ing)"
},
"on Saturday?": {
"nl": "op zaterdag",
"en": "op zaterdag",
"de": "am Samstag",
"fr": "samedi",
"es": "el sábado"
},
"Yes,": {
"nl": "ja",
"en": "ja",
"de": "ja",
"fr": "oui",
"es": "sí"
},
"I'd love to": {
"nl": "heel graag (I would love to)",
"en": "heel graag (I would love to)",
"de": "sehr gern (I would love to)",
"fr": "avec plaisir (I would love to)",
"es": "me encantaría (I would love to)"
},
"for": {
"nl": "voor",
"en": "voor",
"de": "für",
"fr": "pour",
"es": "por"
},
"inviting me": {
"nl": "mij uitnodigen",
"en": "mij uitnodigen",
"de": "mich einladen",
"fr": "m'inviter",
"es": "invitarme"
},
"on holiday": {
"nl": "op vakantie",
"en": "op vakantie",
"de": "im Urlaub",
"fr": "en vacances",
"es": "de vacaciones"
},
"my first time": {
"nl": "mijn eerste keer",
"en": "mijn eerste keer",
"de": "mein erstes Mal",
"fr": "ma première fois",
"es": "mi primera vez"
},
"here": {
"nl": "hier",
"en": "hier",
"de": "hier",
"fr": "ici",
"es": "aquí"
},
"Could you": {
"nl": "zou je kunnen (beleefd)",
"en": "zou je kunnen (beleefd)",
"de": "könntest du (höflich)",
"fr": "pourrais-tu (poli)",
"es": "podrías (cortés)"
},
"take a photo": {
"nl": "een foto maken",
"en": "een foto maken",
"de": "ein Foto machen",
"fr": "prendre une photo",
"es": "hacer una foto"
},
"of me?": {
"nl": "van mij",
"en": "van mij",
"de": "von mir",
"fr": "de moi",
"es": "de mí"
},
"beautiful": {
"nl": "prachtig, mooi",
"en": "prachtig, mooi",
"de": "wunderschön",
"fr": "magnifique",
"es": "precioso"
},
"Good morning!": {
"nl": "goedemorgen",
"en": "goedemorgen",
"de": "guten Morgen",
"fr": "bonjour",
"es": "buenos días"
},
"How": {
"nl": "hoe",
"en": "hoe",
"de": "wie",
"fr": "comment",
"es": "cómo"
},
"are you?": {
"nl": "ben je, gaat het met je (to be: are)",
"en": "ben je, gaat het met je (to be: are)",
"de": "bist du, geht es dir (to be: are)",
"fr": "vas-tu (to be : are)",
"es": "estás (to be: are)"
},
"hot": {
"nl": "warm, heet",
"en": "warm, heet",
"de": "warm, heiß",
"fr": "chaud",
"es": "calor"
},
"See you later": {
"nl": "tot straks",
"en": "tot straks",
"de": "bis später",
"fr": "à plus tard",
"es": "hasta luego"
},
"worked": {
"nl": "werkte, heb gewerkt (verleden tijd: -ed)",
"en": "werkte, heb gewerkt (verleden tijd: -ed)",
"de": "arbeitete, habe gearbeitet (Vergangenheit: -ed)",
"fr": "ai travaillé (passé : -ed)",
"es": "trabajé (pasado: -ed)"
},
"in a hotel": {
"nl": "in een hotel",
"en": "in een hotel",
"de": "in einem Hotel",
"fr": "dans un hôtel",
"es": "en un hotel"
},
"I like": {
"nl": "ik vind het leuk, ik hou van",
"en": "ik vind het leuk, ik hou van",
"de": "ich mag",
"fr": "j'aime",
"es": "me gusta"
},
"working": {
"nl": "werken (na like: -ing)",
"en": "werken (na like: -ing)",
"de": "arbeiten (nach like: -ing)",
"fr": "travailler (après like : -ing)",
"es": "trabajar (después de like: -ing)"
},
"with people": {
"nl": "met mensen",
"en": "met mensen",
"de": "mit Menschen",
"fr": "avec des gens",
"es": "con gente"
}
};
var LP_BASIS = {
"kennismaken": {
"r": [
1,
3,
4
],
"z": [
[
"Hello!",
{
"nl": "Hallo!",
"en": "Hello!",
"de": "Hallo!",
"fr": "Bonjour !",
"es": "¡Hola!"
},
"Hello!"
],
[
"I'm Anna.",
{
"nl": "Ik ben Anna.",
"en": "I'm Anna.",
"de": "Ich bin Anna.",
"fr": "Je suis Anna.",
"es": "Soy Anna."
},
"I'm|Anna."
],
[
"My name is Anna.",
{
"nl": "Ik heet Anna.",
"en": "My name is Anna.",
"de": "Ich heiße Anna.",
"fr": "Je m'appelle Anna.",
"es": "Me llamo Anna."
},
"My name is|Anna."
],
[
"What's your name?",
{
"nl": "Hoe heet je?",
"en": "What's your name?",
"de": "Wie heißt du?",
"fr": "Comment tu t'appelles ?",
"es": "¿Cómo te llamas?"
},
"What's|your name?"
],
[
"I'm from the Netherlands.",
{
"nl": "Ik kom uit Nederland.",
"en": "I'm from the Netherlands.",
"de": "Ich komme aus den Niederlanden.",
"fr": "Je viens des Pays-Bas.",
"es": "Soy de los Países Bajos."
},
"I'm|from|the Netherlands"
],
[
"Nice to meet you.",
{
"nl": "Aangenaam.",
"en": "Nice to meet you.",
"de": "Freut mich.",
"fr": "Enchanté(e).",
"es": "Mucho gusto."
},
"Nice to meet you"
]
]
},
"station": {
"r": [
3,
4
],
"z": [
[
"A ticket, please.",
{
"nl": "Een kaartje, alstublieft.",
"en": "A ticket, please.",
"de": "Eine Fahrkarte, bitte.",
"fr": "Un billet, s'il vous plaît.",
"es": "Un billete, por favor."
},
"A|ticket,|please"
],
[
"A return.",
{
"nl": "Een retour.",
"en": "A return.",
"de": "Hin und zurück.",
"fr": "Un aller-retour.",
"es": "Ida y vuelta."
},
"A|return"
],
[
"What time does the train leave?",
{
"nl": "Hoe laat vertrekt de trein?",
"en": "What time does the train leave?",
"de": "Wann fährt der Zug ab?",
"fr": "À quelle heure part le train ?",
"es": "¿A qué hora sale el tren?"
},
"What time|does|the train|leave?"
],
[
"Thank you very much.",
{
"nl": "Heel erg bedankt.",
"en": "Thank you very much.",
"de": "Vielen Dank.",
"fr": "Merci beaucoup.",
"es": "Muchas gracias."
},
"Thank you very much"
]
]
},
"weg": {
"r": [
1,
3
],
"z": [
[
"Excuse me, where is the museum?",
{
"nl": "Pardon, waar is het museum?",
"en": "Excuse me, where is the museum?",
"de": "Entschuldigung, wo ist das Museum?",
"fr": "Pardon, où est le musée ?",
"es": "Perdone, ¿dónde está el museo?"
},
"Excuse me,|where is|the museum?"
],
[
"Straight on.",
{
"nl": "Rechtdoor.",
"en": "Straight on.",
"de": "Geradeaus.",
"fr": "Tout droit.",
"es": "Todo recto."
},
"Straight on"
],
[
"Left or right.",
{
"nl": "Links of rechts.",
"en": "Left or right.",
"de": "Links oder rechts.",
"fr": "À gauche ou à droite.",
"es": "A la izquierda o a la derecha."
},
"Left|or|right"
],
[
"Is it far?",
{
"nl": "Is het ver?",
"en": "Is it far?",
"de": "Ist es weit?",
"fr": "C'est loin ?",
"es": "¿Está lejos?"
},
"Is it|far?"
]
]
},
"taxi": {
"r": [
5,
1
],
"z": [
[
"To the hotel, please.",
{
"nl": "Naar het hotel, alstublieft.",
"en": "To the hotel, please.",
"de": "Zum Hotel, bitte.",
"fr": "À l'hôtel, s'il vous plaît.",
"es": "Al hotel, por favor."
},
"To the hotel,|please"
],
[
"I'm not in a hurry.",
{
"nl": "Ik heb geen haast.",
"en": "I'm not in a hurry.",
"de": "Ich habe es nicht eilig.",
"fr": "Ce n'est pas urgent.",
"es": "No tengo prisa."
},
"I'm|not|in a hurry"
],
[
"How much is it?",
{
"nl": "Hoeveel is het?",
"en": "How much is it?",
"de": "Was macht das?",
"fr": "C'est combien ?",
"es": "¿Cuánto es?"
},
"How much|is it?"
],
[
"Thanks. Goodbye!",
{
"nl": "Dank u. Dag!",
"en": "Thanks. Goodbye!",
"de": "Danke. Tschüss!",
"fr": "Merci. Au revoir !",
"es": "Gracias. ¡Adiós!"
},
"Thanks.|Goodbye!"
]
]
},
"cafe": {
"r": [
3,
2
],
"z": [
[
"A coffee, please.",
{
"nl": "Een koffie, alstublieft.",
"en": "A coffee, please.",
"de": "Einen Kaffee, bitte.",
"fr": "Un café, s'il vous plaît.",
"es": "Un café, por favor."
},
"A|coffee,|please"
],
[
"With milk.",
{
"nl": "Met melk.",
"en": "With milk.",
"de": "Mit Milch.",
"fr": "Avec du lait.",
"es": "Con leche."
},
"With|milk"
],
[
"To take away.",
{
"nl": "Om mee te nemen.",
"en": "To take away.",
"de": "Zum Mitnehmen.",
"fr": "À emporter.",
"es": "Para llevar."
},
"To take away"
],
[
"To have here.",
{
"nl": "Voor hier.",
"en": "To have here.",
"de": "Für hier.",
"fr": "Sur place.",
"es": "Para tomar aquí."
},
"To have here"
]
]
},
"restaurant": {
"r": [
3,
1
],
"z": [
[
"A table for two, please.",
{
"nl": "Een tafel voor twee, alstublieft.",
"en": "A table for two, please.",
"de": "Einen Tisch für zwei, bitte.",
"fr": "Une table pour deux, s'il vous plaît.",
"es": "Una mesa para dos, por favor."
},
"A|table|for two,|please"
],
[
"I'd like some water.",
{
"nl": "Ik wil graag water.",
"en": "I'd like some water.",
"de": "Ich möchte Wasser.",
"fr": "Je voudrais de l'eau.",
"es": "Quisiera agua."
},
"I'd like|some water"
],
[
"It's delicious!",
{
"nl": "Het is heerlijk!",
"en": "It's delicious!",
"de": "Es ist köstlich!",
"fr": "C'est délicieux !",
"es": "¡Está delicioso!"
},
"It's|delicious!"
],
[
"The bill, please.",
{
"nl": "De rekening, alstublieft.",
"en": "The bill, please.",
"de": "Die Rechnung, bitte.",
"fr": "L'addition, s'il vous plaît.",
"es": "La cuenta, por favor."
},
"The bill,|please"
]
]
},
"betalen": {
"r": [
4,
3
],
"z": [
[
"How much does it cost?",
{
"nl": "Hoeveel kost het?",
"en": "How much does it cost?",
"de": "Was kostet das?",
"fr": "Combien ça coûte ?",
"es": "¿Cuánto cuesta?"
},
"How much|does|it cost?"
],
[
"By card, please.",
{
"nl": "Met de kaart, alstublieft.",
"en": "By card, please.",
"de": "Mit Karte, bitte.",
"fr": "Par carte, s'il vous plaît.",
"es": "Con tarjeta, por favor."
},
"By card,|please"
],
[
"In cash.",
{
"nl": "Contant.",
"en": "In cash.",
"de": "Bar.",
"fr": "En espèces.",
"es": "En efectivo."
},
"In cash"
],
[
"A bag, please.",
{
"nl": "Een tasje, alstublieft.",
"en": "A bag, please.",
"de": "Eine Tüte, bitte.",
"fr": "Un sac, s'il vous plaît.",
"es": "Una bolsa, por favor."
},
"A|bag,|please"
]
]
},
"hotel": {
"r": [
1,
3,
4
],
"z": [
[
"Good afternoon.",
{
"nl": "Goedemiddag.",
"en": "Good afternoon.",
"de": "Guten Tag.",
"fr": "Bonjour.",
"es": "Buenas tardes."
},
"Good afternoon"
],
[
"I have a booking.",
{
"nl": "Ik heb een reservering.",
"en": "I have a booking.",
"de": "Ich habe eine Reservierung.",
"fr": "J'ai une réservation.",
"es": "Tengo una reserva."
},
"I have|a|booking"
],
[
"Here's my passport.",
{
"nl": "Hier is mijn paspoort.",
"en": "Here's my passport.",
"de": "Hier ist mein Pass.",
"fr": "Voici mon passeport.",
"es": "Aquí tiene mi pasaporte."
},
"Here's|my passport"
],
[
"Is there wifi?",
{
"nl": "Is er wifi?",
"en": "Is there wifi?",
"de": "Gibt es WLAN?",
"fr": "Il y a du wifi ?",
"es": "¿Hay wifi?"
},
"Is there|wifi?"
]
]
},
"dokter": {
"r": [
5,
1,
0
],
"z": [
[
"What's the matter?",
{
"nl": "Wat is er aan de hand?",
"en": "What's the matter?",
"de": "Was ist los?",
"fr": "Qu'est-ce qui ne va pas ?",
"es": "¿Qué le pasa?"
},
"What's|the matter?"
],
[
"I don't feel well.",
{
"nl": "Ik voel me niet goed.",
"en": "I don't feel well.",
"de": "Ich fühle mich nicht gut.",
"fr": "Je ne me sens pas bien.",
"es": "No me encuentro bien."
},
"I|don't|feel well"
],
[
"I have a headache.",
{
"nl": "Ik heb hoofdpijn.",
"en": "I have a headache.",
"de": "Ich habe Kopfschmerzen.",
"fr": "J'ai mal à la tête.",
"es": "Me duele la cabeza."
},
"I have|a|headache"
],
[
"I have a fever.",
{
"nl": "Ik heb koorts.",
"en": "I have a fever.",
"de": "Ich habe Fieber.",
"fr": "J'ai de la fièvre.",
"es": "Tengo fiebre."
},
"I have|a|fever"
]
]
},
"afspraak": {
"r": [
4,
5
],
"z": [
[
"I'd like an appointment.",
{
"nl": "Ik wil graag een afspraak.",
"en": "I'd like an appointment.",
"de": "Ich hätte gern einen Termin.",
"fr": "Je voudrais un rendez-vous.",
"es": "Quisiera una cita."
},
"I'd like|an|appointment"
],
[
"Do you have anything on Monday?",
{
"nl": "Heeft u iets op maandag?",
"en": "Do you have anything on Monday?",
"de": "Haben Sie am Montag etwas?",
"fr": "Vous avez quelque chose lundi ?",
"es": "¿Tiene algo el lunes?"
},
"Do you have|anything|on Monday?"
],
[
"I can't on Monday.",
{
"nl": "Maandag kan ik niet.",
"en": "I can't on Monday.",
"de": "Am Montag kann ich nicht.",
"fr": "Lundi, je ne peux pas.",
"es": "El lunes no puedo."
},
"I|can't|on Monday"
],
[
"In the morning.",
{
"nl": "'s Ochtends.",
"en": "In the morning.",
"de": "Am Vormittag.",
"fr": "Le matin.",
"es": "Por la mañana."
},
"In the morning"
]
]
},
"openingstijden": {
"r": [
4,
0
],
"z": [
[
"What time do you open?",
{
"nl": "Hoe laat gaat u open?",
"en": "What time do you open?",
"de": "Wann öffnen Sie?",
"fr": "À quelle heure vous ouvrez ?",
"es": "¿A qué hora abren?"
},
"What time|do you open?"
],
[
"What time do you close?",
{
"nl": "Hoe laat gaat u dicht?",
"en": "What time do you close?",
"de": "Wann schließen Sie?",
"fr": "À quelle heure vous fermez ?",
"es": "¿A qué hora cierran?"
},
"What time|do you close?"
],
[
"It's closed today.",
{
"nl": "Vandaag is het gesloten.",
"en": "It's closed today.",
"de": "Heute ist geschlossen.",
"fr": "Aujourd'hui, c'est fermé.",
"es": "Hoy está cerrado."
},
"It's|closed|today"
],
[
"Tomorrow.",
{
"nl": "Morgen.",
"en": "Tomorrow.",
"de": "Morgen.",
"fr": "Demain.",
"es": "Mañana."
},
"Tomorrow"
]
]
},
"wonen": {
"r": [
6,
4
],
"z": [
[
"I'm looking for a room.",
{
"nl": "Ik zoek een kamer.",
"en": "I'm looking for a room.",
"de": "Ich suche ein Zimmer.",
"fr": "Je cherche une chambre.",
"es": "Busco una habitación."
},
"I'm|looking for|a|room"
],
[
"How much is it a month?",
{
"nl": "Hoeveel kost het per maand?",
"en": "How much is it a month?",
"de": "Wie viel kostet es im Monat?",
"fr": "Combien ça coûte par mois ?",
"es": "¿Cuánto cuesta al mes?"
},
"How much|is it|a month?"
],
[
"Can I see it?",
{
"nl": "Mag ik hem zien?",
"en": "Can I see it?",
"de": "Kann ich es sehen?",
"fr": "Je peux la voir ?",
"es": "¿Puedo verla?"
},
"Can I|see it?"
],
[
"That's fine.",
{
"nl": "Dat is goed.",
"en": "That's fine.",
"de": "Das ist gut.",
"fr": "C'est bien.",
"es": "Está bien."
},
"That's|fine"
]
]
},
"uitnodiging": {
"r": [
6,
4
],
"z": [
[
"Are you coming on Saturday?",
{
"nl": "Kom je zaterdag?",
"en": "Are you coming on Saturday?",
"de": "Kommst du am Samstag?",
"fr": "Tu viens samedi ?",
"es": "¿Vienes el sábado?"
},
"Are you coming|on Saturday?"
],
[
"Yes, I'd love to.",
{
"nl": "Ja, heel graag.",
"en": "Yes, I'd love to.",
"de": "Ja, sehr gern.",
"fr": "Oui, avec plaisir.",
"es": "Sí, me encantaría."
},
"Yes,|I'd love to"
],
[
"What time?",
{
"nl": "Hoe laat?",
"en": "What time?",
"de": "Um wie viel Uhr?",
"fr": "À quelle heure ?",
"es": "¿A qué hora?"
},
"What time"
],
[
"Thanks for inviting me.",
{
"nl": "Bedankt voor de uitnodiging.",
"en": "Thanks for inviting me.",
"de": "Danke für die Einladung.",
"fr": "Merci de m'inviter.",
"es": "Gracias por invitarme."
},
"Thanks|for|inviting me"
]
]
},
"toerist": {
"r": [
1,
6
],
"z": [
[
"I'm on holiday.",
{
"nl": "Ik ben op vakantie.",
"en": "I'm on holiday.",
"de": "Ich bin im Urlaub.",
"fr": "Je suis en vacances.",
"es": "Estoy de vacaciones."
},
"I'm|on holiday"
],
[
"It's my first time here.",
{
"nl": "Het is mijn eerste keer hier.",
"en": "It's my first time here.",
"de": "Es ist mein erstes Mal hier.",
"fr": "C'est ma première fois ici.",
"es": "Es mi primera vez aquí."
},
"It's|my first time|here"
],
[
"Could you take a photo of me?",
{
"nl": "Wil je een foto van me maken?",
"en": "Could you take a photo of me?",
"de": "Kannst du ein Foto von mir machen?",
"fr": "Tu peux me prendre en photo ?",
"es": "¿Me haces una foto?"
},
"Could you|take a photo|of me?"
],
[
"It's beautiful.",
{
"nl": "Het is prachtig.",
"en": "It's beautiful.",
"de": "Es ist wunderschön.",
"fr": "C'est magnifique.",
"es": "Es precioso."
},
"It's|beautiful"
]
]
},
"praatjes": {
"r": [
1,
4
],
"z": [
[
"Good morning!",
{
"nl": "Goedemorgen!",
"en": "Good morning!",
"de": "Guten Morgen!",
"fr": "Bonjour !",
"es": "¡Buenos días!"
},
"Good morning!"
],
[
"How are you?",
{
"nl": "Hoe gaat het?",
"en": "How are you?",
"de": "Wie geht's?",
"fr": "Ça va ?",
"es": "¿Qué tal?"
},
"How|are you?"
],
[
"It's hot.",
{
"nl": "Het is warm.",
"en": "It's hot.",
"de": "Es ist warm.",
"fr": "Il fait chaud.",
"es": "Hace calor."
},
"It's|hot"
],
[
"See you later.",
{
"nl": "Tot straks.",
"en": "See you later.",
"de": "Bis später.",
"fr": "À plus tard.",
"es": "Hasta luego."
},
"See you later"
]
]
},
"sollicitatie": {
"r": [
7,
1
],
"z": [
[
"Good afternoon.",
{
"nl": "Goedemiddag.",
"en": "Good afternoon.",
"de": "Guten Tag.",
"fr": "Bonjour.",
"es": "Buenas tardes."
},
"Good afternoon"
],
[
"My name is Anna.",
{
"nl": "Ik heet Anna.",
"en": "My name is Anna.",
"de": "Ich heiße Anna.",
"fr": "Je m'appelle Anna.",
"es": "Me llamo Anna."
},
"My name is|Anna."
],
[
"I worked in a hotel.",
{
"nl": "Ik heb in een hotel gewerkt.",
"en": "I worked in a hotel.",
"de": "Ich habe in einem Hotel gearbeitet.",
"fr": "J'ai travaillé dans un hôtel.",
"es": "Trabajé en un hotel."
},
"I|worked|in a hotel"
],
[
"I like working with people.",
{
"nl": "Ik werk graag met mensen.",
"en": "I like working with people.",
"de": "Ich arbeite gern mit Menschen.",
"fr": "J'aime travailler avec des gens.",
"es": "Me gusta trabajar con gente."
},
"I like|working|with people"
]
]
}
};
