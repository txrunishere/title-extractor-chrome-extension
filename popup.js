document.querySelector(".button").addEventListener("click", async () => {
  const res = await chrome.tabs.query({ active: true, currentWindow: true });
  const tab = res[0];

  const titleDiv = document.querySelector(".tab-title");
  titleDiv.textContent = tab.title || "No title found";
});
