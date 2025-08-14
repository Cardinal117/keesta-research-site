window.onload = function () {
  // Reveal the hidden text.
  const serviceElement = document.getElementById("services");
  const hiddenElement = document.getElementById("theElement");
  hiddenElement.style.visibility = "hidden";
  serviceElement.addEventListener("mouseover", function () {
    console.log("Reveal hidden element!");
    hiddenElement.style.visibility = "visible";
    hiddenElement.style.color = "turquoise";
  });
};

// Counter to only display alert once(per session).

let counter = 0;
counter = sessionStorage.getItem("counter") || 0;

counter++;

sessionStorage.setItem("counter", counter);

function clearCounter() {
    console.log("Cleared counter!");
  sessionStorage.setItem("counter", 0);
  console.log("Counter: " + sessionStorage.getItem("counter"));
}

if (counter === 1) {
  alert("Welcome to My website!");
}