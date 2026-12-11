
let count = 1;
const totalCircles = 5;

// Get elements
const prevBtn = document.getElementById("previous");
const nextBtn = document.getElementById("next");
const tracker = document.getElementById("tracker");

// Button event listeners
prevBtn.addEventListener("click", () => {
    if (count > 1) {
        count--;
        updateUI();
    }
});

nextBtn.addEventListener("click", () => {
    if (count < totalCircles) {
        count++;
        updateUI();
    }
});

// Update UI
function updateUI() {

    // Update button states
    prevBtn.disabled = count === 1;
    nextBtn.disabled = count === totalCircles;

    // Update progress tracker
    const progressPercentage =
        ((count - 1) / (totalCircles - 1)) * 100;

    tracker.style.width = `${progressPercentage}%`;

    // Update circles
    for (let i = 1; i <= totalCircles; i++) {

        const circle = document.getElementById(`circle-${i}`);

        if (i <= count) {
            circle.classList.add("active");
        } else {
            circle.classList.remove("active");
        }
    }
}

// Initial UI update
updateUI();
