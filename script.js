import projects from "./data/projects.js";
import personal from "./data/personal.js";
import education from "./data/education.js";
import experience from "./data/experience.js";
import skills from "./data/skills.js";

//personal details
document.getElementById("personal-name").textContent =
  `Hi, i'm ${personal.name}.`;

document.getElementById("personal-title").textContent = personal.title;

document.getElementById("personal-intro").textContent = personal.introduction;

//find the empty container in our HTML
const container = document.getElementById("projects-container");

/*
//card for every project
projects.forEach((project) => {
  const card = createProjectCard(project);
  container.appendChild(card);
});
*/

//reusable project rendering function
function displayProjects(projectList, searchText = "") {
  container.innerHTML = "";

  if (projectList.length === 0) {
    if (searchInput.value.trim() !== "" && selectedCategory !== "All") {
      container.textContent = "No projects match your search in this category";
    } else if (searchInput.value.trim() !== "") {
      container.textContent = "No projects match your search";
    } else {
      container.textContent = "No projects available in this category";
    }

    return;
  }
  projectList.forEach((project) => {
    // const card = createProjectCard(project);
    const card = createProjectCard(project, searchText);
    container.appendChild(card);
  });
}

//display all projects initially
displayProjects(projects);
// // displayProjects(webProjects);

// project filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

// project search
let selectedCategory = "All";

function updateDisplayedProjects() {
  const searchText = searchInput.value.toLowerCase().trim();

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === "All" || project.category === selectedCategory;

    const matchesSearch =
      project.title.toLowerCase().includes(searchText) ||
      project.description.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });
  // displayProjects(filteredProjects);
  displayProjects(filteredProjects, searchText);
}

//project search
const searchInput = document.getElementById("project-search");
// console.log(searchInput);

// searchInput.addEventListener("input", function () {
//   const searchText = searchInput.value.toLowerCase();

//   const searchedProjects = projects.filter((project) => {
//     return (
//       project.title.toLowerCase().includes(searchText) ||
//       project.description.toLowerCase().includes(searchText)
//     );
//   });

//   console.log("Searched projects are:", searchedProjects);
// });

searchInput.addEventListener("input", function () {
  updateDisplayedProjects();
});

// filterButtons.forEach((button) => {
//   button.addEventListener("click", function () {
//     filterButtons.forEach((filterButton) => {
//       filterButton.classList.remove("active");
//     });
//     button.classList.add("active");

//     const selectedCategory = button.dataset.category;

//     if (selectedCategory === "All") {
//       displayProjects(projects);
//     } else {
//       const filteredProjects = projects.filter((project) => {
//         return project.category === selectedCategory;
//       });
//       displayProjects(filteredProjects);
//     }
//   });
// });

filterButtons.forEach((button) => {
  button.addEventListener("click", function () {
    filterButtons.forEach((filterButton) => {
      filterButton.classList.remove("active");
    });

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    updateDisplayedProjects();
  });
});

const educationContainer = document.getElementById("education-container");

education.forEach((item) => {
  const card = document.createElement("article");
  card.className = "education-card";

  const degree = document.createElement("h3");
  degree.textContent = item.degree;

  const institution = document.createElement("p");
  institution.textContent = item.institution;

  const years = document.createElement("p");
  years.textContent = `${item.startYear} - ${item.endYear}`;

  const status = document.createElement("span");
  status.className = "education-status";
  status.textContent = item.status;

  card.append(degree, institution, years, status);
  educationContainer.appendChild(card);
});

const experienceContainer = document.getElementById("experience-container");

experience.forEach((job) => {
  const card = document.createElement("article");
  card.className = "experience-card";

  const role = document.createElement("h3");
  role.textContent = job.role;

  const company = document.createElement("p");
  company.textContent = job.company;

  const type = document.createElement("span");
  type.className = "experience-type";
  type.textContent = job.type;

  const dates = document.createElement("p");
  dates.textContent = `${job.startDate} - ${job.current ? "Present" : job.endDate}`;

  const description = document.createElement("p");
  description.textContent = job.description;

  card.append(role, company, type, dates, description);
  experienceContainer.appendChild(card);
});

const skillsContainer = document.getElementById("skills-container");

skills.forEach((group) => {
  const card = document.createElement("article");
  card.className = "skill-card";

  const heading = document.createElement("h3");
  heading.textContent = group.category;

  const skillList = document.createElement("span");
  skillList.className = "skill-list";

  group.items.forEach((skill) => {
    const badge = document.createElement("span");
    badge.className = "skill-badge";
    badge.textContent = skill;

    skillList.appendChild(badge);
  });

  card.append(heading, skillList);
  skillsContainer.appendChild(card);
});

