fetch("./footer.html")
    .then(response => response.text())
    .then(data => {
        console.log(data);
        document.body.insertAdjacentHTML("beforeend", data);
    })