const projectsGrid = document.querySelector("#projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const currentYearEl = document.querySelector("#current-year");

if (currentYearEl) {
  currentYearEl.textContent = new Date().getFullYear();
}

function createProjectCard(project) {
  const tagsHtml = project.tecnologias
    .map((tech) => `<li>${tech}</li>`)
    .join("");

  const demoLinkHtml = project.demoUrl
    ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer">Ver demo ↗</a>`
    : "";

  return `
    <article class="project-card">
      <span class="project-card__badge">${project.categoriaLabel}</span>
      <h3>${project.titulo}</h3>
      <p>${project.descricao}</p>
      <ul class="project-card__tags">${tagsHtml}</ul>
      <div class="project-card__links">
        <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">Código no GitHub ↗</a>
        ${demoLinkHtml}
      </div>
    </article>
  `;
}

function renderProjects(projectList) {
  if (projectList.length === 0) {
    projectsGrid.innerHTML = `
      <p class="projects-empty">
        Novos projetos desta categoria estão em desenvolvimento — em breve por aqui!
      </p>
    `;
    return;
  }

  projectsGrid.innerHTML = projectList.map(createProjectCard).join("");
}

function filterProjects(category) {
  if (category === "todos") {
    return projects;
  }

  return projects.filter((project) => project.categorias.includes(category));
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");

    const selectedCategory = button.dataset.filter;
    const filtered = filterProjects(selectedCategory);
    renderProjects(filtered);
  });
});

renderProjects(projects);
