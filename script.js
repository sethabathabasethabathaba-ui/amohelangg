const movies = [
    {
        "id": 1,
        "title": "Neon Nights",
        "genre": "Sci-Fi",
        "type": "Film",
        "year": 2024,
        "duration": "1h 52m",
        "description": "A taxi driver meets a visitor from the future.",
        "poster": "images/poster-1.png",
        "trailer": "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
        "credit": "Big Buck Bunny (2008), Blender Foundation, CC BY 3.0"
    },
    {
        "id": 2,
        "title": "The Last Lighthouse",
        "genre": "Drama",
        "type": "Film",
        "year": 2023,
        "duration": "1h 38m",
        "description": "A lighthouse keeper and his granddaughter share one last summer.",
        "poster": "images/poster-2.png",
        "trailer": "https://www.youtube.com/watch?v=eRsGyueVLvQ",
        "credit": "Sintel (2010), Blender Foundation, CC BY 3.0"
    },
    {
        "id": 3,
        "title": "Pixel Pals",
        "genre": "Animation",
        "type": "Series",
        "year": 2022,
        "duration": "12 episodes",
        "description": "Two arcade characters fix games after everyone goes home.",
        "poster": "images/poster-3.png",
        "trailer": "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
        "credit": "Big Buck Bunny (2008), Blender Foundation, CC BY 3.0"
    },
    {
        "id": 4,
        "title": "Deep Blue Silence",
        "genre": "Documentary",
        "type": "Film",
        "year": 2024,
        "duration": "58m",
        "description": "A small research crew records the sounds of the ocean.",
        "poster": "images/poster-4.png",
        "trailer": "https://www.youtube.com/watch?v=eRsGyueVLvQ",
        "credit": "Sintel (2010), Blender Foundation, CC BY 3.0"
    },
    {
        "id": 5,
        "title": "Sunset Diner",
        "genre": "Comedy",
        "type": "Series",
        "year": 2021,
        "duration": "8 episodes",
        "description": "A diner night shift deals with strange customers and broken coffee machines.",
        "poster": "images/poster-5.png",
        "trailer": "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
        "credit": "Big Buck Bunny (2008), Blender Foundation, CC BY 3.0"
    },
    {
        "id": 6,
        "title": "Orbit 7",
        "genre": "Sci-Fi",
        "type": "Film",
        "year": 2025,
        "duration": "2h 06m",
        "description": "Seven astronauts discover a planet missing from every map.",
        "poster": "images/poster-6.png",
        "trailer": "https://www.youtube.com/watch?v=eRsGyueVLvQ",
        "credit": "Sintel (2010), Blender Foundation, CC BY 3.0"
    },
    {
        "id": 7,
        "title": "Wild Tracks",
        "genre": "Documentary",
        "type": "Series",
        "year": 2023,
        "duration": "6 episodes",
        "description": "A camera crew follows animal migration paths on foot.",
        "poster": "images/poster-7.png",
        "trailer": "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
        "credit": "Big Buck Bunny (2008), Blender Foundation, CC BY 3.0"
    },
    {
        "id": 8,
        "title": "Paper Planes",
        "genre": "Drama",
        "type": "Film",
        "year": 2022,
        "duration": "1h 47m",
        "description": "A shy boy makes a new friend through notes folded into paper planes.",
        "poster": "images/poster-8.png",
        "trailer": "https://www.youtube.com/watch?v=eRsGyueVLvQ",
        "credit": "Sintel (2010), Blender Foundation, CC BY 3.0"
    },
    {
        "id": 9,
        "title": "Monster Monday",
        "genre": "Comedy",
        "type": "Film",
        "year": 2020,
        "duration": "1h 29m",
        "description": "A town tries to cope with a monster that only wakes up on Mondays.",
        "poster": "images/poster-9.png",
        "trailer": "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
        "credit": "Big Buck Bunny (2008), Blender Foundation, CC BY 3.0"
    },
    {
        "id": 10,
        "title": "The Clockmaker's Secret",
        "genre": "Adventure",
        "type": "Film",
        "year": 2024,
        "duration": "1h 56m",
        "description": "An apprentice finds a hidden clock counting down to a secret.",
        "poster": "images/poster-10.png",
        "trailer": "https://www.youtube.com/watch?v=eRsGyueVLvQ",
        "credit": "Sintel (2010), Blender Foundation, CC BY 3.0"
    },
    {
        "id": 11,
        "title": "Echo Valley",
        "genre": "Drama",
        "type": "Series",
        "year": 2025,
        "duration": "10 episodes",
        "description": "A sound engineer records her home valley before a dam floods it.",
        "poster": "images/poster-11.png",
        "trailer": "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
        "credit": "Big Buck Bunny (2008), Blender Foundation, CC BY 3.0"
    },
    {
        "id": 12,
        "title": "Robo Rumble",
        "genre": "Animation",
        "type": "Film",
        "year": 2023,
        "duration": "1h 18m",
        "description": "A cleaning robot accidentally joins a fighting tournament.",
        "poster": "images/poster-12.png",
        "trailer": "https://www.youtube.com/watch?v=eRsGyueVLvQ",
        "credit": "Sintel (2010), Blender Foundation, CC BY 3.0"
    }
];

let savedTitles = [];
let currentMovie = null;

try {
    let storedList = JSON.parse(localStorage.getItem("streamit-list"));
    if (Array.isArray(storedList)) {
        savedTitles = storedList;
    }
} catch (error) {
    savedTitles = [];
}

function makeText(tag, text) {
    let element = document.createElement(tag);
    element.textContent = text;
    return element;
}

