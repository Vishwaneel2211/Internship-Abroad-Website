/* Hero video controls: play/pause, restart, mute. Load AFTER script.js */
(() => {
  'use strict';
  const v = document.getElementById('introVideo');
  if (!v) return;
  const $ = id => document.getElementById(id);
  const box = $('heroVideo'), playBtn = $('hvPlay'), muteBtn = $('hvMute'), big = $('hvBig');
  const setIcon = (btn, cls) => { btn.firstElementChild.className = 'fa-solid ' + cls; };

  const sync = () => {
    const playing = !v.paused && !v.ended;
    box.classList.toggle('is-paused', !playing);
    playBtn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
    setIcon(playBtn, playing ? 'fa-pause' : 'fa-play');
  };
  const toggle = () => (v.paused || v.ended) ? v.play().catch(() => {}) : v.pause();

  playBtn.addEventListener('click', toggle);
  big.addEventListener('click', toggle);
  v.addEventListener('click', toggle);
  $('hvRestart').addEventListener('click', () => { v.currentTime = 0; v.play().catch(() => {}); });
  muteBtn.addEventListener('click', () => {
    v.muted = !v.muted;
    muteBtn.setAttribute('aria-label', v.muted ? 'Unmute video' : 'Mute video');
    setIcon(muteBtn, v.muted ? 'fa-volume-xmark' : 'fa-volume-high');
  });
  ['play', 'pause', 'ended'].forEach(e => v.addEventListener(e, sync));
  sync();

  // No autoplay: the video stays paused (poster + big play button) until the visitor clicks play.
})();