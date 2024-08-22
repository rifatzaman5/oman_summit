document.addEventListener("DOMContentLoaded", function () {
  // Language toggle and hero image functionality
  const languageToggle = document.getElementById("languageToggle");
  const heroImage = document.getElementById("heroImage");
  let isEnglish = true;

  languageToggle.addEventListener("click", function () {
    if (isEnglish) {
      heroImage.src = "./images/Arabic.jpg";
      heroImage.alt = "المنتدى العربي الثاني لإحصاءات السياحة";
      languageToggle.innerHTML = "<span>En</span>";
    } else {
      heroImage.src = "./images/English.jpg";
      heroImage.alt = "2nd Arab Forum for Tourism Statistics";
      languageToggle.innerHTML = "<span>ع</span>";
    }
    isEnglish = !isEnglish;
  });

  // Countdown timer functionality
  function startCountdownTimer() {
    const countdownElement = document.getElementById("countdown-timer");
    const endDate =
      new Date().getTime() +
      (2 * 24 * 60 * 60 * 1000 +
        10 * 60 * 60 * 1000 +
        34 * 60 * 1000 +
        14 * 1000); // 2 days, 10 hours, 34 minutes, 14 seconds from now

    function updateTimer() {
      const now = new Date().getTime();
      const distance = endDate - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      countdownElement.innerHTML = `
        <div class="time-unit">
          <span class="time-value">${days.toString().padStart(2, "0")}</span>
          <span class="time-label">Days</span>
        </div>
        <span class="separator">:</span>
        <div class="time-unit">
          <span class="time-value">${hours.toString().padStart(2, "0")}</span>
          <span class="time-label">Hours</span>
        </div>
        <span class="separator">:</span>
        <div class="time-unit">
          <span class="time-value">${minutes.toString().padStart(2, "0")}</span>
          <span class="time-label">Minutes</span>
        </div>
        <span class="separator">:</span>
        <div class="time-unit">
          <span class="time-value">${seconds.toString().padStart(2, "0")}</span>
          <span class="time-label">Seconds</span>
        </div>
      `;

      if (distance < 0) {
        clearInterval(timerInterval);
        countdownElement.innerHTML = "EXPIRED";
      }
    }

    updateTimer(); // Run once immediately
    const timerInterval = setInterval(updateTimer, 1000); // Then update every second
  }

  // Call the function to start the timer
  startCountdownTimer();

  // Speaker carousel functionality
  const speakerRow = document.getElementById('speakerRow');
  const speakerCards = document.querySelectorAll('.speaker-card');
  const prevButton = document.querySelector('.carousel-control-prev');
  const nextButton = document.querySelector('.carousel-control-next');
  let currentIndex = 1;
  let isMobile = window.innerWidth <= 768;

  function updateCarouselDesktop() {
    speakerCards.forEach((card, index) => {
      card.classList.remove('active');
      if (index === currentIndex) {
        card.classList.add('active');
      }
    });
    const offset = -currentIndex * 33.333 + 33.333;
    speakerRow.style.transform = `translateX(${offset}%)`;
  }

  function updateCarouselMobile() {
    speakerCards.forEach((card, index) => {
      card.classList.remove('active');
      if (index === currentIndex) {
        card.classList.add('active');
      }
    });
    const offset = -currentIndex * 100;
    speakerRow.style.transform = `translateX(${offset}%)`;
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % speakerCards.length;
    if (isMobile) {
      updateCarouselMobile();
    } else {
      updateCarouselDesktop();
    }
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + speakerCards.length) % speakerCards.length;
    if (isMobile) {
      updateCarouselMobile();
    } else {
      updateCarouselDesktop();
    }
  }

  function handleResize() {
    isMobile = window.innerWidth <= 768;
    if (isMobile) {
      updateCarouselMobile();
    } else {
      updateCarouselDesktop();
    }
  }

  nextButton.addEventListener('click', nextSlide);
  prevButton.addEventListener('click', prevSlide);
  window.addEventListener('resize', handleResize);

  // Initial setup for speaker carousel
  handleResize();
});