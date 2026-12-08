
# Google Developer Groups on Campus — Dhanalakshmi College of Engineering

<p align="center">
  <img src="public/logo-gdg.png" alt="GDG on Campus DCE Logo" width="140" />
</p>

<h3 align="center">Learn. Build. Connect. Grow.</h3>

<p align="center">
  Official website and content repository for <strong>GDG on Campus at Dhanalakshmi College of Engineering (DCE)</strong>, Chennai, India.
</p>

<p align="center">
  <a href="https://gdg-dce.github.io">Live Website</a> •
  <a href="https://gdg.community.dev/gdg-on-campus-dhanalakshmi-college-of-engineering-chennai-india/">Official Chapter Portal</a> •
  <a href="https://github.com/GDG-DCE">GitHub Organization</a> •
  <a href="https://forms.gle/iHTRwhh8grpBHbMH8">Feedback Box</a>
</p>

---

## About the Chapter

**Google Developer Groups on Campus — Dhanalakshmi College of Engineering (GDGoC DCE)** is a student-led developer community focused on hands-on learning, open-source engineering, and collaborative building with modern Google technologies.

This repository hosts the source code and Markdown content collections for our official chapter website — showcasing upcoming events, workshop archives, codelabs, student LinkedIn shoutouts, and our organizing team.

---

## Tech Stack & Architecture

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Astro](https://astro.build/) | Static site generation and routing |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | Responsive dark-mode UI and Google 4-color accents |
| **Content** | Markdown (`.md`) | Git-backed content management via `import.meta.glob` |
| **Graphics** | HTML5 Canvas & JavaScript | Custom aurora mesh, cursor physics and halftone brackets |
| **CI/CD** | GitHub Actions | Automated Astro builds via `.github/workflows/deploy.yml` |
| **Hosting** | GitHub Pages | Static website hosting at `https://gdg-dce.github.io` |

---

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automated GitHub Pages build & deployment
│
├── public/                     # Static assets served at root (/)
│   ├── logo-gdg.png            # Official GDGoC DCE chapter logo
│   ├── seminar.webp            # Domain card artwork
│   ├── project.webp
│   ├── workshop.webp
│   └── hackathon.webp
│
├── src/
│   ├── components/             # Reusable layout & interactive UI
│   │   ├── Navbar.astro
│   │   ├── Footer.astro
│   │   ├── AuroraBackground.astro
│   │   └── AuroraCursor.astro
│   │
│   ├── content/                # Markdown-driven site content
│   │   ├── blogs/              # Wall of Fame highlights, LinkedIn shoutouts & articles
│   │   ├── events/             # Upcoming & completed chapter events
│   │   ├── resources/          # Slide decks, session archives & codelabs
│   │   └── team/               # Faculty advisor & student core team profiles
│   │
│   ├── pages/                  # Astro routes (index, events, resources, blogs, contact, legal)
│   └── styles/                 # Global Tailwind & custom CSS
│
├── astro.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

---

## Content Management for Chapter Organizers

Routine website updates — adding events, uploading session resources, featuring student posts on the Wall of Fame, or updating team profiles — are managed entirely through **Markdown (`.md`) files** inside `src/content/`.

No Astro, HTML, or CSS edits are required for these routine content updates.

### Update Workflow

**1. Create a branch from `main`**

Alternatively, use **Add file → Create new file** directly on GitHub.

```bash
git checkout main
git pull origin main
git checkout -b content/your-update-name
```

**2. Add images to `public/`**

WebP is recommended for optimized image delivery.

Reference images using a leading slash:

```yaml
image: "/workshop.webp"
```

**3. Create or edit a Markdown file**

Add a `.md` file inside the relevant `src/content/` directory using the templates below.

**4. Commit, push, and open a Pull Request**

```bash
git add .
git commit -m "content: add workshop recap"
git push origin content/your-update-name
```

Open a Pull Request targeting the `main` branch.

**5. Merge & Auto-Deploy**

Once a maintainer merges the Pull Request into `main`, GitHub Actions automatically builds and deploys the updated website to GitHub Pages.

---

## Markdown Content Templates

### 1. Blogs & Wall of Fame

**Directory:** `src/content/blogs/<slug>.md`

Example: `src/content/blogs/workshop-recap.md`

```yaml
---
title: "Workshop Recap: Building with Vertex AI"
author: "Student Name"
role: "CSE • Batch of 2029"
category: "linkedin"
date: "2026-12-08"
featured: false
image: "/workshop.webp"
quote: "An incredible hands-on learning experience with GDGoC DCE! #GDGoCDCE"
description: "Key takeaways from our hands-on cloud and AI workshop."
postUrl: "https://www.linkedin.com/posts/your-post-url"
---
```

**Supported Categories:**

| `category` | Filter Tab & Display Style |
| :--- | :--- |
| `highlight` | **Event Highlights** — Google Blue (`#4285F4`) badge and Read More link |
| `linkedin` | **LinkedIn Shoutouts** — Google Green (`#0F9D58`) badge and View Post link |
| `article` | **Tech Articles** — Google Yellow (`#F4B400`) badge and Read More link |

**Featured Content:** Set `featured: true` to span a card across two columns in the Bento grid.

### 2. Team Members

**Directory:** `src/content/team/<slug>.md`

Example: `src/content/team/member-name.md`

```yaml
---
name: "Member Name"
role: "Tech Lead"
category: "student"
order: 2
accentColor: "#0F9D58"
image: "/team/member.webp"
bio: "Focused on full-stack development, cloud technologies, and open-source."
linkedin: "https://www.linkedin.com/in/username"
github: "https://github.com/username"
---
```

**Supported Categories:**

| `category` | Placement on Home Page |
| :--- | :--- |
| `faculty` | Centered Faculty Advisor spotlight card |
| `student` | 3-column Student Core Team grid, sorted ascending by `order` |

---

## Local Development

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher) and npm
- Git

