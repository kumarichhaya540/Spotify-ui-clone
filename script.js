let playing = false;

function togglePlay() {
  const btn = document.querySelector(".player button");

  if (!playing) {
    btn.innerText = "⏸ Pause";
    playing = true;
  } else {
    btn.innerText = "▶ Play";
    playing = false;
  }
}
