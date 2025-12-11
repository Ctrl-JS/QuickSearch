chrome.runtime.onInstalled.addListener(function () {
  chrome.contextMenus.create({
    id: "GSearch",
    title: "Google (BE)",
    contexts: ["selection"]
  });
  chrome.contextMenus.create({
    id: "Woorden.org",
    title: "Woorden.org",
    contexts: ["selection"]
  });
  chrome.contextMenus.create({
    id: "Wikipedia",
    title: "Wikipedia (NL)",
    contexts: ["selection"]
  });
  chrome.contextMenus.create({
    id: "Ecosia",
    title: "Ecosia",
    contexts: ["selection"]
  });
  chrome.contextMenus.create({
    id: "Syn",
    title: "Synoniemen.net",
    contexts: ["selection"]
  });
  chrome.contextMenus.create({
    id: "GTrans",
    title: "Google Translate",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener(function (info, tab) {
  const query = encodeURIComponent(info.selectionText);
  if (info.menuItemId === "GSearch") {
    const searchUrl = `https://www.google.be/search?q=${query}`;
    chrome.tabs.create({ url: searchUrl });
  }
  if (info.menuItemId === "Woorden.org") {
    const searchUrl = `https://www.woorden.org/woord/${query}`;
    chrome.tabs.create({ url: searchUrl });
  }
  if (info.menuItemId === "Wikipedia") {
    const searchUrl = `https://nl.wikipedia.org/wiki/${query}`;
    chrome.tabs.create({ url: searchUrl });
  }
  if (info.menuItemId === "Ecosia") {
    const searchUrl = `https://www.ecosia.org/search?q=${query}`;
    chrome.tabs.create({ url: searchUrl });
  }
  if (info.menuItemId === "Syn") {
    const searchUrl = `https://synoniemen.net/index.php?zoekterm=${query}`;
    chrome.tabs.create({ url: searchUrl });
  }
  if (info.menuItemId === "GTrans") {
    const searchUrl = `https://translate.google.com/?text=${query}`;
    chrome.tabs.create({ url: searchUrl });
  }
});