// 어두운 화면: <html>에 "night" 클래스를 붙였다 뗍니다.
const html = document.documentElement;
const btn = document.getElementById("mode-btn");

function setNight(on) {
  html.classList.toggle("night", on);
  btn.setAttribute("aria-pressed", String(on));
  btn.textContent = on ? "밝은 화면" : "어두운 화면";
}

let saved = null;
try { saved = localStorage.getItem("mode"); } catch (e) {}
const deviceDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setNight(saved ? saved === "night" : deviceDark);

btn.addEventListener("click", () => {
  const on = !html.classList.contains("night");
  setNight(on);
  try { localStorage.setItem("mode", on ? "night" : "day"); } catch (e) {}
});
