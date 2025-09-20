// Contact page specific JavaScript

document.addEventListener("DOMContentLoaded", () => {
  // Contact form handling
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      if (validateContactForm()) {
        // Simulate form submission
        const formData = new FormData(contactForm);
        const contactData = Object.fromEntries(formData.entries());

        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML =
          '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
          // Reset button
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;

          // Show success message
          showSuccessMessage(
            "Pesan Anda berhasil dikirim! Tim kami akan menghubungi Anda dalam 24 jam."
          );

          // Reset form
          contactForm.reset();

          // In real app, this would send data to backend
          console.log("Contact form submitted:", contactData);
        }, 2000);
      }
    });
  }

  function validateContactForm() {
    const form = document.getElementById("contact-form");
    const requiredFields = form.querySelectorAll("[required]");
    let isValid = true;

    requiredFields.forEach((field) => {
      if (field.type === "checkbox") {
        if (!field.checked) {
          showErrorMessage(
            "Anda harus menyetujui kebijakan privasi dan syarat & ketentuan"
          );
          isValid = false;
        }
      } else if (!field.value.trim()) {
        field.style.borderColor = "var(--destructive)";
        isValid = false;
      } else {
        field.style.borderColor = "var(--border)";
      }
    });

    // Email validation
    const emailField = document.getElementById("email");
    if (emailField.value && !isValidEmail(emailField.value)) {
      emailField.style.borderColor = "var(--destructive)";
      showErrorMessage("Format email tidak valid");
      isValid = false;
    }

    // Phone validation
    const phoneField = document.getElementById("phone");
    if (phoneField.value && !isValidPhone(phoneField.value)) {
      phoneField.style.borderColor = "var(--destructive)";
      showErrorMessage("Format nomor telepon tidak valid");
      isValid = false;
    }

    if (!isValid) {
      showErrorMessage(
        "Mohon lengkapi semua field yang wajib diisi dengan benar"
      );
    }

    return isValid;
  }

  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  function isValidPhone(phone) {
    const phoneRegex = /^[+]?[0-9\-$$$$\s]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10;
  }

  // Animate contact cards on scroll
  const contactCards = document.querySelectorAll(".contact-card");

  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  contactCards.forEach((card, index) => {
    // Set initial state
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = `opacity 0.5s ease ${
      index * 0.1
    }s, transform 0.5s ease ${index * 0.1}s`;

    cardObserver.observe(card);
  });

  // Branch cards animation
  const branchCards = document.querySelectorAll(".branch-card");

  branchCards.forEach((card, index) => {
    // Set initial state
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = `opacity 0.5s ease ${
      index * 0.15
    }s, transform 0.5s ease ${index * 0.15}s`;

    cardObserver.observe(card);
  });

  // Hours cards animation
  const hoursCards = document.querySelectorAll(".hours-card");

  hoursCards.forEach((card, index) => {
    // Set initial state
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = `opacity 0.4s ease ${
      index * 0.1
    }s, transform 0.4s ease ${index * 0.1}s`;

    cardObserver.observe(card);
  });

  // Form field focus effects
  const formFields = document.querySelectorAll(
    ".form-group input, .form-group select, .form-group textarea"
  );

  formFields.forEach((field) => {
    field.addEventListener("focus", function () {
      this.parentElement.style.transform = "scale(1.02)";
    });

    field.addEventListener("blur", function () {
      this.parentElement.style.transform = "scale(1)";
    });
  });

  // Copy contact info to clipboard
  function copyToClipboard(text, message) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showSuccessMessage(message || "Disalin ke clipboard!");
      })
      .catch(() => {
        showErrorMessage("Gagal menyalin ke clipboard");
      });
  }

  // Add click handlers for contact info
  const phoneNumbers = document.querySelectorAll(".contact-card p");
  phoneNumbers.forEach((element) => {
    if (
      element.textContent.includes("(021)") ||
      element.textContent.includes("+62")
    ) {
      element.style.cursor = "pointer";
      element.title = "Klik untuk menyalin";

      element.addEventListener("click", function () {
        const text = this.textContent.replace(/[^\d+\-$$$$\s]/g, "").trim();
        copyToClipboard(text, "Nomor telepon disalin!");
      });
    }

    if (element.textContent.includes("@")) {
      element.style.cursor = "pointer";
      element.title = "Klik untuk menyalin email";

      element.addEventListener("click", function () {
        const emailMatch = this.textContent.match(/[\w.-]+@[\w.-]+\.\w+/);
        if (emailMatch) {
          copyToClipboard(emailMatch[0], "Email disalin!");
        }
      });
    }
  });

  function showSuccessMessage(message) {
    const successDiv = document.createElement("div");
    successDiv.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: var(--secondary);
            color: var(--secondary-foreground);
            padding: 1rem 2rem;
            border-radius: var(--radius);
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 1001;
            font-weight: 600;
            max-width: 300px;
        `;
    successDiv.textContent = message;
    document.body.appendChild(successDiv);

    setTimeout(() => {
      successDiv.remove();
    }, 4000);
  }

  function showErrorMessage(message) {
    const errorDiv = document.createElement("div");
    errorDiv.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: var(--destructive);
            color: var(--destructive-foreground);
            padding: 1rem 2rem;
            border-radius: var(--radius);
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 1001;
            font-weight: 600;
            max-width: 300px;
        `;
    errorDiv.textContent = message;
    document.body.appendChild(errorDiv);

    setTimeout(() => {
      errorDiv.remove();
    }, 4000);
  }
});
