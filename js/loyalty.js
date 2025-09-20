// Loyalty page specific JavaScript

document.addEventListener("DOMContentLoaded", () => {
  // Simulate user data (in real app, this would come from backend)
  const userData = {
    points: 2450,
    tier: "silver",
    name: "Member Z & Y",
  };

  // Initialize loyalty page
  initializeLoyaltyPage();

  function initializeLoyaltyPage() {
    updateUserPoints();
    updateTierProgress();
  }

  function updateUserPoints() {
    const pointsDisplay = document.getElementById("points-display");
    const tierBadge = document.getElementById("tier-badge");

    if (pointsDisplay) {
      pointsDisplay.textContent = userData.points.toLocaleString("id-ID");
    }

    if (tierBadge) {
      const tierInfo = getTierInfo(userData.points);
      tierBadge.textContent = `Member ${tierInfo.name}`;
      tierBadge.className = `tier-badge tier-${tierInfo.class}`;
    }
  }

  function updateTierProgress() {
    const progressFill = document.getElementById("progress-fill");
    const tierInfo = getTierInfo(userData.points);

    if (progressFill && tierInfo.nextTier) {
      const progress =
        ((userData.points - tierInfo.min) /
          (tierInfo.nextTier.min - tierInfo.min)) *
        100;
      progressFill.style.width = Math.min(progress, 100) + "%";

      // Update progress text
      const progressText = document.querySelector(".points-card p:last-child");
      if (progressText && tierInfo.nextTier) {
        const pointsNeeded = tierInfo.nextTier.min - userData.points;
        if (pointsNeeded > 0) {
          progressText.textContent = `${pointsNeeded.toLocaleString(
            "id-ID"
          )} poin lagi untuk mencapai ${tierInfo.nextTier.name}`;
        } else {
          progressText.textContent = `Selamat! Anda telah mencapai tier ${tierInfo.name}`;
        }
      }
    }
  }

  function getTierInfo(points) {
    if (points >= 10000) {
      return {
        name: "Platinum",
        class: "platinum",
        min: 10000,
        nextTier: null,
      };
    } else if (points >= 3000) {
      return {
        name: "Gold",
        class: "gold",
        min: 3000,
        nextTier: { name: "Platinum", min: 10000 },
      };
    } else {
      return {
        name: "Silver",
        class: "silver",
        min: 0,
        nextTier: { name: "Gold", min: 3000 },
      };
    }
  }

  // Reward redemption function
  window.redeemReward = (rewardId, pointsCost) => {
    if (userData.points >= pointsCost) {
      // Show confirmation dialog
      const confirmed = confirm(
        `Apakah Anda yakin ingin menukar ${pointsCost.toLocaleString(
          "id-ID"
        )} poin untuk hadiah ini?`
      );

      if (confirmed) {
        // Deduct points
        userData.points -= pointsCost;

        // Update display
        updateUserPoints();
        updateTierProgress();

        // Show success message
        showSuccessMessage(
          `Selamat! Hadiah berhasil ditukar. Poin Anda sekarang: ${userData.points.toLocaleString(
            "id-ID"
          )}`
        );

        // In real app, this would send request to backend
        console.log(`Redeemed reward: ${rewardId} for ${pointsCost} points`);
      }
    } else {
      const pointsNeeded = pointsCost - userData.points;
      showErrorMessage(
        `Poin Anda tidak mencukupi. Anda membutuhkan ${pointsNeeded.toLocaleString(
          "id-ID"
        )} poin lagi.`
      );
    }
  };

  // Simulate earning points (for demo purposes)
  window.earnPoints = (points, reason) => {
    userData.points += points;
    updateUserPoints();
    updateTierProgress();
    showSuccessMessage(
      `Anda mendapat ${points.toLocaleString("id-ID")} poin dari ${reason}!`
    );
  };

  // Add some demo buttons for earning points (hidden by default)
  if (window.location.search.includes("demo=true")) {
    const demoSection = document.createElement("div");
    demoSection.style.cssText = `
            position: fixed;
            bottom: 100px;
            left: 20px;
            background: var(--card);
            padding: 1rem;
            border-radius: var(--radius);
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 1000;
        `;
    demoSection.innerHTML = `
            <h4 style="margin-bottom: 1rem; color: var(--primary);">Demo Controls</h4>
            <button onclick="earnPoints(500, 'Service Mobil')" class="btn btn-secondary" style="margin-right: 0.5rem; margin-bottom: 0.5rem;">+500 Poin</button>
            <button onclick="earnPoints(1000, 'Pembelian Aksesoris')" class="btn btn-secondary" style="margin-right: 0.5rem; margin-bottom: 0.5rem;">+1000 Poin</button>
            <button onclick="earnPoints(5000, 'Pembelian Mobil')" class="btn btn-secondary" style="margin-bottom: 0.5rem;">+5000 Poin</button>
        `;
    document.body.appendChild(demoSection);
  }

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

  // Animate numbers on scroll
  const observerOptions = {
    threshold: 0.5,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const element = entry.target;
        if (element.classList.contains("points-display")) {
          animateNumber(element, 0, userData.points, 2000);
        }
      }
    });
  }, observerOptions);

  const pointsDisplay = document.getElementById("points-display");
  if (pointsDisplay) {
    observer.observe(pointsDisplay);
  }

  function animateNumber(element, start, end, duration) {
    const startTime = performance.now();

    function updateNumber(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const current = Math.floor(start + (end - start) * progress);
      element.textContent = current.toLocaleString("id-ID");

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      }
    }

    requestAnimationFrame(updateNumber);
  }
});
