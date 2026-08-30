const galleryItems = document.querySelectorAll(".gallery-item");
const galleryViewer = document.querySelector(".gallery-viewer");
const viewerImage = galleryViewer.querySelector("img");

galleryItems.forEach(function(item) {
    
    item.addEventListener("click", function() {

    const image = item.querySelector("img");
 
    viewerImage.src = image.src;
    viewerImage.alt = image.alt;

    galleryViewer.style.display = "flex";

    });
});

galleryViewer.addEventListener("click", function() {
    galleryViewer.style.display = "none";
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && galleryViewer.style.display === "flex") {
        galleryViewer.style.display = "none";
    }
});

viewerImage.addEventListener("click", function(event) {
    event.stopPropagation();
});