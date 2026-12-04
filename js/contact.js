// PART E: CONTACT FORM VALIDATION (contact.html)
// - On submit: preventDefault, check every required field.
// - Show a specific message in the feedback div and add is-invalid.
// - Move focus to the first invalid field.
// - Clear errors as the visitor corrects a field (input event).
// - When valid: show "Thanks, <first name>! ..." in #confirmBox using
//   textContent, remove d-none, and reset the form. No alert().

const form = document.querySelector("#contactForm");
const confirmBox = document.querySelector("#confirmBox");
const firstName = document.querySelector("#firstName");
const email = document.querySelector("#email");
const message = document.querySelector("#message");
const consent = document.querySelector("#consent");

const fields = [
  {
    input: firstName,
    feedback: document.querySelector("#firstNameFeedback"),
    errorMessage: () => "Enter your first name."
  },
  {
    input: email,
    feedback: document.querySelector("#emailFeedback"),
    errorMessage: () => {
      if (email.value.trim() === "") {
        return "Enter your email address.";
      }
      return "Enter a valid email address.";
    }
  },
  {
    input: message,
    feedback: document.querySelector("#messageFeedback"),
    errorMessage: () => {
      if (message.value.trim() === "") {
        return "Enter a message.";
      }
      return "Use at least 10 characters.";
    }
  },
  {
    input: consent,
    feedback: document.querySelector("#consentFeedback"),
    errorMessage: () => "Agree to be contacted."
  }
];

// Return true when a field has a usable value.
function isValid(input) {
  if (input === consent) {
    return input.checked;
  }
  const value = input.value.trim();
  if (value === "") {
    return false;
  }
  if (input === email) {
    const probe = document.createElement("input");
    probe.type = "email";
    probe.value = value;
    return probe.checkValidity();
  }
  if (input === message) {
    return value.length >= 10;
  }
  return true;
}

// Show one field's error message.
function showError(field) {
  field.input.classList.add("is-invalid");
  field.feedback.textContent = field.errorMessage();
}

// Remove one field's error message.
function clearError(field) {
  field.input.classList.remove("is-invalid");
  field.feedback.textContent = "";
}

// Check every field and focus the first problem.
function validateForm() {
  let firstInvalid = null;
  fields.forEach((field) => {
    if (isValid(field.input)) {
      clearError(field);
    } else {
      showError(field);
      if (!firstInvalid) {
        firstInvalid = field.input;
      }
    }
  });
  if (firstInvalid) {
    firstInvalid.focus();
  }
  return firstInvalid === null;
}

fields.forEach((field) => {
  field.input.addEventListener("input", () => {
    if (field.input.classList.contains("is-invalid") && isValid(field.input)) {
      clearError(field);
    }
  });
});

// Check the form, then thank the visitor or show the errors.
function onSubmit(event) {
  event.preventDefault();
  if (!validateForm()) {
    confirmBox.classList.add("d-none");
    confirmBox.textContent = "";
    return;
  }
  const name = firstName.value.trim();
  form.reset();
  fields.forEach(clearError);
  confirmBox.textContent = `Thanks, ${name}! Your message has been received.`;
  confirmBox.classList.remove("d-none");
}

form.addEventListener("submit", onSubmit);
