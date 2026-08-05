document.addEventListener("DOMContentLoaded", () => {
  const serviceTriggers = document.querySelectorAll(
    ".service-trigger, .btn-show-all",
  );
  const workCards = document.querySelectorAll(".work-card");

  serviceTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      // Quitar clase active de los botones de la lista principal
      document
        .querySelectorAll(".service-trigger")
        .forEach((btn) => btn.classList.remove("active"));

      if (trigger.classList.contains("service-trigger")) {
        trigger.classList.add("active");
      }

      const filterValue = trigger.getAttribute("data-filter");

      // Filtrar los trabajos
      workCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");

        if (filterValue === "todos" || cardCategory === filterValue) {
          card.classList.remove("hide");
        } else {
          card.classList.add("hide");
        }
      });

      // Opcional: Desplazar suavemente hacia abajo para mostrar los resultados
      if (filterValue !== "todos") {
        document
          .getElementById("trabajos")
          .scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
