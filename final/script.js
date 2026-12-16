// Maryna Yehereva
// Pre-selects the boat in the inquiry form.
// Example: contact.html?boat=terhi-475 selects "Terhi 475 Twin C".

// 1. Read the ?boat=... part of the page address
const params = new URLSearchParams(window.location.search);
const boatFromUrl = params.get("boat");

// 2. Find the dropdown list in the form
const boatSelect = document.getElementById("boat");

// 3. Go through the options and select the one that matches
if (boatFromUrl && boatSelect) {
  for (const option of boatSelect.options) {
    if (option.value === boatFromUrl) {
      option.selected = true;
    }
  }
}
