// Support details: the only two values to change. Leave one empty ("") to hide that option.
// If you change UPI_ID, regenerate support/upi-qr.svg too (see README → "Changing the support details").
const UPI_ID = "focusmode@ptaxis";
const KOFI_URL = "";

const upiCard = document.getElementById("upi-card");
const kofiCard = document.getElementById("kofi-card");

if (UPI_ID) {
  document.getElementById("upi-id").textContent = UPI_ID;
  const copy = document.getElementById("copy");
  copy.addEventListener("click", async () => {
    await navigator.clipboard.writeText(UPI_ID);
    copy.textContent = "Copied ✓";
    setTimeout(() => (copy.textContent = "Copy"), 1800);
  });
} else {
  upiCard.hidden = true;
}

if (KOFI_URL) document.getElementById("kofi").href = KOFI_URL;
else kofiCard.hidden = true;

// With only one option, centre it
if (upiCard.hidden !== kofiCard.hidden) document.querySelector(".cards").style.gridTemplateColumns = "minmax(0, 380px)";
document.querySelector(".cards").style.justifyContent = "center";
