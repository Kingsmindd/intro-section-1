let hamburger = document.querySelector("#hamburger");

let mobileMenu = document.querySelector("#mobileMenu");

let bars = document.querySelectorAll("#bar");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("opacity-0");
  mobileMenu.classList.toggle("bg-white-100");

  mobileMenu.classList.toggle("scale-y-0");

  mobileMenu.classList.toggle("scale-y-100");

  bars[1].classList.toggle("opacity-0");

  bars[0].classList.toggle("rotate-45");
  bars[0].classList.toggle("translate-y-3");

  bars[2].classList.toggle("-rotate-45");
  bars[2].classList.toggle("-translate-y-2");
});

let featuresBtn = document.querySelector("#featuresBtn");

let featuresMenu = document.querySelector("#featuresMenu");

featuresBtn.addEventListener("click", () => {
  featuresMenu.classList.toggle("hidden");

  // featuresArrowUp.classList.toggle("hidden");

  featuresArrowUp.classList.toggle("rotate-180");
});

let companyBtn = document.querySelector("#companyBtn");

let companyMenu = document.querySelector("#companyMenu");

let companyBtnDown = document.querySelector("#companyBtnDown");

let compantBtnArrow = document.querySelector("#companyBtnArrow");

companyBtn.addEventListener("click", () => {
  companyMenu.classList.toggle("hidden");
  compantBtnArrow.classList.toggle("rotate-180");
});

let deskFeatureBtn = document.querySelector("#deskFeatureBtn");

let deskFeaturesMenu = document.querySelector("#deskFeaturesMenu");

deskFeatureBtn.addEventListener("click", () => {
  deskFeaturesMenu.classList.toggle("opacity-0");
  deskFeaturesMenu.classList.toggle("bg-white");

  deskFeaturesArrow.classList.toggle("rotate-180");
});

let deskCompanyBtn = document.querySelector("#deskCompanyBtn");

let deskCompanyMenu = document.querySelector("#deskCompanyMenu");

let deskFeaturesArrow = document.querySelector("#deskFeaturesArrow");

let deskCompanyBtnArrow = document.querySelector("#deskCompanyBtnArrow");

deskCompanyBtn.addEventListener("click", () => {
  deskCompanyMenu.classList.toggle("opacity-0");
  deskCompanyMenu.classList.toggle("bg-white");

  deskCompanyBtnArrow.classList.toggle("rotate-180");
});

let featuresArrowDown = document.querySelector("#featuresArrowDown");

let featuresArrowUp = document.querySelector("#featuresArrowUp");
