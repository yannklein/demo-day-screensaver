// Live clock (Barcelona time)
const clock = document.getElementById("clock");
const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Madrid",
  weekday: "long",
  hour: "2-digit",
  minute: "2-digit",
});
const tick = () => { clock.textContent = fmt.format(new Date()); };
tick();
setInterval(tick, 1000);

// Soft fade at the loop point so the video doesn't jump-cut
const video = document.querySelector(".bg-video");
video.addEventListener("timeupdate", () => {
  if (!video.duration) return;
  const remaining = video.duration - video.currentTime;
  video.classList.toggle("fading", remaining < 0.7 || video.currentTime < 0.2);
});
// Some browsers block autoplay until interaction: retry on first click/key
const ensurePlaying = () => video.paused && video.play().catch(() => {});
document.addEventListener("click", ensurePlaying);
document.addEventListener("keydown", ensurePlaying);

// Hide the cursor after 2s of inactivity
let idleTimer;
const wake = () => {
  document.body.classList.remove("idle");
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => document.body.classList.add("idle"), 2000);
};
["mousemove", "mousedown", "keydown", "touchstart"].forEach((e) =>
  document.addEventListener(e, wake, { passive: true })
);
wake();

// Press F (or double-click) to toggle fullscreen
const toggleFullscreen = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen().catch(() => {});
};
document.addEventListener("keydown", (e) => {
  if (e.key === "f" || e.key === "F") toggleFullscreen();
});
document.addEventListener("dblclick", toggleFullscreen);
