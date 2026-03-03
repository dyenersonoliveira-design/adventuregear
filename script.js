// Filter products by category /* https://www.w3schools.com/howto/howto_js_filter_elements.asp#gsc.tab=0 */ 
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter-btn");
  const products = document.querySelectorAll(".product");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.category;
      const type = btn.dataset.filter;

      products.forEach((product) => {
        const matchesCategory = category === "all" || product.classList.contains(category);
        const matchesType = !type || product.classList.contains(type);
        product.style.display = matchesCategory && matchesType ? "" : "none";
      });
    });
  });
});

//Form validation tutorial: https://www.youtube.com/watch?v=e7ZgdFcKsoI; https://www.youtube.com/watch?v=zNIfyHbVbYw
// Validation Contact /*"https://getbootstrap.com/docs/5.3/forms/validation/"; */ 

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("contactForm");
  const output = document.getElementById("formMessage");

  if (!form) return;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Valid e-mail format
  // https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/email" - email validator
  //https://www.youtube.com/watch?v=jbzZUuN1sRA
  // Form to validate Irish phone numbers

  function irishPhone(rawPhone) {
    const phone = rawPhone.replace(/[\s\-()]/g, "");
    cconst intl = /^\+353\d{9}$/; // +353 + 9 digits
    const local = /^0\d{9}$/;    // 0 + 9 digits
    return intl.test(phone) || local.test(phone);
  }

  // If the camp is not filled correctly we have an alert message - https://www.youtube.com/watch?v=CYlNJpltjMM
  function showMessage(type, text) {
    output.innerHTML = `
      <div class="alert alert-${type} mb-0" role="alert">
        ${text}
      </div>`;
  }

  function setInvalid(element) {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
  }

  function setValid(element) {
    element.classList.remove("is-invalid");
    element.classList.add("is-valid");
  }
  form.addEventListener("submit", (e) => {

    // https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
    e.preventDefault();

    // Clear previous message
    output.innerHTML = "";

    // Get form elements from the page to validate them 
    const nameEl = document.getElementById("name");
    const emailEl = document.getElementById("email");
    const phoneEl = document.getElementById("phone");
    const queryEl = document.getElementById("query");
    const messageEl = document.getElementById("message");

    // Get trimmed values (remove spaces from the inputed data on the form to validate them)
    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const phone = phoneEl.value.trim();
    const query = queryEl.value.trim();
    const message = messageEl.value.trim();

    let isValid = true;

    // Validate Name 
    if (!name) {
      setInvalid(nameEl);
      isValid = false;
    } else {
      setValid(nameEl);
    }

    // Validate Email 
    if (!email || !emailPattern.test(email)) {
      setInvalid(emailEl);
      isValid = false;
    } else {
      setValid(emailEl);
    }

    // Validate Phone 
    if (!phone || !irishPhone(phone)) {
      setInvalid(phoneEl);
      isValid = false;
    } else {
      setValid(phoneEl);
    }

    // Validate Query Type 
    if (!query) {
      setInvalid(queryEl);
      isValid = false;
    } else {
      setValid(queryEl);
    }

    // Validate Message (required + minimum 10 characters)
    if (!message || message.length < 10) {
      setInvalid(messageEl);
      isValid = false;
    } else {
      setValid(messageEl);
    }
    // If any validation fail the system will send a message.
    if (!isValid) {
      showMessage("danger", "Please fix fields before submitting.");
      return;
    }

    // Remove validation classes
    [nameEl, emailEl, phoneEl, queryEl, messageEl].forEach(el => {
      el.classList.remove("is-valid", "is-invalid");
    });

  });

});
