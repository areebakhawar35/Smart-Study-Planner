const taskChecks = document.querySelectorAll(".task-check");

taskChecks.forEach(function (check) {

    check.addEventListener("click", function () {

        check.classList.toggle("completed");

        const task = check.parentElement;

        task.classList.toggle("task-completed");

    });

});
// =========================
// MOOD SELECTION
// =========================

const moodButtons = document.querySelectorAll(".mood-options button");

moodButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove selected class from all moods
        moodButtons.forEach(function (btn) {
            btn.classList.remove("selected");
        });

        // Add selected class to clicked mood
        button.classList.add("selected");

    });

});