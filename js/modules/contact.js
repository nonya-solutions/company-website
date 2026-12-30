/* Contact details and form. There is no server: the form opens WhatsApp or
   the visitor's email app with the message already written. */
const ERRORS = {
  name: "Enter your name.",
  email: "Enter an email address, like jane@company.com.",
  message: "Tell us briefly what you need.",
};

function renderDetails(list, { email, phone, whatsapp, address }) {
  const items = [
    email && { text: email, href: `mailto:${email}` },
    phone && { text: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
    whatsapp && { text: "Chat on WhatsApp", href: `https://wa.me/${whatsapp}` },
    address && { text: address },
  ].filter(Boolean);

  for (const { text, href } of items) {
    const li = document.createElement("li");
    const el = document.createElement(href ? "a" : "span");
    if (href) el.href = href;
    el.textContent = text;
    li.append(el);
    list.append(li);
  }
}

function messageUrl({ email, whatsapp }, { name, email: replyTo, organisation, phone, service, message }) {
  const sender = [name, organisation, replyTo, phone].filter(Boolean).join("\n");
  const body = `${service ? `Subject: ${service}\n\n` : ""}${message}\n\n${sender}`;
  if (whatsapp) return `https://wa.me/${whatsapp}?text=${encodeURIComponent(body)}`;
  if (email) return `mailto:${email}?subject=${encodeURIComponent(`${service || "Quote request"}: ${name}`)}&body=${encodeURIComponent(body)}`;
  return null;
}

export function initContact(contact) {
  const list = document.querySelector("[data-contact-details]");
  const form = document.querySelector("[data-contact-form]");
  if (list) renderDetails(list, contact);
  if (!form) return;

  // Links such as contact.html?topic=careers choose the subject.
  if (new URLSearchParams(location.search).get("topic") === "careers") form.elements.service.value = "Careers";

  const status = form.querySelector("[data-status]");
  const submit = form.querySelector("[data-submit]");
  const channel = contact.whatsapp ? "WhatsApp" : "email";
  submit.textContent = `Continue in ${channel}`;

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
    const url = messageUrl(contact, values);
    if (!url) {
      status.textContent = "We can’t take messages here yet. Please check back soon.";
      console.warn("Contact form: set an email or WhatsApp number in js/config.js.");
      return;
    }
    status.textContent = `Opening ${channel}. Press send there to finish.`;
    window.location.href = url;
  });
}
