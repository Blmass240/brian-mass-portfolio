


/*
=========================================
BRIAN MASS PORTFOLIO
GITHUB REPOSITORY INTEGRATION
=========================================

Technologies:
- JavaScript
- GitHub REST API (through Python-generated JSON)
- Fetch API
- JSON
- DOM Manipulation
- Array Filtering
- Dynamic Project Rendering
- Event Listeners
- Responsive Project Gallery
*/


// ======================================
// GLOBAL VARIABLES
// ======================================

let allRepositories = [];

let selectedLanguage = "All";


// ======================================
// FEATURED PROJECT CONFIGURATION
// ======================================

// These names must match your GitHub
// repository names.

const featuredRepositoryNames = [

    "CS300",

    "CS-330",

    "CS-465"

];


// ======================================
// PROJECT IMAGE CONFIGURATION
// ======================================

// Each repository has its own screenshot.
// Image paths are relative to index.html.

const projectImages = {

    "CS300": "assets/images/projects/CS300.png",

    "CS-330": "assets/images/projects/CS-330.png",

    "CS-465": "assets/images/projects/CS-465.png"

};


// ======================================
// FOOTER YEAR
// ======================================

const footerYear = document.getElementById("year");

if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

}


// ======================================
// CREATE PROJECT SCREENSHOTS
// ======================================

function addProjectImage(card, repo) {

    // Find the correct image for this repository.

    const imagePath = projectImages[repo.name];

    // Skip projects without configured images.

    if (!imagePath) {

        return;

    }

    // Create image element.

    const image = document.createElement("img");

    image.src = imagePath;

    image.alt = `${repo.name} project screenshot`;

    image.loading = "lazy";

    image.className = "project-image";

    // Handle missing images.

    image.onerror = function () {

        console.warn(
            `Image not found: ${imagePath}`
        );

        image.remove();

    };

    // Add image to project card.

    card.appendChild(image);

}


// ======================================
// LOAD GITHUB REPOSITORIES
// ======================================

async function loadRepositories() {

    const grid = document.getElementById(
        "portfolio-grid"
    );

    const count = document.getElementById(
        "repo-count"
    );

    try {

        if (count) {

            count.textContent = "Loading projects...";

        }

        // Retrieve Python-generated JSON data.

        const response = await fetch(
            "data/repos.json"
        );

        if (!response.ok) {

            throw new Error(
                "Unable to load repository JSON."
            );

        }

        // Convert JSON into JavaScript data.

        const repositories = await response.json();

        if (!Array.isArray(repositories)) {

            throw new Error(
                "Repository data must be an array."
            );

        }

        // Exclude forked repositories.

        allRepositories = repositories.filter(
            repo => repo.fork !== true
        );

        // Update repository counter.

        if (count) {

            count.textContent =
                `${allRepositories.length} Projects Found`;

        }

        // Generate featured projects.

        renderFeaturedProjects();

        // Generate programming language filters.

        createLanguageFilters();

        // Display all repositories.

        filterRepositories();

    }

    catch (error) {

        console.error(
            "Repository loading error:",
            error
        );

        if (count) {

            count.textContent =
                "Unable to load GitHub projects.";

        }

        if (grid) {

            grid.textContent =
                "Please check your repository JSON file.";

        }

        const featuredGrid = document.getElementById(
            "featured-grid"
        );

        if (featuredGrid) {

            featuredGrid.textContent =
                "Featured projects could not be loaded.";

        }

    }

}


// ======================================
// DISPLAY ALL PROJECT CARDS
// ======================================

function displayRepositories(repositories) {

    const grid = document.getElementById(
        "portfolio-grid"
    );

    if (!grid) {

        console.error(
            "Portfolio grid element was not found."
        );

        return;

    }

    // Clear existing project cards.

    grid.replaceChildren();

    // Handle empty search results.

    if (repositories.length === 0) {

        const message = document.createElement("p");

        message.textContent =
            "No matching projects found.";

        grid.appendChild(message);

        return;

    }

    // Generate individual project cards.

    repositories.forEach(repo => {

        const card = document.createElement(
            "article"
        );

        card.className = "project";


        // Project title.

        const title = document.createElement("h3");

        title.textContent = repo.name;

        // Project description.

        const description = document.createElement("p");

        description.textContent =
            repo.description ||
            "No description available.";

        // Programming language.

        const language = document.createElement(
            "span"
        );

        language.className = "repo-info";

        language.textContent =
            `Technology: ${repo.language || "Not specified"}`;

        // Repository statistics.

        const stats = document.createElement("p");

        stats.className = "repo-info";

        stats.textContent =
            `★ ${repo.stars || 0} Stars | Forks: ${repo.forks || 0}`;

        // GitHub repository link.

        const link = document.createElement("a");

        link.href = repo.url;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        link.textContent = "Explore Project →";

        // Assemble project card.

        card.append(

            title,

            description,

            language,

            stats,

            link

        );

        // Add project card to gallery.

        grid.appendChild(card);

    });

}


// ======================================
// FEATURED PROJECTS
// ======================================

