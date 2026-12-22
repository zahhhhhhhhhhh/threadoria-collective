// =========================================
// SEARCH FUNCTION
// =========================================

const searchForm = document.getElementById("searchForm");

if (searchForm) {

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const searchInput = document.getElementById("searchInput");

        const searchValue = searchInput.value.trim().toLowerCase();


        // Check whether the search field is empty

        if (searchValue === "") {

            alert("Please enter something to search.");

            return;

        }


        // Available website pages

        const isPagesFolder = window.location.pathname.includes("/pages/");

        const pages = {

            "home": isPagesFolder ? "../index.html" : "index.html",

            "occasions": isPagesFolder ? "occasions.html" : "pages/occasions.html",

            "season": isPagesFolder ? "season.html" : "pages/season.html",

            "weather": isPagesFolder ? "weather.html" : "pages/weather.html",

            "style": isPagesFolder ? "styles.html" : "pages/styles.html",

            "world style": isPagesFolder ? "world-styles.html" : "pages/world-styles.html",

            "style tips": isPagesFolder ? "style-tips.html" : "pages/style-tips.html",

            "gallery": isPagesFolder ? "gallery.html" : "pages/gallery.html",

            "about": isPagesFolder ? "../about.html" : "about.html",

            "contact": isPagesFolder ? "../contact.html" : "contact.html"

        };


        // Check whether the searched page exists

               let match = pages[searchValue];

        if (!match) {

            const partName = Object.keys(pages).find(function (name) {
                return name.includes(searchValue);
            });

            match = pages[partName];

        }

        if (match) {

            window.location.href = match;

        } else {

            alert("No matching page found. Please try another search.");

        }

    });

}



// =========================================
// NEWSLETTER FORM
// =========================================

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("newsletterEmail");

        const message = document.getElementById("newsletterMessage");


        // Display a confirmation message

        if (email.value.trim() !== "") {

            message.textContent = "Thank you for subscribing!";

            email.value = "";

        }

    });

}



// =========================================
// CONTACT FORM
// =========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();

        const message = document.getElementById("contactFormMessage");

        message.textContent = "Thank you, " + name + "! Your message has been received.";

        contactForm.reset();

    });

}



// =========================================
// OCCASIONS PAGE - GENDER FILTER
// =========================================

const genderButtons = document.querySelectorAll(".gender-btn");

const occasionItems = document.querySelectorAll(".occasion-item");

const pageNumbers = document.querySelectorAll(".page-number");

const previousPage = document.getElementById("previousPage");

const nextPage = document.getElementById("nextPage");

let selectedGender = "all";

let currentPage = 1;

const itemsPerPage = 8;


// DISPLAY FILTERED OCCASIONS

function displayOccasions() {

    if (occasionItems.length === 0) {

        return;

    }


    // Filter outfits according to gender

    const filteredItems = Array.from(occasionItems).filter(function (item) {

        return selectedGender === "all" ||
            item.dataset.bsGender === selectedGender;

    });


    // Calculate total pages

    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

    if (currentPage > totalPages) {

        currentPage = 1;

    }


    // Hide all outfit cards

    occasionItems.forEach(function (item) {

        item.style.display = "none";

    });


    // Calculate which outfits should appear

    const start = (currentPage - 1) * itemsPerPage;

    const end = start + itemsPerPage;


    // Display the selected outfits

    filteredItems.slice(start, end).forEach(function (item) {

        item.style.display = "";

    });


    // Update pagination buttons

    pageNumbers.forEach(function (button) {

        const page = Number(button.dataset.bsPage);

        button.style.display = page <= totalPages ? "" : "none";

        button.classList.toggle("active", page === currentPage);

    });


    // Disable previous button on first page

    if (previousPage) {

        previousPage.disabled = currentPage === 1;

    }


    // Disable next button on last page

    if (nextPage) {

        nextPage.disabled = currentPage === totalPages;

    }

}



// GENDER FILTER BUTTONS

genderButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        genderButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        selectedGender = button.dataset.bsGender;

        currentPage = 1;

        displayOccasions();

    });

});



// PAGE NUMBER BUTTONS

pageNumbers.forEach(function (button) {

    button.addEventListener("click", function () {

        currentPage = Number(button.dataset.bsPage);

        displayOccasions();

    });

});



// PREVIOUS PAGE

if (previousPage) {

    previousPage.addEventListener("click", function () {

        if (currentPage > 1) {

            currentPage--;

            displayOccasions();

        }

    });

}



// NEXT PAGE

if (nextPage) {

    nextPage.addEventListener("click", function () {

        const filteredItems = Array.from(occasionItems).filter(function (item) {

            return selectedGender === "all" ||
                item.dataset.bsGender === selectedGender;

        });

        const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

        if (currentPage < totalPages) {

            currentPage++;

            displayOccasions();

        }

    });

}



