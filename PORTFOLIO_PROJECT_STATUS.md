# Project Development Progress

This document records the development journey of this personal portfolio website, from its initial setup to its current implementation.

Each lesson represents a stage of practical development, combining concepts learned with the features implemented along the way. The project is built incrementally using **HTML, CSS, and Vanilla JavaScript**, with an emphasis on understanding the concepts behind each implementation.

---

## Lesson 1 – Project Setup and HTML Foundations

**Concepts Learned**

- Understanding the basic structure of an HTML document.
- Using semantic HTML elements to organize webpage content.
- Understanding the role of HTML in defining a website's structure.

**Features Implemented**

- Established the initial portfolio website structure.
- Created the main HTML page.
- Organized the initial sections of the portfolio.

**Implementation Details**

- Set up the foundational HTML, CSS, and JavaScript files.
- Created the initial project directory structure.

**Status:** Implementation completed.

---

## Lesson 2 – CSS Fundamentals and Website Styling

**Concepts Learned**

- Understanding how CSS controls the appearance of a webpage.
- Working with selectors, properties, and values.
- Applying spacing, typography, colours, and layout styles.

**Features Implemented**

- Established the initial visual design of the portfolio.
- Applied styling to the main website sections and elements.

**Implementation Details**

- Created and connected the main stylesheet.
- Applied CSS to improve the presentation and consistency of the website.

**Status:** Implementation completed.

---

## Lesson 3 – JavaScript Fundamentals and DOM Manipulation

**Concepts Learned**

- Understanding JavaScript variables, functions, and basic programming logic.
- Working with the Document Object Model (DOM).
- Selecting and modifying HTML elements using JavaScript.

**Features Implemented**

- Introduced JavaScript-driven behaviour into the portfolio.
- Established the foundation for dynamically displaying website content.

**Implementation Details**

- Connected JavaScript to the HTML document.
- Used DOM manipulation to interact with webpage elements.

**Status:** Implementation completed.

---

## Lesson 4 – JavaScript Modules and Data-Driven Development

**Concepts Learned**

- Understanding JavaScript modules and ES module imports and exports.
- Separating website content from presentation and application logic.
- Understanding the benefits of organizing code into separate files.

**Features Implemented**

- Introduced a data-driven structure for the portfolio.
- Separated content into dedicated JavaScript data files.

**Implementation Details**

- Organized website information inside the `data/` directory.
- Used JavaScript modules to make the data available to the main application.

**Status:** Implementation completed.

---

## Lesson 5 – Dynamic Personal Information

**Concepts Learned**

- Storing website content in JavaScript objects.
- Accessing object properties.
- Rendering dynamic content into HTML elements.

**Features Implemented**

- Implemented the personal information section using JavaScript data.

**Implementation Details**

- Separated personal information from the HTML structure.
- Used JavaScript to display the information dynamically.

**Status:** Implementation completed.

---

## Lesson 6 – Dynamic Education Section

**Concepts Learned**

- Working with structured data representing multiple records.
- Iterating over data to generate webpage content.
- Connecting data structures with HTML rendering.

**Features Implemented**

- Implemented the education section using JavaScript data.

**Implementation Details**

- Stored education information separately.
- Used JavaScript to generate the education content dynamically.

**Status:** Implementation completed.

---

## Lesson 7 – Dynamic Experience Section

**Concepts Learned**

- Representing professional experience using structured JavaScript data.
- Iterating through records to create repeated webpage elements.
- Maintaining separation between content and presentation.

**Features Implemented**

- Implemented the experience section using JavaScript data.

**Implementation Details**

- Stored experience information in a dedicated data file.
- Rendered the experience entries dynamically.

**Status:** Implementation completed.

---

## Lesson 8 – Dynamic Skills Section

**Concepts Learned**

- Organizing related information into reusable data structures.
- Using JavaScript to generate repeated interface elements.
- Understanding how data-driven rendering simplifies content updates.

**Features Implemented**

- Implemented the technical skills section using JavaScript data.

**Implementation Details**

- Stored skills separately from the HTML.
- Used JavaScript to display the skills dynamically.

**Status:** Implementation completed.

---

## Lesson 9 – Dynamic Project Showcase

**Concepts Learned**

- Working with arrays of project objects.
- Iterating over project data to generate project cards.
- Displaying structured information such as project titles, descriptions, and technologies.

**Features Implemented**

- Implemented the project showcase section.
- Added dynamically generated project cards.

**Implementation Details**

- Stored project information in `data/projects.js`.
- Used JavaScript to render project information on the webpage.

**Status:** Implementation completed.

---

## Lesson 10 – Reusable Functions and Conditional Rendering

**Concepts Learned**

- Creating reusable JavaScript functions.
- Understanding how reusable functions reduce code duplication.
- Using conditional logic to control what gets displayed.

**Features Implemented**

- Improved the project card rendering structure.
- Implemented reusable rendering logic.
- Added dynamic contact links.
- Added conditional GitHub and live-demo links for projects.

**Implementation Details**

- Created a reusable `createProjectCard()` function.
- Used project data to determine which links should appear.
- Implemented dynamic rendering for contact links and skills.

**Status:** Implementation completed.

---

## Lesson 11 – Light Theme Styling

**Concepts Learned**

- Understanding how CSS can support different visual themes.
- Applying theme-specific styles.
- Considering visual consistency across different sections.

**Features Implemented**

- Introduced light-theme styling alongside the existing dark appearance.

**Implementation Details**

- Added CSS rules for the light theme.
- Adjusted the appearance of website elements to support the alternate theme.

**Status:** Implementation completed.

---

## Lesson 12 – Interactive About Section

