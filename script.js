document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let response = document.getElementById("responseMsg");

  if (name === "" || email === ""|| message === "") {
    response.style.color = "red";
    response.textContent = " Please fill all fields!";
  } else if (!validateEmail(email)) {
    response.style.color = "red";
    response.textContent = " Please enter a valid email!";
  } else {
    response.style.color = "green";
    response.textContent = " Thank you for contacting us, " + name + "! We'll respond soon.";
    document.getElementById("contactForm").reset();
  }
});
// it is from chatgpt
function validateEmail(email) {
  let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  return pattern.test(email);
}

