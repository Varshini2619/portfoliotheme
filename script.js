   const professions = ["Web Developer", "UI/UX Designer"];
    let index = 0;

    function rotateProfession() {
      const professionEl = document.getElementById("profession");
      professionEl.textContent = professions[index];
      index = (index + 1) % professions.length;
    }

    setInterval(rotateProfession, 2000);
    rotateProfession();

    const themeToggle = document.getElementById("themeToggle");
    const toggleIcon = document.getElementById("toggleIcon");

    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");

      if (document.body.classList.contains("dark")) {
        toggleIcon.classList.remove("fa-moon");
        toggleIcon.classList.add("fa-sun");
      } else {
        toggleIcon.classList.remove("fa-sun");
        toggleIcon.classList.add("fa-moon");
      }

      localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
    });

    window.onload = () => {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme === "dark") {
        document.body.classList.add("dark");
        toggleIcon.classList.remove("fa-moon");
        toggleIcon.classList.add("fa-sun");
      }
    };