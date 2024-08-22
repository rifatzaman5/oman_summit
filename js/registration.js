document.addEventListener('DOMContentLoaded', function() {
  const languageToggle = document.getElementById('languageToggle');
  const heroImage = document.getElementById('heroImage');
  let isEnglish = true;

  languageToggle.addEventListener('click', function() {
    if (isEnglish) {
      heroImage.src = './images/Arabic.jpg';
      heroImage.alt = 'المنتدى العربي الثاني لإحصاءات السياحة';
      languageToggle.innerHTML = '<span>En</span>';
    } else {
      heroImage.src = './images/English.jpg';
      heroImage.alt = '2nd Arab Forum for Tourism Statistics';
      languageToggle.innerHTML = '<span>ع</span>';
    }
    isEnglish = !isEnglish;
  });

  function initializeFileInputs() {
    document.querySelectorAll('.custom-file-input').forEach(input => {
      const label = input.nextElementSibling;
      const fileName = label.querySelector('.file-name');
      
      input.addEventListener('change', function(e) {
        if (this.files && this.files.length > 0) {
          fileName.textContent = this.files[0].name;
        } else {
          fileName.textContent = 'No file chosen';
        }
      });
    });
  }

  initializeFileInputs();
});