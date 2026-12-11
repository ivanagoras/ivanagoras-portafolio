/* Lightbox: toma las obras de los enlaces .open-lightbox de la página.
   Para añadir una obra, basta con otro enlace con data-title y data-alt. */
(function () {
	
    var dialog = document.getElementById("workLightbox");
    if (!dialog) return;

    var links = Array.prototype.slice.call(document.querySelectorAll(".piece > a.open-lightbox, .sculpture-piece > a.open-lightbox"));
    if (!links.length) return;

    var image = dialog.querySelector(".lightbox-image");
    var title = dialog.querySelector(".lightbox-title");
    var prev = dialog.querySelector(".lightbox-prev");
    var next = dialog.querySelector(".lightbox-next");
    var close = dialog.querySelector(".lightbox-close");
    var current = 0;

    function show(index) {
    current = (index + links.length) % links.length;
    var link = links[current];

    image.removeAttribute("src");

    image.alt = link.getAttribute("data-alt") || "";
    title.textContent = link.getAttribute("data-title") || "";

    image.src = link.getAttribute("href");
}

    links.forEach(function (link, index) {
    link.addEventListener("click", function (event) {
        event.preventDefault();
        show(index);
        dialog.showModal();
    });

    var arrow = link.parentElement.querySelector(".piece-meta a.open-lightbox");

    if (arrow) {
        arrow.addEventListener("click", function (event) {
            event.preventDefault();
            show(index);
            dialog.showModal();
        });
    }
});

    prev.addEventListener("click", function () { show(current - 1); });
    next.addEventListener("click", function () { show(current + 1); });
    if (close) close.addEventListener("click", function () { dialog.close(); });

    dialog.addEventListener("click", function (event) {
        if (event.target === dialog) dialog.close();
    });

    document.addEventListener("keydown", function (event) {
        if (!dialog.open) return;
        if (event.key === "ArrowLeft") show(current - 1);
        if (event.key === "ArrowRight") show(current + 1);
    });
})();
