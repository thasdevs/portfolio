const form = document.getElementById("club-form");
const nickname = document.getElementById("nickname");
const email = document.getElementById("email");
const club = document.getElementById("club");
const bio = document.getElementById("bio");
const bioCount = document.getElementById("bio-count");
const result = document.getElementById("result");

const nicknameError = document.getElementById("nickname-error");
const emailError = document.getElementById("email-error");
const clubError = document.getElementById("club-error");
const bioError = document.getElementById("bio-error");

const fields = [nickname, email, club, bio];

const errorMessages = [
  nicknameError,
  emailError,
  clubError,
  bioError
];

function showError(field, errorElement, message) {
  field.classList.remove("is-valid");
  field.classList.add("is-invalid");
  field.setAttribute("aria-invalid", "true");
  errorElement.textContent = message;

  return false;
}

function showOk(field, errorElement) {
  field.classList.remove("is-invalid");
  field.classList.add("is-valid");
  field.setAttribute("aria-invalid", "false");
  errorElement.textContent = "";

  return true;
}

function checkNickname() {
  const value = nickname.value.trim();
  const length = Array.from(value).length;

  if (length < 2 || length > 20) {
    return showError(
      nickname,
      nicknameError,
      "must input 2-20 characters"
    );
  }

  return showOk(nickname, nicknameError);
}

function checkEmail() {
  const value = email.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(value)) {
    return showError(
      email,
      emailError,
      "not a valid address"
    );
  }

  return showOk(email, emailError);
}

function checkClub() {
  const allowedClubs = [
    "ชมรมหุ่นยนต์",
    "ชมรมดนตรีไทย",
    "ชมรมบอร์ดเกม"
  ];
  if (!allowedClubs.includes(club.value)) {
    return showError(
      club,
      clubError,
      "pick club"
    );
  }
  return showOk(club, clubError);
}

function checkBio() {
  const length = Array.from(bio.value).length;
  bioCount.textContent = `${length}/100`;
  if (length > 100) {
    return showError(
      bio,
      bioError,
      "introduction no more than 100 characters"
    );
  }
  return showOk(bio, bioError);
}

nickname.addEventListener("input", () => {
  result.textContent = "";
  checkNickname();
});

email.addEventListener("input", () => {
  result.textContent = "";
  checkEmail();
});

club.addEventListener("change", () => {
  result.textContent = "";
  checkClub();
});

bio.addEventListener("input", () => {
  result.textContent = "";
  checkBio();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  result.textContent = "";

  const checks = [
    checkNickname(),
    checkEmail(),
    checkClub(),
    checkBio()
  ];

  const allValid = checks.every((isValid) => isValid);

  if (!allValid) {
    const firstInvalid = form.querySelector(".is-invalid");
    firstInvalid.focus();
    return;
  }

  const submittedNickname = nickname.value.trim();
  const submittedClub = club.value;

  result.textContent =
    `สมัครสำเร็จ! ยินดีต้อนรับ ${submittedNickname} สู่${submittedClub}`;

  form.reset();
  bioCount.textContent = "0/100";

  fields.forEach((field) => {
    field.classList.remove("is-valid", "is-invalid");
    field.removeAttribute("aria-invalid");
  });

  errorMessages.forEach((errorElement) => {
    errorElement.textContent = "";
  });
});