// INITIAL DISPLAY

displayOccasions();



// =========================================
// AUTOMATIC READ MORE LINKS
// =========================================

function addReadMoreButtons() {

    const outfitCards = document.querySelectorAll(
        ".occasion-item, .season-item, .weather-item, .styles-item, .world-styles-item"
    );


    outfitCards.forEach(function (card) {

        const title = card.querySelector("h4");

        const cardContent = card.querySelector(
            ".occasion-card-content, .season-card-content, .weather-card-content, .styles-card-content, .world-styles-card-content"
        );


        if (!title || !cardContent) {

            return;

        }


        if (cardContent.querySelector(".read-more-btn")) {

            return;

        }


        const outfitId = title.textContent
            .trim()
            .toLowerCase()
            .replace(/\s+/g, "-");


        let collection = "occasions";


        if (card.closest("#seasonGrid")) {

            collection = "season";

        } else if (card.closest("#weatherGrid")) {

            collection = "weather";

        } else if (card.closest("#stylesGrid")) {

            collection = "style";

        } else if (card.closest("#worldStylesGrid")) {

            collection = "worldStyle";

        }


        const button = document.createElement("a");

        button.href = "outfit-details.html?id=" + outfitId + "&from=" + collection;

        button.className = "read-more-btn";

        button.textContent = "Read More";

        cardContent.appendChild(button);

    });

}


addReadMoreButtons();



// =========================================
// SHARED CONTENT PAGE FILTER AND PAGINATION
// =========================================

function setupCollectionPage(config) {

    const grid = document.getElementById(config.gridId);

    if (!grid) {

        return;

    }


    // GET PAGE ELEMENTS

    const items = Array.from(
        grid.querySelectorAll(config.itemClass)
    );

    const genderButtons = document.querySelectorAll(
        config.buttonClass
    );

    const pagination = document.getElementById(
        config.paginationId
    );


    // PAGINATION SETTINGS

    const itemsPerPage = 8;

    let currentPage = 1;

    let selectedGender = "all";

    let filteredItems = items;


    // FILTER ITEMS BY GENDER

    function filterItems() {

        filteredItems = items.filter(function (item) {

            const itemGender = item.dataset.bsGender;

            return selectedGender === "all" ||
                itemGender === selectedGender;

        });

        currentPage = 1;

        displayItems();

    }


    // DISPLAY ITEMS

    function displayItems() {

        items.forEach(function (item) {

            item.style.display = "none";

        });


        const startIndex = (currentPage - 1) * itemsPerPage;

        const endIndex = startIndex + itemsPerPage;


        const currentItems = filteredItems.slice(
            startIndex,
            endIndex
        );


        currentItems.forEach(function (item) {

            item.style.display = "";

        });


        createPagination();

        addReadMoreButtons();

    }



    // CREATE PAGINATION BUTTONS

    function createPagination() {

        pagination.innerHTML = "";


        const totalPages = Math.ceil(
            filteredItems.length / itemsPerPage
        );


        if (totalPages <= 1) {

            return;

        }


        // PREVIOUS ARROW

        const previousButton = document.createElement("button");

        previousButton.type = "button";

        previousButton.className = config.pageButtonClass;

        previousButton.innerHTML =
            '<i class="bi bi-chevron-left"></i>';

        previousButton.disabled = currentPage === 1;


        previousButton.addEventListener("click", function () {

            if (currentPage > 1) {

                currentPage--;

                displayItems();

            }

        });


        pagination.appendChild(previousButton);



        // PAGE NUMBERS

        for (let page = 1; page <= totalPages; page++) {

            const pageButton = document.createElement("button");

            pageButton.type = "button";

            pageButton.className = config.pageNumberClass;

            pageButton.textContent = page;


            if (page === currentPage) {

                pageButton.classList.add("active");

            }


            pageButton.addEventListener("click", function () {

                currentPage = page;

                displayItems();

            });


            pagination.appendChild(pageButton);

        }



        // NEXT ARROW

        const nextButton = document.createElement("button");

        nextButton.type = "button";

        nextButton.className = config.pageButtonClass;

        nextButton.innerHTML =
            '<i class="bi bi-chevron-right"></i>';

        nextButton.disabled = currentPage === totalPages;


        nextButton.addEventListener("click", function () {

            if (currentPage < totalPages) {

                currentPage++;

                displayItems();

            }

        });


        pagination.appendChild(nextButton);

    }



    // GENDER FILTER BUTTON EVENTS

    genderButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            genderButtons.forEach(function (genderButton) {

                genderButton.classList.remove("active");

            });


            button.classList.add("active");


            selectedGender = button.dataset.bsGender;


            filterItems();

        });

    });



    // INITIAL DISPLAY

    filterItems();

}



// =========================================
// INITIALISE ALL CONTENT PAGES
// =========================================

