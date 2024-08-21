const translations = {
  en: {
    registrationForm: "Registration Form",
    registerNow: "Register Now",
    participant: "Participant",
    fullName: "Full Name",
    email: "Email",
    designation: "Designation",
    country: "Country",
    selectCountry: "Select your country",
    organization: "Organization",
    phone: "Phone",
    representation: "Representation",
    selectRepresentation: "Select your representation",
    purpose: "Purpose",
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
  },
  ar: {
    registrationForm: "نموذج التسجيل",
    registerNow: "سجل الآن",
    participant: "المشارك",
    fullName: "الاسم الكامل",
    email: "البريد الإلكتروني",
    designation: "المسمى الوظيفي",
    country: "الدولة",
    selectCountry: "اختر دولتك",
    organization: "المنظمة",
    phone: "الهاتف",
    representation: "التمثيل",
    selectRepresentation: "اختر تمثيلك",
    purpose: "الغرض",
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
  },
};

function changeLanguage(lang) {
  document.documentElement.lang = lang;
  document.body.classList.toggle("rtl", lang === "ar");
  document.querySelectorAll("[data-translate]").forEach((element) => {
    const key = element.getAttribute("data-translate");
    element.textContent = translations[lang][key];
  });

  if (lang === "ar") {
    document.body.style.textAlign = "right";
    document
      .querySelector(".hero img.english")
      .classList.remove("active");
    document.querySelector(".hero img.arabic").classList.add("active");
  } else {
    document.body.style.textAlign = "left";
    document.querySelector(".hero img.arabic").classList.remove("active");
    document.querySelector(".hero img.english").classList.add("active");
  }

  // Update placeholders
  document
    .querySelectorAll(
      "input[data-placeholder-en], textarea[data-placeholder-en]"
    )
    .forEach((element) => {
      element.placeholder = element.getAttribute(
        `data-placeholder-${lang}`
      );
    });

  // Update select options
  document.getElementById("country").querySelector("option").textContent =
    translations[lang].selectCountry;
  document
    .getElementById("representation")
    .querySelector("option").textContent =
    translations[lang].selectRepresentation;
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