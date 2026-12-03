const projectsGrid = document.getElementById("projects-grid");

const fallbackProjects = [
    {
        name: "CrazeLauncher",
        type: "APPLICATION",
        status: "Development (Paused)",
        description: "A launcher designed to keep CrazeStudio projects organized and easy to access.",
        github: "https://github.com/CrazeStudio/CrazeLauncher"
    },
    {
        name: "UltraLowFire",
        type: "MINECRAFT RESOURCE PACK",
        status: "Active",
        description: "A lightweight fire texture pack that reduces visual obstruction for a cleaner gameplay experience.",
        image: "../assets/ultralowfire.png",
        link: "https://modrinth.com/project/WYu8BNGG"
    },
    {
        name: "CrazeKeyboard-V2",
        type: "APPLICATION",
        status: "Active",
        description: "A keyboard-focused project from CrazeStudio.",
        image:"../assets/crazelauncher.png",
        github: "https://github.com/CrazeStudio/CrazeKeyboard-V2"
    }
];

function statusClass(status) {
    return status.toLowerCase().replace(/[^a-z]+/g, "-");
}

function renderProject(project) {
    const destination = project.link || project.github;
    const linkLabel = project.github ? "View on GitHub" : "View Project";
    const image = project.image
        ? `<div class="project-card-image"><img src="${project.image}" alt="${project.name} icon"></div>`
        : `<div class="project-card-image project-card-placeholder" aria-hidden="true">${project.name.slice(0, 2)}</div>`;

    return `
        <article class="project-card">
            ${image}
            <div class="project-card-content">
                <span class="project-status status-${statusClass(project.status)}">${project.status}</span>
                <span class="project-type">${project.type}</span>
                <h3>${project.name}</h3>
                <p>${project.description}</p>
                ${destination ? `<a href="${destination}" target="_blank" rel="noopener noreferrer">${linkLabel}<span aria-hidden="true">→</span></a>` : ""}
            </div>
        </article>
    `;
}

async function loadProjects() {
    let projects = fallbackProjects;

    try {
        const response = await fetch("../projects.json");
        if (response.ok) {
            projects = await response.json();
        }
    } catch (error) {
        projects = fallbackProjects;
    }

    projectsGrid.innerHTML = projects.map(renderProject).join("");
}

loadProjects();
