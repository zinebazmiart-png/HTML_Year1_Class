fetch("./header.html")
    .then(response => response.text())
    .then(data => {

        document.body.insertAdjacentHTML("afterbegin", data);

        const header = document.querySelector("header");
        const shopBtn = document.getElementById("shopBtn");
        const shopDropdown = document.getElementById("shopDropdown");

        window.addEventListener("scroll", function() {
            if (window.scrollY > 50) {
                header.classList.add("show");
            } else {
                header.classList.remove("show");
            }
        });

            shopBtn.addEventListener("mouseenter", function(e) {
            e.preventDefault();

            shopDropdown.classList.toggle("active");
        });

        document.addEventListener("click", function(e) {
            if (!shopBtn.contains(e.target) && !shopDropdown.contains(e.target)) {
                shopDropdown.classList.remove("active");
            }
        });
        document.addEventListener("mouseleave", function(e) {
            if (!shopBtn.contains(e.target) && !shopDropdown.contains(e.target)) {
                shopDropdown.classList.remove("active");
            }
        });
        });

    