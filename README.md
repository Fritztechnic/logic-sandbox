# Logic Sandbox

Browser-Simulator für Digitalschaltungen: von Logikgattern über Addierer und
Register bis zu einer 8-Bit- und einer 32-Bit-RISC-CPU. Dazu eine interaktive
Anleitung (`/cpu8bit/`) mit Live-Schaltungen und Assembler.

Live: https://logic.vioserve.de

## Entwicklung

```sh
npm ci
npm run dev     # Entwicklungsserver
npm test        # Simulations-, Router-, CPU- und Tutorial-Tests
npm run build   # tsc + statischer Build nach dist/
```

Statischer Build, kein Backend, keine externen Anfragen. Die Schriften
(Atkinson Hyperlegible Next und Mono) werden lokal gebündelt. Alle Daten
bleiben im Browser (localStorage).

## Im Unterricht

- Helles Design für den Beamer (Standard), dunkel unter **Ansicht**.
- **Ansicht → DIN-Schaltzeichen** zeigt `&`, `≥1`, `=1` mit Negationskreis.
- **Wahrheitstabelle** probiert alle Eingänge durch (bis 6 Bit), zum Kopieren oder Drucken.
- **Rückgängig** mit Strg+Z, auch nach „Alles löschen“.
- Die Anleitung (`/cpu8bit/`) lässt sich kapitelweise drucken.

## Design

Grün (und dicker) bedeutet logisch 1, Blau ist Bus und Bedienung. Farben liegen
als Variablen in `src/styles.css` und `src/tutorial/tutorial.css`, die
Canvas-Palette in `src/render.ts`.

## Betrieb

Läuft als nginx-Pod im RKE2-Cluster (Argo-App `static-sites`, Repo VioServe/infra).
Image bauen und auf k8s1-3 importieren (keine Registry), dann Tag im Infra-Repo per PR erhöhen:

```sh
docker build -t vio-static-logic:N .
docker save vio-static-logic:N | ssh ops@<node> 'sudo ctr --address /run/k3s/containerd/containerd.sock -n k8s.io images import -'
```
