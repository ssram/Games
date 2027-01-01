# SSRAM.DEV — GitHub Pages starter

## Upload
1. Extract this ZIP.
2. Open https://github.com/ssram/ssram.github.io
3. Upload the contents of this folder to the repository root (not the containing folder).
4. Commit changes to the `main` branch.
5. Check Settings → Pages and ensure it deploys from `main` / root.

## Add a game
1. Create `games/my-game/`.
2. Put the game's main HTML file there and name it `index.html`.
3. Add a card to the Games section in the root `index.html`, linking to `games/my-game/`.

Example:
```html
<article class="card game-card">
  <div class="card-art art-space"><span>🎮</span><small>ARCADE</small></div>
  <div class="card-body">
    <p class="card-kicker">YOUR GAME TAGLINE</p>
    <h3>My Game</h3>
    <p class="muted">A short game description.</p>
    <a class="card-link" href="games/my-game/">PLAY NOW ↗</a>
  </div>
</article>
```

The starter game pages are placeholders. Replace each placeholder `index.html` with your actual game. If a game uses CSS, JavaScript, images or audio, upload those files into the same game folder and keep its relative paths intact.

GitHub Pages hosts static files. A game that needs a server-side backend, database or private API needs separate hosting for that backend.
