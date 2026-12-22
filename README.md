# Brian Mass | Full-Stack Developer Portfolio

## Project Overview

This project is a professional software development portfolio designed to showcase my technical abilities, academic projects, professional experience, education, and software engineering knowledge.

The portfolio combines frontend web development, Python programming, REST API integration, structured data processing, and cloud-based static website hosting.

Rather than manually maintaining every project displayed on my website, I implemented a Python-based data generation process that retrieves repository information from GitHub and provides structured JSON data to the frontend.

### Live Website

**Professional Portfolio:**  
https://blmass240.github.io/brian-mass-portfolio/

**GitHub Profile:**  
https://github.com/Blmass240

---

## Project Objectives

- Develop a professional and responsive portfolio website.
- Demonstrate frontend development and Python programming skills.
- Integrate the GitHub REST API.
- Automate repository data collection.
- Implement dynamic project rendering.
- Provide interactive programming language filters.
- Demonstrate separation of concerns and maintainable software architecture.
- Deploy a publicly accessible website using GitHub Pages.
- Provide employers with access to my software engineering projects and professional qualifications.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and semantic content |
| CSS3 | Responsive layouts, styling, and visual design |
| JavaScript | Interactive functionality and dynamic content |
| Python 3 | API integration and data processing |
| JSON | Structured repository data storage |
| GitHub REST API | Repository information retrieval |
| Fetch API | Asynchronous frontend data retrieval |
| Git | Source control and version management |
| GitHub Pages | Static website hosting and deployment |
| PowerShell | Development environment and command-line operations |
| Visual Studio Code | Source code development and editing |

---

## System Architecture

The portfolio follows a modular architecture that separates presentation, application logic, data processing, and deployment.

```text
GitHub REST API
       |
       v
generate_repos.py
       |
       v
data/repos.json
       |
       v
JavaScript Fetch API
       |
       v
Dynamic Project Rendering
       |
       v
HTML5 + CSS3 User Interface
       |
       v
GitHub Pages Deployment
```

### Architecture Components

**Presentation Layer**

HTML and CSS provide the website structure, navigation, professional information, project galleries, and responsive visual components.

**Application Logic Layer**

JavaScript retrieves repository data, processes user interactions, filters projects, and generates dynamic HTML elements.

**Data Processing Layer**

Python communicates with the GitHub REST API, processes repository metadata, and generates a structured JSON file.

**Deployment Layer**

GitHub Pages hosts the frontend application and associated static resources.

This architecture allows the website to operate without requiring a continuously running backend server or database.

---

## Project Directory Structure

```text
brian-mass-portfolio/
|
|-- index.html
|-- style.css
|-- script.js
|-- generate_repos.py
|-- README.md
|
|-- data/
|   |-- repos.json
|
|-- assets/
    |-- images/
    |   |-- projects/
    |       |-- CS300.png
    |       |-- CS-330.png
    |       |-- CS-465.png
    |       |-- cs210.png
    |
    |-- resume/
        |-- Brian-Mass-Resume.pdf
```

Each file has a defined responsibility, improving readability, maintainability, and future scalability.

---

## Source Code Breakdown

### 1. index.html — Website Structure

The HTML file serves as the primary entry point for the portfolio.

It defines the professional content and provides the containers used by JavaScript to display repository information.

Major components include:

- Navigation bar
- Professional introduction
- About Me section
- Education
- Professional experience
- Technical skills dashboard
- Certifications
- Featured software engineering projects
- GitHub repository gallery
- Professional résumé
- Contact information
- Footer

Semantic HTML elements organize the content and provide a logical document structure.

The website also includes metadata and viewport configuration to support browser compatibility and responsive layouts.

**Technical concepts demonstrated:**

- Semantic HTML
- Document structure
- Internal navigation
- External resource