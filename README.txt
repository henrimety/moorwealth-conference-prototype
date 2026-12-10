MOOR WEALTH MEN'S CONFERENCE 2027 — PROTOTYPE
==============================================

Live (GitHub Pages): https://henrimety.github.io/moorwealth-conference-prototype/

Files
-----
index.html       Editable multi-file site.
styles.css       Layout and visual styling.
script.js        Mobile menu and the chat assistant.
assets/          Sponsor and community images used by the page.
standalone.html  Single-file build with CSS, JS, and images embedded.
moorwealth-conference-prototype.zip  Archive of the whole folder.

Viewing
-------
Open index.html in a browser, or open standalone.html for a fully self-contained version.
The page can also be served locally, for example:
    python -m http.server 8000
Then visit http://localhost:8000/

Chat assistant
--------------
The assistant runs entirely in the browser. Its answers are in the getReply function
in script.js. It covers dates, location, audience, format, registration, sponsorship,
and the 2026 seminar sponsors, with a fallback for other questions.

Content notes
-------------
The 2027 venue has not been announced, so the site and the assistant say so rather
than inventing a location. Registration and sponsorship buttons link to the live
Moor Wealth site.

The community images are representative stock photography, not photographs of the
2027 event. Replace them with event photography when it is available.

Built as a prototype from public event content.
