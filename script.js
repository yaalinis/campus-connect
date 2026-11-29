
function searchEvents() {
    let input = document.getElementById("search").value.toLowerCase();

    let events = document.querySelectorAll(".event");

    events.forEach(function(event) {
        let text = event.textContent.toLowerCase();

        if (text.includes(input)) {
            event.style.display = "block";
        } else {
            event.style.display = "none";
        }
    });
}

function registerEvent(eventName) {
    window.open("https://docs.google.com/forms/d/e/1FAIpQLSfnsJn191r2zaxMLzRdV6iX9tbJ7ZtkdzF_BIzZYJAZA1XYiA/viewform?usp=dialog", "_blank");
}

