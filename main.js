/* ==========================================================
   Merlyn Garcia — Portfolio
   Milestone 4: JavaScript Added
   ========================================================== */

/* ----------------------------------------------------------
   1. NAV TOGGLE (hamburger menu for mobile)
   ---------------------------------------------------------- */
(function () {
  const nav = document.querySelector("nav ul");
  if (!nav) return;

  // Create toggle button
  const btn = document.createElement("button");
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "nav-list");
  btn.setAttribute("aria-label", "Toggle navigation menu");
  btn.id = "nav-toggle";
  btn.innerHTML = "&#9776;"; // hamburger icon ☰

  // Give the nav list an id so aria-controls works
  nav.id = "nav-list";

  // Insert button before the nav list
  nav.parentElement.insertBefore(btn, nav);

  // Hide nav list by default on mobile (class controls visibility in CSS)
  nav.classList.add("nav-collapsed");

  btn.addEventListener("click", function () {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("nav-collapsed");
    nav.classList.toggle("nav-open");
  });

  // Close menu when a link is clicked (mobile UX)
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.add("nav-collapsed");
      nav.classList.remove("nav-open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
})();


/* ----------------------------------------------------------
   2. CONTACT FORM VALIDATION
   ---------------------------------------------------------- */
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  // Helper: show error for a field
  function showError(input, errorEl, msg) {
    errorEl.textContent = msg;
    errorEl.removeAttribute("hidden");
    input.setAttribute("aria-invalid", "true");
  }

  // Helper: clear error for a field
  function clearError(input, errorEl) {
    errorEl.setAttribute("hidden", "");
    input.removeAttribute("aria-invalid");
  }

  // Validate a single field — returns true if valid
  function validateField(input) {
    const errorEl = document.getElementById(input.id + "-error");
    if (!errorEl) return true;

    const value = input.value.trim();

    if (input.type === "email") {
      if (!value) {
        showError(input, errorEl, "Please enter your email address.");
        return false;
      }
      // Basic email pattern check
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        showError(input, errorEl, "Please enter a valid email address.");
        return false;
      }
    } else {
      if (!value) {
        const label = form.querySelector("label[for='" + input.id + "']");
        const fieldName = label ? label.textContent.replace(/[*\s]+$/, "").trim() : "This field";
        showError(input, errorEl, "Please enter your " + fieldName.toLowerCase() + ".");
        return false;
      }
    }

    clearError(input, errorEl);
    return true;
  }

  // Clear errors as the user types / changes value
  ["name", "email", "message"].forEach(function (id) {
    const input = document.getElementById(id);
    if (!input) return;
    input.addEventListener("input", function () {
      const errorEl = document.getElementById(id + "-error");
      if (errorEl && !errorEl.hasAttribute("hidden")) {
        validateField(input);
      }
    });
  });

  // On submit: validate all, prevent if any fail
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const fields = ["name", "email", "message"].map(function (id) {
      return document.getElementById(id);
    }).filter(Boolean);

    const allValid = fields.every(function (input) {
      return validateField(input);
    });

    if (allValid) {
      // Show a success message instead of actually submitting
      const successMsg = document.getElementById("form-success");
      if (successMsg) {
        successMsg.removeAttribute("hidden");
        successMsg.focus();
      }
      form.reset();
    } else {
      // Focus the first invalid field
      const firstInvalid = form.querySelector("[aria-invalid='true']");
      if (firstInvalid) firstInvalid.focus();
    }
  });
})();


/* ----------------------------------------------------------
   3. GITHUB API FETCH — live profile card (bonus)
   ---------------------------------------------------------- */
(function () {
  const container = document.getElementById("github-card");
  if (!container) return;

  const username = "Prodigy181";
  const url = "https://api.github.com/users/" + username;

  container.innerHTML = "<p class='placeholder'>Loading GitHub profile…</p>";

  fetch(url)
    .then(function (res) {
      if (!res.ok) throw new Error("GitHub API error: " + res.status);
      return res.json();
    })
    .then(function (data) {
      container.innerHTML =
        "<div class='gh-profile'>" +
          "<img src='" + data.avatar_url + "' alt='GitHub avatar for " + data.login + "' class='gh-avatar'>" +
          "<div class='gh-info'>" +
            "<h3><a href='" + data.html_url + "' target='_blank' rel='noopener'>@" + data.login + "</a></h3>" +
            "<p>" + (data.bio || "No bio set.") + "</p>" +
            "<ul class='gh-stats'>" +
              "<li><strong>" + data.public_repos + "</strong> repos</li>" +
              "<li><strong>" + data.followers + "</strong> followers</li>" +
            "</ul>" +
          "</div>" +
        "</div>";
    })
    .catch(function (err) {
      container.innerHTML = "<p class='placeholder'>Could not load GitHub profile right now.</p>";
      console.error(err);
    });
})();
