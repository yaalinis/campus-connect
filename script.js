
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
    alert("You have selected " + eventName +
          "! Registration is currently a demo.");
}
