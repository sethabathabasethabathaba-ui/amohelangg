let titles = [];
let myList = [];
let selectedTitle = null;
let storageWorks = true;

try {
    let savedList = JSON.parse(localStorage.getItem("streamit-list"));
    if (Array.isArray(savedList)) {
        myList = savedList;
    }
} catch (error) {
    storageWorks = false;
}

const detailsElement = document.getElementById("detailsModal");
const detailsModal = new bootstrap.Modal(detailsElement);
const toast = new bootstrap.Toast(document.getElementById("liveToast"));

function showMessage(message) {
    document.getElementById("toastMessage").textContent = message;
    toast.show();
}

function updateCounter() {
    document.getElementById("listCount").textContent = myList.length;
}

function findTitle(id) {
    for (let i = 0; i < titles.length; i++) {
        if (titles[i].id === id) {
            return titles[i];
        }
    }
    return null;
}

function makeText(tag, className, text) {
    let element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

function makeCard(movie, isRow, isWatchlist) {
    let column = document.createElement("div");
    if (isRow) {
        column.className = "scroll-item";
    } else {
        column.className = "col-12 col-sm-6 col-lg-3";
    }

    let card = document.createElement("article");
    card.className = "card movie-card";

    let posterButton = document.createElement("button");
    posterButton.className = "poster-button";
    posterButton.type = "button";
    posterButton.setAttribute("aria-label", "View details for " + movie.title);
    posterButton.addEventListener("click", function () {
        openDetails(movie.id);
    });

    let image = document.createElement("img");
    image.src = movie.poster;
    image.alt = "Original demonstration poster for " + movie.title;
    image.className = "poster";
    image.loading = "lazy";
    posterButton.appendChild(image);
    card.appendChild(posterButton);
    card.appendChild(makeText("h3", "card-title", movie.title));
    card.appendChild(makeText("p", "card-meta", movie.genre + " | " + movie.year));
    card.appendChild(makeText("p", "card-meta", movie.type + " | " + movie.duration));

    if (!isRow) {
        card.appendChild(makeText("p", "card-desc", movie.description));
        let detailsButton = makeText("button", "btn btn-streamit btn-sm mt-auto", "Details / Watch");
        detailsButton.type = "button";
        detailsButton.addEventListener("click", function () {
            openDetails(movie.id);
        });
        card.appendChild(detailsButton);
    }

    let listButton = makeText("button", "btn btn-list btn-sm mt-2", "Add to My List");
    listButton.type = "button";
    listButton.setAttribute("aria-label", "Add or remove " + movie.title + " from My List");
    if (myList.includes(movie.id)) {
        listButton.textContent = "Remove from My List";
    }
    listButton.addEventListener("click", function () {
        toggleList(movie.id);
    });
    card.appendChild(listButton);
    column.appendChild(card);
    return column;
}

function renderCards(boxId, movies, isRow, isWatchlist) {
    let box = document.getElementById(boxId);
    if (!box) {
        return;
    }
    box.replaceChildren();
    for (let i = 0; i < movies.length; i++) {
        box.appendChild(makeCard(movies[i], isRow, isWatchlist));
    }
}

function renderHome() {
    // Sample picks, not real viewing statistics or personalised recommendations.
    renderCards("trendingRow", titles.slice(0, 6), true, false);
    renderCards("popularRow", titles.slice(5, 11), true, false);
    let newTitles = [];
    for (let i = 0; i < titles.length; i++) {
        if (titles[i].year >= 2024) {
            newTitles.push(titles[i]);
        }
    }
    renderCards("newRow", newTitles, true, false);
    renderCards("recommendedRow", titles.slice(9, 15), true, false);
}

function filterTitles() {
    let searchBox = document.getElementById("searchInput");
    if (!searchBox) {
        return;
    }
    let search = searchBox.value.trim().toLowerCase();
    let genre = document.getElementById("genreSelect").value;
    let matches = [];

    for (let i = 0; i < titles.length; i++) {
        let movie = titles[i];
        let searchableText = (movie.title + " " + movie.description).toLowerCase();
        let matchesSearch = searchableText.includes(search);
        let matchesGenre = genre === "All" || movie.genre === genre;
        if (matchesSearch && matchesGenre) {
            matches.push(movie);
        }
    }
    renderCards("catalogue", matches, false, false);
    document.getElementById("resultCount").textContent = matches.length + " titles found";
    document.getElementById("noResults").hidden = matches.length !== 0;
}

function renderList() {
    if (!document.getElementById("watchlist")) {
        return;
    }
    let savedMovies = [];
    for (let i = 0; i < titles.length; i++) {
        if (myList.includes(titles[i].id)) {
            savedMovies.push(titles[i]);
        }
    }
    renderCards("watchlist", savedMovies, false, true);
    document.getElementById("emptyList").hidden = savedMovies.length !== 0;
}

function toggleList(id) {
    let movie = findTitle(id);
    if (!movie) {
        return;
    }
    let position = myList.indexOf(id);
    let message;
    if (position === -1) {
        myList.push(id);
        message = movie.title + " added to My List.";
    } else {
        myList.splice(position, 1);
        message = movie.title + " removed from My List.";
    }
    try {
        localStorage.setItem("streamit-list", JSON.stringify(myList));
    } catch (error) {
        storageWorks = false;
    }
    if (!storageWorks) {
        message += " Browser storage is unavailable; this list may not survive a refresh.";
    }
    updateCounter();
    renderHome();
    filterTitles();
    renderList();
    updateModalButton();
    showMessage(message);
}

function updateModalButton() {
    let button = document.getElementById("modalListButton");
    if (selectedTitle && myList.includes(selectedTitle.id)) {
        button.textContent = "Remove from My List";
    } else {
        button.textContent = "Add to My List";
    }
}

function openDetails(id) {
    selectedTitle = findTitle(id);
    if (!selectedTitle) {
        showMessage("Catalogue is loading. Please try again in a moment.");
        return;
    }
    document.getElementById("modalTitle").textContent = selectedTitle.title;
    document.getElementById("modalPoster").src = selectedTitle.poster;
    document.getElementById("modalPoster").alt = "Demonstration poster for " + selectedTitle.title;
    document.getElementById("modalMeta").textContent = selectedTitle.genre + " | " + selectedTitle.year + " | " + selectedTitle.duration;
    document.getElementById("modalDescription").textContent = selectedTitle.description;
    document.getElementById("modalCredit").textContent = "Fictional catalogue title. Original demonstration artwork; no official poster used.";

    let trailerBox = document.getElementById("modalTrailer");
    trailerBox.replaceChildren();
    let trailer = selectedTitle.trailer;
    let credit = selectedTitle.trailerCredit;
    if (trailer === "") {
        trailer = "https://www.youtube.com/embed/aqz-KE-bpKQ";
        credit = "Big Buck Bunny (2008) - Blender Foundation, CC BY 3.0";
    }
    trailerBox.appendChild(makeText("p", "credit-text", "Legal sample video: " + credit + ". This is not a trailer for this fictional title."));
    let watchLink = makeText("a", "btn btn-streamit", "Watch legal sample (YouTube)");
    watchLink.href = trailer.replace("/embed/", "/watch?v=");
    watchLink.target = "_blank";
    watchLink.rel = "noopener noreferrer";
    trailerBox.appendChild(watchLink);
    updateModalButton();
    detailsModal.show();
}

function displayWebsite() {
    document.getElementById("loadingBox").hidden = true;
    updateCounter();
    renderHome();
    filterTitles();
    renderList();
}

function loadCatalogue() {
    fetch("data/titles.json")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Could not load catalogue");
            }
            return response.json();
        })
        .then(function (data) {
            if (!Array.isArray(data) || data.length === 0) {
                throw new Error("The catalogue is empty");
            }
            titles = data;
            displayWebsite();
        })
        .catch(function (error) {
            titles = fallbackTitles;
            let errorBox = document.getElementById("errorBox");
            errorBox.classList.remove("d-none");
            errorBox.textContent = "Could not fetch the JSON catalogue. A backup catalogue is shown instead. On the hosted website, keep data/titles.json in the project folder.";
            displayWebsite();
        });
}

