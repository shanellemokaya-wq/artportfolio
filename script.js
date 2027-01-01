const paintings = document.querySelectorAll(".painting");

const viewer = document.querySelector(".viewer");
const viewerImage = document.querySelector(".viewer-image");
const viewerTitle = document.querySelector(".viewer-title");
const viewerMedium = document.querySelector(".viewer-medium");
const viewerYear = document.querySelector(".viewer-year");
const closeButton = document.querySelector(".viewer-close");

const viewerImageContainer = document.querySelector(".viewer-image-container");
const magnifier = document.querySelector(".magnifier");
const magnifierHint = document.querySelector(".magnifier-hint");
const viewWorkLink = document.querySelector(".view-work");
if (viewWorkLink) {
viewWorkLink.addEventListener("click", function (event) {

    event.preventDefault();

    document.body.classList.add("page-leaving");

    setTimeout(function () {
            window.location.href = "work.html";
    }, 500);

});
}

let activeImage;
let hintTimer;
let zoomReady = false;

function resetZoom() {
    activeImage = null;
    zoomReady = false;
    clearTimeout(hintTimer);
    magnifierHint?.classList.remove("show");
    magnifier.classList.remove("touch-active");
    magnifier.style.display = "none";
    magnifier.style.backgroundImage = "";
    viewerImageContainer.style.cursor = "auto";
}

paintings.forEach(function (painting) {
    painting.addEventListener("click", async function () {
        resetZoom();
        const image = painting.querySelector("img");
        const title = painting.querySelector("h3").textContent;
        const original = painting.dataset.viewer || image.dataset.original || image.src;
        // The diptych uses one combined preview instead of a single panel.
        const preview = painting.dataset.viewer
            ? original.replace("images/", "images/thumbs/").replace(".jpg", "-1000.webp")
            : image.currentSrc || image.src;
        viewerImage.alt = title.trim();
        viewerImage.src = preview;
        viewerTitle.textContent = title;
        viewerMedium.textContent = painting.dataset.medium;
        viewerYear.textContent = painting.dataset.year;
        viewer.classList.add("open");

        // Zoom immediately, then upgrade the lens without interrupting a drag.
        magnifier.style.backgroundImage = `url("${preview}")`;
        magnifier.style.display = "";
        viewerImageContainer.style.cursor = "";
        zoomReady = true;
        if (magnifierHint && window.innerWidth <= 600) {
            magnifierHint.classList.add("show");
            hintTimer = setTimeout(() => magnifierHint.classList.remove("show"), 3000);
        }

        const full = new Image();
        activeImage = full;
        full.src = original;
        try {
            await full.decode();
            if (activeImage !== full) return;
            viewerImage.src = original;
            await viewerImage.decode();
        } catch {
            if (activeImage === full) viewerImage.src = preview;
            return;
        }
        if (activeImage !== full) return;
        magnifier.style.backgroundImage = `url("${original}")`;
    });
});

if (viewerImageContainer && magnifier) {

    viewerImageContainer.addEventListener("mousemove", function (event) {

        const rect = viewerImageContainer.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        magnifier.style.left = x + "px";
        magnifier.style.top = y + "px";

        const zoom = 2;

        magnifier.style.backgroundSize =
            viewerImageContainer.offsetWidth * zoom + "px " +
            viewerImageContainer.offsetHeight * zoom + "px";

        magnifier.style.backgroundPosition =
            (-x * zoom + magnifier.offsetWidth / 2) + "px " +
            (-y * zoom + magnifier.offsetHeight / 2) + "px";

    });

}
if (viewerImageContainer && magnifier) {

    function moveTouchMagnifier(event) {
        if (!zoomReady) return;
        const touch = event.touches[0];

        if (!touch) return;

        const rect = viewerImageContainer.getBoundingClientRect();

        let x = touch.clientX - rect.left;
        let y = touch.clientY - rect.top;

        x = Math.max(0, Math.min(x, rect.width));
        y = Math.max(0, Math.min(y, rect.height));

        magnifier.classList.add("touch-active");

        magnifier.style.left = x + "px";
        magnifier.style.top = y + "px";

        const zoom = 2;

        magnifier.style.backgroundSize =
            rect.width * zoom + "px " +
            rect.height * zoom + "px";

        magnifier.style.backgroundPosition =
            (-x * zoom + magnifier.offsetWidth / 2) + "px " +
            (-y * zoom + magnifier.offsetHeight / 2) + "px";
    }

    viewerImageContainer.addEventListener("touchstart", function (event) {
        moveTouchMagnifier(event);
    }, { passive: true });

    viewerImageContainer.addEventListener("touchmove", function (event) {
        if (!zoomReady) return;
        event.preventDefault();
        moveTouchMagnifier(event);
    }, { passive: false });

    document.addEventListener("touchstart", function (event) {
        if (
            magnifier.classList.contains("touch-active") &&
            !viewerImageContainer.contains(event.target)
        ) {
            magnifier.classList.remove("touch-active");
        }
    }, { passive: true });
}
 



