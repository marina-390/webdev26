// Maryna Yehereva
// 1) Pre-selects the boat in the inquiry form.
//    Example: contact.html?boat=terhi-475 selects "Terhi 475 Twin C".
// 2) Shows a thank you message when the form is sent (same idea as in S10).

// ---------- Pre-select the boat ----------

// Read the ?boat=... part of the page address
const params = new URLSearchParams(window.location.search);
const boatFromUrl = params.get("boat");

// Find the dropdown list in the form
const boatSelect = document.getElementById("boat");

// Go through the options and select the one that matches
if (boatFromUrl && boatSelect) {
  for (const option of boatSelect.options) {
    if (option.value === boatFromUrl) {
      option.selected = true;
    }
  }
}

// ---------- Thank you message ----------

const form = document.querySelector("#entry-form");

if (form) {
  const formStatus = document.querySelector("#form-status");

  // Hide the old message when the user starts typing again
  form.addEventListener("input", () => {
    formStatus.textContent = "";
  });

  // This runs only when all required fields are valid
  form.addEventListener("submit", (event) => {
    // Stop the page from reloading
    event.preventDefault();

    // Read the values before the form is cleared
    const name = form.elements["name"].value;
    const boatOption = boatSelect.options[boatSelect.selectedIndex];

    let message = "Thank you, " + name + "! We have received your inquiry";
    if (boatOption.value !== "") {
      message += " about " + boatOption.textContent.split(" – ")[0];
    }
    message += " and will reply within two working days.";

    form.reset();

    // Show the message in bold (textContent keeps it safe as plain text)
    formStatus.textContent = "";
    const strong = document.createElement("strong");
    strong.textContent = message;
    formStatus.appendChild(strong);
  });
}
