const translations = {
  en: {
    registrationForm: "Registration Form",
    registerNow: "Register Now",
    speaker: "Speaker",
    fullName: "Full Name",
    email: "Email",
    designation: "Designation",
    country: "Country",
    selectCountry: "Select your country",
    organization: "Organization",
    phone: "Phone",
    nationality: "Nationality",
    selectNationality: "Select your nationality",
    photo: "Photo",
    paperTitle: "Paper Title",
    uploadPresentation: "Upload Presentation",
    abstract: "Abstract",
    bioSummary: "Bio Summary",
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
    chooseFile: "Choose File",
    noFileChosen: "No file chosen",
  },
  ar: {
    registrationForm: "نموذج التسجيل",
    registerNow: "سجل الآن",
    speaker: "المتحدث",
    fullName: "الاسم الكامل",
    email: "البريد الإلكتروني",
    designation: "المسمى الوظيفي",
    country: "الدولة",
    selectCountry: "اختر دولتك",
    organization: "المنظمة",
    phone: "الهاتف",
    nationality: "الجنسية",
    selectNationality: "اختر جنسيتك",
    photo: "الصورة",
    paperTitle: "عنوان الورقة",
    uploadPresentation: "تحميل العرض التقديمي",
    abstract: "الملخص",
    bioSummary: "السيرة الذاتية",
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
    chooseFile: "اختر ملف",
    noFileChosen: "لم يتم اختيار ملف",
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
    document.querySelector(".hero img.english").classList.remove("active");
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
      element.placeholder = element.getAttribute(`data-placeholder-${lang}`);
    });

  // Update select options
  document.getElementById("country").querySelector("option").textContent =
    translations[lang].selectCountry;
  document.getElementById("nationality").querySelector("option").textContent =
    translations[lang].selectNationality;

  // Update file input labels
  document.querySelectorAll('.custom-file-input').forEach(input => {
    const label = input.nextElementSibling;
    const fileLabel = label.querySelector('.file-label');
    const fileName = label.querySelector('.file-name');
    
    fileLabel.textContent = translations[lang].chooseFile;
    fileName.textContent = translations[lang].noFileChosen;
  });
}

function initializeFileInputs() {
  document.querySelectorAll('.custom-file-input').forEach(input => {
    const label = input.nextElementSibling;
    const fileName = label.querySelector('.file-name');
    
    input.addEventListener('change', function(e) {
      if (this.files && this.files.length > 0) {
        fileName.textContent = this.files[0].name;
      } else {
        const lang = document.documentElement.lang;
        fileName.textContent = translations[lang].noFileChosen;
      }
    });
  });
}

const languageToggle = document.getElementById("languageToggle");
languageToggle.onclick = () => {
  const newLang = document.documentElement.lang === "en" ? "ar" : "en";
  changeLanguage(newLang);
  languageToggle.innerHTML =
    newLang === "en" ? "<span>ع</span>" : "<span>En</span>";
};

// Initialize the page in English
document.addEventListener('DOMContentLoaded', function() {
  initializeFileInputs();
  changeLanguage("en");
});