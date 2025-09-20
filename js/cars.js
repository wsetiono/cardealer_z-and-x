// Cars page specific JavaScript

document.addEventListener("DOMContentLoaded", () => {
  // Filter functionality
  const filterButtons = document.querySelectorAll(".filter-btn");
  const carCards = document.querySelectorAll(".car-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Add active class to clicked button
      this.classList.add("active");

      const filterValue = this.getAttribute("data-filter");

      // Filter cars
      carCards.forEach((card) => {
        if (
          filterValue === "all" ||
          card.getAttribute("data-category") === filterValue
        ) {
          card.style.display = "block";
          card.style.animation = "fadeIn 0.5s ease-in-out";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // Car details modal functionality
  window.showCarDetails = (carName) => {
    const carDetails = {
      "Honda Civic": {
        name: "Honda Civic",
        price: "Rp 450.000.000",
        description:
          "Sedan premium dengan teknologi canggih dan performa tinggi. Dilengkapi dengan Honda SENSING untuk keamanan maksimal.",
        specs: {
          Mesin: "1.5L VTEC Turbo",
          Transmisi: "Manual 6-Speed / CVT",
          Tenaga: "180 HP",
          Torsi: "240 Nm",
          "Konsumsi BBM": "16 km/L",
          "Kapasitas Tangki": "47 L",
        },
        features: [
          "Honda SENSING",
          "LED Headlights",
          "Sunroof",
          "Wireless Charging",
          "Apple CarPlay",
          "Android Auto",
        ],
      },
      "Toyota Camry": {
        name: "Toyota Camry",
        price: "Rp 650.000.000",
        description:
          "Sedan mewah dengan teknologi hybrid terdepan dan kenyamanan berkendara yang luar biasa.",
        specs: {
          Mesin: "2.5L Hybrid",
          Transmisi: "CVT",
          Tenaga: "218 HP",
          Torsi: "221 Nm",
          "Konsumsi BBM": "20 km/L",
          "Kapasitas Tangki": "50 L",
        },
        features: [
          "Toyota Safety Sense 2.0",
          "JBL Premium Audio",
          "Panoramic Sunroof",
          "Wireless Charging",
          "Head-Up Display",
          "Ambient Lighting",
        ],
      },
      "BMW X5": {
        name: "BMW X5",
        price: "Rp 1.200.000.000",
        description:
          "SUV mewah dengan performa luar biasa dan teknologi terdepan untuk petualangan Anda.",
        specs: {
          Mesin: "3.0L Twin Turbo",
          Transmisi: "8-Speed Automatic",
          Tenaga: "335 HP",
          Torsi: "450 Nm",
          "Konsumsi BBM": "12 km/L",
          "Kapasitas Tangki": "83 L",
        },
        features: [
          "xDrive AWD",
          "Harman Kardon Audio",
          "Panoramic Sunroof",
          "Gesture Control",
          "BMW Live Cockpit",
          "Air Suspension",
        ],
      },
    };

    const car = carDetails[carName];
    if (!car) return;

    // Create modal
    const modal = document.createElement("div");
    modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.8);
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
        `;

    const modalContent = document.createElement("div");
    modalContent.style.cssText = `
            background-color: var(--background);
            border-radius: var(--radius);
            padding: 2rem;
            max-width: 600px;
            width: 100%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
        `;

    modalContent.innerHTML = `
            <button onclick="this.closest('.modal').remove()" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--foreground);">
                <i class="fas fa-times"></i>
            </button>
            <h2 style="color: var(--primary); margin-bottom: 1rem;">${
              car.name
            }</h2>
            <p style="font-size: 1.5rem; font-weight: 700; color: var(--primary); margin-bottom: 1rem;">${
              car.price
            }</p>
            <p style="margin-bottom: 2rem; line-height: 1.6;">${
              car.description
            }</p>
            
            <h3 style="color: var(--primary); margin-bottom: 1rem;">Spesifikasi:</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 2rem;">
                ${Object.entries(car.specs)
                  .map(
                    ([key, value]) => `
                    <div><strong>${key}:</strong> ${value}</div>
                `
                  )
                  .join("")}
            </div>
            
            <h3 style="color: var(--primary); margin-bottom: 1rem;">Fitur Unggulan:</h3>
            <ul style="margin-bottom: 2rem; padding-left: 1.5rem;">
                ${car.features
                  .map(
                    (feature) =>
                      `<li style="margin-bottom: 0.5rem;">${feature}</li>`
                  )
                  .join("")}
            </ul>
            
            <div style="display: flex; gap: 1rem;">
                <a href="reservation.html?car=${carName
                  .toLowerCase()
                  .replace(
                    " ",
                    "-"
                  )}" class="btn btn-primary" style="flex: 1; text-align: center;">Reservasi Sekarang</a>
                <a href="https://wa.me/6281234567890?text=Halo%20Z%26Y%2C%20saya%20tertarik%20dengan%20${carName}" class="btn btn-secondary" style="flex: 1; text-align: center;" target="_blank">Tanya via WhatsApp</a>
            </div>
        `;

    modal.className = "modal";
    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // Close modal when clicking outside
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  };
});

// Add fadeIn animation
const style = document.createElement("style");
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);
