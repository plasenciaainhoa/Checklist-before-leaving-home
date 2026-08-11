

const switches = document.querySelectorAll(".switch");

const progressText = document.getElementById("progress-text");

const progressFill = document.getElementById("progress-fill");

const successMessage = document.getElementById("success-message");

const resetButton = document.getElementById("reset-button");

const savedTasks =
    JSON.parse(localStorage.getItem("nfc-checklist")) || {};


// ------------------------------------
// RESTAURAR INTERRUPTORES
// ------------------------------------

switches.forEach((switchButton) => {

    const taskName =
        switchButton.dataset.task;

    if (savedTasks[taskName]) {

        switchButton.classList.add("active");

        switchButton
            .closest(".task")
            .classList.add("completed");
    }

});


// Actualizar progreso al abrir
updateProgress();

switches.forEach((switchButton) => {

    switchButton.addEventListener("click", () => {

        const taskName =
            switchButton.dataset.task;


        // Cambiar estado
        switchButton.classList.toggle("active");


        // Buscar la tarea completa
        const task =
            switchButton.closest(".task");


        // Comprobar si está activa
        const isActive =
            switchButton.classList.contains("active");


        // Cambiar apariencia de la tarea
        if (isActive) {

            task.classList.add("completed");

        } else {

            task.classList.remove("completed");

        }


        // Guardar estado
        savedTasks[taskName] = isActive;

        localStorage.setItem(
            "nfc-checklist",
            JSON.stringify(savedTasks)
        );


        // Actualizar progreso
        updateProgress();

    });

});

function updateProgress() {

    const total =
        switches.length;


    const completed =
        document.querySelectorAll(
            ".switch.active"
        ).length;


    // Texto
    progressText.textContent =
        `${completed} / ${total}`;


    // Porcentaje
    const percentage =
        (completed / total) * 100;


    progressFill.style.width =
        `${percentage}%`;


    // Mostrar mensaje final
    if (completed === total) {

        successMessage.classList.add("show");

    } else {

        successMessage.classList.remove("show");

    }

}

resetButton.addEventListener("click", () => {

    // Eliminar datos guardados
    localStorage.removeItem(
        "nfc-checklist"
    );


    // Apagar todos los interruptores
    switches.forEach((switchButton) => {

        switchButton.classList.remove(
            "active"
        );


        switchButton
            .closest(".task")
            .classList.remove(
                "completed"
            );

    });


    // Actualizar progreso
    updateProgress();

});
