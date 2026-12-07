const videos = document.querySelectorAll('.video-wrap video');

videos.forEach((video) => {
  video.addEventListener('play', () => {
    videos.forEach((otherVideo) => {
      if (otherVideo !== video) otherVideo.pause();
    });
  });
});