function renderFeaturedProjects() {

    const featuredGrid = document.getElementById(
        "featured-grid"
    );

    if (!featuredGrid) {

        console.warn(
            "Featured project section was not found."
        );

        return;

    }

    // Clear existing featured cards.

    featuredGrid.replaceChildren();

    // Find featured repositories.

    const featuredRepositories =

        featuredRepositoryNames

            .map(name =>

                allRepositories.find(

                    repo =>

                        (repo.name || "").toLowerCase() ===
                        name.toLowerCase()

                )

            )

            .filter(repo => repo !== undefined);

    // Handle missing featured repositories.

    if (featuredRepositories.length === 0) {

        const message = document.createElement("p");

        message.textContent =
            "Featured projects will appear here.";

        featuredGrid.appendChild(message);

        return;

    }

    // Generate featured project cards.

    featuredRepositories.forEach(repo => {

        const card = document.createElement("article");

        card.className = "project featured-card";

        // Add project screenshot.

        addProjectImage(card, repo);

        // Project title.

        const title = document.createElement("h3");

        title.textContent = repo.name;

        // Project description.

        const description = document.createElement("p");

        description.textContent =

            repo.description ||

            "Repository description coming soon.";

        // Programming language.

        const technology = document.createElement("span");

        technology.className = "repo-info";

        technology.textContent =

            `Technology: ${repo.language || "Not specified"}`;

        // Project statistics.

        const stats = document.createElement("p");

        stats.className = "repo-info";

        stats.textContent =

            `★ ${repo.stars || 0} Stars | Forks: ${repo.forks || 0}`;

        // GitHub repository link.

        const link = document.createElement("a");

        link.href = repo.url;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        link.textContent = "View Featured Project →";

        // Assemble featured card.

        card.append(

            title,

            description,

            technology,

            stats,

            link

        );

        // Display featured card.

        featuredGrid.appendChild(card);

    });

}


// ======================================
// CREATE PROGRAMMING LANGUAGE FILTERS
// ======================================

function createLanguageFilters() {

    const container = document.getElementById(
        "language-filters"
    );

    if (!container) {

        console.error(
            "Language filter container was not found."
        );

        return;

    }

    // Remove existing filters.

    container.replaceChildren();

    // Identify unique programming languages.

    const languages = [

        ...new Set(

            allRepositories

                .map(repo => repo.language)

                .filter(language =>

                    language &&

                    language !== "Not specified"

                )

        )

    ].sort();

    // ==================================
    // ALL PROJECTS BUTTON
    // ==================================

    const allButton = document.createElement(
        "button"
    );

    allButton.textContent = "All Projects";

    allButton.className = "filter-btn active";

    allButton.addEventListener("click", () => {

        selectedLanguage = "All";

        updateFilterButtons();

        filterRepositories();

    });

    container.appendChild(allButton);

    // ==================================
    // INDIVIDUAL LANGUAGE BUTTONS
    // ==================================

    languages.forEach(language => {

        const button = document.createElement(
            "button"
        );

        button.textContent = language;

        button.className = "filter-btn";

        button.addEventListener("click", () => {

            selectedLanguage = language;

            updateFilterButtons();

            filterRepositories();

        });

        container.appendChild(button);

    });

}


// ======================================
// UPDATE ACTIVE FILTER BUTTON
// ======================================

function updateFilterButtons() {

    const buttons = document.querySelectorAll(
        ".filter-btn"
    );

    buttons.forEach(button => {

        const isActive =

            button.textContent === selectedLanguage ||

            (

                selectedLanguage === "All" &&

                button.textContent === "All Projects"

            );

        button.classList.toggle(
            "active",
            isActive
        );

    });

}


// ======================================
// SEARCH AND FILTER REPOSITORIES
// ======================================

function filterRepositories() {

    const searchInput = document.getElementById(
        "repo-search"
    );

    // Get search text.

    const searchTerm = searchInput

        ? searchInput.value.toLowerCase().trim()

        : "";

    // Filter repositories.

    const filtered = allRepositories.filter(repo => {

        // Search by repository name.

        const matchesName =

            (repo.name || "")

                .toLowerCase()

                .includes(searchTerm);

        // Search by project description.

        const matchesDescription =

            (repo.description || "")

                .toLowerCase()

                .includes(searchTerm);

        // Search by programming language.

        const matchesTechnology =

            (repo.language || "")

                .toLowerCase()

                .includes(searchTerm);

        // Combine search conditions.

        const matchesSearch =

            matchesName ||

            matchesDescription ||

            matchesTechnology;

        // Check selected programming language.

        const matchesLanguage =

            selectedLanguage === "All" ||

            repo.language === selectedLanguage;

        // Return matching repositories.

        return matchesSearch && matchesLanguage;

    });

    // Display matching repositories.

    displayRepositories(filtered);

}


// ======================================
// CONNECT SEARCH INPUT
// ======================================

// Automatically update results while typing.

const searchInput = document.getElementById(
    "repo-search"
);

if (searchInput) {

    searchInput.addEventListener(
        "input",
        filterRepositories
    );

}


// ======================================
// INITIALIZE PORTFOLIO
// ======================================

loadRepositories();
