
// Search and category filtering

function searchEvents() {
    const input = document.getElementById("search")
                          .value.toLowerCase().trim();

    const category = document.getElementById("category").value;
    const events = document.querySelectorAll(".event");

    let count = 0;

    events.forEach(function(event) {
        const text = event.textContent.toLowerCase();

        const matchesSearch = text.includes(input);

        const matchesCategory =
            category === "all" ||
            category === event.dataset.category;

        const visible = matchesSearch && matchesCategory;

        event.style.display = visible ? "block" : "none";

        if (visible) {
            count++;
        }
    });

    document.getElementById("no-results").hidden = count !== 0;
}


// Google Forms registration

function registerEvent(eventName) {
    window.open(
        "https://docs.google.com/forms/d/e/1FAIpQLSfnsJn191r2zaxMLzRdV6iX9tbJ7ZtkdzF_BIzZYJAZA1XYiA/viewform?usp=dialog",
        "_blank",
        "noopener"
    );
}


// Load saved events safely

let savedEvents = [];

try {
    const stored = JSON.parse(
        localStorage.getItem("savedEvents") || "[]"
    );

    if (Array.isArray(stored)) {
        savedEvents = stored;
    }
} catch (error) {
    savedEvents = [];
}


// Save or remove an event

function saveEvent(eventName, button) {

    if (savedEvents.includes(eventName)) {
        savedEvents = savedEvents.filter(
            name => name !== eventName
        );
    } else {
        savedEvents.push(eventName);
    }

    try {
        localStorage.setItem(
            "savedEvents",
            JSON.stringify(savedEvents)
        );
    } catch (error) {
        console.error("Storage unavailable:", error);
    }

    displaySavedEvents();
}


// Display saved events

function displaySavedEvents() {

    const list = document.getElementById("saved-list");

    if (list) {
        list.innerHTML = "";

        if (savedEvents.length === 0) {
            const item = document.createElement("li");

            item.textContent = "No saved events yet.";
            list.appendChild(item);
        }

        savedEvents.forEach(function(name) {
            const item = document.createElement("li");

            item.textContent = name;
            list.appendChild(item);
        });
    }

    document.querySelectorAll(".event").forEach(function(event) {

        const heading = event.querySelector("h3");
        const button = event.querySelector(".save-btn");

        if (heading && button) {

            const name = heading.textContent.trim();
            const isSaved = savedEvents.includes(name);

            button.textContent = isSaved
                ? "♥ Saved — Remove"
                : "♡ Save Event";

            button.classList.toggle("active", isSaved);
        }
    });
}


// Initialize when the website loads

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        displaySavedEvents
    );
} else {
    displaySavedEvents();
}
