const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slides = Array.from(slider.querySelectorAll('div'));
const slideCount = slides.length;
let slideIndex = 0;

// Устанавливаем обработчики событий для кнопок
prevButton.addEventListener('click', showPreviousSlide);
nextButton.addEventListener('click', showNextSlide);

// Функция для показа предыдущего слайда
function showPreviousSlide() {
  slideIndex = (slideIndex - 1 + slideCount) % slideCount;
  updateSlider();
}

// Функция для показа следующего слайда
function showNextSlide() {
  slideIndex = (slideIndex + 1) % slideCount;
  updateSlider();
}

// Функция для обновления отображения слайдера
function updateSlider() {
  slides.forEach((slide, index) => {
    if (index === slideIndex) {
      slide.style.display = 'block';
    } else {
      slide.style.display = 'none';
    }
  });
}

// Инициализация слайдера
updateSlider();


const swiper1 = new Swiper('.swiper1', {
  loop: false,
  pagination: {
    el: '.swiper-pagination',
    clickable: true, 
       renderBullet: function (index, className) {
      return '<span class="pagin-bulet  ' + className + '">0' + ( index +  + 1) + '</span>';
    }
  },
  slidesPerView: 1,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',


  },
  // Другие настройки
}); 







const swiper2 = new Swiper('.swiper2', {
  loop: false,
  pagination: {
    el: '.swiper-pagination2',
    clickable: true,
  },
  slidesPerView: 6,
  slidesPerGroup: 6,

}); 




const swiper3 = new Swiper('.swiper3', {
  loop: false,
  slidesPerView: 3,

  spaceBetween: 30,
   
  centeredSlides: false,
  navigation: {
    nextEl: '.swiper-button-next3',
    prevEl: '.swiper-button-prev3',


  },
}); 

function selectSize(element) {
  // Remove selected class from all size elements
  var sizes = document.querySelectorAll('.sizes span');
  sizes.forEach(function(size) {
      size.classList.remove('selected');
  });

  // Add selected class to the clicked element
  element.classList.add('selected');
}

function selectColor(element) {
  // Remove selected class from all color elements
  var colors = document.querySelectorAll('.color-option');
  colors.forEach(function(color) {
      color.classList.remove('selected');
  });

  // Add selected class to the clicked element
  element.classList.add('selected');
}



document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll("#subscribeGroup .button-subscribe");

  buttons.forEach((button) => {
    button.addEventListener("click", function () {
      buttons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");
    });
  });
});


Scroll = document.querySelector(".footer-copyright-btntop");

Scroll.onclick = () =>{
  window.scrollTo(0,0);
};


//TIMER

    

const endDate = new Date("June 16, 2030 15:28:30").getTime();

const countdown = document.getElementById("countdown");
const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");


function updateCountdown() {
  const now = new Date().getTime();
  const distance = endDate - now;

  if (distance > 0) {
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      daysElement.innerHTML = days < 10 ? '0' + days : days;
      hoursElement.innerHTML = hours < 10 ? '0' + hours : hours;
      minutesElement.innerHTML = minutes < 10 ? '0' + minutes : minutes;
      secondsElement.innerHTML = seconds < 10 ? '0' + seconds : seconds;
  } else {
      daysElement.innerHTML = '00';
      hoursElement.innerHTML = '00';
      minutesElement.innerHTML = '00';
      secondsElement.innerHTML = '00';
      clearInterval(interval);
  }
}


const interval = setInterval(updateCountdown, 1000);




//TIMER







///modal
document.getElementById("open-modal-log").addEventListener("click", function(){
  document.getElementById("modal-log").classList.add("open")
});

document.getElementById("close-modal").addEventListener("click", function(){
  document.getElementById("modal-log").classList.remove("open")
});


window.addEventListener('keydown',(e) => {
  if (e.key ==='Escape'){
      document.getElementById("modal-log").classList.remove("open")
  }
});


///Закрити коли клікнули поза модальним вікном
document.querySelector("#modal-log .modal_box1").addEventListener("click", event => {
  event._isClickWidthInModal = true;
});
document.getElementById("modal-log").addEventListener('click', event => {
  if (event._isClickWidthInModal) return;
  event.currentTarget.classList.remove('open');
})

///modal


//home


//document.addEventListener("DOMContentLoaded", function () {
 // const homeClass = document.querySelectorAll(".home-class");

 // homeClass.forEach((button) => {
   // button.addEventListener("click", function () {
     // homeClass.forEach((btn) => btn.classList.remove("active"));
      //this.classList.add("active");
    //});
 // });
//});