**Concepts Learned**

- Handling user interactions with JavaScript event listeners.
- Controlling element visibility dynamically.
- Updating interface text based on interaction state.

**Features Implemented**

- Added a Show More / Show Less interaction to the About section.

**Implementation Details**

- Implemented JavaScript logic to expand and collapse additional information.
- Updated the control text according to the current state.

**Status:** Implementation completed.

---

## Lesson 13 – Contact Form and Client-Side Validation

**Concepts Learned**

- Understanding HTML forms and form elements.
- Handling form submission events in JavaScript.
- Validating user input on the client side.
- Providing feedback based on validation results.

**Features Implemented**

- Implemented the contact form.
- Added client-side form validation.
- Added submission feedback and form reset behaviour.

**Implementation Details**

- Used JavaScript to validate form inputs.
- Displayed feedback after successful validation.
- Reset the form after the interaction.

**Implementation Note:** The form provides client-side validation and feedback. It does not currently send messages to a backend service.

**Status:** Implementation completed.

---

## Lesson 14 – Interactive Project Category Filtering

**Concepts Learned**

- Working with JavaScript array methods such as `filter()`, `find()`, and `map()`.
- Understanding how to filter data based on conditions.
- Connecting button interactions with dynamically rendered content.
- Managing the initial state of a filtered interface.

**Features Implemented**

- Added interactive project category filters.
- Implemented All, Web Development, and Data Science filter options.
- Fixed the initial-load issue where projects were not displayed until a filter was selected.

**Implementation Details**

- Used project category information to filter the project data.
- Dynamically updated the displayed project cards when a filter was selected.
- Ensured that the correct projects appear when the page first loads.

**Status:** Implementation completed and tested. Changes committed to GitHub.

---

## Lesson 15 – Live Project Search

**Concepts Learned**

- Handling input events in JavaScript.
- Searching through arrays of objects.
- Combining multiple filtering conditions.
- Managing interactions between independent interface controls.

**Features Implemented**

- Added live project search.
- Enabled visitors to search projects by title and description.
- Integrated search with the existing category filters.
- Added an appropriate message when no matching projects are found.

**Implementation Details**

- Implemented search logic that updates results as visitors type.
- Combined search results with the selected project category.
- Ensured that clearing the search restores the appropriate project results.
- Addressed category-button state behaviour during searches.

**Status:** Implementation completed and tested. Changes committed to GitHub.

---

## Lesson 16 – Search Keyword Highlighting

**Concepts Learned**

- Working with strings and matching text.
- Understanding how search terms can be identified within displayed content.
- Dynamically updating HTML content based on search results.

**Features Implemented**

- Added keyword highlighting to project search results.

**Implementation Details**

- Highlighted matching search terms in project titles and descriptions.
- Integrated highlighting with the existing live search functionality.
- Preserved the combined behaviour of category filtering and search.

**Status:** Implementation completed and tested. Changes committed to GitHub.

---

## Lesson 17 – Project Image Previews and Card Consistency

**Concepts Learned**

- Extending structured project data with optional properties.
- Rendering images dynamically using JavaScript.
- Understanding conditional rendering for optional content.
- Using CSS image properties to maintain consistent layouts.
- Managing card dimensions when content varies between items.

**Features Implemented**

- Added project image previews to project cards.
- Made image display dependent on the availability of an image path.
- Maintained consistent project card heights, including cards without images.

**Implementation Details**

- Created the `assets/images/` directory for project images.
- Added an optional `image` property to project entries in `data/projects.js`.
- Updated project card rendering to display images when available.
- Used CSS to maintain consistent image dimensions and cropping.
- Retained the equal-height card design so that cards without images do not create uneven layouts.

**Verification**

- Tested project image rendering.
- Checked compatibility with category filtering and live search.
- Checked behaviour in both dark and light themes.
- Verified that cards without images retain the intended layout.

**Status:** Implementation completed and tested. Changes committed to GitHub.

---

## Lesson 18 – Individual Project Detail Pages

**Concepts Learned**

- Understanding URL query parameters and how to retrieve them using `URLSearchParams`.
- Finding specific objects in an array using the `find()` method.
- Using conditional rendering to display content based on available data.
- Dynamically creating HTML elements using JavaScript and `document.createElement()`.
- Displaying project information dynamically using data from a JavaScript module.
- Handling invalid project IDs and missing project information.

**Features Implemented**

- Created a reusable project detail page for individual projects.
- Added a View Details link to each project card.
- Implemented dynamic project information rendering.
- Added conditional rendering for optional project sections and external links.
- Added handling for invalid project IDs.

**Implementation Details**

- Created `project.html` as a reusable template for all project detail pages.
- Created `project-detail.js` to handle URL parameters and dynamically render project information.
- Used `URLSearchParams` to retrieve the project ID from the URL.
- Used the `find()` method to identify the selected project in `data/projects.js`.
- Extended project data with overview, features, technologies, learning details, and screenshot information.
- Added conditional rendering so empty sections are hidden.
- Displayed GitHub Repository and Live Demo links only when corresponding URLs are available.
- Added styling for the project detail page while maintaining consistency with the existing portfolio design.

**Verification**

- Tested the detail pages for all four projects.
- Verified that project information displays correctly.
- Tested conditional rendering by temporarily removing technology information and checking that the section disappeared.
- Verified that optional sections and unavailable external links are handled correctly.
- Tested invalid project IDs and confirmed that the Project Not Found message appears.
- Verified that the main portfolio and project detail pages work correctly.

**Status:** Implementation completed and tested. Changes committed and pushed to GitHub in commit `421e3f8`.