if (closeButton && viewer) {

    closeButton.addEventListener("click", function () {
        resetZoom();
        viewer.classList.remove("open");
    });

}



window.addEventListener("scroll", function () {

    const scrollAmount = window.scrollY;


});
function arrangeGallery() {

    const gallery = document.querySelector(".gallery");

    if (!gallery) {
        return;
    }

    const paintings = gallery.querySelectorAll(".painting");

    const columns = 3;
    const gap = 40;

    const galleryWidth = gallery.clientWidth;
    const columnWidth =
        (galleryWidth - gap * (columns - 1)) / columns;
const columnHeights= [0, 0, 0];
paintings.forEach(function (painting) {
     
    if (painting.classList.contains("span-2")) {
        const leftPairHeight = Math.max(columnHeights[0], columnHeights[1]);
        const rightPairHeight = Math.max(columnHeights[1], columnHeights[2]);

            let startColumn; 
            if (leftPairHeight <= rightPairHeight) {
                startColumn = 0;
            } else {
                startColumn = 1;
            }
            const x = startColumn * (columnWidth + gap);
            const y = Math.max(columnHeights[startColumn], columnHeights[startColumn + 1]);
            const spanWidth = (columnWidth * 2) + gap;
            painting.style.position = "absolute"
            painting.style.width = spanWidth + "px";
            painting.style.left = x + "px";
            painting.style.top = y + "px";
            const paintingHeight = painting.offsetHeight;
    columnHeights[startColumn] = y + paintingHeight + gap;
    columnHeights[startColumn + 1] = y + paintingHeight + gap;
        
        return;}

    const shortestHeight = Math.min(...columnHeights);

    const shortestColumn = columnHeights.indexOf(shortestHeight);
    const x = shortestColumn * (columnWidth + gap);
    const y = shortestHeight;
    
    painting.style.position = "absolute";
    painting.style.width = columnWidth + "px";
    painting.style.left = x + "px";
    painting.style.top = y + "px";
    const paintingHeight = painting.offsetHeight;
    columnHeights[shortestColumn] = y + paintingHeight + gap;
        });
gallery.style.height=(Math.max(...columnHeights)-gap) + "px";
    }
// Keep each card in place until all its images (including both panels) are ready.
async function revealArtwork(card) {
    card.style.visibility = "hidden";
    const images = Array.from(card.querySelectorAll("img"));
    await Promise.all(images.map(async image => {
        try {
            await image.decode();
        } catch {
            if (image.dataset.original && !image.naturalWidth) {
                image.removeAttribute("srcset");
                image.src = image.dataset.original;
                try { await image.decode(); } catch { /* Show the alt text. */ }
            }
        }
    }));
    card.style.visibility = "";
    if (card.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: "ease-out" });
    }
}

const artGrid = document.querySelector(".gallery");
if (artGrid) {
    arrangeGallery();
    paintings.forEach(revealArtwork);
    document.documentElement.classList.remove("layout-pending");
    if ("ResizeObserver" in window) {
        const observer = new ResizeObserver(arrangeGallery);
        paintings.forEach(card => observer.observe(card));
    }
    window.addEventListener("resize", arrangeGallery);
}
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".navlinks");


if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });

}