const contactContainer = document.getElementById("contact-container");

//email link
if (personal.email) {
  const emailLink = document.createElement("a");

  emailLink.href = `mailto:${personal.email}`;
  emailLink.textContent = "Email Me";

  contactContainer.appendChild(emailLink);
}

//github link
if (personal.github) {
  const githubLink = document.createElement("a");

  githubLink.href = personal.github;
  githubLink.textContent = "Github";
  githubLink.target = "_blank";
  githubLink.rel = "noopener noreferrer";

  contactContainer.appendChild(githubLink);
}

//linkedin
if (personal.linkedin) {
  const linkedinLink = document.createElement("a");

  linkedinLink.href = personal.linkedin;
  linkedinLink.textContent = "LinkedIn";
  linkedinLink.target = "_blank";
  linkedinLink.rel = "noopener noreferrer";

  contactContainer.appendChild(linkedinLink);
}

//resume
if (personal.resume) {
  const resumeLink = document.createElement("a");

  resumeLink.href = personal.resume;
  resumeLink.textContent = "Download Resume";
  resumeLink.target = "_blank";
  resumeLink.rel = "noopener noreferrer";

  contactContainer.appendChild(resumeLink);
}

//highlighting the search result
function highlightText(element, text, searchText) {
  element.innerHTML = "";

  const lowerText = text.toLowerCase();
  const lowerSearch = searchText.toLowerCase();

  let startIndex = 0;
  let matchIndex = lowerText.indexOf(lowerSearch);

  while (matchIndex !== -1) {
    element.appendChild(
      document.createTextNode(text.slice(startIndex, matchIndex)),
    );

    const mark = document.createElement("mark");
    mark.textContent = text.slice(matchIndex, matchIndex + searchText.length);

    element.appendChild(mark);

    startIndex = matchIndex + searchText.length;

    matchIndex = lowerText.indexOf(lowerSearch, startIndex);
  }

  element.appendChild(document.createTextNode(text.slice(startIndex)));
}

function createProjectCard(project, searchText = "") {
  const card = document.createElement("article");
  card.className = "project-card";

  const title = document.createElement("h3");
  // title.textContent = project.title;
  if (searchText) {
    highlightText(title, project.title, searchText);
  } else {
    title.textContent = project.title;
  }

  const description = document.createElement("p");
  // description.textContent = project.description;
  if (searchText) {
    highlightText(description, project.description, searchText);
  } else {
    description.textContent = project.description;
  }

  const technology = document.createElement("span");
  technology.className = "project-tech";
  technology.textContent = project.technology;

  //project preview image
  let projectImage = null;

  if (project.image) {
    projectImage = document.createElement("img");

    projectImage.src = project.image;
    projectImage.alt = `${project.title} project preview`;
    projectImage.className = "project-image";
  }

  const links = document.createElement("div");
  links.className = "project-links";

  if (project.github) {
    const githubLink = document.createElement("a");

    githubLink.href = project.github;
    githubLink.textContent = "View Code";
    githubLink.target = "_blank";
    githubLink.rel = "noopener noreferrer";

    links.appendChild(githubLink);
  }

  if (project.liveDemo) {
    const demoLink = document.createElement("a");

    demoLink.href = project.liveDemo;
    demoLink.textContent = "Live Demo";
    demoLink.target = "_blank";
    demoLink.rel = "noopener noreferrer";

    links.appendChild(demoLink);
  }

  const detailsLink = document.createElement("a");

  detailsLink.href = `project.html?id=${project.id}`;
  detailsLink.target = "_blank";
  detailsLink.textContent = "View Details";

  links.appendChild(detailsLink);

  if (projectImage) {
    card.append(projectImage);
  }
  card.append(title, description, technology);

  if (links.children.length > 0) {
    card.appendChild(links);
  }

  return card;
}

//theme changing button

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("light-theme");
});

const toggleButton = document.getElementById("toggle-about");
const extraText = document.getElementById("about-extra");

toggleButton.addEventListener("click", function () {
  if (extraText.hidden) {
    extraText.hidden = false;
    toggleButton.textContent = "Show Less";
  } else {
    extraText.hidden = true;
    toggleButton.textContent = "Show More";
  }
});

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("user-name").value.trim();
  const email = document.getElementById("user-email").value.trim();
  const message = document.getElementById("user-message").value.trim();

  const feedback = document.getElementById("form-feedback");

  if (name === "" || email === "" || message === "") {
    feedback.textContent = "Please fill all field";
    return;
  }

  feedback.textContent = `Thank you ${name} your form is submitted successfully`;

  contactForm.reset();
});