### Commands

```bash
# Clone the repository
git clone https://github.com/GDG-DCE/gdg-dce.github.io.git
cd gdg-dce.github.io

# Install dependencies
npm install

# Start local development server
npm run dev

# Open http://localhost:4321

# Build production static output
npm run build
```

---

## CI/CD Deployment Pipeline

The website uses GitHub Actions to automate the build and deployment process.

```text
Organizer Branch
       |
       v
 Pull Request
       |
       v
 Review & Merge
       |
       v
  Main Branch
       |
       v
 GitHub Actions
       |
       v
  Astro Build
       |
       v
 GitHub Pages
       |
       v
 Live Website
```

### Deployment Configuration

| Setting | Value |
| :--- | :--- |
| **Hosting** | GitHub Pages |
| **Workflow File** | `.github/workflows/deploy.yml` |
| **Production Branch** | `main` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist/` |
| **Live URL** | [https://gdg-dce.github.io](https://gdg-dce.github.io) |

Deployment is triggered automatically when changes are pushed to the configured deployment branch and the workflow completes successfully.

---

## Contributing

Contributions from chapter organizers and authorized community members are welcome.

Whether you are publishing a technical article, updating an event, adding learning resources, or improving the website itself, every contribution helps strengthen our digital community presence.

### Contribution Guidelines

- Follow the existing project structure and naming conventions.
- Use descriptive filenames for Markdown content.
- Optimize images before adding them to the repository.
- Ensure all links and image paths are valid.
- Follow the existing Markdown content schemas.
- Test the production build before submitting code changes.
- Use meaningful commit messages and Pull Request descriptions.
- Coordinate with website maintainers before making major architectural or UI changes.

---

## Official Chapter Channels

Stay connected with GDG on Campus — Dhanalakshmi College of Engineering.

| Platform | Link / Handle |
| :--- | :--- |
| **Website** | [gdg-dce.github.io](https://gdg-dce.github.io) |
| **GDG Community Portal** | [GDG on Campus DCE](https://gdg.community.dev/gdg-on-campus-dhanalakshmi-college-of-engineering-chennai-india/) |
| **GitHub Organization** | [github.com/GDG-DCE](https://github.com/GDG-DCE) |
| **Instagram** | [@gdg_dce26](https://www.instagram.com/gdg_dce26) |
| **WhatsApp Community** | [Join Student Group](https://chat.whatsapp.com/JIckDDOIn1tEqUa07cDHY8) |
| **Official Email** | [gdg.dcechapter26@gmail.com](https://mail.google.com/mail/?view=cm&fs=1&to=gdg.dcechapter26%40gmail.com) |
| **Anonymous Feedback** | [Submit Feedback Form](https://forms.gle/iHTRwhh8grpBHbMH8) |

---

## Acknowledgements

Built and maintained by the student developer community of **Google Developer Groups on Campus — Dhanalakshmi College of Engineering**.

Special thanks to our faculty advisors, student organizers, speakers, mentors, and campus builders who make every session possible.

---

<p align="center">
  <strong>GDG on Campus — DCE</strong>
  <br />
  Learn. Build. Connect. Grow.
  <br /><br />
  <a href="https://gdg-dce.github.io">Visit Our Website</a>
</p>
