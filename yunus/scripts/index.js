function toggleMenu() {
  const menuLinks = document.getElementById("menuLinks");
  if (menuLinks.style.display === "block") {
    menuLinks.style.display = "none";
  } else {
    menuLinks.style.display = "block";
  }
}



 function openPopup() {
  document.getElementById('popup-container').style.display = 'block';
}

function closePopup() {
  document.getElementById('popup-container').style.display = 'none';
}
setTimeout(openPopup, 3000);


function countdown(targetDate) {
const intervalId = setInterval(function() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById('countdown').innerHTML = `Next Loop: <span>${days}</span>D <span>${hours}</span>H <span>${minutes}</span>Min <span>${seconds}</span>S`;

  if (distance <= 0) {
    clearInterval(intervalId);
    document.getElementById('countdown').innerHTML = "Countdown complete!";
  }
}, 1000);
}

const targetDate = new Date("2024-09-19T00:00:00").getTime();
countdown(targetDate);

document.addEventListener('DOMContentLoaded', function () {
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(function (question) {
      question.addEventListener('click', function () {
          const content = this.nextElementSibling;
          this.classList.toggle('open');
          if (content.style.display === 'block') {
              content.style.display = 'none';
          } else {
              content.style.display = 'block';
          }
      });
  });
});

