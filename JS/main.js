let collapsedNav = document.querySelector("nav .navbar-collapse");
let toggler = document.querySelector("nav .navbar-toggler");
let search = document.querySelector("nav form input");

let productLi = document.querySelectorAll(".heading li");
let productDesc = document.querySelectorAll(".description p");

let navbar = document.querySelector("nav");

let runBtn = document.querySelector(".code .code-snippet button");
let codeBlock = document.querySelector(".code .code-snippet pre code textarea");
let outputBox = document.querySelector(".code .output .output-area");

let about = document.querySelector(".about");
let aboutNum = document.querySelectorAll(".about .rate .box .num");
let aboutPercent = document.querySelector(".about .rate .box .percent");

// navbar collapse on click outside
document.onclick = (e) => {
  if (
    !e.target.closest(".navbar-toggler") &&
    toggler.getAttribute("aria-expanded") == "true" &&
    !e.target.closest(".navbar-collapse")
  ) {
    toggler.click();
  }
};

// navbar scroll handling
let lastScroll = window.scrollY;
window.addEventListener("scroll", () => {
  let currentScroll = window.scrollY;
  if (currentScroll < lastScroll - 10) {
    navbar.classList.add("scrolled");
  } else if (currentScroll > lastScroll + 10) {
    navbar.classList.remove("scrolled");
  }
  lastScroll = currentScroll;
});

// search input placeholder handling
search.onfocus = () => {
  search.placeholder = "";
};
search.onblur = () => {
  search.placeholder = "Search";
};

// about section number counter

let aboutStarted = false;
window.onscroll = () => {
  // about section
  if (window.scrollY >= about.offsetTop - 300 && !aboutStarted) {
    aboutStarted = true;

    aboutNum.forEach((num) => {
      let count = 0;
      let maxCount = parseInt(num.dataset.num);
      let interval = setInterval(() => {
        count += maxCount / 100;
        if (count > maxCount) {
          clearInterval(interval);
        } else {
          num.textContent = Math.floor(count);
        }
      }, 10);
    });

    let percentCount = 0;
    let maxPercent = parseInt(aboutPercent.dataset.num);
    let percentInterval = setInterval(() => {
      percentCount += maxPercent / 100;
      if (percentCount > maxPercent) {
        clearInterval(percentInterval);
      } else {
        aboutPercent.textContent = Math.floor(percentCount) + "%";
      }
    }, 10);
  }
};

// code runner
runBtn.onclick = function () {
  outputBox.innerHTML = "";

  let code = codeBlock.value;

  let originalLog = console.log;

  console.log = function (text) {
    outputBox.innerHTML += text + "<br>";
  };

  try {
    eval(code);
  } catch (err) {
    outputBox.innerHTML = "Error: " + err.message;
  }

  console.log = originalLog;
};

// add active on li and remove d-none from description

productLi.forEach((li) => {
  li.addEventListener("click", () => {
    // active tab
    productLi.forEach((k) => k.classList.remove("active"));
    li.classList.add("active");

    // active content
    const clickedData = li.dataset.desc;

    productDesc.forEach((d) => {
      d.classList.remove("active");
      if (d.dataset.desc == clickedData) {
        d.classList.add("active");
      }
    });
  });
});
