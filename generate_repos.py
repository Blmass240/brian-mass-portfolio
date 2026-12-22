
"""
BRIAN MASS PORTFOLIO
GitHub Repository Integration

Retrieves public repositories from GitHub
and generates JSON data for the portfolio.
"""

import json
import urllib.request
import urllib.error

from pathlib import Path
from datetime import datetime, timezone


# ======================================
# GITHUB CONFIGURATION
# ======================================

GITHUB_USERNAME = "Blmass240"

API_URL = (
    f"https://api.github.com/users/"
    f"{GITHUB_USERNAME}/repos"
)

OUTPUT_FILE = Path("data/repos.json")


# ======================================
# RETRIEVE GITHUB REPOSITORIES
# ======================================

def get_repositories():

    repositories = []

    page = 1

    print("\nConnecting to GitHub API...")

    while True:

        url = (
            f"{API_URL}"
            f"?per_page=100"
            f"&page={page}"
            f"&sort=updated"
        )

        request = urllib.request.Request(

            url,

            headers={
                "Accept": "application/vnd.github+json",
                "User-Agent": "Brian-Mass-Portfolio"
            }

        )

        try:

            with urllib.request.urlopen(
                request,
                timeout=20
            ) as response:

                data = json.loads(
                    response.read().decode("utf-8")
                )

        except urllib.error.HTTPError as error:

            print(f"GitHub API error: {error.code}")

            return None

        except urllib.error.URLError as error:

            print(f"Connection error: {error.reason}")

            return None

        except TimeoutError:

            print("GitHub request timed out.")

            return None

        if not data:

            break

        repositories.extend(data)

        print(
            f"Page {page}: "
            f"{len(data)} repositories retrieved"
        )

        if len(data) < 100:

            break

        page += 1

    return repositories


# ======================================
# PROCESS REPOSITORY DATA
# ======================================

def process_repositories(repositories):

    projects = []

    for repo in repositories:

        project = {

            "name": repo["name"],

            "description": (
                repo["description"]
                or "Project description coming soon."
            ),

            "language": (
                repo["language"]
                or "Not specified"
            ),

            "stars": repo["stargazers_count"],

            "forks": repo["forks_count"],

            "url": repo["html_url"],

            "homepage": repo["homepage"],

            "updated": repo["updated_at"],

            "fork": repo["fork"],

            "archived": repo["archived"]

        }

        projects.append(project)

    return projects


# ======================================
# SAVE REPOSITORY DATA
# ======================================

def save_repositories(projects):

    OUTPUT_FILE.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    with OUTPUT_FILE.open(
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            projects,
            file,
            indent=4
        )

    print("\nRepository information saved!")

    print(f"Total repositories: {len(projects)}")

    print(f"Output file: {OUTPUT_FILE}")


# ======================================
# MAIN PROGRAM
# ======================================

def main():

    print("=" * 45)

    print("BRIAN MASS GITHUB PORTFOLIO")

    print("=" * 45)

    repositories = get_repositories()

    if repositories is None:

        print("Unable to retrieve repositories.")

        return

    projects = process_repositories(repositories)

    save_repositories(projects)

    print("\nPortfolio data generated successfully!")

    print(
        "Generated:",
        datetime.now(timezone.utc).isoformat()
    )


if __name__ == "__main__":

    main()
