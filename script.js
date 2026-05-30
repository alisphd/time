const targetDate = new Date("2026-08-15T00:00:00");

const places = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
};

function pad(value, length) {
  return String(value).padStart(length, "0");
}

function buildDigit(value) {
  const digit = document.createElement("div");
  const number = document.createElement("span");

  digit.className = "digit";
  digit.dataset.digit = value;
  number.className = "number";
  number.textContent = value;
  digit.append(number);
  return digit;
}

function updateDigit(element, value) {
  if (element.dataset.digit === value) {
    return;
  }

  const oldNumber = element.querySelector(".number");
  const newNumber = document.createElement("span");

  element.dataset.digit = value;
  oldNumber.classList.add("exit");
  newNumber.className = "number enter";
  newNumber.textContent = value;
  element.append(newNumber);

  oldNumber.addEventListener("animationend", () => oldNumber.remove(), {
    once: true,
  });
  newNumber.addEventListener("animationend", () => {
    newNumber.classList.remove("enter");
  }, {
    once: true,
  });
}

function renderDigits(element, value) {
  const existing = element.dataset.value || "";

  if (existing.length !== value.length) {
    element.replaceChildren(...[...value].map((digit) => buildDigit(digit)));
  } else {
    [...value].forEach((digit, index) => {
      updateDigit(element.children[index], digit);
    });
  }

  element.dataset.value = value;
}

function updateCountdown() {
  const remaining = Math.max(0, targetDate.getTime() - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  renderDigits(places.days, pad(days, 3));
  renderDigits(places.hours, pad(hours, 2));
  renderDigits(places.minutes, pad(minutes, 2));
  renderDigits(places.seconds, pad(seconds, 2));
}

updateCountdown();
setInterval(updateCountdown, 1000);
