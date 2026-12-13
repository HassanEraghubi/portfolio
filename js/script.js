// Project data – each object becomes one card
const projects = [
  {
    title: "FX Compare",
    year: 4,
    type: "Final year project",
    description: "Compares the real cost of foreign-currency card payments across 10 Irish card products against Visa, Mastercard and ECB rates. Supervised by Bank of America.",
    tech: ["Python", "FastAPI", "Playwright", "pytest", "GitHub Actions", "Azure"],
    link: "https://fxcompare.ie"
  },
  {
    title: "TV Finder",
    year: 4,
    type: "Coursework",
    description: "Single-page Blazor app using the TVMaze API for show search, today's schedule, cast and episode lists, with sorting and genre filters.",
    tech: ["C#", ".NET", "Blazor WebAssembly", "REST API", "GitHub Actions"],
    link: "https://hassaneraghubi.github.io/SACA3API/"
  },
  {
    title: "Applegreen IT Business Challenge",
    year: 3,
    type: "Group of 4 · Industry challenge",
    description: "Designed a proactive monitoring model for Applegreen's 120+ sites, covering POS and inventory monitoring tools, automated alerts, escalation and scalability. Delivered as an innovation report and pitch to Applegreen's IT team.",
    tech: ["Research", "Monitoring", "AI / Automation", "Presentation"],
    link: ""
  },
  {
    title: "Vigilante HideOut",
    year: 2,
    type: "Group of 4",
    description: "Django e-commerce store with customer, user and superuser permissions, product search and voucher discounts, built with a branch-based Git workflow.",
    tech: ["Python", "Django", "SQL", "Git"],
    link: ""
  }
];

