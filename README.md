# Personal-Website

The personal website at machaka.net (Next.js 14, Tailwind), in French and English, with link tracking for the CV and an
admin page for it.

## Run it on this machine

Node 20, as in the `Dockerfile`:

```
npm ci
npm run dev                    # http://localhost:3000, reloads on a change
npm run build && npm start     # as it runs live
```

| Variable | |
|---|---|
| `ADMIN_KEY` | opens `/admin/links`, the link tracking dashboard; also needed by `/api/links` |
| `TRACKING_DIR` | where the tracking files go (default `tracking-data/`, gitignored) |
| `TRACKING_SALT` | optional; `ADMIN_KEY` is used without it |
| `SITE_URL` | optional; the address in the links it makes (default: the one the page was opened at) |

They go in `.env`, which is gitignored.

## Where things are

- `app/` the pages, `components/` their parts, `lib/` the tracking and the language choice.
- `data/` the text: missions, profile, CV sections; `data/fr.json` holds the French.
- Languages, and how to check both: [LOCALIZATION.md](LOCALIZATION.md).

<!-- where-it-runs: made by Infra/scripts/readmes.py from Infra/services.yaml; edit the entry there, not here -->
## Where it runs

**website** (web-app, production): Personal website (Next.js) with the CV link tracking and its admin links dashboard.

| | |
|---|---|
| Runs | k8s apps/Deployment website on moudimash99 (server) |
| Address | https://machaka.net; https://mohammad.machaka.net |
| Deploy | On the server: build from ~/Personal-Website (tag = commit), `docker save <image> \| sudo k3s ctr images import -`, set the tag in website.yaml, kubectl apply. Back: set the older tag (2026-10-29, 2026-10-28, 2026-10-24 are still on the server). |
| Manifest | Infra/k8s/apps/website/website.yaml |
| Image | personal-website, built on the server from ~/Personal-Website (pull Never) |
| Data | hostPath /home/moudimash99/Personal-Website/tracking-data on the server (link tracking files); Secret apps/website-env (ADMIN_KEY) |
| Check | Pod Ready (tcpSocket :3000 readiness/liveness); https://machaka.net answers 200 (checked 2026-11-20) |

From the home's service catalog, [Infra/services.yaml](https://github.com/moudimash99/Infra/blob/main/services.yaml) (entries `website`). What runs right now,
its health, and code here that is not deployed yet: `python scripts/status.py` in the Infra repo.
<!-- /where-it-runs -->
