(() => {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  const setNav = (open) => {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    const label = navToggle.querySelector(".sr-only");
    if (label) label.textContent = open ? "Close menu" : "Open menu";
  };

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      setNav(navToggle.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setNav(false));
    });

    document.addEventListener("click", (event) => {
      if (nav.classList.contains("is-open") && !header.contains(event.target)) {
        setNav(false);
      }
    });

    const desktop = window.matchMedia("(min-width: 861px)");
    desktop.addEventListener("change", (event) => {
      if (event.matches) setNav(false);
    });
  }

  const launcher = document.getElementById("chat-launcher");
  const panel = document.getElementById("chat-panel");
  const closeBtn = document.getElementById("chat-close");
  const clearBtn = document.getElementById("chat-clear");
  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  const log = document.getElementById("chat-log");
  const quickButtons = document.querySelectorAll(".chat-quick button");

  if (!launcher || !panel || !form || !input || !log) return;

  const GREETING =
    "Hello. I am the Moor Wealth assistant. Ask me about the 2027 dates, who the conference is for, what to expect, or registration.";

  let busy = false;

  const scrollToBottom = () => {
    log.scrollTop = log.scrollHeight;
  };

  const addMessage = (text, isUser) => {
    const wrapper = document.createElement("div");
    wrapper.className = isUser ? "chat-bubble chat-user" : "chat-bubble chat-bot";
    const message = document.createElement("p");
    message.textContent = text;
    wrapper.appendChild(message);
    log.appendChild(wrapper);
    scrollToBottom();
    return wrapper;
  };

  const showTyping = () => {
    const typing = document.createElement("div");
    typing.className = "chat-typing";
    typing.setAttribute("aria-label", "Assistant is typing");
    [0, 1, 2].forEach(() => {
      const dot = document.createElement("span");
      typing.appendChild(dot);
    });
    log.appendChild(typing);
    scrollToBottom();
    return typing;
  };

  const getReply = (text) => {
    const q = text.toLowerCase();

    if (/(bye|goodbye|good night)/.test(q)) {
      return "Goodbye. We hope to see you in January 2027.";
    }

    if (/(thank|thanks)/.test(q)) {
      return "You are welcome. Is there anything else about the 2027 conference I can help with?";
    }

    if (/(where|location|venue)/.test(q)) {
      return "The 2027 location has not been announced in the information available to this prototype. Please check the main event page or the registration page for the latest details.";
    }

    if (/(2026[^.]{0,80}(sponsor|seminar)|(sponsor|seminar)[^.]{0,80}2026)/.test(q)) {
      return "The 2026 seminar sponsors are listed in the Sponsors section of this site.";
    }

    if (/(who|for whom|audience|attend|participants?)/.test(q)) {
      return "It is designed for men who want to strengthen their financial foundation, including the employed, entrepreneurs, investors, business owners, heirs, and students.";
    }

    if (/(what happens|agenda|schedule|seminar|case study|format|expect)/.test(q)) {
      return "Expect seminars, real-life small-group case studies, networking, and practical tools. A full agenda will be published as it is finalized.";
    }

    if (/(register|registration|ticket|tickets|price|cost|pricing|fee)/.test(q)) {
      return "Registration is handled on the event's secure booking page. Use the Register button in the header or the registration section to open it.";
    }

    if (/(sponsor|sponsorship|partner|partnership)/.test(q)) {
      return "Sponsorship opportunities are listed on the sponsorship page. You can also ask about the 2026 seminar sponsors.";
    }

    if (/(date|when|january|15|16|2027)/.test(q)) {
      return "The 2027 Moor Wealth Men's Conference is Friday, January 15 through Saturday, January 16, 2027.";
    }

    if (/(men|women|female)/.test(q)) {
      return "The current event is the Moor Wealth Men's Conference, so it is designed for men.";
    }

    if (/(contact|human|person|help|support)/.test(q)) {
      return "For questions that need a person, use the main event page or the registration page to reach the organizers. I can help with dates, audience, format, sponsors, or sponsorship.";
    }

    if (/(website|site|link|url)/.test(q)) {
      return "You can use the header and footer links to visit the registration page, the member area, or the sponsorship page.";
    }

    return "That is outside what I can confirm here. I can help with the 2027 dates, who the conference is for, what to expect, registration, or sponsorship.";
  };

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean || busy) return;

    busy = true;
    input.value = "";
    addMessage(clean, true);

    const typing = showTyping();

    window.setTimeout(() => {
      typing.remove();
      addMessage(getReply(clean), false);
      busy = false;
      input.focus();
    }, 500);
  };

  const openChat = () => {
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    if (nav && nav.classList.contains("is-open")) setNav(false);
    scrollToBottom();
    input.focus();
  };

  const closeChat = () => {
    panel.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  };

  launcher.addEventListener("click", () => {
    if (panel.hidden) openChat();
    else closeChat();
  });

  closeBtn.addEventListener("click", closeChat);

  clearBtn.addEventListener("click", () => {
    if (busy) return;
    log.replaceChildren();
    addMessage(GREETING, false);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(input.value);
  });

  quickButtons.forEach((button) => {
    button.addEventListener("click", () => {
      sendMessage(button.dataset.question || "");
    });
  });

  panel.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;

    const focusable = Array.from(
      panel.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter((element) => !element.disabled && element.offsetParent !== null);

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!panel.hidden) {
      closeChat();
    } else if (nav && nav.classList.contains("is-open")) {
      setNav(false);
    }
  });

  addMessage(GREETING, false);
})();
