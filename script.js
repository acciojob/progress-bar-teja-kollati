let count = 0;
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
          circle.textContent = i + 1;

          circle.style.height = "60px";
          circle.style.width = "60px";
          circle.style.border = "3px solid #e0e0e0";
          circle.style.backgroundColor = "white";
          circle.style.borderRadius = "50%";
          circle.style.display = "flex";
          circle.style.justifyContent = "center";
          circle.style.alignItems = "center";
          circle.style.fontWeight = "bold";
          circle.style.fontFamily = "sans-serif";
          circle.style.zIndex = "1";

          // Smooth transition for circle border and color
          circle.style.transition = "all 0.4s ease";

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

        // Smooth transition for the bar width
        tracker.style.transition = "width 0.4s ease";

        parent.appendChild(tracker);
      }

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

        parent.appendChild(button);

        if (value === "Previous") {
          button.disabled = true;
          button.style.opacity = "0.5";
          button.style.cursor = "not-allowed";
        }

        button.addEventListener("click", () => {
          if (value === "Previous" && count > 0) {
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

        // 1. Update button disabled state & visual opacity
        prevBtn.disabled = count === 0;
        prevBtn.style.opacity = count === 0 ? "0.5" : "1";
        prevBtn.style.cursor = count === 0 ? "not-allowed" : "pointer";

        nextBtn.disabled = count === totalCircles;
        nextBtn.style.opacity = count === totalCircles ? "0.5" : "1";
        nextBtn.style.cursor =
          count === totalCircles ? "not-allowed" : "pointer";

        // 2. Update tracker bar width smoothly
        // 0 steps = 0%, 1 step = 0% (first circle), 2 = 25%, 3 = 50%, 4 = 75%, 5 = 100%
        const progressPercentage =
          count <= 1 ? 0 : ((count - 1) / (totalCircles - 1)) * 100;
        tracker.style.width = `${progressPercentage}%`;

        // 3. Highlight active circles up to current count
        for (let i = 1; i <= totalCircles; i++) {
          const circle = document.getElementById(`circle-${i}`);
          if (i <= count) {
            circle.style.borderColor = "green";
            circle.style.backgroundColor = "#e8f5e9";
            circle.style.color = "green";
          } else {
            circle.style.borderColor = "#e0e0e0";
            circle.style.backgroundColor = "white";
            circle.style.color = "black";
          }
        }
      }