document.getElementById("modalListButton").addEventListener("click", function () {
    if (selectedTitle) {
        toggleList(selectedTitle.id);
    }
});

let heroButton = document.querySelector("[data-open]");
if (heroButton) {
    heroButton.addEventListener("click", function () {
        openDetails(Number(heroButton.getAttribute("data-open")));
    });
}

let searchInput = document.getElementById("searchInput");
if (searchInput) {
    searchInput.addEventListener("input", filterTitles);
    document.getElementById("genreSelect").addEventListener("change", filterTitles);
    let startingGenre = new URLSearchParams(window.location.search).get("genre");
    if (startingGenre) {
        let select = document.getElementById("genreSelect");
        for (let i = 0; i < select.options.length; i++) {
            if (select.options[i].value === startingGenre) {
                select.value = startingGenre;
            }
        }
    }
}

let demoForm = document.getElementById("demoForm");
if (demoForm) {
    demoForm.addEventListener("submit", function (event) {
        event.preventDefault();
        let nickname = document.getElementById("nickname").value.trim();
        let email = document.getElementById("demoEmail").value.trim().toLowerCase();
        let message = document.getElementById("formMessage");
        if (nickname.length < 3) {
            message.textContent = "Please use a nickname with at least 3 non-space characters.";
        } else if (!email.endsWith("@example.com")) {
            message.textContent = "Use a made-up address ending in @example.com. Do not enter a real email address.";
        } else {
            message.textContent = "Demo sign-in successful, " + nickname + "! No account was created and no form details were saved or sent.";
            demoForm.reset();
        }
    });
}

loadCatalogue();