function showCards(boxId, filmList) {
    let box = document.getElementById(boxId);
    box.replaceChildren();

    for (let i = 0; i < filmList.length; i++) {
        let movie = filmList[i];
        let column = document.createElement("div");
        column.className = "col-12 col-sm-6 col-lg-3";

        let card = document.createElement("article");
        card.className = "card";

        let picture = document.createElement("img");
        picture.src = movie.poster;
        picture.alt = movie.title + " catalogue poster";
        picture.className = "poster";
        card.appendChild(picture);

        card.appendChild(makeText("h3", movie.title));
        card.appendChild(makeText("p", movie.genre + " | " + movie.year));
        card.appendChild(makeText("p", movie.type + " | " + movie.duration));
        card.appendChild(makeText("p", movie.description));

        let detailsButton = makeText("button", "Details");
        detailsButton.className = "btn";
        detailsButton.type = "button";
        detailsButton.addEventListener("click", function () {
            showDetails(movie);
        });
        card.appendChild(detailsButton);

        let listButton = makeText("button", "Add to My List");
        listButton.className = "btn";
        listButton.type = "button";
        if (savedTitles.includes(movie.id)) {
            listButton.textContent = "Remove from My List";
        }
        listButton.addEventListener("click", function () {
            changeList(movie);
        });
        card.appendChild(listButton);
        column.appendChild(card);
        box.appendChild(column);
    }
}

function searchMovies() {
    let search = document.getElementById("search").value.trim().toLowerCase();
    let genre = document.getElementById("genre").value;
    let results = [];

    for (let i = 0; i < movies.length; i++) {
        let movie = movies[i];
        let text = (movie.title + " " + movie.description).toLowerCase();
        let nameMatches = text.includes(search);
        let genreMatches = genre === "All" || movie.genre === genre;

        if (nameMatches && genreMatches) {
            results.push(movie);
        }
    }

    showCards("catalogue", results);
    document.getElementById("resultMessage").textContent = results.length + " titles found.";
    if (results.length === 0) {
        document.getElementById("resultMessage").textContent = "No titles found. Try another search or genre.";
    }
}

function showDetails(movie) {
    currentMovie = movie;
    document.getElementById("details").hidden = false;
    document.getElementById("detailsTitle").textContent = movie.title;
    document.getElementById("detailsInfo").textContent = movie.genre + " | " + movie.year + " | " + movie.duration;
    document.getElementById("detailsDescription").textContent = movie.description;
    document.getElementById("videoCredit").textContent = movie.credit + ". This is a legal sample video, not a trailer for this fictional title.";
    document.getElementById("watchLink").href = movie.trailer;
    updateDetailsButton();
    document.getElementById("details").scrollIntoView();
    document.getElementById("detailsTitle").focus();
}

function updateDetailsButton() {
    let button = document.getElementById("detailsListButton");
    button.textContent = "Add to My List";
    if (currentMovie && savedTitles.includes(currentMovie.id)) {
        button.textContent = "Remove from My List";
    }
}

function showMyList() {
    let selected = [];
    for (let i = 0; i < movies.length; i++) {
        if (savedTitles.includes(movies[i].id)) {
            selected.push(movies[i]);
        }
    }
    showCards("savedCards", selected);
}

function changeList(movie) {
    let position = savedTitles.indexOf(movie.id);
    let message;

    if (position === -1) {
        savedTitles.push(movie.id);
        message = movie.title + " added to My List.";
    } else {
        savedTitles.splice(position, 1);
        message = movie.title + " removed from My List.";
    }

    if (savedTitles.length === 0) {
        message += " Your list is empty.";
    }

    try {
        localStorage.setItem("streamit-list", JSON.stringify(savedTitles));
    } catch (error) {
        message += " Browser storage is unavailable; changes may not last after a refresh.";
    }

    document.getElementById("listMessage").textContent = message;
    showMyList();
    searchMovies();
    showCards("popularCards", movies.slice(0, 4));
    updateDetailsButton();
}

function loadWeeklyPick() {
    fetch("weekly-pick.json")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("The weekly pick could not load.");
            }
            return response.json();
        })
        .then(function (data) {
            document.getElementById("pickMessage").textContent = "This week's pick: " + data.title + " — " + data.description;
        })
        .catch(function (error) {
            document.getElementById("pickMessage").textContent = "The weekly pick could not load. Try Neon Nights instead. You can still browse the full catalogue.";
        });
}

document.getElementById("search").addEventListener("input", searchMovies);
document.getElementById("genre").addEventListener("change", searchMovies);

document.getElementById("featuredButton").addEventListener("click", function () {
    showDetails(movies[0]);
});

document.getElementById("detailsListButton").addEventListener("click", function () {
    if (currentMovie) {
        changeList(currentMovie);
    }
});

document.getElementById("closeDetails").addEventListener("click", function () {
    document.getElementById("details").hidden = true;
    document.getElementById("browse").scrollIntoView();
});

document.getElementById("signInForm").addEventListener("submit", function (event) {
    event.preventDefault();
    let nickname = document.getElementById("nickname").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let message = document.getElementById("formMessage");

    if (nickname.length < 3) {
        message.textContent = "Please enter at least 3 non-space characters for your nickname.";
    } else if (!email.endsWith("@example.com")) {
        message.textContent = "Use a made-up email ending in @example.com.";
    } else {
        message.textContent = "Sign-in example completed. No account was created and no details were saved or sent.";
        document.getElementById("signInForm").reset();
    }
});

showCards("popularCards", movies.slice(0, 4));
searchMovies();
showMyList();
if (savedTitles.length === 0) {
    document.getElementById("listMessage").textContent = "Your list is empty. Add a title from Browse.";
} else {
    document.getElementById("listMessage").textContent = "Your saved titles are below.";
}
loadWeeklyPick();
