
const testimonials = [
    {img: "./profile image.avif",
        text: "Thank you for making it painless, pleasant and most of all hassle free! I wish I would have thought of it first. The very best.",
        userName: "Constantine V"
    },
    {
        img: "./img2.avif",
        text:"I would also like to say thank you to all your staff. Wow what great service, I love it! Apple impressed me on multiple levels.",
        userName: "Rosetta Q"
    },
    {
        img: "./img3.avif",
        text: "This is simply unbelievable! I would be lost without Apple. The very best. Not able to tell you how happy I am with Apple.",
        userName: "Cherise G"
    }
]
const container = document.getElementById("container");
let currentIndex = 0;
function showTestimonial() {
  container.innerHTML = `
    <img src="${testimonials[currentIndex].img}" alt="">
    <p>${testimonials[currentIndex].text}</p>
    <h3>${testimonials[currentIndex].userName}</h3>
  `;

  currentIndex++;

  if (currentIndex === testimonials.length) {
    currentIndex = 0;
  }
}

showTestimonial(); // show immediately

setInterval(showTestimonial, 5000);

