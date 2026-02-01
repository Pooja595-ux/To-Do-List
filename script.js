function addTask() {
      const input = document.getElementById("taskInput");
      const text = input.value.trim();
      if (!text) return;

      const li = document.createElement("li");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.addEventListener("change", () => {
        li.classList.toggle("completed");
      });

      const span = document.createElement("span");
      span.textContent = text;

      li.appendChild(checkbox);
      li.appendChild(span);

      document.getElementById("taskList").appendChild(li);
      input.value = "";
    }

