const params = new URLSearchParams(window.location.search);
const projectId = params.get("id");

import projects from "./data/projects.js";

const project = projects.find((item) => item.id === Number(projectId));

if (!project) {
  document.querySelector(".project-detail").innerHTML = `
    <h1> Project Not Found </h1>
    <p> The project you're looking for doesn't exist </p>
    <a href= "index.html" > Back to Portfolio </a>
    `;
}

if (project) {
  document.getElementById("project-title").textContent = project.title;
  document.getElementById("project-description").textContent =
    project.description;
  /*
  document.getElementById("project-overview").textContent = project.overview; 

  const technologies = project.technology.split(",");
  const technologyList = document.getElementById("project-technologies");

  technologies.forEach((technology) => {
    const listItem = document.createElement("li");
    listItem.textContent = technology.trim();
    technologyList.appendChild(listItem);
  });

  const featuresList = document.getElementById("project-features");

  project.features.forEach((feature) => {
    const listItem = document.createElement("li");
    listItem.textContent = feature;
    featuresList.appendChild(listItem);
  });

  const learningContainer = document.getElementById("project-learning");

  project.learning.forEach((item) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = item;
    learningContainer.appendChild(paragraph);
  });
*/

  // technology list

  const technologiesSection = document.getElementById(
    "project-technologies-section",
  );
  const technologyList = document.getElementById("project-technologies");

  if (project.technology && project.technology.trim() !== "") {
    const technologies = project.technology
      .split(",")
      .map((technology) => technology.trim())
      .filter((technology) => technology !== "");

    if (technologies.length > 0) {
      technologies.forEach((technology) => {
        const listItem = document.createElement("li");
        listItem.textContent = technology;
        technologyList.appendChild(listItem);
      });
    } else {
      technologiesSection.style.display = "none";
    }
  } else {
    technologiesSection.style.display = "none";
  }

  // project overview

  const overviewSection = document.getElementById("project-overview-section");

  if (project.overview && project.overview.trim() !== "") {
    document.getElementById("project-overview").textContent = project.overview;
  } else {
    overviewSection.style.display = "none";
  }

  //project features
  const featuresSection = document.getElementById("project-features-section");
  const featuresList = document.getElementById("project-features");

  if (Array.isArray(project.features) && project.features.length > 0) {
    project.features.forEach((feature) => {
      const listItem = document.createElement("li");
      listItem.textContent = feature;
      featuresList.appendChild(listItem);
    });
  } else {
    featuresSection.style.display = "none";
  }

  //project learning

  const learningSection = document.getElementById("project-learning-section");
  const learningContainer = document.getElementById("project-learning");

  if (Array.isArray(project.learning) && project.learning.length > 0) {
    project.learning.forEach((item) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = item;
      learningContainer.appendChild(paragraph);
    });
  } else {
    learningSection.style.display = "none";
  }

  //screenshot section

  const screenshotsSection = document.getElementById(
    "project-screenshots-section",
  );
  const screenshotsContainer = document.getElementById("project-screenshots");

  if (project.screenshots && project.screenshots.length > 0) {
    project.screenshots.forEach((screenshot) => {
      const image = document.createElement("img");
      image.src = screenshot;
      image.alt = `${project.title} screenshot`;
      screenshotsContainer.appendChild(image);
    });
  } else {
    screenshotsSection.style.display = "none";
  }

  const projectLinks = document.getElementById("project-links");

  if (project.github) {
    const githubLink = document.createElement("a");
    githubLink.href = project.github;
    githubLink.textContent = "Github Repository";
    githubLink.target = "_blank";
    projectLinks.appendChild(githubLink);
  }

  if (project.liveDemo) {
    const demoLink = document.createElement("a");
    demoLink.href = project.liveDemo;
    demoLink.textContent = "Live Demo";
    demoLink.target = "_blank";
    projectLinks.appendChild(demoLink);
  }
}
