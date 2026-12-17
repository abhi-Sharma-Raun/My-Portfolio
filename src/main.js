import { projects } from "./projects.js";

const projectList = document.querySelector("#project-list");
const projectTemplate = document.querySelector("#project-template");

function appendListItems(list, values) {
  for (const value of values) {
    const item = document.createElement("li");
    item.textContent = value;
    list.append(item);
  }
}

function renderProject(project) {
  const card = projectTemplate.content.cloneNode(true);
  const article = card.querySelector("article");
  const title = card.querySelector("[data-title]");

  article.id = project.id;
  title.id = project.id + "-title";
  article.setAttribute("aria-labelledby", title.id);
  title.textContent = project.title;
  card.querySelector("[data-category]").textContent = project.category;
  card.querySelector("[data-description]").textContent = project.description;
  appendListItems(card.querySelector("[data-stack]"), project.stack);
  appendListItems(card.querySelector("[data-highlights]"), project.highlights);

  const links = card.querySelector("[data-links]");
  for (const { label, url } of project.links) {
    const link = document.createElement("a");
    link.className = "button secondary small";
    link.href = url;
    link.textContent = label;
    link.setAttribute("aria-label", label + " for " + project.title);
    links.append(link);
  }

  return card;
}

projectList.append(...projects.map(renderProject));
