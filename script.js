// Runs only on the page that has the form
const form = document.getElementById("signup-form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    let valid = true;

    nameError.textContent = "";
    emailError.textContent = "";

    if (name.value.trim().length < 2) {
      nameError.textContent = "Please enter your name (at least 2 letters).";
      valid = false;
    }
    if (!email.value.includes("@") || !email.value.includes(".")) {
      emailError.textContent = "Please enter a valid email address.";
      valid = false;
    }
    if (!valid) return;

    const course = document.getElementById("course").value;
    const level = form.querySelector('input[name="level"]:checked').value;
    const box = document.getElementById("message-box");

    box.style.display = "block";
    box.textContent =
      "Thanks, " + name.value.trim() + "! You are registered for " +
      course + " (" + level + " level). We will email " + email.value + ".";
    form.reset();
  });

  // Live character counter for the message box
  const msg = document.getElementById("note");
  const counter = document.getElementById("counter");
  msg.addEventListener("input", function () {
    counter.textContent = msg.value.length + " / 200 characters";
  });
}
