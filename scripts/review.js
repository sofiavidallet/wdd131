let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;
reviewCount += 1;
localStorage.setItem("reviewCount", reviewCount);

const countDisplay = document.querySelector("#reviewCount");
countDisplay.textContent = reviewCount;

const yearSpan = document.querySelector("#currentyear");
yearSpan.textContent = new Date().getFullYear();

const lastModifiedPara = document.querySelector("#lastModified");
lastModifiedPara.textContent = `Last Modification: ${document.lastModified}`;