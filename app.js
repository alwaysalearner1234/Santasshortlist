(() => {
  "use strict";

  const API_ENDPOINT = "/api/gifts";
  const LIVE_REQUEST_TIMEOUT_MS = 6000;
  const SAVED_CASES_KEY = "santas-shortlist-saved-cases-v1";
  const MAX_SAVED_CASES = 9;

  const elfDetails = {
    practical: {
      name: "Pip",
      role: "Practical Elf",
      emoji: "🧝",
      className: "practical",
    },
    sentimental: {
      name: "Holly",
      role: "Sentimental Elf",
      emoji: "🧝‍♀️",
      className: "sentimental",
    },
    chaotic: {
      name: "Jinx",
      role: "Chaotic Elf",
      emoji: "🧝‍♂️",
      className: "chaotic",
    },
  };

  const topicProfiles = [
    {
      terms: ["draw", "art", "paint", "sketch", "illustrat", "craft", "anime"],
      icon: "🎨",
      practical: "A quality sketchbook and drawing pen set",
      sentimental: "A tiny art book filled with shared memories",
      chaotic: "A glow-in-the-dark art challenge box",
      practicalDescription: "A useful creative upgrade they can reach for every day.",
      sentimentalDescription: "A personal gift that turns your shared moments into inspiration.",
      chaoticDescription: "A playful prompt-filled surprise for an unexpectedly fun art night.",
      backup: "a beginner-friendly creative workshop voucher",
    },
    {
      terms: ["game", "gaming", "gamer", "console", "minecraft", "roblox", "valorant"],
      icon: "🎮",
      practical: "A comfortable gaming desk upgrade",
      sentimental: "A custom game-night memory box",
      chaotic: "A mystery snack-and-challenge game night kit",
      practicalDescription: "It improves a hobby they already enjoy without guessing at their game library.",
      sentimentalDescription: "It makes room for future co-op memories together.",
      chaoticDescription: "It turns an ordinary game night into a ridiculous little event.",
      backup: "a co-op game night with their favorite snacks",
    },
    {
      terms: ["music", "song", "sing", "guitar", "piano", "concert", "spotify", "kpop"],
      icon: "🎵",
      practical: "A compact speaker or music accessory",
      sentimental: "A handwritten playlist and song-story booklet",
      chaotic: "A mini karaoke night box",
      practicalDescription: "It fits their routine and brings more life to the music they already love.",
      sentimentalDescription: "Every song can carry a small reason you thought of them.",
      chaoticDescription: "It comes with permission to sing dramatically and badly.",
      backup: "tickets or a voucher for a local music experience",
    },
    {
      terms: ["read", "book", "novel", "manga", "poetry", "writer", "writing"],
      icon: "📚",
      practical: "A bookshop pick and a reading light",
      sentimental: "A book with notes tucked between the pages",
      chaotic: "A blind-date-with-a-book mystery bundle",
      practicalDescription: "It gives them something genuinely useful for their next reading session.",
      sentimentalDescription: "The personal notes make even a simple book feel like a keepsake.",
      chaoticDescription: "The surprise is half the fun, and the book is still the main event.",
      backup: "a cosy reading-date plan with a bookshop stop",
    },
    {
      terms: ["bake", "cook", "food", "cake", "coffee", "tea", "kitchen", "recipe"],
      icon: "🧁",
      practical: "A specialty ingredient and kitchen tool set",
      sentimental: "A recipe journal with family or friend favorites",
      chaotic: "A blind taste-test cooking challenge kit",
      practicalDescription: "It adds something useful to a hobby they can enjoy again and again.",
      sentimentalDescription: "It preserves the food memories that already matter to them.",
      chaoticDescription: "It is equal parts snack, surprise, and friendly competition.",
      backup: "a cooking class or a homemade dinner together",
    },
    {
      terms: ["sport", "football", "cricket", "basketball", "gym", "run", "fitness", "yoga"],
      icon: "🏆",
      practical: "A practical kit for their favorite activity",
      sentimental: "A framed highlight or motivation card set",
      chaotic: "A funny trophy and a one-day activity challenge",
      practicalDescription: "It supports something active they already make time for.",
      sentimentalDescription: "It celebrates their effort rather than just buying another thing.",
      chaoticDescription: "It gives them a story to tell after the holidays.",
      backup: "an activity day you can do together",
    },
    {
      terms: ["photo", "camera", "travel", "trip", "explore", "hike", "adventure"],
      icon: "📷",
      practical: "A small travel or photography essential",
      sentimental: "A mini photo album ready for the next adventure",
      chaotic: "A surprise local adventure envelope set",
      practicalDescription: "It is useful on the next outing without taking up much space.",
      sentimentalDescription: "It invites them to keep the moments, not just take them.",
      chaoticDescription: "Each envelope gives them a small unexpected mission to try.",
      backup: "a planned local day trip with a photo challenge",
    },
    {
      terms: ["plant", "garden", "nature", "flower", "animal", "pet"],
      icon: "🌿",
      practical: "A small plant-care or nature hobby kit",
      sentimental: "A personalized planter or memory keepsake",
      chaotic: "A tiny indoor garden experiment box",
      practicalDescription: "It gives their favorite green corner a useful upgrade.",
      sentimentalDescription: "It feels thoughtful without becoming too complicated.",
      chaoticDescription: "It turns caring for something small into a cheerful experiment.",
      backup: "a visit to a garden, shelter, or nature spot together",
    },
    {
      terms: ["tech", "computer", "coding", "robot", "science", "phone", "desk"],
      icon: "💡",
      practical: "A useful desk or tech accessory",
      sentimental: "A custom desk print with an inside joke",
      chaotic: "A tiny build-it-yourself gadget challenge",
      practicalDescription: "It makes a daily setup a little more comfortable or organized.",
      sentimentalDescription: "It keeps a personal reminder close to something they use often.",
      chaoticDescription: "It lets curiosity win for an afternoon.",
      backup: "a hands-on maker or science activity together",
    },
  ];

  const fallbackProfile = {
    icon: "🎁",
    practical: "A thoughtfully chosen hobby starter kit",
    sentimental: "A personal letter paired with a small keepsake",
    chaotic: "A surprise experience-in-a-box",
    practicalDescription: "It is a useful choice that leaves room for their own taste.",
    sentimentalDescription: "It makes your thoughtfulness the part they remember most.",
    chaoticDescription: "It brings a little holiday story along with the gift.",
    backup: "a low-pressure activity you can share together",
  };

  const elements = {
    form: document.querySelector("#giftForm"),
    formMode: document.querySelector("#formMode"),
    finderTab: document.querySelector("#finderTab"),
    regretTab: document.querySelector("#regretTab"),
    finderFields: document.querySelector("#finderFields"),
    regretFields: document.querySelector("#regretFields"),
    recipient: document.querySelector("#recipient"),
    relationship: document.querySelector("#relationship"),
    occasion: document.querySelector("#occasion"),
    interests: document.querySelector("#interests"),
    giftIdea: document.querySelector("#giftIdea"),
    regretContext: document.querySelector("#regretContext"),
    budget: document.querySelector("#budget"),
    currency: document.querySelector("#currency"),
    formError: document.querySelector("#formError"),
    generateButton: document.querySelector("#generateButton"),
    generateButtonText: document.querySelector("#generateButtonText"),
    connectionStatus: document.querySelector("#connectionStatus"),
    resultsPanel: document.querySelector(".results-panel"),
    resultsTitle: document.querySelector("#resultsTitle"),
    emptyState: document.querySelector("#emptyState"),
    loadingState: document.querySelector("#loadingState"),
    resultContent: document.querySelector("#resultContent"),
    caseSummary: document.querySelector("#caseSummary"),
    budgetLabel: document.querySelector("#budgetLabel"),
    giftGrid: document.querySelector("#giftGrid"),
    debateGrid: document.querySelector("#debateGrid"),
    santaVerdictTitle: document.querySelector("#santaVerdictTitle"),
    santaReason: document.querySelector("#santaReason"),
    askAgainButton: document.querySelector("#askAgainButton"),
    saveButton: document.querySelector("#saveButton"),
    savedList: document.querySelector("#savedList"),
  };

  let currentResult = null;
  let generationCount = 0;
  let activeRequest = 0;
  let liveEndpointUnavailable = window.location.protocol === "file:";

  initialise();

  function initialise() {
    elements.finderTab.addEventListener("click", () => switchMode("finder"));
    elements.regretTab.addEventListener("click", () => switchMode("regret"));
    elements.form.addEventListener("submit", handleFormSubmit);
    elements.askAgainButton.addEventListener("click", () => {
      if (currentResult) {
        generateVerdict(currentResult.input);
      }
    });
    elements.saveButton.addEventListener("click", saveCurrentResult);
    elements.savedList.addEventListener("click", handleSavedListClick);
    renderSavedCases();
  }

  function switchMode(mode) {
    const isFinder = mode === "finder";
    elements.formMode.value = isFinder ? "finder" : "regret";
    elements.finderTab.classList.toggle("is-active", isFinder);
    elements.finderTab.setAttribute("aria-selected", String(isFinder));
    elements.regretTab.classList.toggle("is-active", !isFinder);
    elements.regretTab.setAttribute("aria-selected", String(!isFinder));
    elements.finderFields.hidden = !isFinder;
    elements.regretFields.hidden = isFinder;
    elements.interests.required = isFinder;
    elements.giftIdea.required = !isFinder;
    elements.generateButtonText.textContent = isFinder
      ? "Call the gift council"
      : "Put this gift on trial";
    hideFormError();
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    const input = readFormInput();
    if (!input) {
      return;
    }
    generateVerdict(input);
  }

  function readFormInput() {
    hideFormError();
    const mode = elements.formMode.value === "regret" ? "regret" : "finder";
    const recipient = cleanText(elements.recipient.value, 50);
    const relationship = cleanText(elements.relationship.value, 30) || "Friend";
    const occasion = cleanText(elements.occasion.value, 30) || "Christmas";
    const interests = cleanText(elements.interests.value, 280);
    const giftIdea = cleanText(elements.giftIdea.value, 280);
    const regretContext = cleanText(elements.regretContext.value, 160);
    const budget = Number(elements.budget.value);
    const currency = ["INR", "USD", "EUR", "GBP"].includes(elements.currency.value)
      ? elements.currency.value
      : "INR";
    const priorities = Array.from(
      elements.form.querySelectorAll('input[name="priorities"]:checked'),
      (input) => input.value,
    );

    if (recipient.length < 2) {
      showFormError("Please enter the recipient's name so Santa knows who this case is for.");
      elements.recipient.focus();
      return null;
    }

    if (mode === "finder" && interests.length < 3) {
      showFormError("Give the elves at least one interest, hobby, or shared memory to work with.");
      elements.interests.focus();
      return null;
    }

    if (mode === "regret" && giftIdea.length < 3) {
      showFormError("Tell the council which gift idea you would like them to review.");
      elements.giftIdea.focus();
      return null;
    }

    if (!Number.isFinite(budget) || budget < 50 || budget > 1000000) {
      showFormError("Please enter a budget between 50 and 1,000,000.");
      elements.budget.focus();
      return null;
    }

    return {
      mode,
      recipient,
      relationship,
      occasion,
      interests,
      giftIdea,
      regretContext,
      budget: Math.round(budget * 100) / 100,
      currency,
      priorities: priorities.length ? priorities : ["Useful"],
    };
  }

  async function generateVerdict(input) {
    const requestId = ++activeRequest;
    generationCount += 1;
    setLoading(true);

    let result;
    let source = "demo";
    const startedAt = Date.now();

    try {
      if (liveEndpointUnavailable) {
        throw new Error("Live AI endpoint is unavailable for this session.");
      }

      const response = await requestLiveVerdict(input, generationCount);
      result = normalizeLiveResult(response, input);
      source = "live";
    } catch (_error) {
      liveEndpointUnavailable = true;
      result = createWorkshopResult(input, generationCount);
    }

    const minimumLoadingTime = 750;
    const elapsed = Date.now() - startedAt;
    if (elapsed < minimumLoadingTime) {
      await delay(minimumLoadingTime - elapsed);
    }

    if (requestId !== activeRequest) {
      return;
    }

    result.source = source;
    result.input = input;
    result.id = buildResultId(result);
    currentResult = result;
    renderResult(result);
    setLoading(false);

    if (source === "live") {
      setConnectionStatus("Live Gemini verdict", true);
    } else {
      setConnectionStatus("Workshop demo result", false);
    }

    if (window.matchMedia("(max-width: 720px)").matches) {
      elements.resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function requestLiveVerdict(input, variation) {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), LIVE_REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, variation }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Gift endpoint returned ${response.status}`);
      }

      return await response.json();
    } finally {
      window.clearTimeout(timeout);
    }
  }

  function normalizeLiveResult(raw, input) {
    if (!raw || !Array.isArray(raw.gifts) || raw.gifts.length < 3 || !raw.debate || !raw.santa) {
      throw new Error("The AI response does not match the gift court format.");
    }

    const gifts = raw.gifts.slice(0, 3).map((gift, index) => {
      const name = cleanText(gift?.name, 90);
      const description = cleanText(gift?.description || gift?.whyItFits, 210);
      const tag = cleanText(gift?.tag, 42) || ["Practical choice", "Personal choice", "Wild card"][index];
      const price = clampPrice(Number(gift?.price ?? gift?.estimatedPrice), input.budget);

      if (!name || !description || !Number.isFinite(price)) {
        throw new Error("The AI returned an incomplete gift suggestion.");
      }

      return { name, description, tag, price, icon: getGiftIcon(`${name} ${description}`) };
    });

    const santaPickIndex = clampIndex(raw.santa.pickIndex ?? raw.santa.pick ?? 0, gifts.length);
    const debate = {};

    for (const key of Object.keys(elfDetails)) {
      const entry = raw.debate[key];
      if (!entry) {
        throw new Error("The AI returned an incomplete elf debate.");
      }

      debate[key] = {
        pickIndex: clampIndex(entry.pickIndex ?? entry.pick ?? 0, gifts.length),
        quote: cleanText(entry.quote ?? entry.message, 250),
      };

      if (!debate[key].quote) {
        throw new Error("The AI returned an empty elf opinion.");
      }
    }

    const santaTitle = cleanText(raw.santa.title, 100) || gifts[santaPickIndex].name;
    const santaReason = cleanText(raw.santa.reason, 250);
    if (!santaReason) {
      throw new Error("The AI returned an empty Santa reason.");
    }

    return { gifts, debate, santa: { pickIndex: santaPickIndex, title: santaTitle, reason: santaReason } };
  }

  function createWorkshopResult(input, variation) {
    const profile = findProfile(`${input.interests} ${input.giftIdea} ${input.regretContext}`);
    return input.mode === "regret"
      ? createRegretResult(input, profile, variation)
      : createFinderResult(input, profile, variation);
  }

  function createFinderResult(input, profile, variation) {
    const prices = [
      priceForBudget(input.budget, 0.61, variation),
      priceForBudget(input.budget, 0.52, variation + 1),
      priceForBudget(input.budget, 0.76, variation + 2),
    ];
    const gifts = [
      {
        name: profile.practical,
        tag: "Pip's practical pick",
        description: profile.practicalDescription,
        price: prices[0],
        icon: profile.icon,
      },
      {
        name: profile.sentimental,
        tag: "Holly's heartfelt pick",
        description: profile.sentimentalDescription,
        price: prices[1],
        icon: "💌",
      },
      {
        name: profile.chaotic,
        tag: "Jinx's wild card",
        description: profile.chaoticDescription,
        price: prices[2],
        icon: "✨",
      },
    ];

    const priorities = new Set(input.priorities);
    let santaPickIndex = 0;
    if (priorities.has("Personal") && !priorities.has("Useful")) {
      santaPickIndex = 1;
    } else if (priorities.has("Surprising") && !priorities.has("Useful") && !priorities.has("Personal")) {
      santaPickIndex = 2;
    } else if (priorities.has("Personal") && variation % 2 === 0) {
      santaPickIndex = 1;
    }

    const santaGift = gifts[santaPickIndex];
    return {
      gifts,
      debate: {
        practical: {
          pickIndex: 0,
          quote: `“${shortGiftName(gifts[0].name)} stays useful long after the wrapping paper is gone. It fits ${input.recipient}'s interests and leaves room in the budget.”`,
        },
        sentimental: {
          pickIndex: 1,
          quote: `“${shortGiftName(gifts[1].name)} says you notice what makes ${input.recipient} happy. That is the part they will remember.”`,
        },
        chaotic: {
          pickIndex: 2,
          quote: `“Why give a gift when you can give a story? ${shortGiftName(gifts[2].name)} has surprise, sparkle, and excellent bragging rights.”`,
        },
      },
      santa: {
        pickIndex: santaPickIndex,
        title: santaGift.name,
        reason: `It balances ${priorityPhrase(input.priorities)} with a gift that feels made for ${input.recipient}. At about ${formatCurrency(santaGift.price, input.currency)}, it stays comfortably within the budget.`,
      },
    };
  }

  function createRegretResult(input, profile, variation) {
    const original = toTitleCase(cleanText(input.giftIdea, 78));
    const priceOne = priceForBudget(input.budget, 0.73, variation);
    const priceTwo = priceForBudget(input.budget, 0.26, variation + 1);
    const priceThree = priceForBudget(input.budget, 0.64, variation + 2);
    const likelySafe = !/(cash|random|anything|whatever|nothing)/i.test(input.giftIdea);

    const gifts = [
      {
        name: original || "Your original gift idea",
        tag: "The gift on trial",
        description: likelySafe
          ? `It has a clear connection to ${input.recipient}'s interests. The key is adding one detail that shows why you chose it.`
          : `It could work, but the council wants one clearer link to what ${input.recipient} genuinely enjoys.`,
        price: priceOne,
        icon: "🎁",
      },
      {
        name: "Add one personal touch",
        tag: "Holly's upgrade",
        description: "Pair the gift with a specific note, photo, favorite snack, or inside-joke detail to make it unmistakably theirs.",
        price: priceTwo,
        icon: "💌",
      },
      {
        name: profile.backup,
        tag: "A safer backup",
        description: "If the original gift feels uncertain, this option keeps the moment personal while matching their interests.",
        price: priceThree,
        icon: profile.icon,
      },
    ];

    const santaPickIndex = likelySafe ? 0 : 2;
    const santaTitle = likelySafe ? "Keep the idea, then make it personal" : "Choose the safer backup plan";
    const santaReason = likelySafe
      ? `Your idea already has potential for ${input.recipient}. A small personal addition will make it feel chosen rather than simply purchased.`
      : `The backup is a clearer match for ${input.recipient} and stays close to the ${formatCurrency(input.budget, input.currency)} limit.`;

    return {
      gifts,
      debate: {
        practical: {
          pickIndex: 0,
          quote: likelySafe
            ? `“The original idea is sensible. Check the price, keep the receipt, and you have a solid gift.”`
            : `“The original idea needs a stronger connection to ${input.recipient}. A safer choice will be easier to enjoy.”`,
        },
        sentimental: {
          pickIndex: 1,
          quote: `“The personal detail is what turns a nice present into a gift that says, ‘I know you.’”`,
        },
        chaotic: {
          pickIndex: 2,
          quote: `“If in doubt, give them something to do, discover, or laugh about. Memories beat mystery clutter!”`,
        },
      },
      santa: {
        pickIndex: santaPickIndex,
        title: santaTitle,
        reason: `${santaReason}${input.regretContext ? ` The council also kept this in mind: ${input.regretContext}` : ""}`,
      },
    };
  }

  function findProfile(text) {
    const words = String(text || "").toLowerCase().match(/[a-z0-9]+/g) || [];
    let winner = fallbackProfile;
    let highestScore = 0;

    for (const profile of topicProfiles) {
      const score = profile.terms.reduce(
        (total, term) => total + (words.some((word) => word === term || word.startsWith(term)) ? 1 : 0),
        0,
      );
      if (score > highestScore) {
        winner = profile;
        highestScore = score;
      }
    }

    return winner;
  }

  function renderResult(result) {
    elements.emptyState.hidden = true;
    elements.loadingState.hidden = true;
    elements.resultContent.hidden = false;
    elements.resultsTitle.textContent = result.input.mode === "regret" ? "Gift review complete" : "The council has ruled";

    renderCaseSummary(result);
    elements.budgetLabel.textContent = `Budget: ${formatCurrency(result.input.budget, result.input.currency)}`;
    renderGiftCards(result);
    renderDebate(result);
    elements.santaVerdictTitle.textContent = result.santa.title;
    elements.santaReason.textContent = result.santa.reason;
    updateSaveButton();
  }

  function renderCaseSummary(result) {
    const name = document.createElement("strong");
    name.textContent = result.input.recipient;
    const textBefore = document.createTextNode(
      result.input.mode === "regret" ? "The council reviewed a gift for " : "The council searched for ",
    );
    const textAfter = document.createTextNode(
      result.input.mode === "regret"
        ? `, a ${result.input.relationship.toLowerCase()}. `
        : `, a ${result.input.relationship.toLowerCase()}, for ${result.input.occasion}. `,
    );
    const detail = document.createElement("span");
    detail.textContent =
      result.source === "live"
        ? "This is a live AI-generated verdict."
        : "This is a workshop demo verdict. Connect the Gemini endpoint for fresh AI ideas.";

    elements.caseSummary.replaceChildren(textBefore, name, textAfter, detail);
  }

  function renderGiftCards(result) {
    const cards = result.gifts.map((gift, index) => {
      const card = document.createElement("article");
      card.className = `gift-card${index === result.santa.pickIndex ? " is-selected" : ""}`;

      const icon = document.createElement("div");
      icon.className = "gift-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = gift.icon || "🎁";

      const tag = document.createElement("span");
      tag.className = "gift-tag";
      tag.textContent = gift.tag;

      const title = document.createElement("h4");
      title.textContent = gift.name;

      const description = document.createElement("p");
      description.textContent = gift.description;

      const price = document.createElement("div");
      price.className = "gift-price";
      const priceLabel = document.createElement("span");
      priceLabel.textContent = formatCurrency(gift.price, result.input.currency);
      const estimate = document.createElement("small");
      estimate.textContent = "est. cost";
      price.append(priceLabel, estimate);

      card.append(icon, tag, title, description, price);
      return card;
    });

    elements.giftGrid.replaceChildren(...cards);
  }

  function renderDebate(result) {
    const cards = Object.entries(elfDetails).map(([key, elf]) => {
      const opinion = result.debate[key];
      const card = document.createElement("article");
      card.className = `elf-card ${elf.className}`;

      const header = document.createElement("div");
      header.className = "elf-card-header";
      const avatar = document.createElement("span");
      avatar.className = "elf-avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = elf.emoji;
      const heading = document.createElement("h4");
      heading.textContent = elf.name;
      const role = document.createElement("small");
      role.textContent = elf.role;
      heading.append(role);
      header.append(avatar, heading);

      const quote = document.createElement("blockquote");
      quote.textContent = opinion.quote;

      const pick = document.createElement("span");
      pick.className = "elf-pick";
      pick.textContent = `Picks: ${result.gifts[opinion.pickIndex].name}`;

      card.append(header, quote, pick);
      return card;
    });

    elements.debateGrid.replaceChildren(...cards);
  }

  function setLoading(loading) {
    elements.resultsPanel.setAttribute("aria-busy", String(loading));
    elements.generateButton.disabled = loading;
    elements.generateButtonText.textContent = loading ? "The elves are debating…" : elements.formMode.value === "regret" ? "Put this gift on trial" : "Call the gift council";

    if (loading) {
      elements.emptyState.hidden = true;
      elements.resultContent.hidden = true;
      elements.loadingState.hidden = false;
    }
  }

  function setConnectionStatus(text, isLive) {
    const label = elements.connectionStatus.querySelector("span:last-child");
    label.textContent = text;
    elements.connectionStatus.classList.toggle("is-live", isLive);
  }

  function showFormError(message) {
    elements.formError.textContent = message;
    elements.formError.hidden = false;
  }

  function hideFormError() {
    elements.formError.textContent = "";
    elements.formError.hidden = true;
  }

  function saveCurrentResult() {
    if (!currentResult) {
      return;
    }

    const cases = getSavedCases();
    if (!cases.some((item) => item.id === currentResult.id)) {
      cases.unshift({
        id: currentResult.id,
        recipient: currentResult.input.recipient,
        gift: currentResult.santa.title,
        reason: currentResult.santa.reason,
        price: currentResult.gifts[currentResult.santa.pickIndex].price,
        currency: currentResult.input.currency,
        savedAt: Date.now(),
      });
      writeSavedCases(cases.slice(0, MAX_SAVED_CASES));
    }

    renderSavedCases();
    updateSaveButton();
  }

  function updateSaveButton() {
    const saved = currentResult && getSavedCases().some((item) => item.id === currentResult.id);
    elements.saveButton.classList.toggle("is-saved", Boolean(saved));
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = saved ? "♥" : "♡";
    elements.saveButton.replaceChildren(
      icon,
      document.createTextNode(saved ? " Saved to nice list" : " Save this idea"),
    );
  }

  function renderSavedCases() {
    const cases = getSavedCases();
    if (!cases.length) {
      const empty = document.createElement("div");
      empty.className = "saved-empty";
      empty.textContent = "Santa's nice list is empty. Save a verdict you want to remember.";
      elements.savedList.replaceChildren(empty);
      return;
    }

    const cards = cases.map((item) => {
      const card = document.createElement("article");
      card.className = "saved-card";

      const recipient = document.createElement("span");
      recipient.className = "saved-name";
      recipient.textContent = `For ${item.recipient}`;
      const gift = document.createElement("h3");
      gift.textContent = item.gift;
      const reason = document.createElement("p");
      reason.textContent = `${formatCurrency(item.price, item.currency)} · ${item.reason}`;
      const remove = document.createElement("button");
      remove.className = "remove-saved";
      remove.type = "button";
      remove.dataset.savedId = item.id;
      remove.setAttribute("aria-label", `Remove saved gift for ${item.recipient}`);
      remove.textContent = "×";

      card.append(recipient, gift, reason, remove);
      return card;
    });

    elements.savedList.replaceChildren(...cards);
  }

  function handleSavedListClick(event) {
    const target = event.target.closest("[data-saved-id]");
    if (!target) {
      return;
    }

    const id = target.dataset.savedId;
    const remaining = getSavedCases().filter((item) => item.id !== id);
    writeSavedCases(remaining);
    renderSavedCases();
    updateSaveButton();
  }

  function getSavedCases() {
    try {
      const stored = window.localStorage.getItem(SAVED_CASES_KEY);
      const parsed = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter(isValidSavedCase).slice(0, MAX_SAVED_CASES);
    } catch (_error) {
      return [];
    }
  }

  function writeSavedCases(cases) {
    try {
      window.localStorage.setItem(SAVED_CASES_KEY, JSON.stringify(cases));
    } catch (_error) {
      // Local storage can be unavailable in private contexts. The current result still works.
    }
  }

  function isValidSavedCase(item) {
    return (
      item &&
      typeof item.id === "string" &&
      typeof item.recipient === "string" &&
      typeof item.gift === "string" &&
      typeof item.reason === "string" &&
      typeof item.currency === "string" &&
      Number.isFinite(Number(item.price))
    );
  }

  function buildResultId(result) {
    const raw = [
      result.input.recipient,
      result.input.mode,
      result.santa.title,
      result.input.budget,
      result.input.currency,
    ]
      .join("|")
      .toLowerCase();
    return raw.replace(/[^a-z0-9|]/g, "").slice(0, 180);
  }

  function priceForBudget(budget, factor, variation) {
    const base = budget * factor;
    const adjustment = ((variation % 3) - 1) * Math.min(budget * 0.04, 80);
    const rounded = Math.round((base + adjustment) / priceStep(budget)) * priceStep(budget);
    return clampPrice(Math.max(Math.min(rounded, budget), Math.min(50, budget)), budget);
  }

  function priceStep(budget) {
    if (budget >= 5000) return 100;
    if (budget >= 1000) return 50;
    return 10;
  }

  function clampPrice(value, budget) {
    if (!Number.isFinite(value)) {
      return NaN;
    }
    return Math.min(Math.max(Math.round(value * 100) / 100, 1), budget);
  }

  function clampIndex(value, length) {
    const number = Number(value);
    if (!Number.isInteger(number) || number < 0 || number >= length) {
      return 0;
    }
    return number;
  }

  function formatCurrency(value, currency) {
    const locale = currency === "INR" ? "en-IN" : "en-US";
    try {
      return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
      }).format(value);
    } catch (_error) {
      return `${currency} ${value}`;
    }
  }

  function priorityPhrase(priorities) {
    if (priorities.length === 1) {
      return priorities[0].toLowerCase();
    }
    if (priorities.length === 2) {
      return `${priorities[0].toLowerCase()} choices and a ${priorities[1].toLowerCase()} touch`;
    }
    return "usefulness, personality, and a little surprise";
  }

  function getGiftIcon(text) {
    const source = String(text || "").toLowerCase();
    if (/(book|read|novel|manga)/.test(source)) return "📚";
    if (/(art|draw|paint|sketch|craft)/.test(source)) return "🎨";
    if (/(game|gaming|console)/.test(source)) return "🎮";
    if (/(music|song|speaker|karaoke)/.test(source)) return "🎵";
    if (/(food|cook|bake|snack|recipe)/.test(source)) return "🧁";
    if (/(travel|photo|adventure)/.test(source)) return "📷";
    if (/(plant|garden|nature)/.test(source)) return "🌿";
    if (/(tech|desk|gadget)/.test(source)) return "💡";
    return "🎁";
  }

  function cleanText(value, maxLength) {
    return String(value ?? "")
      .replace(/[\u0000-\u001F\u007F]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, maxLength);
  }

  function toTitleCase(value) {
    if (!value) return "";
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  function shortGiftName(value) {
    const text = cleanText(value, 48);
    return text.length < value.length ? `${text.slice(0, 45)}…` : text;
  }

  function delay(milliseconds) {
    return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
  }
})();
