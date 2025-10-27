document.addEventListener("DOMContentLoaded", () => {
  const slidesWrapper = document.querySelector(".slides");
  const slides = document.querySelectorAll(".slides .slide");
  const dots = document.querySelectorAll(".slider-dots .dot");
  const btnLeft = document.querySelector(".slider-btn.left");
  const btnRight = document.querySelector(".slider-btn.right");

  let currentSlide = 0;
  const totalSlides = slides.length;

  function updateSlider() {
    // trượt container slides
    slidesWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;

    // cập nhật dot
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });
  }

  btnRight.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  });

  btnLeft.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentSlide = index;
      updateSlider();
    });
  });

  // khởi tạo hiển thị
  updateSlider();
});
