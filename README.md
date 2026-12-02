# Canon Vault

Canon Vault is a personal game catalogue, play queue, and cleared-games tracker. It serves a static catalogue and keeps progress in your browser. The Backlog Runner arcade is available from the main navigation.

## Use the vault

- **Search** finds titles, studios, years, and setup notes, with or without accents in the query.
- **Filter and sort** combine genre, play status, release year, Steam rating, and verified duration to narrow the catalogue. Duration controls appear when the build contains story times.
- **Random pick** chooses an unplayed game from the current results when you want a suggestion.
- **Quick queue** adds a game from its card. The game record also lets you mark it cleared.
- **Queue controls** move entries up and down, alternate genres, copy the list, and undo a clear or automatic reorder.
- **Saved progress and preferences** restore queue, cleared games, the selected game, filters, keyboard settings, and theme on the same origin. The first save carries forward the original Canon Vault queue and cleared-game records.
- **JSON backup** moves progress across devices and origins. Import merges known games, keeping current statuses and queue order. It previews how many games will be imported or skipped.
- **Keyboard shortcuts** use `/` for search, `R` for a random pick, `?` for help, and `Esc` to close dialogs. Turn off single-key shortcuts in Help.
- **Loading, empty, and error states** explain missing results, failed loads, and blocked browser storage. A failed catalogue load offers a retry.
- **Three dark themes** provide warm charcoal, blue slate, and green slate palettes. The page respects the operating system’s reduced-motion preference.

The library and queue use the same game record panel. On narrow screens, selecting a title opens that record in a dialog. Selecting a developer opens the library with that studio in search. Sources & edition gives provenance and setup notes for the selected game.

## Local setup

Install Node.js 24 LTS, then run these commands from the extracted `canon-vault` folder. There are no npm dependencies to install.

```powershell
Set-Location .\canon-vault
npm test
npm run build
npm run preview
```

Open [http://127.0.0.1:4173/](http://127.0.0.1:4173/). To simulate a repository URL, use `npm run preview -- --base /canon-vault/` and open [http://127.0.0.1:4173/canon-vault/](http://127.0.0.1:4173/canon-vault/). Add `--port 4174` after `--` to change the port. Serve `dist/` over HTTP. Opening `index.html` from the filesystem prevents the catalogue and modules from loading.

## GitHub Pages

1. Put the contents of `canon-vault` at the root of a GitHub repository on the `main` branch.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` or run **Pages** from the **Actions** tab. The deployment job reports the site URL.

Pull requests run the tests and offline build. Deployments publish only `dist/`. Relative asset paths work on user sites and project sites under a repository subpath. See [GitHub’s custom workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Catalogue sources and refresh

| Source | Published fields |
| --- | --- |
| [Wikidata Action API](https://www.mediawiki.org/wiki/Wikibase/API/en) | The checked QID, release year, and developer names. Release years use the earliest applicable published date, with an explicit full-release date preferred over early access. Curators choose genres and write the notes. |
| [Steam Store](https://store.steampowered.com/) and [Steamworks reviews API](https://partner.steamgames.com/doc/webapi/IUserReviewsService) | The storefront app ID and exact title are checked before using its review aggregate. Ratings are the percentage of Steam-purchaser reviews recommending the app, across all languages, with Steam’s default exclusion of off-topic activity. A PC Metascore appears when the Steam Store response reports one. Some edition-specific records use their Steam release year and developers. |
| [IGDB Time to Beat](https://api-docs.igdb.com/#game-time-to-beat) | The community average to reach credits without substantial side content, in seconds. The build rechecks the slug and ID before joining story times. Each displayed time includes its source in the game record. |

A collection entry tracks its titles together. Its source link identifies the representative release and its story duration stays unavailable. Steam editions that differ from the main record are identified in the game panel. Unknown dates, developers, ratings, and durations display as unavailable. Queue totals add only verified story times and count titles with unavailable durations separately.

`npm run build` uses the committed snapshot. To refresh Wikidata, Steam, and any configured IGDB data, run:

```powershell
npm run build -- --refresh --write-snapshot
```

Use `npm run build -- --refresh-time` to refresh only IGDB into the generated site. Add `--write-snapshot` to also update the checked-in snapshot. `WIKIMEDIA_USER_AGENT` can supply a contact address or project page for a local metadata refresh. Provider URLs live in `scripts/providers.json`.

IGDB uses a Twitch developer application. Set `IGDB_CLIENT_ID` and `IGDB_CLIENT_SECRET` in the local build environment, or add both as GitHub Actions repository secrets under **Settings → Secrets and variables → Actions**. The build exchanges them for an application token and writes only the resolved data to `dist/catalogue.json`. A credential-free build uses any verified times already in the snapshot. See [Twitch’s client credentials flow](https://dev.twitch.tv/docs/authentication/getting-tokens-oauth/#client-credentials-grant-flow) and [GitHub’s secrets documentation](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets).

## Project files

| Path | Contents |
| --- | --- |
| `site/` | HTML, theme tokens, browser modules, fonts, and supplied artwork |
| `data/games.json` | Editorial catalogue, stable local IDs, and reviewed source mappings |
| `data/snapshot.json` | Verified data and provider check dates |
| `data/artwork.json` | Supplied cover provenance and dimensions |
| `scripts/` | Static build, provider clients, and local preview |
| `tests/` | Regression tests for tracking, filters, and source validation |

The [MIT license](LICENSE) covers the project code. Cover artwork belongs to the respective rights holders. Its source credits are available from the site and in [data/artwork.json](data/artwork.json). The two bundled fonts carry their own SIL Open Font Licenses in [site/assets/fonts](site/assets/fonts). [Wikidata structured data is CC0](https://www.wikidata.org/wiki/Wikidata:Licensing).
