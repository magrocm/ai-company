# Website: hand-off notes for IT

A static website: plain HTML, CSS and JavaScript. No server code, no database, no build step,
no third-party scripts, fonts or trackers (everything is self-hosted).

## Deploy
Upload the contents of this folder (except `_deploy-config/`) to any static host or web server
root. `index.html` is the entry point. HTTPS required.

## Security headers (recommended)
Ready-made configs in `_deploy-config/`:
- `nginx.conf`: nginx / generic web server
- `staticwebapp.config.json`: Azure Static Web Apps (place at site root)
- `_headers`: Netlify / Cloudflare Pages (place at site root)
- AWS CloudFront: create a Response Headers Policy with the same values as `_headers`.

The Content-Security-Policy allows only same-origin resources. `blob:` and `data:` are needed for
video scrubbing and generated images. If you add analytics or a form service, extend the CSP.

## Registration form (one form for every signup on the page)
Every signup button on the page (event "Inscribirme", invitation "Reservar mi plaza", summer course
"Preinscribirme", "Inscribe tu entidad", guide "Avísame", diagnostic route, AI Act "Solicitar
asesoramiento") opens the same form at `#inscripcion`, pre-filled with the activity or request.
Delivery is set on `<form id="join-form">` in `index.html`:
- `data-endpoint="https://…"` (recommended for production): a service that accepts a POST of form
  data (an internal API, a Microsoft Power Automate HTTP trigger, or similar) and returns 2xx. Add
  that host to the CSP `connect-src`.
- `data-mailto="…"` (current interim setting, `escueladenegocios@pons.es`): while there is no
  endpoint, submitting opens the visitor's mail app with the request already written to that address;
  the visitor presses Send. The page also offers "copy the request" if no mail app opens. If the
  endpoint fails, the form falls back to this email.
- With neither set, the form only tells visitors it is not connected.
The POST is `multipart/form-data` (browser `FormData`) with `Accept: application/json`. Fields:
`tipo` (asesoramiento | curso | jornada), `nombre`*, `entidad`*, `email`*, `cargo`, `tecnologia`
(all | web3 | ia | q), `actividad` (activity title or empty), `mensaje`, `privacidad`* (= "on"),
and `web` — a honeypot that must be empty (discard the submission if it is filled).
(* required; the page validates them before sending.) Any 2xx response counts as success. If the
endpoint is on another origin it must allow CORS from the site's domain.

## Legal texts and sharing
Aviso legal, Privacidad and Cookies open as provisional texts in a dialog (`LEGAL` in `js/site.js`),
and a first-layer data-protection notice sits under the form. Have Legal/DPO review and replace them
(add the DPO contact address).
`og:url` and `og:image` in `index.html` point to the preview domain (magrocm.github.io/ai-company):
replace them with the final corporate URL so link previews work on LinkedIn and other networks.

## Caching
`/assets/` and `/vendor/` can be cached long-term. `index.html` should not be cached long-term.

## Third-party code
- three.js 0.170.0 (MIT): `vendor/three.module.min.js`
- Fonts: Archivo and Geist (SIL Open Font License), self-hosted in `assets/fonts/`
