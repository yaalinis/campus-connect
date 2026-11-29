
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

