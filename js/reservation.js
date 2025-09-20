// Reservation page specific JavaScript

document.addEventListener("DOMContentLoaded", () => {
  let currentStep = 1;
  const totalSteps = 4;

  // Car data
  const carData = {
    honda: {
      civic: {
        name: "Honda Civic",
        price: "Rp 450.000.000",
        image:
          "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      },
      jazz: {
        name: "Honda Jazz",
        price: "Rp 280.000.000",
        image:
          "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      },
    },
    toyota: {
      camry: {
        name: "Toyota Camry",
        price: "Rp 650.000.000",
        image:
          "https://images.unsplash.com/photo-1494976688153-ca3ce29d8df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      },
      fortuner: {
        name: "Toyota Fortuner",
        price: "Rp 550.000.000",
        image:
          "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      },
      alphard: {
        name: "Toyota Alphard",
        price: "Rp 1.500.000.000",
        image:
          "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      },
    },
    bmw: {
      x5: {
        name: "BMW X5",
        price: "Rp 1.200.000.000",
        image:
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      },
      m3: {
        name: "BMW M3",
        price: "Rp 1.800.000.000",
        image:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      },
    },
    porsche: {
      911: {
        name: "Porsche 911",
        price: "Rp 2.500.000.000",
        image:
          "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      },
    },
  };

  // Service selection
  const serviceCards = document.querySelectorAll(".service-card");
  const selectedServiceInput = document.getElementById("selected-service");

  serviceCards.forEach((card) => {
    card.addEventListener("click", function () {
      serviceCards.forEach((c) => c.classList.remove("selected"));
      this.classList.add("selected");
      selectedServiceInput.value = this.getAttribute("data-service");
    });
  });

  // Car brand and model selection
  const carBrandSelect = document.getElementById("car-brand");
  const carModelSelect = document.getElementById("car-model");
  const carSummary = document.getElementById("car-summary");
  const carPreview = document.getElementById("car-preview");

  carBrandSelect.addEventListener("change", function () {
    const brand = this.value;
    carModelSelect.innerHTML = '<option value="">Pilih Model</option>';
    carSummary.style.display = "none";

    if (brand && carData[brand]) {
      Object.keys(carData[brand]).forEach((model) => {
        const option = document.createElement("option");
        option.value = model;
        option.textContent = carData[brand][model].name;
        carModelSelect.appendChild(option);
      });
    }
  });

  carModelSelect.addEventListener("change", function () {
    const brand = carBrandSelect.value;
    const model = this.value;

    if (brand && model && carData[brand] && carData[brand][model]) {
      const car = carData[brand][model];
      carPreview.innerHTML = `
                <img src="${car.image}" alt="${car.name}">
                <div>
                    <h4>${car.name}</h4>
                    <p style="color: var(--primary); font-weight: 600;">${car.price}</p>
                </div>
            `;
      carSummary.style.display = "block";
    } else {
      carSummary.style.display = "none";
    }
  });

  // Set minimum date to today
  const dateInput = document.getElementById("preferred-date");
  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;

  // Navigation
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const submitBtn = document.getElementById("submit-btn");

  nextBtn.addEventListener("click", () => {
    if (validateCurrentStep()) {
      if (currentStep < totalSteps) {
        currentStep++;
        updateStep();
      }
    }
  });

  prevBtn.addEventListener("click", () => {
    if (currentStep > 1) {
      currentStep--;
      updateStep();
    }
  });

  // Form submission
  const form = document.getElementById("reservation-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (validateCurrentStep()) {
      // Simulate form submission
      const formData = new FormData(form);
      const reservationData = Object.fromEntries(formData.entries());

      // Show success message
      showSuccessMessage(
        "Reservasi berhasil dikirim! Tim kami akan menghubungi Anda segera."
      );

      // Reset form after 2 seconds
      setTimeout(() => {
        form.reset();
        currentStep = 1;
        updateStep();
        serviceCards.forEach((c) => c.classList.remove("selected"));
        carSummary.style.display = "none";
      }, 2000);
    }
  });

  function validateCurrentStep() {
    const currentSection = document.querySelector(
      `[data-section="${currentStep}"]`
    );
    const requiredFields = currentSection.querySelectorAll("[required]");
    let isValid = true;

    requiredFields.forEach((field) => {
      if (!field.value.trim()) {
        field.style.borderColor = "var(--destructive)";
        isValid = false;
      } else {
        field.style.borderColor = "var(--border)";
      }
    });

    // Special validation for step 1 (service selection)
    if (currentStep === 1) {
      const selectedService = document.getElementById("selected-service").value;
      if (!selectedService) {
        showErrorMessage("Silakan pilih layanan terlebih dahulu");
        isValid = false;
      }
    }

    if (!isValid) {
      showErrorMessage("Mohon lengkapi semua field yang wajib diisi");
    }

    return isValid;
  }

  function updateStep() {
    // Update progress steps
    const steps = document.querySelectorAll(".step");
    const progressLine = document.getElementById("progress-line");

    steps.forEach((step, index) => {
      const stepNumber = index + 1;
      step.classList.remove("active", "completed");

      if (stepNumber < currentStep) {
        step.classList.add("completed");
      } else if (stepNumber === currentStep) {
        step.classList.add("active");
      }
    });

    // Update progress line
    const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
    progressLine.style.width = progressPercentage + "%";

    // Show/hide form sections
    const sections = document.querySelectorAll(".form-section");
    sections.forEach((section, index) => {
      section.classList.remove("active");
      if (index + 1 === currentStep) {
        section.classList.add("active");
      }
    });

    // Update navigation buttons
    prevBtn.style.display = currentStep > 1 ? "block" : "none";

    if (currentStep === totalSteps) {
      nextBtn.style.display = "none";
      submitBtn.style.display = "block";
      updateReservationSummary();
    } else {
      nextBtn.style.display = "block";
      submitBtn.style.display = "none";
    }
  }

  function updateReservationSummary() {
    const summaryContent = document.getElementById(
      "reservation-summary-content"
    );
    const formData = new FormData(document.getElementById("reservation-form"));

    const service = formData.get("service");
    const carBrand = formData.get("car-brand");
    const carModel = formData.get("car-model");
    const fullName = formData.get("full-name");
    const phone = formData.get("phone");
    const email = formData.get("email");
    const preferredDate = formData.get("preferred-date");
    const preferredTime = formData.get("preferred-time");

    const serviceNames = {
      "test-drive": "Test Drive",
      consultation: "Konsultasi",
      purchase: "Pembelian",
    };

    let carInfo = "";
    if (
      carBrand &&
      carModel &&
      carData[carBrand] &&
      carData[carBrand][carModel]
    ) {
      const car = carData[carBrand][carModel];
      carInfo = `
                <div class="car-preview">
                    <img src="${car.image}" alt="${car.name}">
                    <div>
                        <h4>${car.name}</h4>
                        <p style="color: var(--primary); font-weight: 600;">${car.price}</p>
                    </div>
                </div>
            `;
    }

    summaryContent.innerHTML = `
            <div style="display: grid; gap: 1rem;">
                <div><strong>Layanan:</strong> ${
                  serviceNames[service] || service
                }</div>
                ${carInfo}
                <div><strong>Nama:</strong> ${fullName}</div>
                <div><strong>Telepon:</strong> ${phone}</div>
                <div><strong>Email:</strong> ${email}</div>
                <div><strong>Tanggal:</strong> ${new Date(
                  preferredDate
                ).toLocaleDateString("id-ID")}</div>
                <div><strong>Waktu:</strong> ${preferredTime}</div>
            </div>
        `;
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
        `;
    errorDiv.textContent = message;
    document.body.appendChild(errorDiv);

    setTimeout(() => {
      errorDiv.remove();
    }, 3000);
  }

  function showSuccessMessage(message) {
    const successDiv = document.createElement("div");
    successDiv.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: var(--success);
            color: var(--success-foreground);
            padding: 1rem 2rem;
            border-radius: var(--radius);
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 1001;
            font-weight: 600;
        `;
    successDiv.textContent = message;
    document.body.appendChild(successDiv);

    setTimeout(() => {
      successDiv.remove();
    }, 3000);
  }

  // Check URL parameters for pre-selected car
  const urlParams = new URLSearchParams(window.location.search);
  const preSelectedCar = urlParams.get("car");

  if (preSelectedCar) {
    // Find the car in our data and pre-select it
    for (const [brand, models] of Object.entries(carData)) {
      for (const [model, carInfo] of Object.entries(models)) {
        if (
          preSelectedCar === `${carInfo.name.toLowerCase().replace(" ", "-")}`
        ) {
          carBrandSelect.value = brand;
          carBrandSelect.dispatchEvent(new Event("change"));
          setTimeout(() => {
            carModelSelect.value = model;
            carModelSelect.dispatchEvent(new Event("change"));
          }, 100);
          break;
        }
      }
    }
  }

  // Initialize
  updateStep();
});
