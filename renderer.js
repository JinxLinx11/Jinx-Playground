const testHandBtn = document.getElementById('test-hand');
const playGameBtn = document.getElementById('play-game');

testHandBtn.addEventListener('click', () => {
  if (confirm("Start Hand Tracking?\n\nMake sure your camera is working!")) {
    window.electronAPI.launchHandTracking();
  }
});

playGameBtn.addEventListener('click', () => {
  window.electronAPI.openGame();
});