// Stores the information for each Selectric model, including its name, year, price, images and description.

const products = {
    "721": {
        name: "Selectric I - Model 721",
        year: "1961",
        price: "$395",
        images: [
            "./img/Selectric_Green_Top.png",
            "./img/Selectric_Green_CloseUp.png",
            "./img/Selectric_Green.png"
        ],
        description: "An icon of mid-century office design. The Selectric replaced swinging typebars with a spinning 'golf ball' element, delivering crisp, consistent type without a moving carriage. Solid, sculpted and satisfying to use, it's made for writers, collectors and lovers of analog craft."
    },

    "725": {
        name: "Selectric I - Model 725",
        year: "1961",
        price: "$445",
        images: [
            "./img/Selectric_BlueKeys.png",
            "./img/Selectric_BlueKeys_Back.png",
            "./img/Selectric_BlueKeys_CloseUp.png"
        ],
        description: "The Selectric, with room to spread out. The Model 725 swaps swinging typebars for a single spinning typeball and handles paper up to 15 inches wide. Substantial, elegant and deeply satisfying to use, it's a natural centrepiece for any serious desk."
    },

    "composer": {
        name: "Selectric I - Composer",
        year: "1966",
        price: "$4,400",
        images: [
            "./img/Selectric_Composer.png",
            "./img/Selectric_Composer_Side.png",
            "./img/Selectric_Composer_Top.png",
        ],
        description: "Typesetting, minus the print shop. The Selectric Composer brings book-style proportional type and a range of fonts and sizes to a familiar Selectric form. A remarkable piece of pre-digital publishing for any studio or collection."
    }
};

// Retrieves the selected product ID from the URL and finds its matching information.
const params = new URLSearchParams(window.location.search);
const productID = params.get("product");

const product = products[productID];

// Displays the selected product's information and images on the page.
if (product) {

    document.getElementById("Product-Year").textContent = product.year;
    document.getElementById("Product-Name").textContent = product.name;
    document.getElementById("Product-Price").textContent = product.price;
    document.getElementById("Product-Description").textContent = product.description;

    // Load product images
    const mainImage = document.getElementById("Main-Image");
    const closeUpImage = document.getElementById("Close-Up");
    const sideImage = document.getElementById("Side");

    mainImage.src = product.images[0];
    closeUpImage.src = product.images[1];
    sideImage.src = product.images[2];

    mainImage.alt = product.name;
    closeUpImage.alt = product.name + " close-up";
    sideImage.alt = product.name + " side view";

    document.title = product.name;

} else {

    // Displays an error message if the requested product cannot be found.

    document.querySelector(".Single-Product").textContent = "Product not found.";
}

// Selects the carousel elements and navigation buttons.
const imagesTrack = document.querySelector(".Images-Track");
const imageSlides = document.querySelectorAll(".Images-Track > div");

const nextImage = document.querySelector(".Images-arrow.next");
const prevImage = document.querySelector(".Images-arrow.prev");

let currentImage = 0;

// Displays the selected slide and loops back to the beginning or end when needed.

function showImage(index) {

    if (index >= imageSlides.length) {
        currentImage = 0;
    } else if (index < 0) {
        currentImage = imageSlides.length - 1;
    } else {
        currentImage = index;
    }

        // Moves the image track horizontally to display the selected slide.

    imagesTrack.style.transform = `translateX(-${currentImage * 100}%)`;
}

// Moves to the next image when the next button is clicked.

nextImage.addEventListener("click", function () {
    showImage(currentImage + 1);
});

// Moves to the previous image when the previous button is clicked.

prevImage.addEventListener("click", function () {
    showImage(currentImage - 1);
});