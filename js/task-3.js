const form = document.querySelector("#name-input");
const output = document.querySelector("#name-output");
function handlerName(event) {
  const trimedValue = event.target.value.trim();
  if (trimedValue === "") {
    output.textContent = "Anonimous";
  } else {
    output.textContent = trimedValue;
  }
}

form.addEventListener("input", handlerName);
