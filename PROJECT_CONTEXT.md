# Project context

## Overview
SSRAM.DEV is a static HTML/CSS/JavaScript site hosting small browser games. No build step and no backend.

- Repository: https://github.com/ssram/Games
- Site (per the guide): https://ssram.github.io/Games/

## Layout
| Path | Purpose |
| --- | --- |
| `index.html` | Home page: hero, games, projects, about |
| `style.css` | Shared styles for the site pages |
| `script.js` | Builds game cards, mobile menu, footer year |
| `games/<Name>/index.html` | One self-contained game per folder |
| `games/<Name>/thumbnail.png` | Optional card image |
| `games/index.html` | Redirects to `../#games` |
| `games/index.htmll` | Old placeholder page, not used (note the `.htmll` extension) |
| `projects/index.html` | Projects placeholder |
| `Dynamic_Game_Library_Guide.docx` | How the dynamic game list works |

## Games
| Folder | Title |
| --- | --- |
| `GilliDanda` | Gilli Danda |
| `Goti` | Goti |
| `HighwayDash` | Highway Dash |
| `KiteDuel` | Pech: Kite Duel |
| `Lattu` | Lattu |
| `Pallanguzhi` | Pallanguzhi |
| `SevenStones` | Seven Stones |
| `WildTruf` | Wild Turf |

## How the game list works
`script.js` asks the GitHub Contents API for `games/`, keeps each folder that has an `index.html`, and creates a card for it. The card title is the folder name with `-` and `_` replaced by spaces. The whole card opens the game inside `play.html?game=<Name>`, which shows the shared Home label. Do not add a Home link to individual games.

## Adding a game
1. Create `games/<Name>/index.html`, plus an optional `thumbnail.png`.
2. Commit and push. No change to `index.html` or `script.js` is needed.

## Things to know
- The list comes from GitHub, so a new local folder appears only after it is pushed.
- Anonymous GitHub API calls are limited to 60 an hour per visitor network. One home page load uses one call plus one per game folder.
- Highway Dash online mode is hidden for now. It relies on `window.claude`, which GitHub Pages does not provide. The code is kept; the button is `#m3`.
- `README.md` still describes adding cards by hand; the steps above are the current ones.
