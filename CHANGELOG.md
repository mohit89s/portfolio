# Changelog

This file documents the major features, improvements, and fixes introduced during the development of the Personal Portfolio Website.

The entries are organized in reverse chronological order, with the most recent updates appearing first.

---

## [2026-12-29] – Individual Project Detail Pages

### Added

- **Reusable project detail page:** Created `project.html` as a common template for displaying individual project information.
- **View Details links:** Added links to project cards so visitors can open the corresponding detail page.
- **Dynamic project details:** Used URL query parameters and project data from `data/projects.js` to display the selected project's information.
- **Project information sections:** Added project overview, technologies used, key features, challenges and learning, and screenshots sections.
- **Conditional content rendering:** Optional sections are hidden when their corresponding project data is missing or empty.
- **Conditional external links:** GitHub Repository and Live Demo links are displayed only when URLs are available.
- **Invalid project handling:** Added a Project Not Found message for invalid project IDs.

### Improved

- Added styling for the individual project detail page to maintain consistency with the existing portfolio design.
- Kept the detail page reusable across all projects instead of creating separate HTML pages for each project.

---

## [2026-12-24] – Project Previews and Documentation

### Added

- **Project image previews:** Implemented dynamic image rendering in project cards using image paths stored in the project data.
- **Responsive project images:** Added image styling with consistent dimensions and `object-fit: cover` to maintain image proportions.
- **README documentation:** Added a project overview, feature list, technology stack, folder structure, local setup instructions, and development approach.

### Improved

- **Project card consistency:** Retained the equal-height card layout so cards remain visually consistent, including cards without images.
- **Image compatibility:** Verified that project images work with project search, category filtering, and both dark and light themes.

---

## [2026-12-19] – Live Project Search

### Added

- **Live search functionality:** Implemented project searching that updates results as visitors type.
- **Multiple search fields:** Search matches project titles and descriptions.
- **Keyword highlighting:** Matching keywords are highlighted in project titles and descriptions to make results easier to identify.
- **Empty results handling:** Added messages for searches that do not match any available projects.

### Improved

- **Combined filtering and searching:** Integrated live search with category filters so visitors can narrow down projects using both controls.
- **Search reset behaviour:** Clearing the search field restores the relevant project results.

### Fixed

- Resolved an issue where category filter buttons could remain stuck on the All selection while searching.

---

## [2026-12-09] – Project Category Filtering

### Added

- **Interactive category filters:** Added buttons to filter projects by All, Web Development, and Data Science.
- **Dynamic filtering:** Project cards are displayed according to their category values in the project data.
- **Data-driven categories:** Filtering uses project category information rather than manually hiding and showing individual cards.

### Fixed

- Ensured that projects appear when the page loads without requiring visitors to click a filter button first.

---

## [2026-11-24] – Contact Form

### Added

- **Contact form:** Created a contact form for visitors to enter their information and message.
- **Client-side validation:** Added validation to prevent submission when required fields are empty.
- **Success feedback:** Displayed a success message after successful form validation.
- **Form reset:** Cleared the form fields after successful validation.

### Improved

- Styled the contact form to match the overall portfolio design.

_Note: The form currently provides client-side validation and feedback; it does not send messages to a backend._

---

## [2026-11-23] – Interactive About Section

### Added

- **Show more / Show less functionality:** Added an interactive control to expand or collapse additional information in the About section.
- Improved the presentation of longer profile information by allowing visitors to control how much content is displayed.

---

## [2026-10-31] – Light Theme Styling

### Added

- Introduced basic light theme styling as an alternative to the dark theme.

---

## [2026-10-30] – Reusable Components and Dynamic Sections

### Added

- **Reusable project card function:** Created `createProjectCard()` to generate project cards dynamically and avoid repeating HTML creation logic.
- **Dynamic contact links:** Added contact links that are populated using JavaScript data.
- **Conditional project links:** Added GitHub repository and Live Demo links when corresponding project URLs are available.
- **Dynamic skills section:** Implemented skills rendering using JavaScript data.

### Improved

- Organized repeated project-card creation logic into a reusable function.
- Used conditional rendering to display optional links only when their data is available.

---

## [2026-10-28] – Experience Section

### Added

- Implemented a data-driven Experience section.
- Separated experience information from the main page structure.
- Added dynamic rendering of experience entries using JavaScript.

---

## [2026-10-27] – Education and Personal Information

### Added

- **Education section:** Implemented dynamic rendering of education details from a separate JavaScript data file.
- **Personal information module:** Separated personal details from the main page structure.
- Established a data-driven approach for managing portfolio content.

### Improved

- Made it easier to update personal and education information without modifying the main HTML structure.

---

## [2026-10-26] – Initial Project Setup

### Added

- Created the initial portfolio website structure.
- Established the HTML, CSS, and JavaScript files.
- Created the initial project structure documentation.
- Implemented data-driven project cards using JavaScript project data.
- Established the foundation for dynamically displaying portfolio projects.
