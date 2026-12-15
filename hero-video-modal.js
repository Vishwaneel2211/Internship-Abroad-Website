(() => {
  'use strict';

  const previewVideo = document.getElementById('introVideo');
  const dialog = document.getElementById('introVideoDialog');
  const modalVideo = document.getElementById('introVideoModal');
  const playButton = document.getElementById('heroVideoPlay');
  const closeButton = document.getElementById('introVideoClose');
  const status = document.getElementById('introVideoStatus');

  if (!previewVideo || !dialog || !modalVideo || !playButton || !closeButton || !status) {
    console.error('The introduction video popup is missing required page elements.');
    return;
  }

  let modalSource = modalVideo.querySelector('source');
  if (!modalSource) {
    modalSource = document.createElement('source');
    modalVideo.append(modalSource);
  }

  playButton.addEventListener('click', () => {
    const previewSource = previewVideo.querySelector('source');
    if (!previewSource || !previewSource.src) {
      status.textContent = 'The introduction video is not available right now.';
      dialog.showModal();
      return;
    }

    modalSource.src = previewSource.src;
    modalSource.type = previewSource.type;
    modalVideo.poster = previewVideo.poster;
    status.textContent = '';
    modalVideo.load();
    dialog.showModal();

    modalVideo.play().catch(error => {
      status.textContent = 'Playback did not start automatically. Use the player controls to start the video.';
      if (error.name !== 'NotAllowedError') {
        console.error('The introduction video could not start playing.', error);
      }
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    modalVideo.pause();
    modalVideo.currentTime = 0;
    status.textContent = '';
    playButton.focus();
  });
  modalVideo.addEventListener('error', () => {
    status.textContent = 'The introduction video could not be loaded. Please try again later.';
    console.error('The introduction video failed to load.', modalVideo.error);
  });
})();
