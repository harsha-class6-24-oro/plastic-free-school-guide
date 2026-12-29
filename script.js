/* Plastic-Free School Guide — Vanilla JavaScript (no frameworks, no build tools)
 * Jointly credited to CMR School, Kundapally and Oro (Oroindia.com)
 */

(function () {
  "use strict";

  var STORAGE_KEY = "pfsg_state_v1";

  var DEFAULT_STATE = {
    pledgeSigned: false,
    pledgeDate: "",
    studentName: "",
    studentClass: "",
    habits: [],
    kit: ["steel-bottle", "steel-tiffin"],
    rollout: []
  };

  var SWAPS_DATA = [
    {
      id: "steel-bottle",
      category: "lunch",
      instead: "Disposable PET water bottle",
      lifespan: "Up to 450 years",
      bring: "Refillable steel bottle",
      tip: "Refill at the school RO station during short breaks; keeps water cool all afternoon.",
      yearlySaved: 220
    },
    {
      id: "steel-tiffin",
      category: "lunch",
      instead: "Plastic zip bags & cling wrap",
      lifespan: "20–500 years",
      bring: "Two-tier steel tiffin box",
      tip: "Packs chapati, dry sabzi, and fruit neatly with zero leaks and no single-use film.",
      yearlySaved: 220
    },
    {
      id: "cloth-napkin",
      category: "lunch",
      instead: "Disposable wet wipes & tissue packs",
      lifespan: "Up to 100 years (synthetic wipes)",
      bring: "Washable cotton napkin",
      tip: "Fold one cotton square inside the lunch bag and toss it in the home wash each evening.",
      yearlySaved: 220
    },
    {
      id: "loose-snacks",
      category: "lunch",
      instead: "Foil chip & biscuit packets",
      lifespan: "20–50 years",
      bring: "Whole fruit or dry snacks in a steel dabba",
      tip: "Banana, guava, peanuts, or homemade mixture produce zero wrapper litter on the veranda.",
      yearlySaved: 180
    },
    {
      id: "refill-pen",
      category: "stationery",
      instead: "Throwaway plastic ballpoint pens",
      lifespan: "300–400 years",
      bring: "Refillable ink or cartridge pen",
      tip: "Keep one metal or sturdy barrel for the entire school year and replace only the refill.",
      yearlySaved: 24
    },
    {
      id: "wood-ruler",
      category: "stationery",
      instead: "Thin plastic geometry rulers",
      lifespan: "200+ years",
      bring: "Wooden or steel ruler",
      tip: "Won't snap easily in a packed backpack and stays readable across multiple grades.",
      yearlySaved: 3
    },
    {
      id: "kraft-covers",
      category: "stationery",
      instead: "Glossy plastic textbook wraps",
      lifespan: "100+ years",
      bring: "Brown kraft paper or stitched cloth covers",
      tip: "Plain paper covers take labels clearly and recycle cleanly at year end.",
      yearlySaved: 14
    },
    {
      id: "cloth-pouch",
      category: "stationery",
      instead: "PVC zipper pencil pouch",
      lifespan: "200+ years",
      bring: "Handloom cotton or jute pouch",
      tip: "Lighter in the school bag, washable when ink leaks, and easy to mend with a needle.",
      yearlySaved: 2
    },
    {
      id: "paper-bunting",
      category: "events",
      instead: "Plastic streamers & balloons",
      lifespan: "50–450 years",
      bring: "Scrap-paper garlands & cloth bunting",
      tip: "Reuse one set of fabric flags for annual days, sports meets, and classroom birthdays.",
      yearlySaved: 30
    },
    {
      id: "steel-tumblers",
      category: "events",
      instead: "Foam plates, cups & plastic straws",
      lifespan: "500+ years (foam)",
      bring: "Borrowed steel tumblers & leaf/steel plates",
      tip: "Most event corners run smoothly with a quick rinse station and zero overflowing bins.",
      yearlySaved: 40
    }
  ];

  var TIMELINE_DATA = [
    {
      id: "banana",
      name: "Banana peel",
      group: "organic",
      groupLabel: "Organic waste",
      years: 0.06,
      displayTime: "3–4 weeks",
      subLabel: "Composts cleanly",
      source: "Recess fruit breaks and lunchboxes.",
      impact: "Returns nutrients to soil rapidly when placed in a wet-waste or compost pit instead of mixed trash.",
      swapLabel: "Pack whole fruit",
      swapHref: "swaps.html"
    },
    {
      id: "paper",
      name: "Notebook paper sheet",
      group: "organic",
      groupLabel: "Plant cellulose",
      years: 0.1,
      displayTime: "4–6 weeks",
      subLabel: "Recyclable",
      source: "Torn workbook pages, flyers, and brown covers.",
      impact: "Breaks down smoothly outdoors unless laminated with glossy plastic film.",
      swapLabel: "Use kraft covers",
      swapHref: "swaps.html"
    },
    {
      id: "cotton",
      name: "Cotton cloth scrap",
      group: "organic",
      groupLabel: "Natural fibre",
      years: 0.42,
      displayTime: "5 months",
      subLabel: "Fibre returns to soil",
      source: "Worn handkerchiefs and lunch napkins.",
      impact: "Unlike polyester cloth, pure cotton sheds zero plastic microfibres when washed or retired.",
      swapLabel: "Carry cloth napkin",
      swapHref: "swaps.html"
    },
    {
      id: "carton",
      name: "Wax-lined juice carton",
      group: "mixed",
      groupLabel: "Layered composite",
      years: 5,
      displayTime: "5 years",
      subLabel: "Hidden plastic film",
      source: "Canteen drink packs and packaged milk boxes.",
      impact: "Paperboard inside breaks down quickly, but the thin inner foil and plastic layer linger for years.",
      swapLabel: "Refill steel bottle",
      swapHref: "swaps.html"
    },
    {
      id: "gum",
      name: "Candy stick & synthetic gum",
      group: "mixed",
      groupLabel: "Mixed polymer",
      years: 12,
      displayTime: "5–20 years",
      subLabel: "Sticks to walkways",
      source: "Tucked near benches, gates, and staircases.",
      impact: "Modern chewing gum bases contain food-grade synthetic polymers that harden on stone paths.",
      swapLabel: "Choose loose snacks",
      swapHref: "swaps.html"
    },
    {
      id: "wrapper",
      name: "Foil snack wrapper",
      group: "plastic",
      groupLabel: "Metalized film",
      years: 35,
      displayTime: "20–50 years",
      subLabel: "Clogs school drains",
      source: "Chips, biscuits, and single-serve confectionery.",
      impact: "Multi-layer plastic cannot be easily recycled; sunlight splits it into tiny flakes washed into soil.",
      swapLabel: "Swap to steel dabba",
      swapHref: "swaps.html"
    },
    {
      id: "straw",
      name: "Plastic straw & juice pouch",
      group: "plastic",
      groupLabel: "Single-use PP",
      years: 200,
      displayTime: "200 years",
      subLabel: "Hard to recover",
      source: "Small drink packs and canteen counters.",
      impact: "Too lightweight for most sorting lines; easily blown onto playgrounds and hedges.",
      swapLabel: "Use steel tumblers",
      swapHref: "swaps.html"
    },
    {
      id: "pen",
      name: "Disposable ballpoint pen",
      group: "plastic",
      groupLabel: "Hard polymer",
      years: 350,
      displayTime: "300–400 years",
      subLabel: "Mixed barrel & ink",
      source: "Cracked or empty classroom pens.",
      impact: "Combined plastic barrel, spring, and ink tube rarely enter recycling streams.",
      swapLabel: "Refill ink pens",
      swapHref: "swaps.html"
    },
    {
      id: "bottle",
      name: "PET water bottle",
      group: "plastic",
      groupLabel: "Single-use PET",
      years: 450,
      displayTime: "450 years",
      subLabel: "6 human lifetimes",
      source: "Sports days, trips, and bought drinking water.",
      impact: "Remains intact for centuries in dumps and breaks slowly into persistent microplastic fragments.",
      swapLabel: "Carry steel bottle",
      swapHref: "swaps.html"
    },
    {
      id: "foam",
      name: "Expanded foam (thermocol) tray",
      group: "plastic",
      groupLabel: "Polystyrene foam",
      years: 550,
      displayTime: "500+ years",
      subLabel: "Crumbles into beads",
      source: "Event catering plates and craft-model scraps.",
      impact: "Light white beads scatter immediately in the wind and remain near-permanent in open soil.",
      swapLabel: "Use paper or steel",
      swapHref: "swaps.html"
    }
  ];

  var MAX_YEARS = 550;
  var MIN_LOG_YEARS = 0.03;

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return cloneDefaults();
      }
      var parsed = JSON.parse(raw);
      return {
        pledgeSigned: Boolean(parsed.pledgeSigned),
        pledgeDate: typeof parsed.pledgeDate === "string" ? parsed.pledgeDate : "",
        studentName: typeof parsed.studentName === "string" ? parsed.studentName : "",
        studentClass: typeof parsed.studentClass === "string" ? parsed.studentClass : "",
        habits: Array.isArray(parsed.habits) ? parsed.habits : [],
        kit: Array.isArray(parsed.kit) ? parsed.kit : DEFAULT_STATE.kit.slice(),
        rollout: Array.isArray(parsed.rollout) ? parsed.rollout : []
      };
    } catch (_err) {
      return cloneDefaults();
    }
  }

  function cloneDefaults() {
    return {
      pledgeSigned: DEFAULT_STATE.pledgeSigned,
      pledgeDate: DEFAULT_STATE.pledgeDate,
      studentName: DEFAULT_STATE.studentName,
      studentClass: DEFAULT_STATE.studentClass,
      habits: DEFAULT_STATE.habits.slice(),
      kit: DEFAULT_STATE.kit.slice(),
      rollout: DEFAULT_STATE.rollout.slice()
    };
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Ignore storage quota / privacy mode errors cleanly
    }
  }

  var state = loadState();
  var toastTimer = null;

  function showToast(message) {
    var toast = document.querySelector("[data-toast]");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 2600);
  }

  function formatDateToday() {
    try {
      return new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    } catch (_err) {
      return new Date().toDateString();
    }
  }

  function computeScale(years, mode) {
    if (mode === "linear") {
      return Math.max(0.018, Math.min(1, years / MAX_YEARS));
    }
    var minLog = Math.log10(MIN_LOG_YEARS);
    var maxLog = Math.log10(MAX_YEARS);
    var valueLog = Math.log10(Math.max(MIN_LOG_YEARS, years));
    return Math.max(0.06, Math.min(1, (valueLog - minLog) / (maxLog - minLog)));
  }

  /* ---------------------------------------------------------
   * Global Chrome: Mobile Menu, Image Fallbacks, Print, Header Sync
   * --------------------------------------------------------- */
  function initMobileMenu() {
    var toggle = document.querySelector("[data-menu-toggle]");
    var drawer = document.querySelector("[data-mobile-drawer]");
    if (!toggle || !drawer) return;

    function setOpen(isOpen) {
      drawer.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    }

    toggle.addEventListener("click", function () {
      setOpen(!drawer.classList.contains("open"));
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && drawer.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initImageFallbacks() {
    document.querySelectorAll("[data-image-frame] img").forEach(function (img) {
      var frame = img.closest("[data-image-frame]");
      if (!frame) return;
      if (img.complete && img.naturalWidth === 0) {
        frame.classList.add("is-broken");
      }
      img.addEventListener("error", function () {
        frame.classList.add("is-broken");
      });
    });
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildPrintablePayload() {
    var page = document.body.getAttribute("data-page") || "home";
    var creditLine = "CMR School, Kundapally  |  Powered by Oroindia.com";

    if (page === "swaps") {
      var packedItems = SWAPS_DATA.filter(function (item) {
        return state.kit.indexOf(item.id) !== -1;
      });
      var savedTotal = packedItems.reduce(function (sum, item) {
        return sum + item.yearlySaved;
      }, 0);
      var rowsText = packedItems.length
        ? packedItems.map(function (item) {
            return "- " + item.bring + " (replaces " + item.instead + ", ~" + item.yearlySaved + "/yr)";
          })
        : ["- No swaps added yet. Select items on swaps.html."];
      return {
        filename: "plastic-free-school-kit.html",
        title: "My Zero-Plastic School Kit List",
        subtitle: "220-day school year estimate · " + packedItems.length + " swaps packed · ~" + savedTotal + " single-use items spared per year",
        intro: "Bring these reusable essentials instead of disposable plastic items:",
        items: packedItems.length
          ? packedItems.map(function (item) {
              return item.bring + " — replaces " + item.instead + " (~" + item.yearlySaved + "/yr)";
            })
          : ["No swaps added yet. Pick items in the Daily Swaps Ledger."],
        text: [
          "My Zero-Plastic School Kit List",
          "Swaps packed: " + packedItems.length + " | Estimated spared/yr: " + savedTotal,
          "",
          rowsText.join("\n"),
          "",
          creditLine
        ].join("\n")
      };
    }

    if (page === "about") {
      var stepLabels = [
        { id: "week1", label: "01. Morning bag & bottle count" },
        { id: "week2", label: "02. Pin the decomposition wall chart" },
        { id: "week3", label: "03. Refillable stationery corner" },
        { id: "week4", label: "04. Plastic-free class celebrations" }
      ];
      return {
        filename: "plastic-free-school-rollout.html",
        title: "Plastic-Free School Guide — Rollout Sheet",
        subtitle: "Four-week classroom rollout · " + state.rollout.length + " of 4 steps completed",
        intro: "Joint campus guide created for simple daily habits between morning assembly and the last bell:",
        items: stepLabels.map(function (step) {
          var done = state.rollout.indexOf(step.id) !== -1;
          return (done ? "[Done] " : "[ ] ") + step.label;
        }),
        text: [
          "Plastic-Free School Guide — Rollout Sheet",
          "Steps marked: " + state.rollout.length + " of 4",
          "",
          stepLabels.map(function (step) {
            return (state.rollout.indexOf(step.id) !== -1 ? "[x] " : "[ ] ") + step.label;
          }).join("\n"),
          "",
          creditLine
        ].join("\n")
      };
    }

    var habitLabels = {
      bottle: "Carry a refillable steel or glass water bottle every day",
      tiffin: "Bring lunch in a reusable steel tiffin with a cloth napkin",
      pen: "Refill ink cartridges instead of buying throwaway pens",
      snack: "Choose loose fruit, nuts, or home snacks over foil packets",
      cover: "Use kraft paper or stitched cloth to cover school notebooks",
      events: "Skip plastic bunting, straws, and foam plates at school events"
    };
    var chosen = state.habits.map(function (id) {
      return habitLabels[id] || id;
    });
    var who = state.studentName.trim() || "Student";
    var cls = state.studentClass.trim() ? " (" + state.studentClass.trim() + ")" : "";
    var statusText = state.pledgeSigned ? "Signed and active" : "Ready to sign";
    var dateText = state.pledgeDate || formatDateToday();

    return {
      filename: "plastic-free-pledge-slip.html",
      title: "Plastic-Free School Pledge Slip",
      subtitle: statusText + " · " + who + cls + " · " + dateText,
      intro: "Daily habits committed to for a cleaner school campus:",
      items: chosen.length ? chosen : ["No daily habits checked yet."],
      text: [
        "Plastic-Free School Pledge Slip",
        "Status: " + statusText,
        "Name: " + who + cls,
        "Date: " + dateText,
        "",
        "Habits:",
        (chosen.length ? chosen.map(function (h) { return "- " + h; }).join("\n") : "- None checked yet"),
        "",
        creditLine
      ].join("\n")
    };
  }

  function buildStandaloneHtml(payload) {
    var listItems = payload.items.map(function (line) {
      return "<li>" + escapeHtml(line) + "</li>";
    }).join("");
    return [
      "<!doctype html>",
      "<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\">",
      "<title>" + escapeHtml(payload.title) + "</title>",
      "<style>",
      "body{margin:0;padding:32px;background:#070B12;color:#F2F6FC;line-height:1.55;}",
      ".sheet{max-width:680px;margin:0 auto;background:#FFFFFF;color:#070B12;border:2px solid #1D4ED8;padding:32px;}",
      "h1{margin:0 0 6px;font-size:28px;color:#070B12;}",
      ".sub{margin:0 0 20px;color:#1D4ED8;font-weight:700;font-size:14px;}",
      "ul{padding-left:20px;margin:10px 0 22px;}li{margin-bottom:8px;}",
      ".credits{display:flex;justify-content:space-between;gap:12px;border-top:1.5px solid #1D4ED8;padding-top:14px;font-weight:700;font-size:13px;}",
      ".bar{max-width:680px;margin:0 auto 14px;text-align:right;}",
      "button{background:#1D4ED8;color:#FFFFFF;border:1px solid #3B82F6;padding:10px 18px;font-weight:700;cursor:pointer;}",
      "@media print{body{background:#FFFFFF;padding:0;}.bar{display:none;}.sheet{border:1.5px solid #1D4ED8;}}",
      "</style></head><body>",
      "<div class=\"bar\"><button type=\"button\" onclick=\"window.print()\">Print Sheet</button></div>",
      "<div class=\"sheet\">",
      "<h1>" + escapeHtml(payload.title) + "</h1>",
      "<p class=\"sub\">" + escapeHtml(payload.subtitle) + "</p>",
      "<p>" + escapeHtml(payload.intro) + "</p>",
      "<ul>" + listItems + "</ul>",
      "<div class=\"credits\"><span>CMR School, Kundapally</span><span>Powered by Oroindia.com</span></div>",
      "</div></body></html>"
    ].join("");
  }

  function downloadPrintableHtml(payload) {
    try {
      var blob = new Blob([buildStandaloneHtml(payload)], { type: "text/html;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = payload.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1500);
      showToast("Saved printable file: " + payload.filename);
    } catch (_err) {
      showToast("Download unavailable here — try Copy text or Ctrl+P.");
    }
  }

  function copyTextFallback(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast("Printable summary copied.");
      }).catch(function () {
        fallbackCopy(text);
      });
      return;
    }
    fallbackCopy(text);
  }

  function fallbackCopy(text) {
    try {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "readonly");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      showToast("Printable summary copied.");
    } catch (_err) {
      showToast("Copy unavailable — select text in the preview box.");
    }
  }

  function getOrCreatePrintModal() {
    var existing = document.querySelector("[data-print-modal]");
    if (existing) return existing;

    var backdrop = document.createElement("div");
    backdrop.className = "print-modal-backdrop";
    backdrop.setAttribute("data-print-modal", "");
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "print-modal-title");
    backdrop.hidden = true;

    backdrop.innerHTML = [
      "<div class=\"print-modal\">",
      "  <div class=\"print-modal-head\">",
      "    <h2 class=\"print-modal-title\" id=\"print-modal-title\">Printable Sheet Preview</h2>",
      "    <button type=\"button\" class=\"btn btn-quiet\" data-print-close>Close</button>",
      "  </div>",
      "  <div class=\"print-modal-body\">",
      "    <p class=\"print-modal-note\">Your browser preview blocked the direct print popup, so here is your print-ready sheet. Download it to open and print anytime, copy the text, or press Ctrl+P / ⌘P.</p>",
      "    <div class=\"print-preview-card\" data-print-card></div>",
      "  </div>",
      "  <div class=\"print-modal-actions\">",
      "    <button type=\"button\" class=\"btn btn-primary\" data-print-download>Download printable HTML</button>",
      "    <button type=\"button\" class=\"btn btn-ink\" data-print-copy>Copy text</button>",
      "    <button type=\"button\" class=\"btn btn-quiet\" data-print-native>Try browser print</button>",
      "  </div>",
      "</div>"
    ].join("");

    document.body.appendChild(backdrop);

    function closeModal() {
      backdrop.hidden = true;
    }

    backdrop.querySelector("[data-print-close]").addEventListener("click", closeModal);
    backdrop.addEventListener("click", function (ev) {
      if (ev.target === backdrop) {
        closeModal();
      }
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !backdrop.hidden) {
        closeModal();
      }
    });

    backdrop.querySelector("[data-print-download]").addEventListener("click", function () {
      downloadPrintableHtml(buildPrintablePayload());
    });
    backdrop.querySelector("[data-print-copy]").addEventListener("click", function () {
      copyTextFallback(buildPrintablePayload().text);
    });
    backdrop.querySelector("[data-print-native]").addEventListener("click", function () {
      closeModal();
      try {
        window.print();
      } catch (_err) {
        showToast("Direct printing is blocked in this preview — use Download.");
      }
    });

    return backdrop;
  }

  function openPrintModal() {
    var payload = buildPrintablePayload();
    var backdrop = getOrCreatePrintModal();
    var card = backdrop.querySelector("[data-print-card]");
    var itemsHtml = payload.items.map(function (line) {
      return "<li>" + escapeHtml(line) + "</li>";
    }).join("");
    card.innerHTML = [
      "<h3>" + escapeHtml(payload.title) + "</h3>",
      "<p class=\"print-preview-sub\">" + escapeHtml(payload.subtitle) + "</p>",
      "<p>" + escapeHtml(payload.intro) + "</p>",
      "<ul>" + itemsHtml + "</ul>",
      "<div class=\"print-preview-credits\"><span>CMR School, Kundapally</span><span>Powered by Oroindia.com</span></div>"
    ].join("");
    backdrop.hidden = false;
    var dlBtn = backdrop.querySelector("[data-print-download]");
    if (dlBtn) {
      dlBtn.focus();
    }
  }

  function initPrintButtons() {
    document.querySelectorAll("[data-print-page]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var beforePrintFired = false;
        function handleBeforePrint() {
          beforePrintFired = true;
        }
        window.addEventListener("beforeprint", handleBeforePrint, { once: true });

        try {
          window.print();
        } catch (_err) {
          window.removeEventListener("beforeprint", handleBeforePrint);
          openPrintModal();
          return;
        }

        window.setTimeout(function () {
          window.removeEventListener("beforeprint", handleBeforePrint);
          if (!beforePrintFired) {
            openPrintModal();
          }
        }, 400);
      });
    });
  }

  function syncHeaderPledgeIndicator() {
    var label = state.pledgeSigned ? "Pledge Active" : "Take Pledge";
    document.querySelectorAll("[data-header-pledge], [data-header-pledge-mobile]").forEach(function (el) {
      el.textContent = label;
      el.classList.toggle("btn-pledged-state", state.pledgeSigned);
      el.classList.toggle("btn-primary", !state.pledgeSigned);
    });
  }

  /* ---------------------------------------------------------
   * Bar Entrance & Replay Animator (GPU scaleX only)
   * --------------------------------------------------------- */
  function animateBars(container) {
    if (!container) return;
    var rows = Array.prototype.slice.call(container.querySelectorAll(".bar-row"));
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    rows.forEach(function (row) {
      row.classList.remove("is-animated");
    });

    if (reduced) {
      rows.forEach(function (row) {
        row.classList.add("is-animated");
      });
      return;
    }

    // Force style recalc before applying staggered reveal
    void container.offsetWidth;

    rows.forEach(function (row, idx) {
      window.setTimeout(function () {
        row.classList.add("is-animated");
      }, idx * 75);
    });
  }

  function observeAndAnimate(container) {
    if (!container) return;
    if (!("IntersectionObserver" in window)) {
      animateBars(container);
      return;
    }
    var fired = false;
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !fired) {
            fired = true;
            animateBars(container);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.16 }
    );
    observer.observe(container);
  }

  /* ---------------------------------------------------------
   * PAGE: index.html — Pledge Toggle & Home Preview Bars
   * --------------------------------------------------------- */
  function initHomePage() {
    var preview = document.querySelector("[data-decomp-preview]");
    if (preview) {
      observeAndAnimate(preview);
      document.querySelectorAll("[data-replay-bars]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          animateBars(preview);
          showToast("Decomposition bars replayed.");
        });
      });
    }

    var sheet = document.querySelector("[data-pledge-sheet]");
    if (!sheet) return;

    var toggleBtn = sheet.querySelector("[data-pledge-toggle]");
    var statusEl = sheet.querySelector("[data-pledge-status]");
    var subEl = sheet.querySelector("[data-pledge-sub]");
    var nameInput = sheet.querySelector("[data-pledge-name]");
    var classInput = sheet.querySelector("[data-pledge-class]");
    var checkboxes = Array.prototype.slice.call(sheet.querySelectorAll("[data-habit-checkbox]"));
    var habitsCountEl = sheet.querySelector("[data-habits-count]");
    var stampNameEl = sheet.querySelector("[data-stamp-name]");
    var stampClassEl = sheet.querySelector("[data-stamp-class]");
    var stampDateEl = sheet.querySelector("[data-stamp-date]");
    var stampHabitsEl = sheet.querySelector("[data-stamp-habits]");
    var resetBtn = sheet.querySelector("[data-reset-pledge]");

    function renderPledge() {
      sheet.classList.toggle("is-signed", state.pledgeSigned);
      toggleBtn.setAttribute("aria-checked", state.pledgeSigned ? "true" : "false");

      statusEl.textContent = state.pledgeSigned
        ? "Pledge status: Signed and active"
        : "Pledge status: Not signed yet";

      subEl.textContent = state.pledgeSigned
        ? "Thank you — toggle off anytime to pause or update"
        : "Toggle on to sign your name to this guide";

      if (nameInput.value !== state.studentName) {
        nameInput.value = state.studentName;
      }
      if (classInput.value !== state.studentClass) {
        classInput.value = state.studentClass;
      }

      checkboxes.forEach(function (cb) {
        cb.checked = state.habits.indexOf(cb.value) !== -1;
      });

      var count = state.habits.length;
      habitsCountEl.textContent = count + " of " + checkboxes.length + " chosen";
      stampNameEl.textContent = state.studentName.trim() || "a student";
      stampClassEl.textContent = state.studentClass.trim() ? " (" + state.studentClass.trim() + ")" : "";
      stampDateEl.textContent = state.pledgeDate || formatDateToday();
      stampHabitsEl.textContent = String(count);

      syncHeaderPledgeIndicator();
    }

    toggleBtn.addEventListener("click", function () {
      state.pledgeSigned = !state.pledgeSigned;
      if (state.pledgeSigned && !state.pledgeDate) {
        state.pledgeDate = formatDateToday();
      }
      saveState(state);
      renderPledge();
      showToast(
        state.pledgeSigned
          ? "Plastic-free pledge signed on this device."
          : "Pledge paused."
      );
    });

    nameInput.addEventListener("input", function () {
      state.studentName = nameInput.value;
      saveState(state);
      stampNameEl.textContent = state.studentName.trim() || "a student";
    });

    classInput.addEventListener("input", function () {
      state.studentClass = classInput.value;
      saveState(state);
      stampClassEl.textContent = state.studentClass.trim() ? " (" + state.studentClass.trim() + ")" : "";
    });

    checkboxes.forEach(function (cb) {
      cb.addEventListener("change", function () {
        var idx = state.habits.indexOf(cb.value);
        if (cb.checked && idx === -1) {
          state.habits.push(cb.value);
        } else if (!cb.checked && idx !== -1) {
          state.habits.splice(idx, 1);
        }
        saveState(state);
        renderPledge();
      });
    });

    resetBtn.addEventListener("click", function () {
      state.pledgeSigned = false;
      state.pledgeDate = "";
      state.studentName = "";
      state.studentClass = "";
      state.habits = [];
      saveState(state);
      renderPledge();
      showToast("Pledge form cleared.");
    });

    renderPledge();
  }

  /* ---------------------------------------------------------
   * PAGE: swaps.html — Specimen Ledger & Kit Tally
   * --------------------------------------------------------- */
  function initSwapsPage() {
    var listEl = document.querySelector("[data-swaps-list]");
    if (!listEl) return;

    var filterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-swap-filter]"));
    var searchInput = document.querySelector("[data-swap-search]");
    var kitCountEl = document.querySelector("[data-kit-count]");
    var kitSavedEl = document.querySelector("[data-kit-saved]");
    var kitListEl = document.querySelector("[data-kit-list]");
    var clearKitBtn = document.querySelector("[data-clear-kit]");

    var activeFilter = "all";
    var searchTerm = "";

    function renderKitPanel() {
      var packedItems = SWAPS_DATA.filter(function (item) {
        return state.kit.indexOf(item.id) !== -1;
      });
      var savedPerYear = packedItems.reduce(function (sum, item) {
        return sum + item.yearlySaved;
      }, 0);

      kitCountEl.textContent = String(packedItems.length);
      kitSavedEl.textContent = String(savedPerYear);

      kitListEl.innerHTML = "";
      if (packedItems.length === 0) {
        var emptyLi = document.createElement("li");
        emptyLi.textContent = "No swaps added yet. Pick any row to begin.";
        kitListEl.appendChild(emptyLi);
        return;
      }

      packedItems.forEach(function (item) {
        var li = document.createElement("li");
        var nameSpan = document.createElement("span");
        nameSpan.textContent = item.bring;
        var numSpan = document.createElement("span");
        numSpan.className = "tabular";
        numSpan.style.color = "var(--ink-faint)";
        numSpan.textContent = item.yearlySaved + "/yr";
        li.appendChild(nameSpan);
        li.appendChild(numSpan);
        kitListEl.appendChild(li);
      });
    }

    function renderSwaps() {
      var q = searchTerm.trim().toLowerCase();
      var visible = SWAPS_DATA.filter(function (item) {
        var matchFilter =
          activeFilter === "all" ||
          (activeFilter === "packed" ? state.kit.indexOf(item.id) !== -1 : item.category === activeFilter);
        if (!matchFilter) return false;
        if (!q) return true;
        return (
          item.instead.toLowerCase().indexOf(q) !== -1 ||
          item.bring.toLowerCase().indexOf(q) !== -1 ||
          item.tip.toLowerCase().indexOf(q) !== -1
        );
      });

      listEl.innerHTML = "";

      if (visible.length === 0) {
        var empty = document.createElement("div");
        empty.className = "swap-empty";
        empty.textContent = activeFilter === "packed"
          ? "Your school kit is empty right now. Switch back to All items to add daily swaps."
          : "No matching swaps found. Try a different word or clear the search box.";
        listEl.appendChild(empty);
        return;
      }

      visible.forEach(function (item) {
        var packed = state.kit.indexOf(item.id) !== -1;

        var row = document.createElement("div");
        row.className = packed ? "swap-row is-packed" : "swap-row";

        var left = document.createElement("div");
        var insteadEl = document.createElement("div");
        insteadEl.className = "swap-instead";
        insteadEl.textContent = item.instead;
        var subEl = document.createElement("span");
        subEl.className = "swap-sub";
        subEl.textContent = item.lifespan + " · ~" + item.yearlySaved + " avoided per year";
        left.appendChild(insteadEl);
        left.appendChild(subEl);

        var arrow = document.createElement("div");
        arrow.className = "swap-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "→";

        var right = document.createElement("div");
        var bringEl = document.createElement("div");
        bringEl.className = "swap-bring";
        bringEl.textContent = item.bring;
        var tipEl = document.createElement("span");
        tipEl.className = "swap-tip";
        tipEl.textContent = item.tip;
        right.appendChild(bringEl);
        right.appendChild(tipEl);

        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = packed ? "btn btn-pledged-state swap-pack-btn" : "btn btn-quiet swap-pack-btn";
        btn.setAttribute("aria-pressed", packed ? "true" : "false");
        btn.textContent = packed ? "In my kit" : "Add to kit";
        btn.addEventListener("click", function () {
          var idx = state.kit.indexOf(item.id);
          if (idx === -1) {
            state.kit.push(item.id);
            showToast("Added “" + item.bring + "” to your kit.");
          } else {
            state.kit.splice(idx, 1);
            showToast("Removed from your kit.");
          }
          saveState(state);
          renderSwaps();
          renderKitPanel();
        });

        row.appendChild(left);
        row.appendChild(arrow);
        row.appendChild(right);
        row.appendChild(btn);
        listEl.appendChild(row);
      });
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-swap-filter") || "all";
        filterButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        renderSwaps();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        searchTerm = searchInput.value;
        renderSwaps();
      });
    }

    if (clearKitBtn) {
      clearKitBtn.addEventListener("click", function () {
        state.kit = [];
        saveState(state);
        renderSwaps();
        renderKitPanel();
        showToast("School kit tally cleared.");
      });
    }

    renderSwaps();
    renderKitPanel();
  }

  /* ---------------------------------------------------------
   * PAGE: timeline.html — Interactive Wall Chart Broadsheet
   * --------------------------------------------------------- */
  function initTimelinePage() {
    var listEl = document.querySelector("[data-timeline-list]");
    if (!listEl) return;

    var filterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-time-filter]"));
    var scaleButtons = Array.prototype.slice.call(document.querySelectorAll("[data-scale-mode]"));
    var axisLabelsEl = document.querySelector("[data-axis-labels]");
    var scaleCaptionEl = document.querySelector("[data-scale-caption]");
    var replayBtn = document.querySelector("[data-replay-timeline]");

    var activeFilter = "all";
    var scaleMode = "log";
    var openItemId = "bottle";

    function updateAxisLabels() {
      if (!axisLabelsEl) return;
      var labels = scaleMode === "linear"
        ? ["0 yrs", "137 yrs", "275 yrs", "412 yrs", "550 yrs"]
        : ["2 wks", "6 mos", "5 yrs", "50 yrs", "500+ yrs"];
      axisLabelsEl.innerHTML = "";
      labels.forEach(function (text) {
        var span = document.createElement("span");
        span.textContent = text;
        axisLabelsEl.appendChild(span);
      });
      if (scaleCaptionEl) {
        scaleCaptionEl.textContent = scaleMode === "linear"
          ? "Scale: True linear (0 to 550 years)"
          : "Scale: Logarithmic (shows weeks alongside centuries)";
      }
    }

    function renderTimeline(shouldAnimate) {
      var filtered = TIMELINE_DATA.filter(function (item) {
        return activeFilter === "all" || item.group === activeFilter;
      });

      listEl.innerHTML = "";

      filtered.forEach(function (item) {
        var isOpen = openItemId === item.id;
        var scaleVal = computeScale(item.years, scaleMode);

        var row = document.createElement("div");
        row.className = isOpen ? "bar-row is-open" : "bar-row";
        row.setAttribute("data-item-id", item.id);

        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "bar-row-btn";
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");

        var titleWrap = document.createElement("div");
        var nameEl = document.createElement("span");
        nameEl.className = "bar-item-name";
        nameEl.textContent = item.name;
        var metaEl = document.createElement("span");
        metaEl.className = "bar-item-meta";
        metaEl.textContent = item.groupLabel;
        titleWrap.appendChild(nameEl);
        titleWrap.appendChild(metaEl);

        var track = document.createElement("div");
        track.className = "bar-track";
        track.setAttribute("role", "img");
        track.setAttribute("aria-label", item.name + " takes about " + item.displayTime + " to decompose");
        var ticks = document.createElement("div");
        ticks.className = "bar-track-ticks";
        ticks.setAttribute("aria-hidden", "true");
        var fill = document.createElement("div");
        fill.className = "bar-fill bar-fill--" + item.group;
        fill.style.setProperty("--bar-scale", scaleVal.toFixed(4));
        track.appendChild(ticks);
        track.appendChild(fill);

        var duration = document.createElement("div");
        duration.className = "bar-duration";
        duration.textContent = item.displayTime;
        var sub = document.createElement("small");
        sub.textContent = item.subLabel;
        duration.appendChild(sub);

        btn.appendChild(titleWrap);
        btn.appendChild(track);
        btn.appendChild(duration);

        btn.addEventListener("click", function () {
          openItemId = openItemId === item.id ? "" : item.id;
          listEl.querySelectorAll(".bar-row").forEach(function (other) {
            var match = other.getAttribute("data-item-id") === openItemId;
            other.classList.toggle("is-open", match);
            var otherBtn = other.querySelector(".bar-row-btn");
            if (otherBtn) {
              otherBtn.setAttribute("aria-expanded", match ? "true" : "false");
            }
          });
        });

        var detail = document.createElement("div");
        detail.className = "bar-detail";

        var col1 = document.createElement("div");
        var l1 = document.createElement("span");
        l1.className = "detail-col-label";
        l1.textContent = "Where it appears at school";
        var p1 = document.createElement("p");
        p1.className = "detail-col-text";
        p1.textContent = item.source;
        col1.appendChild(l1);
        col1.appendChild(p1);

        var col2 = document.createElement("div");
        var l2 = document.createElement("span");
        l2.className = "detail-col-label";
        l2.textContent = "What happens outdoors";
        var p2 = document.createElement("p");
        p2.className = "detail-col-text";
        p2.textContent = item.impact;
        col2.appendChild(l2);
        col2.appendChild(p2);

        var col3 = document.createElement("div");
        var l3 = document.createElement("span");
        l3.className = "detail-col-label";
        l3.textContent = "Material class";
        var p3 = document.createElement("p");
        p3.className = "detail-col-text";
        p3.textContent = item.groupLabel + " · " + item.displayTime;
        col3.appendChild(l3);
        col3.appendChild(p3);

        var swapLink = document.createElement("a");
        swapLink.className = "btn btn-primary";
        swapLink.href = item.swapHref;
        swapLink.textContent = item.swapLabel + " →";

        detail.appendChild(col1);
        detail.appendChild(col2);
        detail.appendChild(col3);
        detail.appendChild(swapLink);

        row.appendChild(btn);
        row.appendChild(detail);
        listEl.appendChild(row);
      });

      updateAxisLabels();

      if (shouldAnimate) {
        animateBars(listEl);
      } else {
        listEl.querySelectorAll(".bar-row").forEach(function (r) {
          r.classList.add("is-animated");
        });
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-time-filter") || "all";
        filterButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        renderTimeline(true);
      });
    });

    scaleButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        scaleMode = btn.getAttribute("data-scale-mode") || "log";
        scaleButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        // Update scale smoothly in place without wiping open drawers
        updateAxisLabels();
        listEl.querySelectorAll(".bar-row").forEach(function (row) {
          var id = row.getAttribute("data-item-id");
          var item = TIMELINE_DATA.find(function (d) { return d.id === id; });
          var fill = row.querySelector(".bar-fill");
          if (item && fill) {
            fill.style.setProperty("--bar-scale", computeScale(item.years, scaleMode).toFixed(4));
          }
        });
      });
    });

    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        animateBars(listEl);
        showToast("Decomposition bars replayed.");
      });
    }

    renderTimeline(false);
    // Replay entrance smoothly once scrolled in view
    observeAndAnimate(listEl);
  }

  /* ---------------------------------------------------------
   * PAGE: about.html — Rollout Checklist
   * --------------------------------------------------------- */
  function initAboutPage() {
    var list = document.querySelector("[data-rollout-list]");
    if (!list) return;

    var progressEl = document.querySelector("[data-rollout-progress]");
    var resetBtn = document.querySelector("[data-reset-rollout]");
    var buttons = Array.prototype.slice.call(list.querySelectorAll("[data-rollout-btn]"));

    function renderRollout() {
      var doneCount = 0;
      buttons.forEach(function (btn) {
        var stepId = btn.getAttribute("data-rollout-btn");
        var row = btn.closest("[data-rollout-step]");
        var done = state.rollout.indexOf(stepId) !== -1;
        if (done) doneCount += 1;
        if (row) {
          row.classList.toggle("is-done", done);
        }
        btn.textContent = done ? "Completed" : "Mark complete";
        btn.classList.toggle("btn-pledged-state", done);
        btn.classList.toggle("btn-quiet", !done);
        btn.setAttribute("aria-pressed", done ? "true" : "false");
      });

      if (progressEl) {
        progressEl.textContent = doneCount + " of " + buttons.length + " steps marked";
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var stepId = btn.getAttribute("data-rollout-btn");
        var idx = state.rollout.indexOf(stepId);
        if (idx === -1) {
          state.rollout.push(stepId);
        } else {
          state.rollout.splice(idx, 1);
        }
        saveState(state);
        renderRollout();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.rollout = [];
        saveState(state);
        renderRollout();
        showToast("Rollout checklist reset.");
      });
    }

    renderRollout();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
    initImageFallbacks();
    initPrintButtons();
    syncHeaderPledgeIndicator();

    var page = document.body.getAttribute("data-page");
    if (page === "home") initHomePage();
    if (page === "swaps") initSwapsPage();
    if (page === "timeline") initTimelinePage();
    if (page === "about") initAboutPage();
  });
})();
