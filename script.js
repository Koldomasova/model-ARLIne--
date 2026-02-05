// header menu
document.addEventListener("DOMContentLoaded", function(){
    document.getElementById('menu-mobil').addEventListener("click", function(){
        document.querySelector("header").classList.toggle("open");
    })
})


const slides = document.querySelectorAll('.slider-baner-header');
const prevBtn = document.querySelector('.arrow-left');
const nextBtn = document.querySelector('.arrow-right');
let currentSlide = 0;

function showSlide(index){
    // скрываем все слайды
slides.forEach(slide => {
    slide.classList.remove('active'); 
}); 

slides[index].classList.add('active');
currentSlide = index;

// проверяем границы

// if(index > slides.length){
//     currentSlide = 0; 
// }else if (index < 0){
// currentSlide = slides.length - 1; 
// }else {
//     currentSlide = index;
// }

// показываем текущий слайд

// slides[currentSlide].classList.add('active');
}

// обработчик событий для кнопок

prevBtn.addEventListener('click', ()=> {
    let newIndex = currentSlide - 1; 
    if(newIndex < 0 ){
        newIndex = slides.length - 1; 

    }
    showSlide(newIndex)
}); 

nextBtn.addEventListener('click', () => {
    let newIndex = currentSlide + 1; 
    if(newIndex >= slides.length){
        newIndex= 0; 
    }
    showSlide(newIndex);
})

// инициализация
// показываем первый слайд

showSlide(currentSlide);

function showSlide(index){
    console.log('Показываем слайд:', index);
    slides.forEach(slide => slide.classList.remove('active')); 
    slides[index].classList.add('active');
    currentSlide = index;
}


