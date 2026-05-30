const images = [
    "https://picsum.photos/id/1018/800/600",
    "https://picsum.photos/id/1011/800/600",
    "https://picsum.photos/id/1025/800/600",
    "https://picsum.photos/id/1043/800/600",
];
let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    document.getElementById("lightbox-img").
    src = images[currentIndex];
}
function closeLightbox() {
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-image").
    src=images[currentIndex];
}
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}
function chnageImage(step) {
    currentIndex += step;
    if (currentIndex < 0) {
        currentIndex = images.length -
        1;
    }
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    document.getElementById("lightbox-img").
    src = images[currentIndex];
}
function filterImages(category) {
}
    let items =
    document.querySelectorAll(".image");
    items.forEach(item => {
    }
if (category === "all" //
    item.classList.contains(category)) {
    item.style.display =
    "block";
    } else {
        item.style.display = "none";
    });
}








    
