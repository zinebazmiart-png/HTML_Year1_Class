// Loads the footer from footer.html and adds it to the bottom of the page

fetch("./footer.html")
    .then(response => response.text())
    .then(data => {
        console.log(data);
        document.body.insertAdjacentHTML("beforeend", data);
    })