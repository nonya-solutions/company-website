import { contact } from "./config.js";
import { initTheme } from "./modules/theme.js";
import { initHeader } from "./modules/header.js";
import { initFilter } from "./modules/filter.js";
import { initMotion } from "./modules/motion.js";
import { initContact } from "./modules/contact.js";
import { initWhatsApp } from "./modules/whatsapp.js";

initTheme();
initHeader();
document.querySelectorAll("[data-filter-group]").forEach(initFilter);
initContact(contact);
initWhatsApp(contact);
initMotion();
