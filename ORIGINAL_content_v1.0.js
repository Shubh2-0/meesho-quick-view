function createButton(id) {
  const btn = document.createElement("a");
  btn.href = `https://www.meesho.com/search?q=${id}`;
  btn.target = "_blank";
  btn.textContent = "See Your Product on Meesho";
  btn.style.display = "inline-block";
  btn.style.marginTop = "6px";
  btn.style.padding = "6px 10px";
  btn.style.backgroundColor = "#673ab7";
  btn.style.color = "white";
  btn.style.borderRadius = "4px";
  btn.style.fontSize = "12px";
  btn.style.textDecoration = "none";
  return btn;
}

function extractIdFromImage(imgUrl) {
  const match = imgUrl.match(/products\/(\d+)/);
  return match ? match[1] : null;
}

const processedIds = new Set();

function injectButtons() {
  // Only images inside product divs
  const productDivs = document.querySelectorAll("div.MuiBox-root.css-1jhh31e");

  productDivs.forEach(div => {
    if (div.querySelector('.meesho-button')) return; // Skip if button exists

    const img = div.querySelector('img');
    if (!img) return;

    const id = extractIdFromImage(img.src);
    if (!id || processedIds.has(id)) return;

    const button = createButton(id);
    button.classList.add("meesho-button");
    div.appendChild(button);

    processedIds.add(id);
  });
}

// Initial injection
injectButtons();

// Watch for DOM changes
const observer = new MutationObserver(() => {
  injectButtons();
});
observer.observe(document.body, { childList: true, subtree: true });
