// Retrieves the shared header markup from header.html and inserts it at the beginning of the body.
// It's the same as the other JS header. Where the header can be reused without duplicating the HTML.
fetch("./header.html")
    .then(response => response.text())
    .then(data => {

        document.body.insertAdjacentHTML("afterbegin", data);

        // Stores references to the header and Shop dropdown elements after the header has been added to the page.
        // It's used to control the header's scroll behaviour and the visibility of the dropdown menu.

        const header = document.querySelector("header");
        const shopBtn = document.getElementById("shopBtn");
        const shopDropdown = document.getElementById("shopDropdown");

        // Adds a scroll event listener to monitor the user's position on the page.
        // Once the page has been scrolled more than 50 pixels, the "show" class is added to the header.
        // If the user scrolls back towards the top, the class is removed so the header returns to its original state.
        window.addEventListener("scroll", function() {
            if (window.scrollY > 50) {
                header.classList.add("show");
            } else {
                header.classList.remove("show");
            }
        });
        // Detects when the mouse enters the Shop navigation link and the dropdown menu opens.
        // The "active" class controls whether the dropdown is visible, allowing the menu to open when hovered over.
        // Detects when the mouse leaves the Shop navigation link and the dropdown menu closes.
        
        // The final effect is: When user hovers their mouse on "Shop" a menu opens. When their mouse leaves the dorpdown and navbar area the menu closes.

            shopBtn.addEventListener("mouseenter", function(e) {
            e.preventDefault();

            shopDropdown.classList.toggle("active");
        });

        document.addEventListener("mouseleave", function(e) {
            if (!shopBtn.contains(e.target) && !shopDropdown.contains(e.target)) {
                shopDropdown.classList.remove("active");
            }
        });

        // Listens for clicks anywhere on the document and checks whether the click occurred outside the Shop link and dropdown.
        // If the user clicks elsewhere on the page, the "active" class is removed to close the dropdown menu.
                document.addEventListener("click", function(e) {
            if (!shopBtn.contains(e.target) && !shopDropdown.contains(e.target)) {
                shopDropdown.classList.remove("active");
            }
        });
        });