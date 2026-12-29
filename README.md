# Personal Portfolio Website

A personal portfolio website built with **HTML, CSS, and Vanilla JavaScript** to showcase my profile, education, experience, technical skills, and projects.

This project is also part of my hands-on learning journey in frontend development, where I build features and strengthen my JavaScript skills through practical implementation.

## Features

- **Dynamic content:** Personal information, education, experience, and skills are rendered using JavaScript data files.
- **Project showcase:** Displays projects with descriptions, technologies, and available project links.
- **Category filtering:** Filter projects by category, with Web Development and Data Science filter options.
- **Live project search:** Search projects by title or description.
- **Keyword highlighting:** Highlights matching text in project search results.
- **Project previews:** Displays project images when an image is provided.
- **Individual project detail pages:** Each project has a dedicated page displaying its overview, technologies, key features, learning details, and available external links.
- **Theme switching:** Switch between dark and light themes.
- **About section:** Expand or collapse additional information.
- **Contact section:** Displays available contact links and provides client-side form validation and feedback.
- **Responsive layout:** Uses CSS media queries to adapt the layout to smaller screens.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES Modules)
- Git and GitHub

## Project Structure

```text
portfolio/
│
├── index.html
├── style.css
├── script.js
├── project.html
├── project-detail.js
│
├── data/
│   ├── projects.js
│   ├── personal.js
│   ├── education.js
│   ├── experience.js
│   └── skills.js
│
└── assests/
    └── images/
        └── portfolio.png
```

The `data` folder keeps website content separate from the page structure and presentation. This makes it easier to update information without rewriting the rendering logic.

## Run Locally

1. Clone this repository:

   ```bash
   git clone https://github.com/mohit89s/portfolio.git
   ```

2. Open the project folder.

3. Open `index.html` in a browser. If your browser restricts JavaScript modules when opening files directly, run the folder using a local development server.

## Planned Improvements

- Centralize the website's colours using CSS variables.
- Refactor and organize the CSS.
- Improve responsive layouts.
- Review visual consistency across sections.
- Perform comprehensive final testing.

## Development Approach

This portfolio is being developed incrementally using a learn-while-coding approach. Features are implemented, tested, and then committed to GitHub as they are completed.

## Author

**Mohit**

- GitHub: [mohit89s](https://github.com/mohit89s)
