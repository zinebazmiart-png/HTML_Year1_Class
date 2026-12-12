class header extends HTMLElement {
    connectedCallback() {
        thus.innerHTML = `
         <header>
            <div>
               <!--this dic contains the header's logo-->
                <a href="index.html">
                    <img src="./img/IBM_Logo.png" alt="Header_Logo">
                </a>
            </div>
            <nav>
                <!--the nav contains the menu, which contains the tabs that will lead to different pages in the website-->
                <menu>
                    <li><a href = "" target="_blank"> Shop </a></li>
                    <li><a href = "" target="_blank"> About Us </a></li>
                    <li><a href = "" target="_blank"> Contact </a></li>
                </menu>
            </nav>
        </header>
        `;}
    }

    const Shadowbtn = document.getElementById("Shdw-btn");
    
    Shadowbtn.addEventListener("click", function(e) {   
        
    });