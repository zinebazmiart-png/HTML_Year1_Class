fetch("./header.html")
    .then(response => response.text())
    .then(data => {

        document.body.insertAdjacentHTML("afterbegin", data);

        const header = document.querySelector("header");
        header.classList.add("show");
        const shopBtn = document.getElementById("shopBtn");
        const shopDropdown = document.getElementById("shopDropdown");

        shopBtn.addEventListener("mouseenter", function() {
        shopDropdown.classList.add("active");
        });

        shopDropdown.addEventListener("mouseleave", function() {
            shopDropdown.classList.remove("active");
        });

        document.addEventListener("click", function(e) {
            if (!shopBtn.contains(e.target) && !shopDropdown.contains(e.target)) {
                shopDropdown.classList.remove("active");
            }
        });
        });

    