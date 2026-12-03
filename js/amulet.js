(() => {
    const tags = document.querySelector('.amulet-project-tags');
    const video = document.querySelector('.amulet-project-video');
    const gallery = document.querySelector('.amulet-gallery');
    const title = document.querySelector('.flowers-page-title');
    const description = document.querySelector('.amulet-title-description');
    const positionVideo = () => {
        if (document.body.classList.contains('amulet-mobile-layout')) {
            tags.style.top = `${description.getBoundingClientRect().bottom - title.getBoundingClientRect().top + window.innerWidth * 0.005}px`;
        }
        const top = tags.getBoundingClientRect().bottom - document.body.getBoundingClientRect().top + window.innerWidth * 0.03;
        video.style.top = `${top}px`;
        const galleryTop = top + video.getBoundingClientRect().height + window.innerWidth * 0.05;
        gallery.style.top = `${galleryTop}px`;
        document.body.style.minHeight = `${Math.max(window.innerHeight, galleryTop + gallery.getBoundingClientRect().height + window.innerWidth * 0.1)}px`;
    };
    const observer = new ResizeObserver(positionVideo);
    observer.observe(tags);
    observer.observe(description);
    observer.observe(video);
    observer.observe(gallery);
    video.addEventListener('loadedmetadata', positionVideo);
    window.addEventListener('resize', positionVideo);
    document.fonts.ready.then(positionVideo);
    positionVideo();
})();
