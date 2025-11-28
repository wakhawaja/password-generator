const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const toggleEye = document.getElementById("toggleEye");
const generateBtn = document.getElementById("generateBtn");
const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");
const strengthStatus = document.getElementById("strengthStatus");

const upperCheck = document.getElementById("upper");
const lowerCheck = document.getElementById("lower");
const numberCheck = document.getElementById("number");
const symbolCheck = document.getElementById("symbol");

const historyList = document.getElementById("historyList");

let passwordHistory = [];

// Character sets
const sets = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  number: "0123456789",
  symbol: "!@#$%^&*()_+{}[]<>?/|~",
};

// Update length label
lengthSlider.oninput = () => {
  lengthValue.textContent = lengthSlider.value;
};

// Generate Password
function generatePassword() {
  let length = parseInt(lengthSlider.value);

  let activeSets = [];
  if (upperCheck.checked) activeSets.push(sets.upper);
  if (lowerCheck.checked) activeSets.push(sets.lower);
  if (numberCheck.checked) activeSets.push(sets.number);
  if (symbolCheck.checked) activeSets.push(sets.symbol);

  if (activeSets.length === 0) {
    alert("Select at least one character type!");
    return;
  }

  let password = "";

  // Ensure at least 1 of each selected set
  activeSets.forEach((set) => {
    password += set[Math.floor(Math.random() * set.length)];
  });

  // Fill remaining characters
  const allChars = activeSets.join("");

  while (password.length < length) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }

  // Shuffle
  password = password
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");

  passwordInput.value = password;
  updateStrength(password);
  saveToHistory(password);
}

// Strength Checker
function updateStrength(password) {
  let strength = 0;

  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[!@#$%^&*()_+{}\[\]<>?/|~]/.test(password)) strength++;
  if (password.length >= 14) strength++;

  if (strength <= 2) {
    strengthStatus.textContent = "Weak";
    strengthStatus.className = "weak";
  } else if (strength === 3) {
    strengthStatus.textContent = "Medium";
    strengthStatus.className = "medium";
  } else {
    strengthStatus.textContent = "Strong";
    strengthStatus.className = "strong";
  }
}

// Save history
function saveToHistory(pass) {
  passwordHistory.unshift(pass);
  if (passwordHistory.length > 6) passwordHistory.pop();

  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = "";
  passwordHistory.forEach((p) => {
    let li = document.createElement("li");
    li.textContent = p;
    historyList.appendChild(li);
  });
}

// Copy password
copyBtn.onclick = () => {
  navigator.clipboard.writeText(passwordInput.value);
  copyBtn.style.transform = "scale(1.2)";
  setTimeout(() => (copyBtn.style.transform = "scale(1)"), 200);
};

// Show/Hide password
toggleEye.onclick = () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleEye.src = "images/eye-open.png";
  } else {
    passwordInput.type = "password";
    toggleEye.src = "images/eye.png";
  }
};

// Theme toggle
document.getElementById("themeToggle").addEventListener("change", () => {
  document.body.classList.toggle("dark");
});

// Generate on button click
generateBtn.addEventListener("click", generatePassword);

// Default hidden password
passwordInput.type = "password";
