// Text typing animation, mobile navigation, reveal-on-scroll and cursor feedback.
document.addEventListener("DOMContentLoaded", () => {
  const typedText = document.getElementById("typedText");
  const words = ["simple", "intuitive", "meaningful", "human"];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typedText && !reduceMotion) {
    let wordIndex = 0, charIndex = words[0].length, deleting = true;
    const type = () => {
      const word = words[wordIndex];
      if (deleting) {
        charIndex--;
        typedText.textContent = word.slice(0, charIndex);
        if (charIndex <= 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(type, 300);
          return;
        }
      } else {
        const nextWord = words[wordIndex];
        charIndex++;
        typedText.textContent = nextWord.slice(0, charIndex);
        if (charIndex >= nextWord.length) {
          deleting = true;
          setTimeout(type, 1450);
          return;
        }
      }
      setTimeout(type, deleting ? 65 : 105);
    };
    setTimeout(type, 1500);
  }

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    const closeMenu = () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    };

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", event => {
      if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
      }
    });
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Hide the decorative fallback when a real project image loads successfully.
  document.querySelectorAll(".project-image img").forEach(img => {
    img.addEventListener("load", () => img.classList.add("loaded"));
    img.addEventListener("error", () => img.remove());
  });

  // Subtle custom cursor on devices with a precise pointer.
  const cursor = document.querySelector(".cursor-glow");
  if (cursor && window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
    document.body.classList.add("has-pointer");
    window.addEventListener("pointermove", event => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
    }, { passive: true });
    document.querySelectorAll("a, button").forEach(el => {
      el.addEventListener("pointerenter", () => cursor.classList.add("is-hover"));
      el.addEventListener("pointerleave", () => cursor.classList.remove("is-hover"));
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const RECIPIENT_EMAIL = "yourmail@gmail.com"; // Replace with your real email
  const form = document.getElementById("clientBriefForm");
  const copyBtn = document.getElementById("copyBriefBtn");
  const statusEl = document.getElementById("briefStatus");
  const recipientDisplay = document.getElementById("recipientDisplay");

  if (recipientDisplay) {
    recipientDisplay.textContent = RECIPIENT_EMAIL;
  }

  const getValues = () => ({
    name: document.getElementById("clientName").value.trim(),
    email: document.getElementById("clientEmail").value.trim(),
    projectType: document.getElementById("projectType").value.trim(),
    timeline: document.getElementById("timeline").value.trim() || "Not specified",
    points: document.getElementById("clientPoints").value.trim()
  });

  const buildMailBody = (data) => [
    `Hi Musharraf,`,
    ``,
    `Project Focus: ${data.projectType}`,
    `Target Timeline: ${data.timeline}`,
    `From: ${data.name} (${data.email})`,
    ``,
    `Project Points & Notes:`,
    data.points
  ].join("\n");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = getValues();
      const subject = encodeURIComponent(`Project Brief: ${data.projectType} — ${data.name}`);
      const body = encodeURIComponent(buildMailBody(data));
      window.location.href = `mailto:${encodeURIComponent(RECIPIENT_EMAIL)}?subject=${subject}&body=${body}`;
      statusEl.textContent = "Opening your mail app with these points...";
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const data = getValues();
      if (!data.points && !data.name) {
        statusEl.textContent = "Add a few points first to copy.";
        return;
      }
      const formatted = buildMailBody(data);
      try {
        await navigator.clipboard.writeText(formatted);
        statusEl.textContent = "Copied mail summary to clipboard.";
      } catch {
        statusEl.textContent = "Could not copy automatically—select and copy from the box.";
      }
    });
  }
});
