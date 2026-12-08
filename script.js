let count = 1;
const totalCircles = 5;

const body = document.body;
body.style.height = "100vh";
body.style.width = "100vw";
body.style.padding = 0;
body.style.margin = 0;
body.style.display = "flex";
body.style.justifyContent = "center";
body.style.alignItems = "center";
body.style.flexDirection = "column";

createContainer();
createButtonDiv();
updateUI(); // Apply initial active state immediately on load

function createContainer() {
const container = document.createElement("div");

container.style.height = "200px";
container.style.width = "500px";
container.style.display = "flex";
container.style.justifyContent = "space-between";
container.style.alignItems = "center";
container.style.position = "relative";

body.appendChild(container);

createProgressBar(container);
createTracker(container);
createCircles(container);
}

// division with buttons
function createButtonDiv() {
const division = document.createElement("div");

createButton(division, "Previous");
createButton(division, "Next");

body.appendChild(division);
}

// creating circles
function createCircles(container) {
for (let i = 0; i < totalCircles; i++) {
  const circle = document.createElement("div");
  circle.id = `circle-${i + 1}`;
  circle.classList.add("circle");
  circle.textContent = i + 1;

  // Assign 'active' class immediately to circle-1
  if (i === 0) {
	circle.classList.add("active");
  }

  container.appendChild(circle);
}
}

// creating background progress bar line
function createProgressBar(parent) {
const pb = document.createElement("div");
pb.id = "progress";

pb.style.width = "100%";
pb.style.height = "6px";
pb.style.backgroundColor = "#e0e0e0";
pb.style.position = "absolute";
pb.style.top = "50%";
pb.style.transform = "translateY(-50%)";
pb.style.zIndex = "0";

parent.appendChild(pb);
}

// creating active green tracker line
function createTracker(parent) {
const tracker = document.createElement("div");
tracker.id = "tracker";

tracker.style.width = "0%";
tracker.style.height = "6px";
tracker.style.backgroundColor = "green";
tracker.style.position = "absolute";
tracker.style.top = "50%";
tracker.style.transform = "translateY(-50%)";
tracker.style.zIndex = "0";
tracker.style.transition = "width 0.4s ease";

parent.appendChild(tracker);
}

// creating Buttons
      // creating Buttons
      function createButton(parent, value) {
        const button = document.createElement("button");

        button.textContent = value;
        button.id = value.toLowerCase();

        // styles for button
        button.style.margin = "20px 30px";
        button.style.padding = "10px 25px";
        button.style.border = "none";
        button.style.backgroundColor = "green";
        button.style.color = "white";
        button.style.borderRadius = "8px";
        button.style.cursor = "pointer";
        button.style.fontSize = "16px";
        button.style.transition = "opacity 0.3s ease";

        // Disable 'Previous' BEFORE appending it to the DOM
        if (value === "Previous") {
          button.disabled = true;
          button.setAttribute("disabled", "");
          button.style.opacity = "0.5";
          button.style.cursor = "not-allowed";
        }

        parent.appendChild(button);

        button.addEventListener("click", () => {
          if (value === "Previous" && count > 1) {
            count--;
          }
          if (value === "Next" && count < totalCircles) {
            count++;
          }

          updateUI();
        });
      }

function updateUI() {
const prevBtn = document.getElementById("previous");
const nextBtn = document.getElementById("next");
const tracker = document.getElementById("tracker");

// 1. Update button disabled state (Previous disabled at count === 1)
prevBtn.disabled = count === 1;
prevBtn.style.opacity = count === 1 ? "0.5" : "1";
prevBtn.style.cursor = count === 1 ? "not-allowed" : "pointer";

nextBtn.disabled = count === totalCircles;
nextBtn.style.opacity = count === totalCircles ? "0.5" : "1";
nextBtn.style.cursor =
  count === totalCircles ? "not-allowed" : "pointer";

// 2. Update tracker bar width smoothly
const progressPercentage = ((count - 1) / (totalCircles - 1)) * 100;
tracker.style.width = `${progressPercentage}%`;

// 3. Toggle 'active' class and styles on circles
for (let i = 1; i <= totalCircles; i++) {
  const circle = document.getElementById(`circle-${i}`);
  if (i <= count) {
	circle.classList.add("active");
	circle.style.borderColor = "green";
	circle.style.backgroundColor = "#e8f5e9";
	circle.style.color = "green";
  } else {
	circle.classList.remove("active");
	circle.style.borderColor = "#e0e0e0";
	circle.style.backgroundColor = "white";
	circle.style.color = "black";
  }
}
}