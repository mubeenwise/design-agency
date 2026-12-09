const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const query = new URLSearchParams(window.location.search);
let savedMarket;
try {
  savedMarket = "USD";
} catch {}
let currency = "USD";

function setMarket(value, announce = false) {
  currency = value;
  all("[data-market]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.market === value)));
  all("[data-price]").forEach(label => { label.textContent = offers[label.dataset.price][value]; });
  all("[data-plan]").forEach(link => { link.href = "plan.html?offer=" + link.dataset.plan + "&market=" + value; });
  if (announce) {
    const status = one("#market-status");
    if (status) status.textContent = "Showing prices in " + value + ".";
    try {
      localStorage.setItem("fieldwork-currency", value);
    } catch {}
  }
}
all("[data-market]").forEach(button => button.addEventListener("click", () => setMarket(button.dataset.market, true)));
setMarket(currency);

const stages = {
  discover: ["01 / 03", "Find the blocker.", "New users open the dashboard but miss the step that finishes setup."],
  design: ["02 / 03", "Test a clearer path.", "Put one setup action on the dashboard. Test whether new users can finish without help."],
  deliver: ["03 / 03", "Measure completion.", "Track how many new users finish setup and where people still leave the flow."]
};
const demo = one(".demo-stage");
if (demo) {
  demo.setAttribute("aria-live", "polite");
  all("[data-stage-button]").forEach(button => button.addEventListener("click", () => {
    demo.dataset.stage = button.dataset.stageButton;
    const [number, title, copy] = stages[demo.dataset.stage];
    one("#demo-number").textContent = number;
    one("#demo-title").textContent = title;
    one("#demo-copy").textContent = copy;
    all("[data-stage-button]").forEach(control => control.setAttribute("aria-pressed", String(control === button)));
  }));
}

all("[data-enhance]").forEach(element => { element.hidden = false; });
const search = one("#search");
const category = one("#category");
if (search && category) {
  const projects = all("[data-project]");
  function filterProjects() {
    const term = search.value.trim().toLowerCase();
    let count = 0;
    projects.forEach(project => {
      project.hidden = !(project.textContent.toLowerCase().includes(term) &&
        (!category.value || project.dataset.category === category.value));
      if (!project.hidden) count++;
    });
    one("#match-status").textContent = count ? count + " of " + projects.length + " projects" : "No projects match. Try a different search or category.";
  }
  search.addEventListener("input", filterProjects);
  category.addEventListener("change", filterProjects);
  filterProjects();
}

const priceCategory = one("#price-category");
if (priceCategory) {
  priceCategory.addEventListener("change", () => {
    let count = 0;
    all(".package").forEach(card => {
      card.hidden = Boolean(priceCategory.value && card.dataset.group !== priceCategory.value);
      if (!card.hidden) count++;
    });
    one("#price-status").textContent = count + (count === 1 ? " engagement shown." : " engagements shown.");
  });
}

const form = one("#plan-form");
if (form) {
  const market = one("#plan-market");
  const offer = one("#offer");
  const result = one("#brief-result");
  const brief = one("#brief-text");
  const status = one("#copy-status");
  const email = one("#email");
  market.value = currency;
  const initial = query.get("offer");
  offer.value = Object.prototype.hasOwnProperty.call(offers, initial) ? initial : "quick";

  function refresh() {
    const selected = offers[offer.value];
    one("#estimate-title").textContent = selected.title;
    one("#estimate-price").textContent = selected[market.value] + (selected.duration === "Monthly" ? " / month" : "");
    one("#estimate-window").textContent = selected.duration === "Monthly" ? "Monthly engagement" : selected.duration ? "Typical delivery: " + selected.duration : "Timeline confirmed after discovery.";
    one("#estimate-scope").replaceChildren(...selected.items.map(item => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    }));
    result.hidden = true;
    status.textContent = "";
  }
  form.addEventListener("input", refresh);
  form.addEventListener("change", refresh);
  market.addEventListener("change", () => setMarket(market.value, true));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const selected = offers[offer.value];
    brief.value = [
      "Fieldwork Studio — project brief", "",
      "Engagement: " + selected.title,
      "Market: " + market.value,
      "Planning estimate: " + one("#estimate-price").textContent,
      "Preferred start: " + one("#timing").value,
      "Customer action: " + (one("#goal").value.trim() || "To discuss"), "",
      "Starting scope", ...selected.items.map(item => "• " + item)
    ].join("\n");
    if (studioContact.email) {
      email.href = "mailto:" + studioContact.email + "?subject=" +
        encodeURIComponent("Fieldwork enquiry — " + selected.title) + "&body=" + encodeURIComponent(brief.value);
      email.hidden = false;
    }
    result.hidden = false;
    brief.focus();
  });
  one("#copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(brief.value);
      status.textContent = "Brief copied.";
    } catch {
      brief.focus();
      brief.select();
      status.textContent = "Brief selected. Use your device’s copy command.";
    }
  });
  one("#download").addEventListener("click", () => {
    const url = URL.createObjectURL(new Blob([brief.value], {type:"text/plain;charset=utf-8"}));
    const link = document.createElement("a");
    link.href = url;
    link.download = "Fieldwork-project-brief.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  refresh();
}

const studioEmail = one("#studio-email");
if (studioEmail && studioContact.email) {
  studioEmail.href = "mailto:" + studioContact.email;
  studioEmail.hidden = false;
  one("#contact-availability").textContent = "Email the studio with a short description of your project. Include your brief if you have one.";
}

const screenDialog = one("#screen-dialog");
if (screenDialog && typeof screenDialog.showModal === "function") {
  const screenImage = one("#screen-image");
  const screenTitle = one("#screen-title");
  let previewTrigger;
  all("[data-screen]").forEach(link => link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    previewTrigger = link;
    screenTitle.textContent = link.dataset.caption;
    screenImage.src = link.href;
    screenImage.alt = link.dataset.caption;
    screenDialog.showModal();
  }));
  screenDialog.addEventListener("close", () => {
    screenImage.removeAttribute("src");
    if (previewTrigger) previewTrigger.focus();
  });
}
