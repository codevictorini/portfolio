"use strict";

(() => {
  const DATA = {
 "dic": {
  "nav.projects": {
   "en": "Projects",
   "nl": "Projecten"
  },
  "nav.os": {
   "en": "My OS",
   "nl": "Mijn OS"
  },
  "nav.work": {
   "en": "Work",
   "nl": "Werk"
  },
  "nav.about": {
   "en": "About",
   "nl": "Over"
  },
  "hero.text": {
   "en": "I make browser extensions and love building things with code.",
   "nl": "Ik maak browserextensies en bouw graag dingen met code."
  },
  "hero.cta": {
   "en": "View my projects",
   "nl": "Bekijk mijn projecten"
  },
  "bubble.age": {
   "en": "14 years old",
   "nl": "14 jaar"
  },
  "bubble.place": {
   "en": "Flemish Ardennes",
   "nl": "Vlaamse Ardennen"
  },
  "bubble.lang": {
   "en": "Dutch",
   "nl": "Nederlands"
  },
  "proj.eyebrow": {
   "en": "My work",
   "nl": "Mijn werk"
  },
  "proj.title": {
   "en": "Projects",
   "nl": "Projecten"
  },
  "proj.intro": {
   "en": "Browser extensions and other projects.",
   "nl": "Browserextensies en andere projecten."
  },
  "proj.type": {
   "en": "Browser extension",
   "nl": "Browserextensie"
  },
  "proj.yalsify": {
   "en": "Grade overview, timer, notes and mini-games in one Smartschool extension.",
   "nl": "Puntenoverzicht, timer, notities en mini-games in één Smartschool-extensie."
  },
  "proj.mod": {
   "en": "Change your display name, profile picture, page title and colors. Custom CSS is supported too.",
   "nl": "Pas je weergavenaam, profielfoto, paginatitel en kleuren aan. Eigen CSS kan ook."
  },
  "proj.puntklik": {
   "en": "A project of mine around Smartschool grades.",
   "nl": "Een project van mij rond Smartschool-punten."
  },
  "proj.samurai": {
   "en": "A free, open-source ad blocker for Chrome, Edge and Brave. Removes ads, pop-ups and trackers, skips YouTube ads and works without an account.",
   "nl": "Een gratis, open-source adblocker voor Chrome, Edge en Brave. Verwijdert advertenties, pop-ups en trackers, slaat YouTube-advertenties over en werkt zonder account."
  },
  "about.title": {
   "en": "About",
   "nl": "Over"
  },
  "about.text": {
   "en": "I mainly build browser extensions for Smartschool. When I work on something new, I’ll add it here.",
   "nl": "Ik bouw vooral browserextensies voor Smartschool. Als ik aan iets nieuws werk, zet ik het hier erbij."
  },
  "social.title": {
   "en": "Find me online",
   "nl": "Vind me online"
  },
  "contact.title": {
   "en": "Send a message",
   "nl": "Stuur een bericht"
  },
  "contact.name": {
   "en": "Name or nickname",
   "nl": "Naam of bijnaam"
  },
  "contact.message": {
   "en": "Message",
   "nl": "Bericht"
  },
  "contact.note": {
   "en": "Your name/nickname, chosen topic, message and optionally your Discord username are sent to the owner via Supabase. <a href=\"privacy.html\">Read the privacy policy</a>. Don’t put passwords or school details in your message.",
   "nl": "Je naam/bijnaam, gekozen onderwerp, bericht en eventueel je Discord-gebruikersnaam worden via Supabase naar de owner verstuurd. <a href=\"privacy.html\">Lees het privacybeleid</a>. Zet geen wachtwoorden of schoolgegevens in je bericht."
  },
  "footer.back": {
   "en": "Back to portfolio",
   "nl": "Terug naar portfolio"
  },
  "os.title": {
   "en": "My OS",
   "nl": "Mijn OS"
  },
  "os.eyebrow": {
   "en": "Linux / My setup",
   "nl": "Linux / Mijn setup"
  },
  "os.intro": {
   "en": "I started with Zorin OS and now use Arch Linux. I like trying out different desktop environments; this is the setup I’m currently working with, with an explanation of what I use and how it all fits together.",
   "nl": "Ik ben begonnen met Zorin OS en gebruik nu Arch Linux. Ik probeer graag verschillende desktopomgevingen uit; dit is de setup waar ik momenteel mee werk, met uitleg over wat ik gebruik en hoe alles in elkaar zit."
  },
  "os.overview": {
   "en": "Overview",
   "nl": "Overzicht"
  },
  "os.glance": {
   "en": "My setup at a glance",
   "nl": "Mijn setup in één oogopslag"
  },
  "os.dt.dist": {
   "en": "Distribution",
   "nl": "Distributie"
  },
  "os.dt.shell": {
   "en": "Desktop shell",
   "nl": "Desktopshell"
  },
  "os.dt.main": {
   "en": "Main environment",
   "nl": "Hoofdomgeving"
  },
  "os.dt.alt": {
   "en": "Alternative",
   "nl": "Alternatief"
  },
  "os.dt.gfx": {
   "en": "Graphics stack",
   "nl": "Grafische basis"
  },
  "os.dt.start": {
   "en": "Started with",
   "nl": "Begonnen met"
  },
  "os.now": {
   "en": "Now",
   "nl": "Nu"
  },
  "os.use": {
   "en": "What I use",
   "nl": "Wat ik gebruik"
  },
  "os.tag.comp": {
   "en": "Compositor",
   "nl": "Compositor"
  },
  "os.arch": {
   "en": "The Linux distribution I currently use. Arch is a rolling release: you install once and keep updating, without big version jumps. You manage packages with pacman and the AUR gives access to extra community software.",
   "nl": "De Linux-distributie die ik momenteel gebruik. Arch is een rolling release: je installeert één keer en blijft updaten, zonder grote versiesprongen. Pakketten beheer je met pacman en de AUR geeft toegang tot extra software van de community."
  },
  "os.dux": {
   "en": "A complete desktop shell for Wayland, built with Quickshell and Go. It runs under compositors such as Niri and Hyprland and forms the visible part of my desktop.",
   "nl": "Een complete desktopshell voor Wayland, gebouwd met Quickshell en Go. Ze draait onder compositors zoals Niri en Hyprland en vormt het zichtbare deel van mijn desktop."
  },
  "os.niri": {
   "en": "The environment I mostly work in. Niri is a Wayland compositor with scrolling tiling: your windows sit side by side on a strip that you scroll sideways.",
   "nl": "De omgeving waar ik meestal op werk. Niri is een Wayland-compositor met scrollende tiling: je vensters staan naast elkaar op een strook die je zijwaarts doorschuift."
  },
  "os.hypr": {
   "en": "Sometimes I switch to Hyprland to work in. It’s a dynamic tiling compositor for Wayland, with lots of options to customize its look and behavior.",
   "nl": "Soms wissel ik naar Hyprland om daarmee te werken. Dat is een dynamische tiling-compositor voor Wayland, met veel opties om uiterlijk en gedrag aan te passen."
  },
  "os.structure": {
   "en": "Structure",
   "nl": "Opbouw"
  },
  "os.fits": {
   "en": "How it fits together",
   "nl": "Hoe het samenwerkt"
  },
  "os.l1": {
   "en": "The system underneath: kernel, packages and updates.",
   "nl": "Het systeem eronder: kernel, pakketten en updates."
  },
  "os.l2": {
   "en": "The modern graphics protocol that Niri and Hyprland run on.",
   "nl": "Het moderne grafische protocol waar Niri en Hyprland op draaien."
  },
  "os.l3t": {
   "en": "Niri or Hyprland",
   "nl": "Niri of Hyprland"
  },
  "os.l3": {
   "en": "The compositor that places, moves and displays windows.",
   "nl": "De compositor die vensters plaatst, verplaatst en in beeld brengt."
  },
  "os.l4": {
   "en": "The layer on top with, among other things, the bar and the other parts of the desktop.",
   "nl": "De laag bovenop met onder meer de balk en de overige onderdelen van de desktop."
  },
  "os.before": {
   "en": "Before that",
   "nl": "Daarvoor"
  },
  "os.started": {
   "en": "How it started",
   "nl": "Hoe het begon"
  },
  "os.then": {
   "en": "Then",
   "nl": "Daarna"
  },
  "os.j1": {
   "en": "My first Linux experience was with Zorin OS. It’s a beginner-friendly distribution that looks familiar and is easy to use.",
   "nl": "Mijn eerste Linux-ervaring was met Zorin OS. Dat is een beginnersvriendelijke distributie die er vertrouwd uitziet en makkelijk te gebruiken is."
  },
  "os.j2": {
   "en": "I started trying other desktop environments and went looking for a setup that suits me better.",
   "nl": "Ik begon andere desktopomgevingen uit te proberen en ging op zoek naar een setup die beter bij me past."
  },
  "os.j3": {
   "en": "Arch Linux with Dux Shell on Niri, and sometimes Hyprland. I keep experimenting, so this page may still change.",
   "nl": "Arch Linux met Dux Shell op Niri, en soms Hyprland. Ik blijf uitproberen, dus deze pagina kan nog veranderen."
  },
  "work.title": {
   "en": "What I contribute to",
   "nl": "Waar ik aan mee werk"
  },
  "work.eyebrow": {
   "en": "Teams / My roles",
   "nl": "Teams / Mijn rollen"
  },
  "work.intro": {
   "en": "Besides my own projects, I also contribute to other projects. Here they are, with my role.",
   "nl": "Naast mijn eigen projecten werk ik ook mee aan andere projecten. Dit zijn ze, met mijn rol erbij."
  },
  "work.mod": {
   "en": "I’m a moderator here.",
   "nl": "Hier ben ik moderator."
  },
  "work.dev": {
   "en": "I work here as a developer.",
   "nl": "Hier werk ik als developer mee."
  },
  "work.qa": {
   "en": "I do Quality Assurance here, so testing and checking.",
   "nl": "Hier doe ik Quality Assurance, dus testen en controleren."
  },
  "fb.eyebrow": {
   "en": "Quick question",
   "nl": "Korte vraag"
  },
  "fb.title": {
   "en": "Sorry to see you go.",
   "nl": "Jammer dat je gaat."
  },
  "fb.legend": {
   "en": "What is the main reason? Pick one.",
   "nl": "Wat is de belangrijkste reden? Kies er één."
  },
  "fb.r1": {
   "en": "I don’t use the extension anymore",
   "nl": "Ik gebruik de extensie niet meer"
  },
  "fb.r2": {
   "en": "The extension didn’t work well",
   "nl": "De extensie werkte niet goed"
  },
  "fb.r3": {
   "en": "I missed a feature",
   "nl": "Ik miste een functie"
  },
  "fb.r4": {
   "en": "I’m concerned about privacy or permissions",
   "nl": "Ik maak me zorgen over privacy of rechten"
  },
  "fb.r5": {
   "en": "I’m switching to something else",
   "nl": "Ik stap over op iets anders"
  },
  "fb.r6": {
   "en": "Other",
   "nl": "Anders"
  },
  "fb.details": {
   "en": "More details (optional)",
   "nl": "Extra uitleg (optioneel)"
  },
  "fb.note": {
   "en": "You don’t need to give your name. If you send, your reason and any details go through Supabase to the owner on Discord. <a href=\"privacy.html\">Privacy policy</a>. You can also close this page without sending feedback.",
   "nl": "Je naam is niet nodig. Als je verstuurt, gaat je reden en eventuele uitleg via Supabase naar de beheerder in Discord. <a href=\"privacy.html\">Privacybeleid</a>. Je kunt deze pagina ook sluiten zonder feedback te sturen."
  },
  "pv.title": {
   "en": "Privacy policy",
   "nl": "Privacybeleid"
  },
  "pv.updated": {
   "en": "Last updated: November 29, 2026",
   "nl": "Laatst bijgewerkt: 29 november 2026"
  },
  "pv.lead": {
   "en": "This policy covers the portfolio and the contact form. The site is run by Victorini.",
   "nl": "Dit beleid gaat over de portfolio en het contactformulier. De site wordt beheerd door Victorini."
  },
  "pv.h1": {
   "en": "What happens when you get in touch?",
   "nl": "Wat gebeurt er als je contact opneemt?"
  },
  "pv.p1": {
   "en": "When you submit the form, your name or nickname, the topic you choose and your message are sent through a Supabase Edge Function to the site owner on Discord, so that I can reply to you. You can optionally fill in a Discord username as well; it is only sent along if you fill in that field. You don’t have to enter an email address. The content of your message is not stored in the Supabase database.",
   "nl": "Als je het formulier instuurt, worden je naam of bijnaam, het gekozen onderwerp en je bericht via een Supabase Edge Function naar de beheerder in Discord gestuurd om je te kunnen antwoorden. Je kunt optioneel ook een Discord-gebruikersnaam invullen; die wordt alleen meegestuurd als je dat veld invult. Je hoeft geen e-mailadres in te vullen. De inhoud van je bericht wordt niet in de Supabase-database opgeslagen."
  },
  "pv.p2": {
   "en": "To limit spam, the function uses a hashed network identifier. The same sender can send at most one message per minute. Old hashes are deleted on a new request after 24 hours. Supabase and Discord process data according to their <a href=\"https://supabase.com/privacy\" target=\"_blank\" rel=\"noopener noreferrer\">privacy policy</a> and <a href=\"https://discord.com/privacy\" target=\"_blank\" rel=\"noopener noreferrer\">privacy policy</a>. Discord receives the name/nickname and the message text. The owner keeps no copy on this website; the message stays in Discord until it is deleted there.",
   "nl": "Om spam te beperken gebruikt de functie een gehashte netwerkidentificatie. Dezelfde afzender kan maximaal één bericht per minuut versturen. Oude hashes worden bij een nieuwe aanvraag na 24 uur verwijderd. Supabase en Discord verwerken gegevens volgens hun <a href=\"https://supabase.com/privacy\" target=\"_blank\" rel=\"noopener noreferrer\">privacybeleid</a> en <a href=\"https://discord.com/privacy\" target=\"_blank\" rel=\"noopener noreferrer\">privacybeleid</a>. Discord ontvangt de naam/bijnaam en berichttekst. De beheerder bewaart geen kopie op deze website; het bericht blijft in Discord totdat het daar wordt verwijderd."
  },
  "pv.h2": {
   "en": "What information do you need to provide?",
   "nl": "Welke gegevens moet je invullen?"
  },
  "pv.p3": {
   "en": "Only a name or nickname and your message are required; a Discord username is optional. Don’t use a real school name, student number, password, address, phone number or other sensitive information. The form is voluntary; you can also get in touch through the linked GitHub or Discord pages.",
   "nl": "Alleen een naam of bijnaam en je bericht zijn verplicht; een Discord-gebruikersnaam is optioneel. Gebruik geen echte schoolnaam, leerlingnummer, wachtwoord, adres, telefoonnummer of andere gevoelige informatie. Het formulier is vrijwillig; je kunt ook via de gelinkte GitHub- of Discord-pagina contact opnemen."
  },
  "pv.h3": {
   "en": "Feedback after removing an extension",
   "nl": "Feedback na het verwijderen van een extensie"
  },
  "pv.p4": {
   "en": "If you remove Smartschool Mod or PuntKlik, your browser may open our feedback page. There you can voluntarily choose a reason and optionally add more details. Only if you click send are those answers sent through Supabase to the owner on Discord. You don’t have to enter a name or Discord username. The feedback text is not stored in the Supabase database. For spam prevention a hashed network identifier is used, as explained above. You can also simply close the page without sending anything.",
   "nl": "Als je Smartschool Mod of PuntKlik verwijdert, kan je browser onze feedbackpagina openen. Daar kun je vrijwillig een reden kiezen en eventueel extra uitleg geven. Alleen als je op verzenden klikt, worden die antwoorden via Supabase naar de beheerder in Discord gestuurd. Je hoeft geen naam of Discord-gebruikersnaam in te vullen. De feedbacktekst wordt niet in de Supabase-database opgeslagen. Voor spambeperking wordt een gehashte netwerkidentificatie gebruikt, zoals hierboven uitgelegd. Je kunt de pagina ook gewoon sluiten zonder iets te versturen."
  },
  "pv.h4": {
   "en": "Website hosting",
   "nl": "Websitehosting"
  },
  "pv.p5": {
   "en": "The portfolio is hosted on GitHub Pages. GitHub may process technical data needed to deliver the site, such as IP address, time and browser information. See the <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub privacy policy</a>. The portfolio uses no advertising trackers and builds no visitor profiles.",
   "nl": "De portfolio wordt gehost via GitHub Pages. GitHub kan technische gegevens verwerken die nodig zijn om de site te leveren, zoals IP-adres, tijdstip en browserinformatie. Zie het <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener noreferrer\">privacybeleid van GitHub</a>. De portfolio gebruikt geen advertentietrackers en maakt geen bezoekersprofielen."
  },
  "pv.h5": {
   "en": "Visitor counter",
   "nl": "Bezoekersteller"
  },
  "pv.p6": {
   "en": "When you open a portfolio page, your browser sends a request to a Supabase function to increase the total number of page views by one. Opening or refreshing repeatedly therefore counts again; the number is not a count of unique people and may include automated visits. The portfolio itself stores no name, account, cookie or visitor list for this counter. Only the running total is stored in the database. Every 100th count, the function also sends a Discord embed to the owner with the milestone reached. That embed contains no name or IP address. Supabase may process technical data to provide the service; see the <a href=\"https://supabase.com/privacy\" target=\"_blank\" rel=\"noopener noreferrer\">Supabase privacy policy</a>.",
   "nl": "Bij het openen van een portfolio-pagina stuurt je browser een verzoek naar een Supabase-functie om het totale aantal paginaweergaven met één te verhogen. Herhaald openen of verversen telt dus opnieuw mee; het cijfer is geen aantal unieke personen en kan ook geautomatiseerde bezoeken bevatten. De portfolio bewaart zelf geen naam, account, cookie of bezoekerslijst voor deze teller. Alleen het opgetelde totaal wordt in de database bewaard. Bij elke 100e telling stuurt de functie ook een Discord-embed naar de beheerder met de bereikte mijlpaal. Die embed bevat geen naam of IP-adres. Supabase kan technische gegevens verwerken om de dienst te leveren; zie het <a href=\"https://supabase.com/privacy\" target=\"_blank\" rel=\"noopener noreferrer\">privacybeleid van Supabase</a>."
  },
  "pv.h6": {
   "en": "Retention, deletion and privacy questions",
   "nl": "Bewaren, verwijderen en privacyvragen"
  },
  "pv.p7": {
   "en": "Ask via GitHub or Discord to have a contact message deleted. Don’t post a request publicly if it contains personal information. For data that GitHub, Supabase or Discord process themselves, their own privacy procedures also apply. This policy will be updated if the processing changes.",
   "nl": "Vraag via GitHub of Discord om een contactbericht te laten verwijderen. Deel een verzoek niet openbaar als er persoonlijke gegevens in staan. Voor gegevens die GitHub, Supabase of Discord zelf verwerkt, gelden ook hun eigen privacyprocedures. Dit beleid wordt bijgewerkt als de verwerking verandert."
  },
  "d.contact_unavailable": {
   "en": "Contact is temporarily unavailable.",
   "nl": "Contact is tijdelijk niet beschikbaar."
  },
  "d.sending": {
   "en": "Sending message…",
   "nl": "Bericht wordt verstuurd…"
  },
  "d.ratelimit": {
   "en": "You just sent a message. Please try again later.",
   "nl": "Je hebt net al een bericht verstuurd. Probeer het later opnieuw."
  },
  "d.sent": {
   "en": "Thank you! Your message has been sent.",
   "nl": "Bedankt! Je bericht is verstuurd."
  },
  "d.failed": {
   "en": "Sending failed. Please try again later.",
   "nl": "Versturen is niet gelukt. Probeer het later opnieuw."
  },
  "d.fb_unavailable": {
   "en": "Feedback is temporarily unavailable.",
   "nl": "Feedback is tijdelijk niet beschikbaar."
  },
  "d.fb_sending": {
   "en": "Sending feedback…",
   "nl": "Feedback wordt verstuurd…"
  },
  "d.fb_sent": {
   "en": "Thank you, your feedback has been sent.",
   "nl": "Bedankt, je feedback is verstuurd."
  },
  "d.fb_ratelimit": {
   "en": "You just sent feedback. Please try again in a minute.",
   "nl": "Je hebt net al feedback verstuurd. Probeer het over een minuut opnieuw."
  },
  "d.fb_unknown_title": {
   "en": "Feedback about an extension",
   "nl": "Feedback over een extensie"
  },
  "d.fb_unknown_intro": {
   "en": "We couldn’t tell which extension this is about. You can go back to the portfolio.",
   "nl": "We konden niet zien over welke extensie het gaat. Je kunt terug naar de portfolio."
  },
  "d.fb_title": {
   "en": "Feedback about {name} | Victorini’s Work",
   "nl": "Feedback over {name} | Victorini’s Work"
  },
  "d.fb_intro": {
   "en": "Would you like to tell me why you’re removing {name}? Your answer helps me see what can be improved.",
   "nl": "Wil je vertellen waarom je {name} verwijdert? Je antwoord helpt om te zien wat beter kan."
  },
  "d.visits": {
   "en": "{n} website visits",
   "nl": "{n} websitebezoeken"
  },
  "d.visits_na": {
   "en": "Website visits unavailable",
   "nl": "Websitebezoeken niet beschikbaar"
  },
  "d.users_total_pre": {
   "en": "Already ",
   "nl": "Al "
  },
  "d.users_total_post": {
   "en": " people use my extensions.",
   "nl": " gebruikers gebruiken mijn extensies."
  },
  "a.mainnav": {
   "en": "Main navigation",
   "nl": "Hoofdnavigatie"
  },
  "a.nav": {
   "en": "Navigation",
   "nl": "Navigatie"
  },
  "a.brandtop": {
   "en": "Victorini’s Work, back to top",
   "nl": "Victorini’s Work, naar boven"
  },
  "a.brandhome": {
   "en": "Victorini’s Work, go to the home page",
   "nl": "Victorini’s Work, naar de startpagina"
  },
  "a.visitsload": {
   "en": "Loading website visit count",
   "nl": "Aantal websitebezoeken wordt geladen"
  },
  "a.visitstitle": {
   "en": "Website visits",
   "nl": "Websitebezoeken"
  },
  "a.about": {
   "en": "A few things about me",
   "nl": "Een paar dingen over mij"
  },
  "a.killua": {
   "en": "Killua in a black-and-white animation",
   "nl": "Killua in een zwart-witte animatie"
  },
  "a.yalsify": {
   "en": "Yalsify logo",
   "nl": "Yalsify-logo"
  },
  "a.mod": {
   "en": "Smartschool Mod logo",
   "nl": "Smartschool Mod-logo"
  },
  "a.puntklik": {
   "en": "PuntKlik logo",
   "nl": "PuntKlik-logo"
  },
  "a.samurai": {
   "en": "Samurai Ad Blocker icon",
   "nl": "Samurai Ad Blocker-icoon"
  },
  "a.roblox": {
   "en": "Roblox profile",
   "nl": "Roblox-profiel"
  },
  "a.github": {
   "en": "GitHub profile",
   "nl": "GitHub-profiel"
  },
  "a.discord": {
   "en": "Discord profile",
   "nl": "Discord-profiel"
  },
  "a.placeholder": {
   "en": "for example victorini",
   "nl": "bijvoorbeeld victorini"
  },
  "a.fbplaceholder": {
   "en": "What could have been better?",
   "nl": "Wat had beter gekund?"
  },
  "a.workproj": {
   "en": "Projects I contribute to",
   "nl": "Projecten waar ik aan meewerk"
  },
  "a.lang": {
   "en": "Language",
   "nl": "Taal"
  },
  "a.mod2": {
   "en": "Samurai Ad Blocker icon",
   "nl": "Samurai Ad Blocker-icoon"
  },
  "hero.hey": {
   "en": "Hey, I’m",
   "nl": "Hey, ik ben"
  },
  "proj.site": {
   "en": "Project website",
   "nl": "Projectwebsite"
  },
  "contact.send": {
   "en": "Send message",
   "nl": "Verstuur bericht"
  },
  "fb.send": {
   "en": "Send feedback",
   "nl": "Verstuur feedback"
  },
  "contact.discord": {
   "en": "Discord username",
   "nl": "Discord-gebruikersnaam"
  },
  "contact.optional": {
   "en": "(optional)",
   "nl": "(optioneel)"
  },
  "footer.cursor": {
   "en": "Cursor by",
   "nl": "Cursor van"
  },
  "contact.topic": {
   "en": "What is your message about?",
   "nl": "Waar gaat je bericht over?"
  },
  "contact.topic_placeholder": {
   "en": "Choose a topic…",
   "nl": "Kies een onderwerp…"
  },
  "contact.topic_other": {
   "en": "Other",
   "nl": "Anders"
  }
 },
 "pages": {
  "index": {
   "title": {
    "en": "Victorini’s Work",
    "nl": "Victorini’s Work"
   },
   "desc": {
    "en": "Portfolio of Victorini: browser extensions such as Yalsify, Smartschool Mod, PuntKlik and Samurai Ad Blocker.",
    "nl": "Portfolio van Victorini: browserextensies zoals Yalsify, Smartschool Mod, PuntKlik en Samurai Ad Blocker."
   }
  },
  "os": {
   "title": {
    "en": "My OS | Victorini’s Work",
    "nl": "Mijn OS | Victorini’s Work"
   },
   "desc": {
    "en": "Victorini’s Linux setup: Arch Linux, Dux Shell, Niri and sometimes Hyprland. Started with Zorin OS.",
    "nl": "De Linux-setup van Victorini: Arch Linux, Dux Shell, Niri en soms Hyprland. Begonnen met Zorin OS."
   }
  },
  "work": {
   "title": {
    "en": "What I contribute to | Victorini’s Work",
    "nl": "Waar ik aan mee werk | Victorini’s Work"
   },
   "desc": {
    "en": "What Victorini contributes to: Smartschool Stats, Yals and Pinecone.",
    "nl": "Waar Victorini aan meewerkt: Smartschool Stats, Yals en Pinecone."
   }
  },
  "privacy": {
   "title": {
    "en": "Privacy | Victorini’s Work",
    "nl": "Privacy | Victorini’s Work"
   },
   "desc": {
    "en": "Privacy policy for Victorini’s portfolio and contact form.",
    "nl": "Privacybeleid voor de portfolio en het contactformulier van Victorini."
   }
  },
  "feedback": {
   "title": {
    "en": "Feedback | Victorini’s Work",
    "nl": "Feedback | Victorini’s Work"
   },
   "desc": {
    "en": "Voluntarily share why you are removing Smartschool Mod, PuntKlik or Samurai Ad Blocker.",
    "nl": "Deel vrijwillig waarom je Smartschool Mod, PuntKlik of Samurai Ad Blocker verwijdert."
   }
  }
 }
};
  const STORE = "portfolio-lang";

  function detect() {
    // A ?lang=en or ?lang=nl in the address wins (used by links from the extensions).
    try {
      const asked = new URLSearchParams(window.location.search).get("lang");
      if (asked === "en" || asked === "nl") return asked;
    } catch { /* geen adresbalk */ }
    try {
      const saved = localStorage.getItem(STORE);
      if (saved === "en" || saved === "nl") return saved;
    } catch { /* opslag niet beschikbaar */ }
    const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    return langs.some((l) => /^nl/i.test(l)) ? "nl" : "en";
  }

  let lang = detect();

  function t(key, vars) {
    const entry = DATA.dic[key];
    let text = entry ? entry[lang] : key;
    if (vars) Object.keys(vars).forEach((name) => { text = text.split(`{${name}}`).join(String(vars[name])); });
    return text;
  }

  const attrs = ["aria-label", "title", "alt", "placeholder"];

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const entry = DATA.dic[el.dataset.i18n];
      if (entry) el.innerHTML = entry[lang];
    });
    attrs.forEach((attr) => {
      document.querySelectorAll(`[data-i18n-${attr}]`).forEach((el) => {
        const entry = DATA.dic[el.getAttribute(`data-i18n-${attr}`)];
        if (entry) el.setAttribute(attr, entry[lang]);
      });
    });
    const page = DATA.pages[document.body.dataset.page];
    if (page) {
      document.title = page.title[lang];
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", page.desc[lang]);
    }
    document.querySelectorAll(".lang-switch button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });
  }

  function setLang(next) {
    if (next !== "en" && next !== "nl") return;
    lang = next;
    try { localStorage.setItem(STORE, lang); } catch { /* opslag niet beschikbaar */ }
    apply();
    window.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  }

  window.siteI18n = {
    t,
    get lang() { return lang; },
    get locale() { return lang === "nl" ? "nl-BE" : "en"; },
  };

  document.querySelectorAll(".lang-switch button").forEach((button) => {
    button.addEventListener("click", () => setLang(button.dataset.lang));
  });

  apply();
})();