document.addEventListener("DOMContentLoaded", function () {
  const grid = document.getElementById("projectGrid");
  const count = document.getElementById("projectCount");
  const buttons = document.querySelectorAll("[data-year]");
  const searchBox = document.getElementById("projectSearch");
  const noProjects = document.getElementById("noProjects");
  const noProjectsTerm = document.getElementById("noProjectsTerm");
  const clearBtn = document.getElementById("clearFilters");

  let currentYear = "all";

  // Build the cards that match BOTH the year filter and the search
  function renderProjects() {
    // Forgiving format: ignore capitals and extra spaces
    const query = searchBox.value.trim().toLowerCase();

    const list = projects.filter(p => {
      const matchesYear = currentYear === "all" || p.year === Number(currentYear);
      const searchText = [p.title, p.type, p.description, ...p.tech].join(" ").toLowerCase();
      return matchesYear && searchText.includes(query);
    });

    grid.innerHTML = list.map(p => `
      <div class="col-md-6">
        <article class="card h-100 shadow-sm">
          <div class="card-body d-flex flex-column">
            <div class="d-flex flex-wrap justify-content-between gap-2 mb-2">
              <span class="badge text-bg-primary">Year ${p.year}</span>
              <span class="badge bg-body-secondary text-body border">${p.type}</span>
            </div>
            <h3 class="h5 card-title">${p.title}</h3>
            <p class="card-text">${p.description}</p>
            <div class="d-flex flex-wrap gap-2 mb-3">
              ${p.tech.map(t => `<span class="badge rounded-pill text-bg-secondary">${t}</span>`).join("")}
            </div>
            ${p.link
              ? `<a class="btn btn-outline-primary mt-auto align-self-start" href="${p.link}" target="_blank" rel="noopener">View live site <i class="bi bi-box-arrow-up-right ms-1" aria-hidden="true"></i><span class="visually-hidden">: ${p.title} (opens in a new tab)</span></a>`
              : `<p class="text-body-secondary small mt-auto mb-0">No public link</p>`}
          </div>
        </article>
      </div>
    `).join("");

    count.textContent = `Showing ${list.length} of ${projects.length} projects`;

    // Empty state: only shown when nothing matches
    noProjects.classList.toggle("d-none", list.length > 0);
    noProjectsTerm.textContent = searchBox.value.trim();
  }

  // Change the year filter and update the button styles
  function setYear(year) {
    currentYear = year;
    buttons.forEach(b => {
      const active = b.dataset.year === year;
      b.classList.toggle("btn-primary", active);
      b.classList.toggle("btn-outline-primary", !active);
      b.setAttribute("aria-pressed", active);
    });
    renderProjects();
  }

  buttons.forEach(b => b.addEventListener("click", () => setYear(b.dataset.year)));
  searchBox.addEventListener("input", renderProjects);   // updates as you type

  // Reset button in the empty state
  clearBtn.addEventListener("click", function () {
    searchBox.value = "";
    setYear("all");
    searchBox.focus();
  });

  renderProjects(); // show everything on load

  // Keep the footer year current
  document.getElementById("year").textContent = new Date().getFullYear();

  // Dark mode toggle
  const themeBtn = document.getElementById("themeToggle");
  const themeIcon = themeBtn.querySelector("i");

  // Set the theme and make the button show what clicking it will do
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);
    const next = theme === "dark" ? "light" : "dark";
    themeIcon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    themeBtn.setAttribute("aria-label", `Switch to ${next} mode`);
    themeBtn.title = `Switch to ${next} mode`;
  }

  // Match the button to whatever the <head> script already picked
  applyTheme(document.documentElement.getAttribute("data-bs-theme"));

  themeBtn.addEventListener("click", function () {
    const current = document.documentElement.getAttribute("data-bs-theme");
    const newTheme = current === "dark" ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme); // remember it for next visit
  });

  // Close the mobile menu after tapping a link
  const navMenu = document.getElementById("mainNav");
  document.querySelectorAll("#mainNav .nav-link").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (!navMenu.classList.contains("show")) return; // desktop: normal jump

      event.preventDefault(); // wait until the menu has closed
      navMenu.addEventListener("hidden.bs.collapse", function () {
        document.querySelector(link.hash).scrollIntoView();
        history.pushState(null, "", link.hash); // keep the #section in the URL
      }, { once: true });

      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    });
  });


  // Contact form
  const form = document.getElementById("contactForm");
  const fields = form.querySelectorAll("input, select, textarea");
  const message = document.getElementById("message");
  const charCount = document.getElementById("charCount");
  const success = document.getElementById("formSuccess");
  const failure = document.getElementById("formError");
  const submitBtn = document.getElementById("submitBtn");

  // Show valid/invalid styling on one field
  function checkField(field) {
    const ok = field.checkValidity();
    field.classList.toggle("is-invalid", !ok);
    field.classList.toggle("is-valid", ok);
    return ok;
  }

  fields.forEach(function (field) {
    // Validate when the user leaves a field they've typed in (not while typing)
    field.addEventListener("blur", function () {
      if (field.value !== "") checkField(field);
    });
    // Once a field is marked invalid, clear the error as soon as it's fixed
    field.addEventListener("input", function () {
      if (field.classList.contains("is-invalid")) checkField(field);
    });
  });

  // Live character counter
  message.addEventListener("input", function () {
    charCount.textContent = `${message.value.length} / 500`;
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();          // stop the page reloading
    success.classList.add("d-none");
    failure.classList.add("d-none");

    // Check every field, remember the first bad one
    let firstInvalid = null;
    fields.forEach(function (field) {
      if (!checkField(field) && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      firstInvalid.focus();          // take the user straight to the problem
      return;
    }

    // Loading state: disable the button so it can't be double-clicked
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Sending...';

    const data = new FormData(form);
    const firstName = String(data.get("fullName")).trim().split(" ")[0];
    const subject = data.get("subject");

    // Send the message to Formspree, which emails it to me
    // (GitHub Pages has no server of its own)
    fetch(form.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }
    })
      .then(function (response) {
        if (!response.ok) throw new Error("Send failed");

        // Success state
        success.textContent = `Thanks, ${firstName}! Your message about "${subject}" has been sent. ` +
          `I'll reply within 2 working days.`;
        success.classList.remove("d-none");
        success.focus();

        form.reset();
        fields.forEach(f => f.classList.remove("is-valid", "is-invalid"));
        charCount.textContent = "0 / 500";
      })
      .catch(function () {
        // Error state: keep what they typed so they can try again
        failure.textContent = "Sorry, your message couldn't be sent. Please try again, " +
          "or email me directly at hassanhuss25@gmail.com.";
        failure.classList.remove("d-none");
        failure.focus();
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send message";
      });
  });

  // Copy email button in the modal
  const copyBtn = document.getElementById("copyEmail");
  copyBtn.addEventListener("click", function () {
    navigator.clipboard.writeText("hassanhuss25@gmail.com")
      .then(function () {
        copyBtn.textContent = "Copied!";
      })
      .catch(function () {
        copyBtn.textContent = "Couldn't copy";
      })
      .finally(function () {
        setTimeout(function () {
          copyBtn.innerHTML = '<i class="bi bi-clipboard me-1" aria-hidden="true"></i>Copy';
        }, 2000);
      });
  });
});