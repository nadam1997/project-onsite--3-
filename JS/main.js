// -------------------------------offers--------------------------------------------
// ----------Slider------------
let index = 0;
let slides = document.querySelector(`.slides`);
let total = slides.children.length;

function autoPlay() {
  return setInterval(() => {
    index++;
    if (index >= total) index = 0;
    slides.style.transform = `translateX(-${index * 100}%)`;
  }, 3500);
}
let auto = autoPlay();

document.getElementById(`next`).onclick = function () {
  index++;
  if (index >= total) index = 0;
  slides.style.transform = `translateX(-${index * 100}%)`;
  clearInterval(auto);
  auto = autoPlay();
};
document.getElementById(`prev`).onclick = function () {
  index--;
  if (index < 0) index = total - 1;
  slides.style.transform = `translateX(-${index * 100}%)`;
  clearInterval(auto);
  auto = autoPlay();
};

document.querySelector(`.slider`).addEventListener(`mouseover`, () => {
  clearInterval(auto);
});
document.querySelector(`.slider`).addEventListener(`mouseleave`, () => {
  auto = autoPlay();
});
// ----------Slide end------------
// -------------------gallary----------------------------------------------------

var BtnClose = document.getElementById("g-close");
var nextBtn = document.getElementById("g-next");
var prevBtn = document.getElementById("g-prev");
var BoxContainer = document.getElementById("boxContainer");
var boxItem = document.getElementById("boxItem");
var boxItemImg = document.getElementById("boxItem-img");
var images = document.querySelectorAll(".img-gallery img");
var currentIndex = 0;

// var imagesArr = [];
// for (var i = 0; i < images.length; i++) {
//     imagesArr.push(images[i]);
// }

// function showImage(index) {
//     boxItem.style.backgroundImage = "url('" + imagesArr[index].src + "')";
// }
// for (var j = 0; j < imagesArr.length; j++) {
//     (function (j) {
//         imagesArr[j].addEventListener("click", function () {
//             BoxContainer.style.display = "flex";
//             currentIndex = j;
//             showImage(currentIndex);
//         });
//     })(j);
// }
images.forEach((img, index) => {
  img.onclick = () => {
    currentIndex = index;
    BoxContainer.style.display = "flex";
    boxItemImg.src = images[currentIndex].src;
  };
});

BtnClose.onclick = function () {
  BoxContainer.style.display = "none";
};
nextBtn.onclick = () => {
  currentIndex++;
  if (currentIndex >= images.length) {
    currentIndex = 0;
  }
  boxItemImg.src = images[currentIndex].src;
};
prevBtn.onclick = () => {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }
  boxItemImg.src = images[currentIndex].src;
};
BoxContainer.addEventListener("click", function (event) {
  if (event.target === BoxContainer) {
    BoxContainer.style.display = "none";
  }
});
// --------------------------contact----------------------------------->>
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var subject = document.getElementById("subject").value.trim();
  var message = document.getElementById("message").value.trim();

  var nameError = document.getElementById("name-error");
  var emailError = document.getElementById("email-error");
  var subjectError = document.getElementById("subject-error");
  var messageError = document.getElementById("message-error");

  nameError.textContent = "";
  emailError.textContent = "";
  subjectError.textContent = "";
  messageError.textContent = "";

  var valid = true;

  if (name === "") {
    nameError.textContent = "Please enter your name.";
    valid = false;
  } else if (name.length < 3 || name.length > 15) {
    nameError.textContent = "Name must be 3-15 characters.";
    valid = false;
  }

  if (email === "") {
    emailError.textContent = "Please enter your email.";
    valid = false;
  }

  if (subject !== "" && subject.length < 3) {
    subjectError.textContent = "Subject must be at least 3 characters.";
    valid = false;
  }

  if (message !== "" && message.length < 5) {
    messageError.textContent = "Message must be at least 5 characters.";
    valid = false;
  }

  if (valid == true) {
    alert("Form submitted successfully!");
    e.target.submit();
    return true;
  }
  if (valid == false) {
    return false;
  }
});
