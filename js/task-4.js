const form = document.querySelector(".login-form");
form.addEventListener("submit", handlerSub);

function handlerSub(event) {
  event.preventDefault();
  const form = event.target;
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value.trim().toLowerCase();
  if (email === "" || password === "") {
    return alert("All form fields must be filled in");
  } else {
    const userData = {
      email: `${email}`,
      password: `${password}`,
    };
    form.reset();
    return console.log(userData);
  }
}
