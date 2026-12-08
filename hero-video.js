/* Hero video controls: play/pause, restart, mute. Load AFTER script.js */
(() => {
  'use strict';
  const v = document.getElementById('introVideo');
  if (!v) return;
  const $ = id => document.getElementById(id);
  const box = $('heroVideo'), playBtn = $('hvPlay'), muteBtn = $('hvMute'), big = $('hvBig');
  const restartBtn = $('hvRestart'), seek = $('hvSeek'), currentTime = $('hvCur'), durationLabel = $('hvDur');
  const status = $('hvStatus');
  const setIcon = (btn, cls) => { btn.firstElementChild.className = 'fa-solid ' + cls; };

  const sync = () => {
    const playing = !v.paused && !v.ended;
    box.classList.toggle('is-paused', !playing);
    playBtn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
    setIcon(playBtn, playing ? 'fa-pause' : 'fa-play');
  };
  const formatTime = seconds => {
    const total = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
    const minutes = Math.floor(total / 60);
    const remainder = String(total % 60).padStart(2, '0');
    return minutes >= 60
      ? `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}:${remainder}`
      : `${minutes}:${remainder}`;
  };
  const updateTimeline = () => {
    const duration = Number.isFinite(v.duration) ? v.duration : 0;
    currentTime.textContent = formatTime(v.currentTime);
    durationLabel.textContent = formatTime(duration);
    seek.disabled = duration === 0;
    if (!seek.matches(':active')) {
      seek.value = duration ? String(Math.round(v.currentTime / duration * Number(seek.max))) : '0';
    }
  };
  const startPlayback = () => {
    status.textContent = '';
    v.play().catch(() => {
      status.textContent = 'Video playback could not start. Please try again later.';
      sync();
    });
  };
  const toggle = () => (v.paused || v.ended) ? startPlayback() : v.pause();

  playBtn.addEventListener('click', toggle);
  big.addEventListener('click', toggle);
  v.addEventListener('click', toggle);
  restartBtn.addEventListener('click', () => { v.currentTime = 0; startPlayback(); });
  muteBtn.addEventListener('click', () => {
    v.muted = !v.muted;
    muteBtn.setAttribute('aria-label', v.muted ? 'Unmute video' : 'Mute video');
    setIcon(muteBtn, v.muted ? 'fa-volume-xmark' : 'fa-volume-high');
  });
  seek.addEventListener('input', () => {
    if (!Number.isFinite(v.duration) || v.duration <= 0) return;
    v.currentTime = Number(seek.value) / Number(seek.max) * v.duration;
    updateTimeline();
  });
  ['play', 'pause', 'ended'].forEach(e => v.addEventListener(e, sync));
  ['loadedmetadata', 'durationchange', 'timeupdate', 'seeked'].forEach(e => v.addEventListener(e, updateTimeline));
  v.addEventListener('error', () => {
    status.textContent = 'The introduction video could not be loaded.';
    console.error('The introduction video failed to load.', v.error);
  });
  v.addEventListener('play', () => { status.textContent = ''; });
  updateTimeline();
  sync();

  // No autoplay: the video stays paused (poster + big play button) until the visitor clicks play.
})();