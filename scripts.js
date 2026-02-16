// ==========================
// Part A: DOM Selection
// ==========================

const greetingMessage = document.getElementById("greeting-message");
const greetingImage = document.getElementById("greeting-image");
const cardContainer = document.querySelector(".card-container");
const buttons = document.querySelectorAll(".controls button");

console.log("Greeting Message:", greetingMessage);
console.log("Greeting Image:", greetingImage);
console.log("Card Container:", cardContainer);
console.log("Buttons:", buttons);

// ==========================
// Part B: Content Modification
// ==========================

// textContent (safe)
greetingMessage.textContent = "Welcome! Click a button below.";

// innerHTML demonstration
document.getElementById("output").innerHTML = 
    "<strong>JavaScript is connected!</strong>";

// ==========================
// Part C: Attribute Modification
// ==========================

function changeImage(src, altText) {
    greetingImage.setAttribute("src", src);
    greetingImage.setAttribute("alt", altText);
    greetingImage.setAttribute("title", altText);

    console.log("Image source changed to:", greetingImage.getAttribute("src"));
}

// ==========================
// Part D: Greeting Functions
// ==========================

function setBirthday() {
    greetingMessage.textContent = "🎉 Happy Birthday!";
    changeImage("images/premium_photo-1663839412026-51a44cfadfb8.avif", "Birthday Image");
    console.log("Birthday greeting selected.");
}

function setHoliday() {
    greetingMessage.textContent = "🎄 Happy Holidays!";
    changeImage("images/holidays-greeting-card-for-winter-happy-holidays-fir-tree-branches-frame-with-lettering-3d-ball-vector.jpg", "Holiday Image");
    console.log("Holiday greeting selected.");
}

function setThankYou() {
    greetingMessage.textContent = "🙏 Thank You So Much!";
    changeImage("images/images.png", "Thank You Image");
    console.log("Thank You greeting selected.");
}

function randomGreeting() {
    const greetings = [
        { text: "🎉 Happy Birthday!", color: "ffcccb", alt: "Birthday Image" },
        { text: "🎄 Happy Holidays!", color: "90ee90", alt: "Holiday Image" },
        { text: "🙏 Thank You!", color: "87ceeb", alt: "Thank You Image" }
    ];

    const randomIndex = Math.floor(Math.random() * greetings.length);
    const selected = greetings[randomIndex];

    greetingMessage.textContent = selected.text;
    changeImage(`images/images.jpg${selected.color}`, selected.alt);

    console.log("Random greeting selected:", selected.text);
}

// ==========================
// Part E: Interactive Features
// ==========================

function personalizeGreeting() {
    const name = prompt("Enter your name:");

    if (name) {
        greetingMessage.textContent = `Hello, ${name}! 🎉`;
        console.log("Personalized greeting for:", name);
    } else {
        greetingMessage.textContent = "Hello there!";
    }
}
