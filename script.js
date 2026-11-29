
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

// Interactive Event Calendar

const calendarEvents = [
    {
        date: "2026-12-10",
        name: "AI Hackathon",
        time: "10:00 AM",
        venue: "Computer Lab"
    },
    {
        date: "2026-12-15",
        name: "Cultural Fest",
        time: "9:00 AM",
        venue: "Auditorium"
    },
    {
        date: "2026-12-21",
        name: "Python Programming Workshop",
        time: "11:00 AM",
        venue: "Seminar Hall"
    },
    {
        date: "2026-12-23",
        name: "Intercollege Sports Meet",
        time: "8:00 AM",
        venue: "College Ground"
    }
];

let calendarMonth = 11;
let calendarYear = 2026;

function renderCalendar() {

    const grid = document.getElementById("calendar-grid");

    if (!grid) return;

    grid.innerHTML = "";

    const months = [
        "January", "February", "March",
        "April", "May", "June", "July",
        "August", "September", "October",
        "November", "December"
    ];

    document.getElementById("month-year").textContent =
        months[calendarMonth] + " " + calendarYear;

    const days = [
        "Sun", "Mon", "Tue", "Wed",
        "Thu", "Fri", "Sat"
    ];

    days.forEach(function(day) {
        const label = document.createElement("div");
        label.className = "day-name";
        label.textContent = day;
        grid.appendChild(label);
    });

    const firstDay =
        new Date(calendarYear, calendarMonth, 1).getDay();

    const totalDays =
        new Date(calendarYear, calendarMonth + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        grid.appendChild(document.createElement("div"));
    }

    for (let day = 1; day <= totalDays; day++) {

        const date =
            calendarYear + "-" +
            String(calendarMonth + 1).padStart(2, "0") + "-" +
            String(day).padStart(2, "0");

        const event = calendarEvents.find(
            e => e.date === date
        );

        const cell = document.createElement(
            event ? "button" : "div"
        );

        cell.className = "calendar-day";
        cell.textContent = day;

        if (event) {
            cell.classList.add("event-day");
            cell.onclick = function() {
                showCalendarEvent(event);
            };
        }

        grid.appendChild(cell);
    }
}

function showCalendarEvent(event) {

    document.getElementById("calendar-details").innerHTML =
        "<strong>" + event.name + "</strong><br>" +
        "📅 Date: " + event.date + "<br>" +
        "🕒 Time: " + event.time + "<br>" +
        "📍 Venue: " + event.venue;
}

function changeMonth(direction) {

    calendarMonth += direction;

    if (calendarMonth > 11) {
        calendarMonth = 0;
        calendarYear++;
    }

    if (calendarMonth < 0) {
        calendarMonth = 11;
        calendarYear--;
    }

    document.getElementById("calendar-details").textContent =
        "Select a highlighted date to view event details.";

    renderCalendar();
}

renderCalendar();

// Add event to Google Calendar

function addToCalendar(eventName) {

    const event = calendarEvents.find(
        e => e.name === eventName
    );

    if (!event) {
        alert("Event not found.");
        return;
    }

    const url =
        "https://calendar.google.com/calendar/render" +
        "?action=TEMPLATE" +
        "&text=" + encodeURIComponent(event.name) +
        "&dates=" + event.date.replace(/-/g, "") +
        "/" + nextCalendarDate(event.date) +
        "&details=" + encodeURIComponent(
            "Start time: " + event.time +
            " IST\nCollege event via CampusConnect"
        ) +
        "&location=" + encodeURIComponent(event.venue) +
        "&ctz=Asia%2FKolkata";

    window.open(url, "_blank", "noopener");
}

function nextCalendarDate(date) {

    const day = new Date(date + "T00:00:00Z");

    day.setUTCDate(day.getUTCDate() + 1);

    return day.toISOString()
              .slice(0, 10)
              .replace(/-/g, "");
}

// Personalized Event Recommendation System

function recommendEvents() {

    const interest = document.getElementById("interest").value;

    const results = document.getElementById(
        "recommendation-results"
    );

    results.innerHTML = "";

    if (interest === "") {
        results.textContent = "Please select your interest.";
        return;
    }

    const recommendations = {
        technical: [
            "AI Hackathon",
            "Python Programming Workshop"
        ],

        cultural: [
            "Cultural Fest"
        ],

        workshop: [
            "Python Programming Workshop"
        ],

        sports: [
            "Intercollege Sports Meet"
        ]
    };

    const matchedEvents = calendarEvents.filter(
        event => recommendations[interest].includes(event.name)
    );

    matchedEvents.forEach(function(event) {

        const card = document.createElement("div");

        card.className = "recommended-event";

        card.innerHTML = `
            <span class="match-label">
                ✓ Matches your interest
            </span>

            <h3>${event.name}</h3>

            <p>📅 Date: ${event.date}</p>

            <p>🕒 Time: ${event.time}</p>

            <p>📍 Venue: ${event.venue}</p>

            <button onclick="registerEvent('${event.name}')">
                Register Now
            </button>
        `;

        results.appendChild(card);
    });
}



