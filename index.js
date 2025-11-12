document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  const nextBtn = document.getElementById("next-btn");
  const prevBtn = document.getElementById("prev-btn");
  const slideCounter = document.getElementById("slide-counter");
  const totalSlides = slides.length;

  let currentSlide = 0;
  let currentStep = 0;

  // --- LÓGICA DE DIAPOSITIVAS ---

  function updateCardColors() {
    // Ajustar colores de las tarjetas (cards) para el modo actual
    const activeSlide = slides[currentSlide];
    if (!activeSlide) return;

    const cards = activeSlide.querySelectorAll(".light-card, .dark-card");
    const isDark = document.documentElement.classList.contains("dark");
    cards.forEach((card) => {
      if (isDark) {
        card.classList.remove("light-card");
        card.classList.add("dark-card");
      } else {
        card.classList.remove("dark-card");
        card.classList.add("light-card");
      }
    });
  }

  function showSlide(index) {
    // Ocultar diapositiva anterior
    const oldSlide = slides[currentSlide];
    if (oldSlide) {
      oldSlide.classList.remove("active");
    }

    // Mostrar nueva diapositiva
    const newSlide = slides[index];
    if (newSlide) {
      newSlide.classList.add("active");
      currentSlide = index;
      slideCounter.textContent = `${index + 1} / ${totalSlides}`;

      // Resetear pasos de la nueva diapositiva
      currentStep = 0;
      const steps = newSlide.querySelectorAll(".step");
      steps.forEach((step) => step.classList.remove("step-active"));

      // Activar el primer paso si existe
      const firstStep = newSlide.querySelector('.step[data-step="1"]');
      if (firstStep) {
        firstStep.classList.add("step-active");
        currentStep = 1;
      } else {
        // Si no hay pasos, marcamos como completado
        currentStep = steps.length;
      }

      updateCardColors();
    }
  }

  function nextStepOrSlide() {
    const activeSlide = slides[currentSlide];
    const steps = activeSlide.querySelectorAll(".step");

    // Contar cuántos pasos únicos hay (basado en data-step)
    const uniqueSteps = new Set([...steps].map((s) => s.dataset.step)).size;

    if (currentStep < uniqueSteps) {
      currentStep++;
      // Activar todos los elementos con este número de paso
      activeSlide
        .querySelectorAll(`.step[data-step="${currentStep}"]`)
        .forEach((stepEl) => {
          stepEl.classList.add("step-active");
        });
    } else if (currentSlide < totalSlides - 1) {
      // Si todos los pasos están mostrados, ir a la siguiente diapositiva
      showSlide(currentSlide + 1);
    }
  }

  function prevSlide() {
    if (currentSlide > 0) {
      showSlide(currentSlide - 1);
    }
  }

  // --- Listeners de Eventos de Diapositivas ---
  nextBtn.addEventListener("click", nextStepOrSlide);
  prevBtn.addEventListener("click", prevSlide);

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " ") {
      nextStepOrSlide();
    } else if (e.key === "ArrowLeft") {
      prevSlide();
    }
  });

  // --- LÓGICA DE LA DEMO (Diapositiva 12) ---
  const predictBtn = document.getElementById("predict-btn");
  const predictionContainer = document.getElementById("prediction-container");
  const predictionResult = document.getElementById("prediction-result");
  const genresEl = document.getElementById("demo-genres");
  const countriesEl = document.getElementById("demo-countries");

  if (predictBtn) {
    predictBtn.addEventListener("click", () => {
      let baseScore = 6.0;

      const selectedGenres = [
        ...genresEl.querySelectorAll("input:checked"),
      ].map((cb) => cb.value);
      const selectedCountries = [
        ...countriesEl.querySelectorAll("input:checked"),
      ].map((cb) => cb.value);

      // Lógica de simulación simple (basada en supuestos)
      if (selectedGenres.includes("Documentary")) baseScore += 1.5;
      if (selectedGenres.includes("Drama")) baseScore += 0.8;
      if (selectedGenres.includes("Animation")) baseScore += 0.7;
      if (selectedGenres.includes("Thriller")) baseScore += 0.3;
      if (selectedGenres.includes("Action")) baseScore -= 0.2;
      if (selectedGenres.includes("Comedy")) baseScore += 0.1;

      if (selectedCountries.includes("USA")) baseScore += 0.1;
      if (selectedCountries.includes("Japan")) baseScore += 0.3;
      if (selectedCountries.includes("Spain")) baseScore += 0.2;
      if (selectedCountries.includes("India")) baseScore -= 0.1;

      // Sinergia (ejemplo)
      if (
        selectedGenres.includes("Animation") &&
        selectedCountries.includes("Japan")
      )
        baseScore += 0.5;
      if (
        selectedGenres.includes("Action") &&
        selectedCountries.includes("India")
      )
        baseScore += 0.4;

      // Limitar el score
      if (baseScore > 9.2) baseScore = 9.2;
      if (baseScore < 4.5) baseScore = 4.5;

      // Mostrar resultado
      predictionResult.textContent = baseScore.toFixed(1);
      predictionContainer.classList.remove("hidden");
    });
  }

  // --- LÓGICA DE MODO OSCURO/CLARO ---
  const themeToggle = document.getElementById("theme-toggle");
  const themeIconMoon = document.getElementById("theme-icon-moon");
  const themeIconSun = document.getElementById("theme-icon-sun");
  const docElement = document.documentElement; // El <html> tag

  function updateThemeIcons(isDark) {
    if (isDark) {
      themeIconMoon.classList.add("hidden");
      themeIconSun.classList.remove("hidden");
    } else {
      themeIconMoon.classList.remove("hidden");
      themeIconSun.classList.add("hidden");
    }
  }

  function toggleTheme() {
    const isDark = docElement.classList.contains("dark");
    const newIsDark = !isDark;

    if (newIsDark) {
      docElement.classList.add("dark");
    } else {
      docElement.classList.remove("dark");
    }

    updateThemeIcons(newIsDark);
    localStorage.setItem("theme", newIsDark ? "dark" : "light");
    showSlide(currentSlide); // Refrescar la slide para actualizar colores de cards
  }

  // Listener para el botón
  themeToggle.addEventListener("click", toggleTheme);

  // Cargar tema al iniciar
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  let initialIsDark = false;

  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    initialIsDark = true;
  }

  if (initialIsDark) {
    docElement.classList.add("dark");
  }

  updateThemeIcons(initialIsDark);

  // Iniciar en la primera diapositiva
  showSlide(0);
});
