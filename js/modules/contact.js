/* Contact details and form. There is no server: the form opens WhatsApp or
   the visitor's email app with the message already written. */
const ERRORS = {
  name: "Enter your name.",
  email: "Enter an email address, like jane@company.com.",
  message: "Tell us a little about what you need.",
};

function renderDetails(list, { email, phone, whatsapp, address }) {
  const items = [
    whatsapp && { label: "WhatsApp", text: "Start a chat", href: `https://wa.me/${whatsapp}` },
    phone && { label: "Call", text: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
    email && { label: "Email", text: email, href: `mailto:${email}` },
    address && { label: "Visit", text: address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address}, Uganda`)}` },
  ].filter(Boolean);

  for (const { label, text, href } of items) {
    const li = document.createElement("li");
    const name = document.createElement("span");
    const el = document.createElement(href ? "a" : "span");
    name.textContent = label;
    if (href) el.href = href;
    el.textContent = text;
    li.append(name, el);
    list.append(li);
  }
}

function messageUrl(channel, { email, whatsapp }, { name, email: replyTo, service, message }) {
  const sender = [name, replyTo].join("\n");
  const body = `${service ? `About: ${service}\n\n` : ""}${message}\n\n${sender}`;
  if (channel === "whatsapp") return `https://wa.me/${whatsapp}?text=${encodeURIComponent(body)}`;
  return `mailto:${email}?subject=${encodeURIComponent(`${service || "New enquiry"}: ${name}`)}&body=${encodeURIComponent(body)}`;
}

export function initContact(contact) {
  const list = document.querySelector("[data-contact-details]");
  const form = document.querySelector("[data-contact-form]");
  if (list) renderDetails(list, contact);
  if (!form) return;

  // Links such as contact.html?topic=careers choose the subject.
  if (new URLSearchParams(location.search).get("topic") === "careers") form.elements.service.value = "Careers";

  const status = form.querySelector("[data-status]");
  // Each button sends one way. Drop any whose contact detail is blank.
  const buttons = [...form.querySelectorAll("[data-submit]")].filter((button) => {
    if (!contact[button.value]) button.remove();
    return contact[button.value];
  });

  const validate = (input) => {
    const error = input.value.trim() && input.validity.valid ? "" : ERRORS[input.name];
    const note = form.querySelector(`#${input.id}-error`);
    note.textContent = error;
    input.setAttribute("aria-invalid", String(Boolean(error)));
    input.setAttribute("aria-describedby", note.id);
    return !error;
  };

  const inputs = [...form.querySelectorAll("[required]")];
  inputs.forEach((input) => input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") validate(input);
  }));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    const invalid = inputs.filter((input) => !validate(input));
    if (invalid.length) return invalid[0].focus();

    const values = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
    const channel = (event.submitter ?? buttons[0])?.value;
    if (!channel) {
      status.textContent = "We can’t take messages here yet. Please check back soon.";
      console.warn("Contact form: set an email or WhatsApp number in js/config.js.");
      return;
    }
    status.textContent = `Opening ${channel === "whatsapp" ? "WhatsApp" : "your email app"}. Press send there to finish.`;
    window.location.href = messageUrl(channel, contact, values);
  });
}
