document.addEventListener("DOMContentLoaded", function () {
  const accordionItems = document.querySelectorAll(".accordion-item");

  accordionItems.forEach((item) => {
    const header = item.querySelector(".accordion-header");
    const arrowSpan = header.querySelector(".arrow");
    const downArrowSrc = "../Imges/About-page/dw.png";
    const upArrowSrc = "../Imges/About-page/dw.png";

    // Set initial arrow based on active class
    if (item.classList.contains("active")) {
      arrowSpan.innerHTML = `<img src="${upArrowSrc}" alt="">`;
    } else {
      arrowSpan.innerHTML = `<img src="${downArrowSrc}" alt="">`;
    }

    header.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      accordionItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
          otherItem.querySelector(
            ".arrow"
          ).innerHTML = `<img src="${downArrowSrc}" alt="">`;
        }
      });

      if (isActive) {
        item.classList.remove("active");
        arrowSpan.innerHTML = `<img src="${downArrowSrc}" alt="">`;
      } else {
        item.classList.add("active");
        arrowSpan.innerHTML = `<img src="${upArrowSrc}" alt="">`;
      }
    });
  });
});
