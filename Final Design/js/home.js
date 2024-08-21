      const translations = {
        en: {
          registrationForm: "Registration Form",
          registerNow: "Register Now",
          aboutUs: "About Us",
          visitOman: "Visit Oman",
          visitSur: "Visit Sur",
          royalOmanPolice: "Royal Oman Police",
          omanEVisa: "Oman eVisa",
          multimedia: "Multimedia",
          news: "News",
          publication: "Publication",
          contactUs: "Contact Us",
          copyright: "© All copy right reserved by NCSI",
          agenda: "Agenda",
          agendaDate: "14th October, Sunday 10:00 to 6:00",
          day1: "14 Oct",
          day2: "15 Oct",
          day3: "16 Oct",
          session1: "Session - 1",
          session2: "Session - 2",
          session3: "Session - 3",
          welcomeNote: "Welcome Note",
          welcomeNoteDesc: "Introduction",
          aboutSpeakers: "About Speakers",
          aboutSpeakersDesc: "Speaker introduction & event briefing",
          eventAgenda: "Event Agenda",
          eventAgendaDesc: "Timeline & content",
          whySocialMedia: "Why Social Media",
          whySocialMediaDesc: "Stats & case studies about social media",
          whatThisEventIsNot: "What this event is not",
          whatThisEventIsNotDesc: "Things that won't be covered in the event",
          knowYourAudience: "Know Your Audience",
          knowYourAudienceDesc: "How to identify your target audience & deliver content",
          facebookPageCreation: "Facebook Page Creation",
          facebookPageCreationDesc: "How to set up your page/brand properly",
          firstExercise: "1st Exercise",
          firstExerciseDesc: "Prepare a survey for your audience",
          secondExercise: "2nd Exercise",
          secondExerciseDesc: "Video / Image creation for post",
          thirdExercise: "3rd Exercise",
          thirdExerciseDesc: "Attract customers",
          customerAvatar: "Customer Avatar",
          customerAvatarDesc: "Know your customer & create audience",
          adCampaignManagement: "Ad Campaign Management",
          adCampaignManagementDesc: "How to create different ad campaigns for different needs",
          qAndA: "Q & A",
          qAndADesc: "General discussion & question-answers",
          thankYouNote: "Thank You Note",
          thankYouNoteDesc: "Reviews, Suggestions & beyond...",
          lunch: "Lunch - After Session 1",
          hiTea: "Hi-Tea  - After Session 2"
        },
        ar: {
          registrationForm: "نموذج التسجيل",
          registerNow: "سجل الآن",
          aboutUs: "من نحن",
          visitOman: "زيارة عمان",
          visitSur: "زيارة صور",
          royalOmanPolice: "شرطة عمان السلطانية",
          omanEVisa: "التأشيرة الإلكترونية العمانية",
          multimedia: "الوسائط المتعددة",
          news: "الأخبار",
          publication: "المنشورات",
          contactUs: "اتصل بنا",
          copyright: "© جميع الحقوق محفوظة للمركز الوطني للإحصاء والمعلومات",
          agenda: "جدول الأعمال",
          agendaDate: "١٤ أكتوبر، الأحد ١٠:٠٠ صباحاً إلى ٦:٠٠ مساءً",
          day1: "١٤ أكتوبر",
          day2: "١٥ أكتوبر",
          day3: "١٦ أكتوبر",
          session1: "الجلسة - ١",
          session2: "الجلسة - ٢",
          session3: "الجلسة - ٣",
          welcomeNote: "كلمة ترحيبية",
          welcomeNoteDesc: "مقدمة",
          aboutSpeakers: "عن المتحدثين",
          aboutSpeakersDesc: "تقديم المتحدثين وتعريف بالفعالية",
          eventAgenda: "جدول أعمال الفعالية",
          eventAgendaDesc: "الجدول الزمني والمحتوى",
          whySocialMedia: "لماذا وسائل التواصل الاجتماعي",
          whySocialMediaDesc: "إحصائيات ودراسات حالة عن وسائل التواصل الاجتماعي",
          whatThisEventIsNot: "ما لا تتضمنه هذه الفعالية",
          whatThisEventIsNotDesc: "الأمور التي لن يتم تغطيتها في الفعالية",
          knowYourAudience: "تعرف على جمهورك",
          knowYourAudienceDesc: "كيفية تحديد الجمهور المستهدف وتقديم المحتوى",
          facebookPageCreation: "إنشاء صفحة فيسبوك",
          facebookPageCreationDesc: "كيفية إعداد صفحتك/علامتك التجارية بشكل صحيح",
          firstExercise: "التمرين الأول",
          firstExerciseDesc: "إعداد استبيان لجمهورك",
          secondExercise: "التمرين الثاني",
          secondExerciseDesc: "إنشاء فيديو / صورة للمنشور",
          thirdExercise: "التمرين الثالث",
          thirdExerciseDesc: "جذب العملاء",
          customerAvatar: "الصورة الرمزية للعميل",
          customerAvatarDesc: "تعرف على عميلك وأنشئ جمهورك",
          adCampaignManagement: "إدارة الحملات الإعلانية",
          adCampaignManagementDesc: "كيفية إنشاء حملات إعلانية مختلفة لاحتياجات مختلفة",
          qAndA: "أسئلة وأجوبة",
          qAndADesc: "مناقشة عامة وإجابة على الأسئلة",
          thankYouNote: "كلمة شكر",
          thankYouNoteDesc: "المراجعات والاقتراحات وما بعدها...",
          lunch: "الغداء - بعد الجلسة الأولى",
          hiTea: "شاي ما بعد الظهيرة - بعد الجلسة الثانية"
        },
      };

      function changeLanguage(lang) {
        document.documentElement.lang = lang;
        document.body.classList.toggle("rtl", lang === "ar");
        document.querySelectorAll("[data-translate]").forEach((element) => {
          const key = element.getAttribute("data-translate");
          if (translations[lang][key]) {
            element.textContent = translations[lang][key];
          }
        });

        if (lang === "ar") {
          document.body.style.textAlign = "right";
          document.querySelector(".hero img.english").classList.remove("active");
          document.querySelector(".hero img.arabic").classList.add("active");
        } else {
          document.body.style.textAlign = "left";
          document.querySelector(".hero img.arabic").classList.remove("active");
          document.querySelector(".hero img.english").classList.add("active");
        }
      }

      const languageToggle = document.getElementById("languageToggle");
      languageToggle.onclick = () => {
        const newLang = document.documentElement.lang === "en" ? "ar" : "en";
        changeLanguage(newLang);
        languageToggle.innerHTML =
          newLang === "en" ? "<span>ع</span>" : "<span>En</span>";
      };

      // Initialize the page in English
      changeLanguage("en");


        // Add this new countdown timer function
        function startCountdownTimer() {
        const countdownElement = document.getElementById('countdown-timer');
        const endDate = new Date().getTime() + (2 * 24 * 60 * 60 * 1000 + 10 * 60 * 60 * 1000 + 34 * 60 * 1000 + 14 * 1000); // 2 days, 10 hours, 34 minutes, 14 seconds from now

        function updateTimer() {
          const now = new Date().getTime();
          const distance = endDate - now;

          const days = Math.floor(distance / (1000 * 60 * 60 * 24));
          const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((distance % (1000 * 60)) / 1000);

          countdownElement.innerHTML = `
            <div class="time-unit">
              <span class="time-value">${days.toString().padStart(2, '0')}</span>
              <span class="time-label">Days</span>
            </div>
            <span class="separator">:</span>
            <div class="time-unit">
              <span class="time-value">${hours.toString().padStart(2, '0')}</span>
              <span class="time-label">Hours</span>
            </div>
            <span class="separator">:</span>
            <div class="time-unit">
              <span class="time-value">${minutes.toString().padStart(2, '0')}</span>
              <span class="time-label">Minutes</span>
            </div>
            <span class="separator">:</span>
            <div class="time-unit">
              <span class="time-value">${seconds.toString().padStart(2, '0')}</span>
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
