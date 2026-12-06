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

  // Build the cards for the chosen year
  function renderProjects(year) {
    const list = year === "all"
      ? projects
      : projects.filter(p => p.year === Number(year));

    grid.innerHTML = list.map(p => `
      <div class="col-md-6">
        <article class="card h-100 shadow-sm">
          <div class="card-body d-flex flex-column">
            <div class="d-flex flex-wrap justify-content-between gap-2 mb-2">
              <span class="badge text-bg-primary">Year ${p.year}</span>
              <span class="badge text-bg-light border">${p.type}</span>
            </div>
            <h3 class="h5 card-title">${p.title}</h3>
            <p class="card-text">${p.description}</p>
            <div class="d-flex flex-wrap gap-2 mb-3">
              ${p.tech.map(t => `<span class="badge rounded-pill text-bg-secondary">${t}</span>`).join("")}
            </div>
            ${p.link
              ? `<a class="btn btn-outline-primary mt-auto align-self-start" href="${p.link}" target="_blank" rel="noopener">View live site</a>`
              : `<p class="text-secondary small mt-auto mb-0">No public link</p>`}
          </div>
        </article>
      </div>
    `).join("");

    count.textContent = `Showing ${list.length} of ${projects.length} projects`;
  }

  // Filter buttons
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      buttons.forEach(b => {
        b.classList.replace("btn-primary", "btn-outline-primary");
        b.setAttribute("aria-pressed", "false");
      });
      button.classList.replace("btn-outline-primary", "btn-primary");
      button.setAttribute("aria-pressed", "true");
      renderProjects(button.dataset.year);
    });
  });

  renderProjects("all"); // show everything on load
});