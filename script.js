const sec = document.getElementById("sec-pointer");
const min = document.getElementById("min-pointer");
const hr = document.getElementById("hour-pointer");

const deg = 360;
const initPointerPosition = 170;

function getTime() {
  const date = new Date();

  return {
    sec: date.getSeconds(),
    min: date.getMinutes(),
    hr: date.getHours(),
  };
}

function convertIntoDeg() {
  const { sec, min, hr } = getTime();

  const secPointer = (6 * sec + initPointerPosition) % deg;
  const minPointer = (min * 6 + initPointerPosition) % deg;
  const hrPointer = (hr * 6 + initPointerPosition) % deg;

  return {
    sec: secPointer,
    min: minPointer,
    hr: hrPointer,
  };
}

setInterval(function () {
  const pointer = convertIntoDeg();

  sec.style.setProperty("--sec", `${pointer.sec}deg`);
  min.style.setProperty("--min", `${pointer.min}deg`);
  hr.style.setProperty("--hr", `${pointer.hr}deg`);
}, 1000);
