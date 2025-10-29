const TABS_DATA = [
  {
    id: "tab1",
    title: "Tab 1",
    content: "This is a content for Tab 1",
  },
  {
    id: "tab2",
    title: "Tab 2",
    content: "This is a content for Tab 2",
  },
  {
    id: "tab3",
    title: "Tab 3",
    content: "This is a content for Tab 3",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  let activeTab = TABS_DATA[0].id;

  function renderTabs() {
    const tabContainer = document.querySelector("#tabContainer");
    const tabContentContainer = document.querySelector("#tabContentContainer");

    TABS_DATA?.forEach((tab) => {
      const tabButton = document.createElement("button");
      tabButton.classList = "tabLink";
      tabButton.textContent = tab.title;
      tabButton.setAttribute("data-tab", tab.id);
      tabContainer.appendChild(tabButton);

      const tabContent = document.createElement("div");
      tabContent.id = tab.id;
      tabContent.className = "tabContent";
      tabContent.innerHTML = `<h3>${tab.title}</h3><p>${tab.content}</p>`;
      tabContentContainer.appendChild(tabContent);
    });

    tabContainer.addEventListener("click", (e) => {
      if (e.target.matches(".tabLink")) {
        const tabId = e.target.getAttribute("data-tab");
        console.log(tabId);

        if (tabId !== activeTab) {
          // So that we don't end up fetching data for all tabs
          openTab(tabId);
          activeTab = tabId;
        }
      }
    });
  }

  function openTab(tabId) {
    const tabContents = document.querySelectorAll(".tabContent");
    const tabLinks = document.querySelectorAll(".tabLink");

    tabContents?.forEach((tab) => tab.classList.remove("active"));
    tabLinks?.forEach((tab) => tab.classList.remove("active"));

    document.getElementById(tabId).classList.add("active");
    document
      .querySelector(`button[data-tab="${tabId}"]`)
      .classList.add("active");
  }

  renderTabs();

  document.getElementById(activeTab).classList.add("active");
  document
    .querySelector(`button[data-tab="${activeTab}"]`)
    .classList.add("active");
});
