
const GITHUB_USERNAME = "ssram";
const REPOSITORY = "Games";
const GAME_FOLDER = "games";

async function loadGames() {
    const container = document.getElementById("games-list");
    const count = document.getElementById("game-count");

    if (!container) return;

    try {
        const apiURL =
            `https://api.github.com/repos/${GITHUB_USERNAME}/${REPOSITORY}/contents/${GAME_FOLDER}`;

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Unable to fetch games from GitHub");
        }

        const files = await response.json();

        // Find all game folders
        const folders = files.filter(item =>
            item.type === "dir"
        );

        // Check each folder for an index.html
        const results = await Promise.all(
            folders.map(async folder => {
                const url = `${apiURL}/${encodeURIComponent(folder.name)}`;
                const result = await fetch(url);

                if (!result.ok) return null;

                const contents = await result.json();

                const hasIndex = contents.some(file =>
                    file.type === "file" &&
                    file.name.toLowerCase() === "index.html"
                );

                const thumb = contents.find(file =>
                    file.type === "file" &&
                    /^thumbnail\.(png|jpe?g|webp|gif)$/i.test(file.name)
                );

                return hasIndex ? { name: folder.name, thumb: thumb?.name } : null;
            })
        );

        const games = results.filter(Boolean);

        container.innerHTML = "";

        if (games.length === 0) {
            container.innerHTML =
                '<p class="muted">No games found yet.</p>';
            count.textContent = "0 GAMES";
            return;
        }

        games.forEach(game => {
            const name = game.name.replace(/[-_]/g, " ");

            const card = document.createElement("article");
            card.className = "card game-card";

            const icon = getGameIcon(name);

            const art = document.createElement("div");
            art.className = "card-art art-space";

            const emoji = document.createElement("span");
            emoji.textContent = icon;

            const category = document.createElement("small");
            category.textContent = "HTML GAME";

            art.append(emoji, category);

            // Use the game's own thumbnail image when it has one
            if (game.thumb) {
                const img = document.createElement("img");
                img.src = `${GAME_FOLDER}/${encodeURIComponent(game.name)}/${encodeURIComponent(game.thumb)}`;
                img.alt = `${name} thumbnail`;
                img.style.cssText =
                    "position:absolute;inset:0;width:100%;height:100%;object-fit:cover";
                art.style.position = "relative";
                art.style.overflow = "hidden";
                art.replaceChildren(img);
            }

            const body = document.createElement("div");
            body.className = "card-body";

            const kicker = document.createElement("p");
            kicker.className = "card-kicker";
            kicker.textContent = "READY TO PLAY";

            const title = document.createElement("h3");
            title.textContent = name;

            const description = document.createElement("p");
            description.className = "muted";
            description.textContent = "Play this game now!";

            const link = document.createElement("a");
            link.className = "card-link";
            link.href = `${GAME_FOLDER}/${encodeURIComponent(game.name)}/`;
            link.textContent = "PLAY NOW ↗";

            body.append(kicker, title, description, link);
            card.append(art, body);
            container.appendChild(card);
        });

        count.textContent = `${games.length} GAMES`;

    } catch (error) {
        console.error(error);
        container.innerHTML =
            '<p class="muted">Unable to load games. Please try again later.</p>';
        count.textContent = "LOAD ERROR";
    }
}

function getGameIcon(name) {
    const game = name.toLowerCase();

    if (game.includes("arrow")) return "🧩";
    if (game.includes("dash")) return "🏃";
    if (game.includes("truf")) return "🌿";
    if (game.includes("race")) return "🏎️";
    if (game.includes("space")) return "🚀";

    return "🎮";
}

// Existing mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
}

// Footer year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Load games
loadGames();
