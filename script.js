
function searchEvents() {
    let input = document.getElementById("search")
                        .value.toLowerCase();

    let category = document.getElementById("category")
                           .value;

    let events = document.querySelectorAll(".event");
    let count = 0;

    events.forEach(function(event) {

        let text = event.textContent.toLowerCase();
        let eventCategory = event.dataset.category;

        let matchesSearch = text.includes(input);

        let matchesCategory =
            category === "all" ||
            category === eventCategory;

        if (matchesSearch && matchesCategory) {
            event.style.display = "block";
            count++;
        } else {
            event.style.display = "none";
        }
    });

    document.getElementById("no-results").hidden =
        count !== 0;
}

function registerEvent(eventName) {
    window.open("https://docs.google.com/forms/d/e/1FAIpQLSfnsJn191r2zaxMLzRdV6iX9tbJ7ZtkdzF_BIzZYJAZA1XYiA/viewform?usp=dialog", "_blank");
}


let savedEvents = JSON.parse(
    localStorage.getItem("savedEvents") || "[]"
);

function saveEvent(eventName, button) {

    if (savedEvents.includes(eventName)) {
        savedEvents = savedEvents.filter(
            name => name !== eventName
        );
    } else {
        savedEvents.push(eventName);
    }

    localStorage.setItem(
        "savedEvents",
        JSON.stringify(savedEvents)
    );

    displaySavedEvents();
}

function displaySavedEvents() {

    const list = document.getElementById("saved-list");

    if (list) {
        list.innerHTML = "";

        if (savedEvents.length === 0) {
            list.innerHTML = "<li>No saved events yet.</li>";
        }

        savedEvents.forEach(function(name) {
            const item = document.createElement("li");
            item.textContent = name;
            list.appendChild(item);
        });
    }

    document.querySelectorAll(".event").forEach(function(event) {

        const name = event.querySelector("h3").textContent.trim();
        const button = event.querySelector(".save-btn");

        if (button) {
            const isSaved = savedEvents.includes(name);

            button.textContent = isSaved
                ? "♥ Saved — Remove"
                : "♡ Save Event";

            button.classList.toggle("active", isSaved);
        }
    });
}

document.addEventListener(
    "DOMContentLoaded",
    displaySavedEvents
);
