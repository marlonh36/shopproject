function filterByCat(category) {
  document.querySelectorAll(".card").forEach((card) => {
    let cardCat= card.getAttribute("data-category");
    if(cardCat === category || card === "all") {
      card.computedStyleMap.display = "";
    }
    else {
      card.style.display = "none";
    }
  });
}