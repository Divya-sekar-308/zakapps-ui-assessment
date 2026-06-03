const cards = document.querySelectorAll(".category-card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        const category = card.dataset.category;

        localStorage.setItem(
            "selectedCategory",
            category
        );

        window.location.href = "secondpage.html";

    });

});