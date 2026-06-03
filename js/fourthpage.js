const continueBtn =
document.getElementById("continueBtn");

continueBtn.addEventListener("click", () => {

    localStorage.removeItem("cartCount");

    window.location.href =
    "firstpage.html";

});