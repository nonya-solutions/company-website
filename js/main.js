import { contact } from "./config.js";
import { initHeader } from "./modules/header.js";
import { initTabs } from "./modules/tabs.js";
import { initContact } from "./modules/contact.js";

document.documentElement.classList.add("js");

initHeader();
document.querySelectorAll("[data-tabs]").forEach(initTabs);
initContact(contact);
