const products = {
    "721": {
        name: "Selectric I - Model 721",
        year: "1961",
        price: "$395",
        image: "./img/Selectric_Green.png",
        description: "An icon of mid-century office design. The Selectric replaced swinging typebars with a spinning 'golf ball' element, delivering crisp, consistent type without a moving carriage. Solid, sculpted and satisfying to use, it's made for writers, collectors and lovers of analog craft."
    },

    "725": {
        name: "Selectric I - Model 725",
        year: "1961",
        price: "$445",
        image: "./img/Selectric_BlueKeys.png",
        description: "The Selectric, with room to spread out. The Model 725 swaps swinging typebars for a single spinning typeball and handles paper up to 15 inches wide. Substantial, elegant and deeply satisfying to use, it's a natural centrepiece for any serious desk."
    },

    "composer": {
        name: "Selectric I - Composer",
        year: "1966",
        price: "$4,400",
        image: "./img/Selectric_Composer.png",
        description: "Typesetting, minus the print shop. The Selectric Composer brings book-style proportional type and a range of fonts and sizes to a familiar Selectric form. A remarkable piece of pre-digital publishing for any studio or collection."
    }
};
    const params = new URLSearchParams(window.location.search);
    const productID = params.get("product");

    const product = products[productID];

    if (product) {
        document.getElementById("Product-Year").textContent = product.year;
        document.getElementById("Product-Name").textContent = product.name;
        document.getElementById("Product-Price").textContent = product.price;
        document.getElementById("Product-Description").textContent = product.description;

        const mainImage = document.getElementById("Main-Image");
        mainImage.src = product.image;
        mainImage.alt = product.name;

        document.title = product.name;
    } else {
        document.querySelector(".Single-Product").textContent = "Product not found.";
    }