document.addEventListener("DOMContentLoaded", function () {


    // SEASON PAGE

    setupCollectionPage({

        gridId: "seasonGrid",

        itemClass: ".season-item",

        buttonClass: ".season-gender-btn",

        paginationId: "seasonPagination",

        pageButtonClass: "season-page-btn",

        pageNumberClass: "season-page-number"

    });



    // WEATHER PAGE

    setupCollectionPage({

        gridId: "weatherGrid",

        itemClass: ".weather-item",

        buttonClass: ".weather-gender-btn",

        paginationId: "weatherPagination",

        pageButtonClass: "weather-page-btn",

        pageNumberClass: "weather-page-number"

    });



    // STYLE PAGE

    setupCollectionPage({

        gridId: "stylesGrid",

        itemClass: ".styles-item",

        buttonClass: ".styles-gender-btn",

        paginationId: "stylesPagination",

        pageButtonClass: "styles-page-btn",

        pageNumberClass: "styles-page-number"

    });



    // WORLD STYLE PAGE

    setupCollectionPage({

        gridId: "worldStylesGrid",

        itemClass: ".world-styles-item",

        buttonClass: ".world-styles-gender-btn",

        paginationId: "worldStylesPagination",

        pageButtonClass: "world-styles-page-btn",

        pageNumberClass: "world-styles-page-number"

    });

});

// Change Read More button text
document.querySelectorAll('.read-more-btn').forEach(function (button) {
    const target = document.querySelector(
        button.getAttribute('data-bs-target')
    );

    if (target) {
        target.addEventListener('show.bs.collapse', function () {
            button.textContent = 'Read Less';
        });

        target.addEventListener('hide.bs.collapse', function () {
            button.textContent = 'Read More';
        });
    }
});

// GALLERY LIGHTBOX

const galleryImages = document.querySelectorAll('.gallery-clickable');
const galleryLightbox = document.getElementById('galleryLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentImageIndex = 0;

if (galleryLightbox) {
// OPEN LIGHTBOX

galleryImages.forEach(function (image, index) {

    image.addEventListener('click', function () {

        currentImageIndex = index;

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        galleryLightbox.classList.add('active');

    });

});


// CLOSE LIGHTBOX

lightboxClose.addEventListener('click', function () {

    galleryLightbox.classList.remove('active');

});


// NEXT IMAGE

lightboxNext.addEventListener('click', function () {

    currentImageIndex++;

    if (currentImageIndex >= galleryImages.length) {
        currentImageIndex = 0;
    }

    lightboxImage.src = galleryImages[currentImageIndex].src;
    lightboxImage.alt = galleryImages[currentImageIndex].alt;

});


// PREVIOUS IMAGE

lightboxPrev.addEventListener('click', function () {

    currentImageIndex--;

    if (currentImageIndex < 0) {
        currentImageIndex = galleryImages.length - 1;
    }

    lightboxImage.src = galleryImages[currentImageIndex].src;
    lightboxImage.alt = galleryImages[currentImageIndex].alt;

});


// CLOSE WHEN CLICKING OUTSIDE THE IMAGE

galleryLightbox.addEventListener('click', function (event) {

    if (event.target === galleryLightbox) {
        galleryLightbox.classList.remove('active');
    }

});
}

// GALLERY AUDIO PLAYER

const galleryAudio = document.getElementById("galleryAudio");
const audioPlayButton = document.getElementById("audioPlayButton");
const audioProgress = document.getElementById("audioProgress");
const audioTime = document.getElementById("audioTime");

if (galleryAudio && audioPlayButton && audioProgress && audioTime) {

    function formatAudioTime(seconds) {
        if (!Number.isFinite(seconds)) return "0:00";

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        return minutes + ":" + String(remainingSeconds).padStart(2, "0");
    }

    audioPlayButton.addEventListener("click", function () {

        if (galleryAudio.paused) {
            galleryAudio.play();
            audioPlayButton.textContent = "Pause Audio";
        } else {
            galleryAudio.pause();
            audioPlayButton.textContent = "Play Audio";
        }

    });

    galleryAudio.addEventListener("loadedmetadata", function () {
        audioTime.textContent =
            "0:00 / " + formatAudioTime(galleryAudio.duration);
    });

    galleryAudio.addEventListener("timeupdate", function () {

        audioProgress.value =
            (galleryAudio.currentTime / galleryAudio.duration) * 100;

        audioTime.textContent =
            formatAudioTime(galleryAudio.currentTime) + " / " +
            formatAudioTime(galleryAudio.duration);

    });

    audioProgress.addEventListener("input", function () {

        if (galleryAudio.duration) {
            galleryAudio.currentTime =
                (audioProgress.value / 100) * galleryAudio.duration;
        }

    });

    galleryAudio.addEventListener("ended", function () {
        audioPlayButton.textContent = "Play Audio";
        audioProgress.value = 0;
    });

}
