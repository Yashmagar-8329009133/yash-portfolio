const GITHUB_USERNAME = "Yashmagar-8329009133";

const projectsContainer = document.getElementById(
    "github-projects-container"
);

const updateStatus = document.getElementById(
    "github-update-status"
);

async function loadGitHubProjects() {
    if (!projectsContainer) return;

    try {
        const response = await fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&direction=desc&per_page=100`
        );

        if (!response.ok) {
            throw new Error(
                response.status === 403
                    ? "GitHub API rate limit reached. Please try again later."
                    : "Unable to fetch GitHub repositories."
            );
        }

        const repositories = await response.json();

        const projects = repositories
            .filter(repo => !repo.fork && !repo.archived)
            .sort(
                (a, b) =>
                    new Date(b.pushed_at) - new Date(a.pushed_at)
            );

        projectsContainer.replaceChildren();

        if (projects.length === 0) {
            projectsContainer.textContent =
                "No public projects found yet.";
            return;
        }

        // Display the 9 most recently updated repositories.
        projects.slice(0, 9).forEach(repo => {
            const card = document.createElement("article");
            card.className = "github-project-card";

            const icon = document.createElement("div");
            icon.className = "github-project-icon";
            icon.innerHTML = '<i class="fa-brands fa-github"></i>';

            const title = document.createElement("h3");
            title.textContent = repo.name.replace(/[-_]/g, " ");

            const description = document.createElement("p");
            description.className = "github-project-description";
            description.textContent =
                repo.description || "No description added yet.";

            const details = document.createElement("div");
            details.className = "github-project-details";

            if (repo.language) {
                const language = document.createElement("span");
                language.className = "github-language";
                language.textContent = repo.language;
                details.appendChild(language);
            }

            const stars = document.createElement("span");
            stars.innerHTML = '<i class="fa-solid fa-star"></i> ';
            stars.appendChild(
                document.createTextNode(repo.stargazers_count)
            );

            const forks = document.createElement("span");
            forks.innerHTML = '<i class="fa-solid fa-code-fork"></i> ';
            forks.appendChild(
                document.createTextNode(repo.forks_count)
            );

            details.append(stars, forks);

            const updated = document.createElement("p");
            updated.className = "github-project-updated";
            updated.textContent =
                "Updated: " +
                new Date(repo.pushed_at).toLocaleDateString(
                    "en-IN",
                    {
                        day: "numeric",
                        month: "short",
                        year: "numeric"
                    }
                );

            const link = document.createElement("a");
            link.className = "github-project-link";
            link.href = repo.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "View Repository ";

            const arrow = document.createElement("i");
            arrow.className = "fa-solid fa-arrow-up-right-from-square";
            link.appendChild(arrow);

            card.append(
                icon,
                title,
                description,
                details,
                updated,
                link
            );

            projectsContainer.appendChild(card);
        });

        if (updateStatus) {
            updateStatus.textContent =
                `Showing ${Math.min(projects.length, 9)} of ${projects.length} public repositories.`;
        }

    } catch (error) {
        console.error("GitHub Projects Error:", error);

        projectsContainer.replaceChildren();

        const message = document.createElement("p");
        message.className = "github-error";
        message.textContent =
            "Unable to load projects right now. Please visit my GitHub profile.";

        projectsContainer.appendChild(message);

        if (updateStatus) {
            updateStatus.textContent = error.message;
        }
    }
}

document.addEventListener("DOMContentLoaded", loadGitHubProjects);