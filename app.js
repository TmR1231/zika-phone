"use strict";

(() => {
  const $ = id => document.getElementById(id);
  const uid = ZikaDB.uid;
  const els = {
    statusTime: $("statusTime"),
    homeDate: $("homeDate"),
    homeClock: $("homeClock"),
    homeGreeting: $("homeGreeting"),
    homeWallpaper: $("homeWallpaper"),
    homeRecentList: $("homeRecentList"),
    conversationList: $("conversationList"),
    characterList: $("characterList"),
    conversationSearch: $("conversationSearch"),
    characterSearch: $("characterSearch"),
    conversationManageBtn: $("conversationManageBtn"),
    conversationSelectionDock: $("conversationSelectionDock"),
    conversationSelectedCount: $("conversationSelectedCount"),
    selectAllConversationsBtn: $("selectAllConversationsBtn"),
    batchClearMessagesBtn: $("batchClearMessagesBtn"),
    batchDeleteConversationsBtn: $("batchDeleteConversationsBtn"),
    cardList: $("cardList"),
    cardCount: $("cardCount"),
    cardSearch: $("cardSearch"),
    cardOwnerFilter: $("cardOwnerFilter"),
    cardGroupFilter: $("cardGroupFilter"),
    momentList: $("momentList"),
    letterList: $("letterList"),
    letterSummary: $("letterSummary"),
    letterSearch: $("letterSearch"),
    letterManageBtn: $("letterManageBtn"),
    letterCharacterFilter: $("letterCharacterFilter"),
    letterMarkAllReadBtn: $("letterMarkAllReadBtn"),
    letterSelectionDock: $("letterSelectionDock"),
    letterSelectedCount: $("letterSelectedCount"),
    selectAllLettersBtn: $("selectAllLettersBtn"),
    batchReadLettersBtn: $("batchReadLettersBtn"),
    batchDeleteLettersBtn: $("batchDeleteLettersBtn"),
    letterReaderView: $("letterReaderView"),
    letterReaderTitle: $("letterReaderTitle"),
    letterReaderSubtitle: $("letterReaderSubtitle"),
    letterReaderScroll: $("letterReaderScroll"),
    letterReaderBody: $("letterReaderBody"),
    letterPrevBtn: $("letterPrevBtn"),
    letterNextBtn: $("letterNextBtn"),
    letterReplyBtn: $("letterReplyBtn"),
    gringottsBalance: $("gringottsBalance"),
    gringottsOverview: $("gringottsOverview"),
    ledgerAccountList: $("ledgerAccountList"),
    ledgerAccountFilter: $("ledgerAccountFilter"),
    ledgerGringottsPanel: $("ledgerGringottsPanel"),
    ledgerBookkeepingPanel: $("ledgerBookkeepingPanel"),
    ledgerDateFilter: $("ledgerDateFilter"),
    ledgerMonthFilter: $("ledgerMonthFilter"),
    ledgerTotals: $("ledgerTotals"),
    ledgerEntryList: $("ledgerEntryList"),
    clearLedgerBtn: $("clearLedgerBtn"),
    profileAvatar: $("profileAvatar"),
    profileName: $("profileName"),
    dataStats: $("dataStats"),
    storageUsage: $("storageUsage"),
    storagePersistBtn: $("storagePersistBtn"),
    mainNav: $("mainNav"),
    conversationView: $("conversationView"),
    conversationAvatar: $("conversationAvatar"),
    conversationTitle: $("conversationTitle"),
    conversationSubtitle: $("conversationSubtitle"),
    messageScroll: $("messageScroll"),
    messageList: $("messageList"),
    messageInput: $("messageInput"),
    composerForm: $("composerForm"),
    composerHint: $("composerHint"),
    typingIndicator: $("typingIndicator"),
    typingText: $("typingText"),
    sendMessageBtn: $("sendMessageBtn"),
    chatImageBtn: $("chatImageBtn"),
    talkBtn: $("talkBtn"),
    modalLayer: $("modalLayer"),
    sheetTitle: $("sheetTitle"),
    sheetBody: $("sheetBody"),
    confirmLayer: $("confirmLayer"),
    confirmTitle: $("confirmTitle"),
    confirmMessage: $("confirmMessage"),
    confirmOkBtn: $("confirmOkBtn"),
    confirmCancelBtn: $("confirmCancelBtn"),
    imageViewer: $("imageViewer"),
    viewerImage: $("viewerImage"),
    toast: $("toast"),
    loadingScreen: $("loadingScreen"),
    avatarInput: $("avatarInput"),
    wallpaperInput: $("wallpaperInput"),
    fontInput: $("fontInput"),
    chatImageInput: $("chatImageInput"),
    importInput: $("importInput"),
    textImportInput: $("textImportInput"),
    socialImageInput: $("socialImageInput"),
    libraryImageInput: $("libraryImageInput"),
    callView: $("callView"),
    callExpandBtn: $("callExpandBtn"),
    callKind: $("callKind"),
    callAvatar: $("callAvatar"),
    callName: $("callName"),
    callStatus: $("callStatus"),
    callDuration: $("callDuration"),
    callSelfView: $("callSelfView"),
    callScene: $("callScene"),
    callExpression: $("callExpression"),
    callLocation: $("callLocation"),
    callOutfit: $("callOutfit")
  };

  const kindLabels = {
    character: "角色",
    conversation: "会话",
    card: "字卡",
    moment: "朋友圈",
    letter: "信件",
    message: "消息",
    messageBatch: "整批聊天记录"
  };
  const avatarColors = ["#9bafc5", "#c695ad", "#a99abf", "#91ad9e", "#c6a18e", "#8ea9b4"];
  const LETTER_REPLY_CHANCE = 35;
  const LETTER_CADENCE_VERSION = 1;
  const PROACTIVE_LETTER_CHANCE = 8;
  const PROACTIVE_LETTER_GLOBAL_COOLDOWN = 3 * 24 * 60 * 60 * 1000;
  const PROACTIVE_LETTER_CHARACTER_COOLDOWN = 7 * 24 * 60 * 60 * 1000;
  const assetUrls = new Map();
  const replyTimers = new Map();
  const quizTimers = new Map();
  const typingNames = new Map();
  const typingJobCounts = new Map();
  const replyQueueEnds = new Map();
  const recentCards = new Map();
  const modalTempAssets = new Set();
  let state = null;
  let currentView = "home";
  let activeConversationId = null;
  let toastTimer = null;
  let confirmResolver = null;
  let lastFocused = null;
  let avatarCallback = null;
  let socialImageCallback = null;
  let socialImageKind = "moment";
  const momentDrafts = new Map();
  const momentReplyTargets = new Map();
  const expandedMomentIds = new Set();
  let openMomentComposerId = null;
  let openMomentMenuId = null;
  let conversationQuery = "";
  let characterQuery = "";
  let conversationManageMode = false;
  const selectedConversationIds = new Set();
  let letterQuery = "";
  let letterFilterTab = "all";
  let letterManageMode = false;
  const selectedLetterIds = new Set();
  let letterReaderId = null;
  let wallpaperRequest = 0;
  let fontRequest = 0;
  let appliedFontAssetId = "";
  let appliedFontFace = null;
  let pendingImport = null;
  let composerBusy = false;
  let libraryKind = "card";
  let pendingLibraryImages = [];
  let activeCall = null;
  let callDrag = null;
  let suppressCallExpandClick = false;
  let pendingQuote = null;
  let callSchedulerBusy = false;
  let ledgerTab = "gringotts";
  let ledgerSelectedDate = localDayKey();
  let ledgerSelectedMonth = localDayKey().slice(0, 7);
  let ledgerSelectedAccount = "all";
  const compactOpenGroups = new Set();

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function clampText(value, max) {
    return String(value ?? "").trim().slice(0, max);
  }

  function safeColor(value, fallback = "") {
    return /^#[0-9a-f]{6}$/i.test(String(value || "")) ? value : fallback;
  }

  function colorFor(name) {
    let hash = 0;
    for (const char of String(name || "角色")) hash = (hash * 31 + char.codePointAt(0)) >>> 0;
    return avatarColors[hash % avatarColors.length];
  }

  function activeCharacters() {
    return state.characters.filter(item => !item.deletedAt);
  }

  function activeCards(kind = "card") {
    return state.cards.filter(item => {
      if ((item.kind || "card") !== kind) return false;
      if (item.deletedAt) return false;
      if (item.characterId === null) return true;
      const owner = characterById(item.characterId);
      return Boolean(owner && !owner.deletedAt);
    });
  }

  function characterById(id) {
    return state.characters.find(item => item.id === id) || null;
  }

  function conversationById(id) {
    return state.conversations.find(item => item.id === id) || null;
  }

  function privateCharacter(conversation) {
    if (!conversation || conversation.type !== "private") return null;
    return characterById(conversation.participantIds[0]);
  }

  function activeConversations() {
    return state.conversations.filter(conversation => {
      if (conversation.deletedAt) return false;
      if (conversation.type === "group") return true;
      const character = privateCharacter(conversation);
      return Boolean(character && !character.deletedAt);
    });
  }

  function cardsForCharacter(characterId) {
    const usePublicCards = characterById(characterId)?.usePublicCards !== false;
    return activeCards().filter(card => isCardEnabled(card) && (card.characterId === characterId || (card.characterId === null && usePublicCards)));
  }

  function dictionaryCardsForCharacter(characterId) {
    return activeCards("dictionary").filter(card => isCardEnabled(card) && (card.characterId === null || card.characterId === characterId));
  }

  function dictionaryPoolForCharacter(character, settings) {
    if (!settings.mergeCards || (!settings.dictionarySingle && !settings.dictionaryMulti)) return [];
    const pool = dictionaryCardsForCharacter(character.id).map(card => card.text);
    if (settings.dictionaryMixShort) pool.push(...ZikaUtils.shortDictionaryTexts(cardsForCharacter(character.id)));
    return [...new Set(pool)];
  }

  function knowledgeCards() {
    return activeCards("knowledge").filter(isCardEnabled);
  }

  function formatKnowledgePush(card, preset) {
    return preset;
  }

  function emojiCardsForCharacter(characterId) {
    return activeCards("emoji").filter(card => isCardEnabled(card) && (card.characterId === null || card.characterId === characterId));
  }

  function kaomojiCardsForCharacter(characterId) {
    return activeCards("kaomoji").filter(card => isCardEnabled(card) && (card.characterId === null || card.characterId === characterId));
  }

  function mediaCardsForCharacter(kind, characterId) {
    return activeCards(kind).filter(card => isCardEnabled(card) && card.assetId && (card.characterId === null || card.characterId === characterId));
  }

  function activeLibraryCards() {
    return activeCards(libraryKind);
  }

  function libraryNoun() {
    return ({ card: "字卡", dictionary: "词条", emoji: "emoji", kaomoji: "颜文字", sticker: "表情包", image: "图片", knowledge: "知识字卡" })[libraryKind] || "字卡";
  }

  function isImageLibrary(kind = libraryKind) {
    return kind === "sticker" || kind === "image";
  }

  function conversationTitle(conversation) {
    if (!conversation) return "未知会话";
    if (conversation.type === "group") return conversation.title || "未命名群聊";
    return privateCharacter(conversation)?.name || "已离开的角色";
  }

  function lastMessage(conversationId) {
    let latest = null;
    for (const message of state.messages) {
      if (message.conversationId !== conversationId || message.deletedAt) continue;
      if (!latest || message.createdAt > latest.createdAt) latest = message;
    }
    return latest;
  }

  function conversationTimestamp(conversation) {
    return lastMessage(conversation.id)?.createdAt || conversation.updatedAt || conversation.createdAt || 0;
  }

  function sortedConversations() {
    return activeConversations().sort((a, b) => conversationTimestamp(b) - conversationTimestamp(a));
  }

  function formatTime(timestamp) {
    const date = new Date(timestamp);
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  }

  function formatDuration(value) {
    const seconds = Math.max(0, Math.floor(Number(value) || 0));
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor(seconds % 3600 / 60);
    const rest = seconds % 60;
    return hours
      ? `${hours}:${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`
      : `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
  }

  function sameDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  function formatListTime(timestamp) {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    const now = new Date();
    if (sameDay(date, now)) return formatTime(timestamp);
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    if (sameDay(date, yesterday)) return "昨天";
    return `${date.getMonth() + 1}/${date.getDate()}`;
  }

  function formatFullTime(timestamp) {
    const date = new Date(timestamp);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")} ${formatTime(timestamp)}`;
  }

  function formatMessageDivider(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    if (sameDay(date, now)) return formatTime(timestamp);
    return `${date.getMonth() + 1}月${date.getDate()}日 ${formatTime(timestamp)}`;
  }

  function dateStamp() {
    const date = new Date();
    const time = `${String(date.getHours()).padStart(2, "0")}-${String(date.getMinutes()).padStart(2, "0")}`;
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}_${time}`;
  }

  function localDayKey(date = new Date()) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function renderDailyGreeting() {
    if (!state) {
      els.homeGreeting.textContent = "把想说的话，留在自己的小手机里。";
      return;
    }
    const saved = state.settings.dailyCard;
    const daily = ZikaUtils.selectDailyCard(activeCards().filter(isCardEnabled), saved, localDayKey());
    if (!daily) {
      els.homeGreeting.textContent = "今天还没有字卡，先收进一句喜欢的话吧。";
      els.homeGreeting.removeAttribute("title");
      return;
    }
    els.homeGreeting.textContent = daily.text;
    els.homeGreeting.title = daily.text;
    if (daily !== saved) {
      state.settings.dailyCard = daily;
      ZikaDB.saveState(state).catch(error => {
        console.warn("每日字卡保存失败", error);
        toast("每日字卡已显示，但保存没有成功");
      });
    }
  }

  function updateClock() {
    const now = new Date();
    const time = formatTime(now);
    els.statusTime.textContent = time;
    els.homeClock.textContent = time;
    els.homeDate.textContent = new Intl.DateTimeFormat("zh-CN", {
      month: "long",
      day: "numeric",
      weekday: "long"
    }).format(now);
    renderDailyGreeting();
  }

  function toast(message, duration = 2400) {
    clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.hidden = false;
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, duration);
  }

  function playSound(key, loop = false) {
    const settings = state?.settings?.sfx || {};
    return ZikaSFX.play(settings[key], settings.volume, loop);
  }

  function playConversationSound(conversation, direction) {
    const key = conversation.type === "group"
      ? direction === "in" ? "groupIn" : "groupOut"
      : direction === "in" ? "in" : "out";
    playSound(key);
  }

  function openSheet(title, html) {
    lastFocused = document.activeElement;
    els.sheetTitle.textContent = title;
    els.sheetBody.innerHTML = html;
    els.modalLayer.hidden = false;
    requestAnimationFrame(() => $("closeSheetBtn").focus());
  }

  function assetInUse(id) {
    if (!id) return false;
    if (state.settings.meAvatarId === id || state.settings.wallpaperId === id || state.settings.fontAssetId === id) return true;
    if (state.characters.some(item => item.avatarId === id)) return true;
    if (state.cards.some(item => item.assetId === id)) return true;
    return state.messages.some(item => item.assetId === id);
  }

  async function closeSheet() {
    if (els.modalLayer.hidden) return;
    els.modalLayer.hidden = true;
    els.sheetBody.innerHTML = "";
    pendingImport = null;
    const temporary = [...modalTempAssets];
    modalTempAssets.clear();
    for (const id of temporary) {
      if (!assetInUse(id)) {
        const url = assetUrls.get(id);
        if (url) URL.revokeObjectURL(url);
        assetUrls.delete(id);
        await ZikaDB.deleteAsset(id);
      }
    }
    if (lastFocused && lastFocused.isConnected) lastFocused.focus();
  }

  function confirmAction(title, message, confirmText = "确定", danger = false) {
    if (confirmResolver) confirmResolver(false);
    els.confirmTitle.textContent = title;
    els.confirmMessage.textContent = message;
    els.confirmOkBtn.textContent = confirmText;
    els.confirmOkBtn.classList.toggle("danger", danger);
    els.confirmOkBtn.classList.toggle("primary", !danger);
    els.confirmLayer.hidden = false;
    requestAnimationFrame(() => els.confirmCancelBtn.focus());
    return new Promise(resolve => {
      confirmResolver = resolve;
    });
  }

  function settleConfirm(value) {
    if (!confirmResolver) return;
    const resolve = confirmResolver;
    confirmResolver = null;
    els.confirmLayer.hidden = true;
    resolve(value);
  }

  function avatarMarkup(person, size = "") {
    const name = person?.name || "角色";
    const initial = Array.from(name.trim() || "角色")[0] || "角";
    const color = safeColor(person?.color, colorFor(name));
    const asset = person?.avatarId ? ` data-avatar-asset="${esc(person.avatarId)}"` : "";
    return `<span class="avatar ${size}" style="--avatar-color:${esc(color)}"${asset}>${esc(initial)}</span>`;
  }

  function groupAvatarMarkup(size = "") {
    return `<span class="avatar group-avatar ${size}"><span class="icon icon-chat" aria-hidden="true"></span></span>`;
  }

  function conversationAvatarMarkup(conversation, size = "") {
    if (conversation.type === "group") return groupAvatarMarkup(size);
    return avatarMarkup(privateCharacter(conversation), size);
  }

  async function getAssetURL(id) {
    if (!id) return "";
    if (assetUrls.has(id)) return assetUrls.get(id);
    const asset = await ZikaDB.getAsset(id);
    if (!asset || !(asset.blob instanceof Blob)) return "";
    const url = URL.createObjectURL(asset.blob);
    assetUrls.set(id, url);
    return url;
  }

  function clearAssetURLs() {
    for (const url of assetUrls.values()) URL.revokeObjectURL(url);
    assetUrls.clear();
  }

  function hydrateImages(root = document) {
    root.querySelectorAll("[data-avatar-asset]").forEach(async element => {
      const id = element.dataset.avatarAsset;
      if (!id || element.dataset.loadedAsset === id) return;
      const url = await getAssetURL(id);
      if (!url || !element.isConnected || element.dataset.avatarAsset !== id) return;
      const image = document.createElement("img");
      image.className = "avatar-image";
      image.alt = "";
      image.src = url;
      Object.assign(image.style, {
        position: "absolute",
        inset: "0",
        width: "100%",
        height: "100%",
        objectFit: "cover"
      });
      element.replaceChildren(image);
      element.dataset.loadedAsset = id;
    });
    root.querySelectorAll("img[data-image-asset]").forEach(async image => {
      const id = image.dataset.imageAsset;
      const url = await getAssetURL(id);
      if (url && image.isConnected && image.dataset.imageAsset === id) image.src = url;
      else if (!url) image.alt = "这张图片没有找回来";
    });
  }

  async function decodeImage(file) {
    if ("createImageBitmap" in globalThis) return createImageBitmap(file);
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        URL.revokeObjectURL(url);
        resolve(image);
      };
      image.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("图片读取失败"));
      };
      image.src = url;
    });
  }

  async function saveImage(file, kind) {
    if (!file) throw new Error("没有选择图片");
    if (!["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.type)) throw new Error("请使用 PNG、JPG、WebP 或 GIF 图片");
    if (file.size > 15 * 1024 * 1024) throw new Error("图片超过 15MB，请先缩小一点");
    const source = await decodeImage(file);
    const sourceWidth = source.width || source.naturalWidth;
    const sourceHeight = source.height || source.naturalHeight;
    if (!sourceWidth || !sourceHeight) throw new Error("没有读到图片尺寸");
    if (file.type === "image/gif" && isImageLibrary(kind)) {
      if (typeof source.close === "function") source.close();
      const asset = {
        id: uid("asset"),
        blob: file,
        name: file.name || "表情包.gif",
        type: "image/gif",
        width: sourceWidth,
        height: sourceHeight,
        createdAt: Date.now()
      };
      await ZikaDB.putAsset(asset);
      return asset.id;
    }
    const canvas = document.createElement("canvas");
    let sx = 0;
    let sy = 0;
    let sw = sourceWidth;
    let sh = sourceHeight;
    if (kind === "avatar") {
      const side = Math.min(sourceWidth, sourceHeight);
      sx = (sourceWidth - side) / 2;
      sy = (sourceHeight - side) / 2;
      sw = side;
      sh = side;
      canvas.width = 512;
      canvas.height = 512;
    } else {
      const limit = kind === "wallpaper" ? 1920 : 1600;
      const scale = Math.min(1, limit / Math.max(sourceWidth, sourceHeight));
      canvas.width = Math.max(1, Math.round(sourceWidth * scale));
      canvas.height = Math.max(1, Math.round(sourceHeight * scale));
    }
    const context = canvas.getContext("2d");
    context.drawImage(source, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
    if (typeof source.close === "function") source.close();
    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob(value => value ? resolve(value) : reject(new Error("图片转换失败")), "image/webp", 0.88);
    });
    const asset = {
      id: uid("asset"),
      blob,
      name: file.name || "图片",
      type: blob.type,
      width: canvas.width,
      height: canvas.height,
      createdAt: Date.now()
    };
    await ZikaDB.putAsset(asset);
    return asset.id;
  }

  function blobToDataURL(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error || new Error("本地资产备份失败"));
      reader.readAsDataURL(blob);
    });
  }

  async function dataURLToBlob(dataUrl) {
    const response = await fetch(dataUrl);
    if (!response.ok) throw new Error("备份里的本地资产无法读取");
    return response.blob();
  }

  function applyTheme() {
    const theme = ["light", "dark", "eden", "cream"].includes(state.settings.theme) ? state.settings.theme : "light";
    const bubble = ["default", "miffy", "custom"].includes(state.settings.bubbleStyle) ? state.settings.bubbleStyle : "default";
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.bubble = bubble;
    const customCss = String(state.settings.customBubbleCss || "");
    $("customBubbleStyle").textContent = bubble === "custom" ? customCss : "";
    const customEditor = $("customBubbleEditor");
    if (customEditor) customEditor.hidden = bubble !== "custom";
    const customInput = $("customBubbleCss");
    if (customInput && customInput.value !== customCss) customInput.value = customCss;
    const themeLabels = { light: "浅色", dark: "深色", eden: "蛇院", cream: "奶油" };
    const bubbleLabels = { default: "默认", miffy: "米菲兔", custom: "自定义" };
    if ($("mineThemeValueLabel")) $("mineThemeValueLabel").textContent = themeLabels[theme];
    if ($("mineBubbleValueLabel")) $("mineBubbleValueLabel").textContent = bubbleLabels[bubble];
    document.querySelector('meta[name="theme-color"]').content = theme === "eden" ? "#07110c" : theme === "dark" ? "#111111" : theme === "cream" ? "#f8f6f1" : "#f4f4f2";
    if ($("moodBadgesToggle")) $("moodBadgesToggle").checked = state.settings.moodBadges !== false;
    if ($("emojiRainToggle")) $("emojiRainToggle").checked = state.settings.emojiRain !== false;
    if ($("dreamLearnToggle")) $("dreamLearnToggle").checked = state.settings.dreamLearn !== false;
    const chanceInput = $("dreamLearnChanceInput");
    if (chanceInput && document.activeElement !== chanceInput) chanceInput.value = state.settings.dreamLearnChance ?? 15;
    document.querySelectorAll("[data-theme-value]").forEach(button => {
      const selected = button.dataset.themeValue === theme;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    document.querySelectorAll("[data-bubble-value]").forEach(button => {
      const selected = button.dataset.bubbleValue === document.documentElement.dataset.bubble;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function updateFontLabel(failed = false) {
    const label = $("currentFontName");
    if (!label) return;
    label.textContent = state.settings.fontAssetId
      ? `${state.settings.fontName || "已上传字体"}${failed ? "（读取失败）" : ""}`
      : "系统默认字体";
  }

  async function saveFont(file) {
    if (!file) throw new Error("没有选择字体文件");
    const extension = String(file.name || "").toLocaleLowerCase().match(/\.(ttf|otf|woff2|woff)$/)?.[1];
    if (!extension) throw new Error("请使用 TTF、OTF、WOFF 或 WOFF2 字体");
    if (file.size > 20 * 1024 * 1024) throw new Error("字体超过 20MB，请先压缩或换一个小一点的文件");
    const type = ({ ttf: "font/ttf", otf: "font/otf", woff: "font/woff", woff2: "font/woff2" })[extension];
    const asset = {
      id: uid("font"),
      kind: "font",
      blob: file.slice(0, file.size, type),
      name: file.name,
      type,
      createdAt: Date.now()
    };
    await ZikaDB.putAsset(asset);
    return asset.id;
  }

  async function applyCustomFont() {
    const request = ++fontRequest;
    const id = state.settings.fontAssetId || "";
    updateFontLabel();
    if (id === appliedFontAssetId) return Boolean(!id || appliedFontFace);
    const clear = () => {
      if (appliedFontFace && document.fonts?.delete) document.fonts.delete(appliedFontFace);
      appliedFontFace = null;
      appliedFontAssetId = "";
      document.documentElement.style.removeProperty("--custom-font");
    };
    if (!id) {
      clear();
      return true;
    }
    try {
      if (typeof FontFace !== "function" || !document.fonts?.add) throw new Error("当前浏览器不支持自定义字体");
      const url = await getAssetURL(id);
      if (!url) throw new Error("没有找到字体文件");
      const family = `ZikaCustomFont_${id.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
      const face = new FontFace(family, `url("${url}")`);
      await face.load();
      if (request !== fontRequest) return false;
      clear();
      document.fonts.add(face);
      document.documentElement.style.setProperty("--custom-font", `"${family}"`);
      appliedFontFace = face;
      appliedFontAssetId = id;
      updateFontLabel();
      return true;
    } catch {
      if (request === fontRequest) {
        clear();
        updateFontLabel(true);
      }
      return false;
    }
  }

  async function applyWallpaper() {
    const request = ++wallpaperRequest;
    const id = state.settings.wallpaperId;
    const url = id ? await getAssetURL(id) : "";
    if (request !== wallpaperRequest) return;
    els.homeWallpaper.style.backgroundImage = url
      ? `linear-gradient(180deg, rgba(34,40,55,.08), rgba(38,38,52,.28)), url("${url}")`
      : "";
  }

  function emptyState(icon, title, copy, action = "", label = "") {
    return `<div class="empty-state"><span class="empty-icon"><span class="icon icon-${icon}" aria-hidden="true"></span></span><strong>${esc(title)}</strong><p>${esc(copy)}</p>${action ? `<button class="small-button primary" type="button" data-action="${esc(action)}">${esc(label)}</button>` : ""}</div>`;
  }

  function messagePreview(conversation) {
    const message = lastMessage(conversation.id);
    if (!message) return conversation.type === "group" ? "人齐了，说第一句吧" : "还没有记录，说第一句吧";
    const sender = message.senderId === "me" ? "我" : message.senderName || "角色";
    const content = [message.quiz ? "[问卷]" : "", message.assetId ? (message.mediaKind === "sticker" ? "[表情包]" : "[图片]") : "", message.text || ""].filter(Boolean).join(" ");
    if (message.senderId === "system") return content || "一条通知";
    return `${conversation.type === "group" ? `${sender}：` : ""}${content || "一条消息"}`;
  }

  function conversationBodyMarkup(conversation, recent = false) {
    const timestamp = conversationTimestamp(conversation);
    const unread = state.settings.unreadConversationIds.includes(conversation.id);
    return `${conversationAvatarMarkup(conversation, recent ? "small" : "")}<span class="item-copy"><span class="item-topline"><span class="item-title">${esc(conversationTitle(conversation))}${conversation.type === "group" ? '<span class="group-badge">群聊</span>' : ""}</span><span class="item-time">${esc(formatListTime(timestamp))}</span></span><span class="item-preview">${esc(messagePreview(conversation))}</span></span>${unread ? '<span class="item-unread-dot" aria-label="未读消息"></span>' : ""}`;
  }

  function conversationItemMarkup(conversation, recent = false) {
    if (recent) return `<button class="recent-item" type="button" data-conversation-id="${esc(conversation.id)}">${conversationBodyMarkup(conversation, true)}</button>`;
    if (conversationManageMode) {
      const selected = selectedConversationIds.has(conversation.id);
      return `<button class="conversation-item conversation-select-item ${selected ? "is-selected" : ""}" type="button" data-select-conversation="${esc(conversation.id)}" aria-pressed="${selected}"><span class="select-indicator" aria-hidden="true">${selected ? "✓" : ""}</span>${conversationBodyMarkup(conversation)}</button>`;
    }
    return `<div class="conversation-row" data-conversation-row="${esc(conversation.id)}"><button class="conversation-item" type="button" data-conversation-id="${esc(conversation.id)}">${conversationBodyMarkup(conversation)}</button><button class="row-more-button" type="button" data-conversation-actions="${esc(conversation.id)}" aria-label="管理「${esc(conversationTitle(conversation))}」会话" title="更多操作">⋯</button></div>`;
  }

  function renderHome() {
    const conversations = sortedConversations();
    els.homeRecentList.innerHTML = conversations.length
      ? conversations.slice(0, 3).map(item => conversationItemMarkup(item, true)).join("")
      : '<div class="recent-empty">还没有会话。先去角色里认识一个人，<br>第一句会从这里开始。</div>';
    hydrateImages(els.homeRecentList);
    applyWallpaper();
    renderDailyGreeting();
  }

  function renderConversationList() {
    const scrollView = $("view-chats");
    const previousScroll = scrollView.scrollTop;
    const hadContent = els.conversationList.childElementCount > 0;
    const all = sortedConversations();
    const activeIds = new Set(all.map(item => item.id));
    for (const id of [...selectedConversationIds]) if (!activeIds.has(id)) selectedConversationIds.delete(id);
    const query = conversationQuery.trim().toLowerCase();
    const conversations = query
      ? all.filter(item => conversationTitle(item).toLowerCase().includes(query) || messagePreview(item).toLowerCase().includes(query))
      : all;

    els.conversationManageBtn.disabled = !all.length;
    els.conversationManageBtn.textContent = conversationManageMode ? "完成" : "管理";
    els.conversationManageBtn.classList.toggle("is-active", conversationManageMode);
    scrollView.classList.toggle("is-managing", conversationManageMode);
    els.conversationSelectionDock.hidden = !conversationManageMode;
    if (conversationManageMode) {
      const count = selectedConversationIds.size;
      els.conversationSelectedCount.textContent = `已选 ${count} 项`;
      els.batchClearMessagesBtn.disabled = !count;
      els.batchDeleteConversationsBtn.disabled = !count;
      els.selectAllConversationsBtn.textContent = conversations.length && conversations.every(item => selectedConversationIds.has(item.id)) ? "全不选" : "全选";
    }

    els.conversationList.innerHTML = conversations.length
      ? conversations.map(item => conversationItemMarkup(item)).join("")
      : query
        ? '<div class="list-no-result">没有找到匹配的会话</div>'
        : emptyState("chat", "还没有会话", activeCharacters().length ? "从角色里选一个人开口，或者新建一场群聊。" : "先新建一个角色，再给这里留下第一句话。", activeCharacters().length ? "new-group" : "new-character", activeCharacters().length ? "新建群聊" : "新建角色");
    hydrateImages(els.conversationList);
    if (hadContent) scrollView.scrollTop = previousScroll;
  }

  function exitConversationManageMode() {
    conversationManageMode = false;
    selectedConversationIds.clear();
    renderConversationList();
  }

  function toggleConversationSelection(id) {
    if (selectedConversationIds.has(id)) selectedConversationIds.delete(id);
    else selectedConversationIds.add(id);
    renderConversationList();
  }

  function openConversationActions(conversationId) {
    const conversation = conversationById(conversationId);
    if (!conversation || conversation.deletedAt) return;
    const count = state.messages.filter(item => item.conversationId === conversation.id && !item.deletedAt).length;
    openSheet("会话操作", `
      <div class="sheet-conversation-summary">${conversationAvatarMarkup(conversation, "small")}<div><strong>${esc(conversationTitle(conversation))}</strong><p>${conversation.type === "group" ? "群聊" : "私聊"} · ${count} 条消息</p></div></div>
      <div class="form-stack conversation-action-stack">
        <button class="setting-button" id="openConversationFromSheetBtn" type="button">进入聊天</button>
        <button class="setting-button" id="clearConversationFromSheetBtn" type="button">清空聊天记录<small>保留会话与角色，记录进回收站，可整批恢复</small></button>
        <button class="danger-button" id="deleteConversationFromSheetBtn" type="button">把会话移入回收站<small>从列表收起，聊天记录一起保留，可恢复</small></button>
      </div>`);
    $("openConversationFromSheetBtn").addEventListener("click", async () => {
      await closeSheet();
      openConversation(conversation.id);
    });
    $("clearConversationFromSheetBtn").addEventListener("click", async () => {
      await closeSheet();
      await clearConversationMessages(conversation.id);
    });
    $("deleteConversationFromSheetBtn").addEventListener("click", async () => {
      await closeSheet();
      await deleteConversation(conversation.id);
    });
  }

  function statusForCharacter(character) {
    const pool = state.settings.statusPresets.filter(status => status);
    if (!character || !pool.length) return "还没有状态预设";
    const now = Date.now();
    if (!character.currentStatus || !character.nextStatusAt || now >= character.nextStatusAt || !pool.includes(character.currentStatus)) {
      const candidates = pool.length > 1 ? pool.filter(status => status !== character.currentStatus) : pool;
      character.currentStatus = candidates[Math.floor(Math.random() * candidates.length)];
      character.statusUpdatedAt = now;
      character.nextStatusAt = now + (15 + Math.floor(Math.random() * 26)) * 60000;
      persist().catch(error => console.warn("角色状态保存失败", error));
    }
    return character.currentStatus;
  }

  function anniversaryText(character, now = Date.now()) {
    const match = String(character?.anniversaryDate || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return "";
    const start = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    if (start.getFullYear() !== Number(match[1]) || start.getMonth() !== Number(match[2]) - 1 || start.getDate() !== Number(match[3])) return "";
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    const days = Math.floor((today.getTime() - start.getTime()) / 86400000) + 1;
    if (days < 1) return "";
    return `我们已经${character.anniversaryType === "friend" ? "成为朋友" : "在一起"} ${days} 天`;
  }

  function renderCharacters() {
    const scrollView = $("view-characters");
    const previousScroll = scrollView.scrollTop;
    const hadContent = els.characterList.childElementCount > 0;
    const query = characterQuery.trim().toLowerCase();
    const rows = activeCharacters()
      .sort((a, b) => a.createdAt - b.createdAt)
      .map(character => ({ character, status: statusForCharacter(character) }))
      .filter(({ character, status }) => !query || character.name.toLowerCase().includes(query) || status.toLowerCase().includes(query));
    els.characterList.innerHTML = rows.length
      ? rows.map(({ character, status }) => {
        const anniversary = anniversaryText(character);
        return `<article class="character-card"><button class="character-main" type="button" data-chat-character="${esc(character.id)}" aria-label="和 ${esc(character.name)} 聊天">${avatarMarkup(character)}<span class="character-info"><strong class="character-name">${esc(character.name)}</strong><span class="character-status">${esc(status)}</span>${anniversary ? `<span class="character-anniversary">${esc(anniversary)}</span>` : ""}</span></button><button class="character-edit-icon" type="button" data-edit-character="${esc(character.id)}" aria-label="编辑 ${esc(character.name)}" title="编辑角色"><span class="icon icon-edit-line" aria-hidden="true"></span></button></article>`;
      }).join("")
      : query
        ? '<div class="list-no-result">没有找到匹配的角色</div>'
        : emptyState("heart", "这里还空着", "新建第一个角色，给ta名字、头像和想说的话。", "new-character", "新建第一个角色");
    hydrateImages(els.characterList);
    if (hadContent) scrollView.scrollTop = previousScroll;
  }

  function renderCardFilters() {
    const ownerBefore = els.cardOwnerFilter.value || "all";
    const groupBefore = els.cardGroupFilter.value || "all";
    const noun = libraryNoun();
    els.cardOwnerFilter.innerHTML = `<option value="all">全部${noun}</option><option value="shared">公用${noun}</option>` + activeCharacters().map(character => `<option value="${esc(character.id)}">${esc(character.name)}专属</option>`).join("");
    els.cardOwnerFilter.value = [...els.cardOwnerFilter.options].some(option => option.value === ownerBefore) ? ownerBefore : "all";
    const groups = [...new Set(activeLibraryCards().map(card => card.group || "默认"))].sort((a, b) => a.localeCompare(b, "zh-CN"));
    els.cardGroupFilter.innerHTML = '<option value="all">全部分组</option>' + groups.map(group => `<option value="${esc(group)}">${esc(group)}</option>`).join("");
    els.cardGroupFilter.value = groups.includes(groupBefore) ? groupBefore : "all";
  }

  function isCardEnabled(card) {
    return card.enabled !== false;
  }

  function cardCollapsePrefs() {
    if (!state.settings.cardCollapse || typeof state.settings.cardCollapse !== "object") state.settings.cardCollapse = { owners: [], groups: [] };
    if (!Array.isArray(state.settings.cardCollapse.owners)) state.settings.cardCollapse.owners = [];
    if (!Array.isArray(state.settings.cardCollapse.groups)) state.settings.cardCollapse.groups = [];
    return state.settings.cardCollapse;
  }

  function cardOwnerKey(card) {
    return card.characterId || "shared";
  }

  function cardGroupKey(owner, group) {
    return JSON.stringify([owner, group || "默认"]);
  }

  async function toggleCardCollapse(type, key) {
    const prefs = cardCollapsePrefs();
    const list = type === "owner" ? prefs.owners : prefs.groups;
    const index = list.indexOf(key);
    if (index >= 0) list.splice(index, 1);
    else list.push(key);
    await persist();
    renderCards();
  }

  async function toggleAllCardOwners() {
    const cards = filteredCards();
    const ownerIds = [...new Set(cards.map(cardOwnerKey))];
    if (!ownerIds.length) return;
    const prefs = cardCollapsePrefs();
    const allCollapsed = ownerIds.every(id => prefs.owners.includes(id));
    prefs.owners = allCollapsed
      ? prefs.owners.filter(id => !ownerIds.includes(id))
      : [...new Set([...prefs.owners, ...ownerIds])];
    await persist();
    renderCards();
  }

  async function changeCardsEnabled(cards, enabled) {
    if (!cards.length) {
      toast("这个范围里没有可切换的字卡");
      return;
    }
    for (const card of cards) card.enabled = enabled;
    await persist();
    renderAll();
    toast(`已${enabled ? "启用" : "禁用"} ${cards.length} 张${libraryNoun()}`);
  }

  function gateMarkup(type, key, cards, label) {
    const enabledCount = cards.filter(isCardEnabled).length;
    const allEnabled = cards.length > 0 && enabledCount === cards.length;
    const partial = enabledCount > 0 && enabledCount < cards.length;
    return `<label class="gate-control" title="启用或禁用，不会删除${libraryNoun()}"><input type="checkbox" data-card-gate="${type}" data-gate-key="${esc(key)}" data-partial="${partial}" aria-label="${esc(label)}" ${allEnabled ? "checked" : ""}><span class="gate-track" aria-hidden="true"></span><span class="gate-count">${enabledCount}/${cards.length}</span></label>`;
  }

  function formatCardTranslation(card) {
    const translation = String(card?.translation || "").trim();
    if (!translation) return "";
    const language = String(card?.translationLanguage || "").trim();
    return `${language ? `（${language}）` : ""}${translation}`;
  }

  function cardLibraryItem(card, compact = false) {
    const enabled = isCardEnabled(card);
    const kind = card.kind || "card";
    if (kind === "emoji" || kind === "kaomoji") {
      return `<button type="button" class="lib-chip ${kind === "emoji" ? "is-emoji" : "is-kaomoji"} ${enabled ? "" : "is-disabled"}" data-card-menu="${esc(card.id)}" aria-label="管理${esc(card.text)}" title="${enabled ? "" : "已停用 · "}点按管理这张">${esc(card.text)}</button>`;
    }
    if (isImageLibrary(kind)) {
      return `<article class="lib-media-item ${enabled ? "" : "is-disabled"}"><div class="lib-media-frame"><button class="library-image-button" type="button" data-view-image="${esc(card.assetId)}" aria-label="放大${kind === "sticker" ? "表情包" : "图片"}"><img class="library-image" data-image-asset="${esc(card.assetId)}" alt="${esc(card.text || libraryNoun())}"></button></div><div class="lib-media-foot"><span>${esc(card.text || "未命名")}</span><button type="button" data-card-menu="${esc(card.id)}" aria-label="这张图片的更多操作">⋯</button></div></article>`;
    }
    const translation = kind === "card" && card.translation ? `<p class="lib-card-translation">${esc(formatCardTranslation(card))}</p>` : "";
    return `<article class="lib-card ${enabled ? "" : "is-disabled"}"><div class="lib-card-main"><p class="lib-card-text ${kind === "kaomoji" ? "kaomoji-card-text" : ""}" ${compact ? `data-expand-card-text="${esc(card.id)}" title="点一下展开或收起全文"` : ""}>${esc(card.text)}</p><button class="lib-card-more" type="button" data-card-menu="${esc(card.id)}" aria-label="这张卡的更多操作">⋯</button></div>${translation}${enabled ? "" : '<div class="lib-card-footnote">已停用，不会被抽取</div>'}</article>`;
  }

  function filteredCards() {
    const keyword = els.cardSearch.value.trim().toLocaleLowerCase();
    const owner = els.cardOwnerFilter.value;
    const group = els.cardGroupFilter.value;
    return activeLibraryCards().filter(card => {
      if (owner === "shared" && card.characterId !== null) return false;
      if (owner !== "all" && owner !== "shared" && card.characterId !== owner) return false;
      if (group !== "all" && (card.group || "默认") !== group) return false;
      if (keyword && !`${card.title || ""} ${card.text} ${card.translation || ""} ${card.translationLanguage || ""} ${card.source || ""} ${card.group}`.toLocaleLowerCase().includes(keyword)) return false;
      return true;
    }).sort((a, b) => b.updatedAt - a.updatedAt);
  }

  function knowledgeLibraryItem(card) {
    const enabled = isCardEnabled(card);
    return `<article class="lib-knowledge-card ${enabled ? "" : "is-disabled"}"><div class="lib-knowledge-head"><h3>${esc(card.title)}</h3><button class="lib-more-btn" type="button" data-card-menu="${esc(card.id)}" aria-label="这张知识卡的更多操作">⋯</button></div>${card.source ? `<p class="knowledge-card-source">出自：${esc(card.source)}</p>` : ""}<p class="knowledge-card-content">${esc(card.text)}</p>${enabled ? "" : '<div class="lib-card-footnote">已停用，不会推送</div>'}</article>`;
  }

  function libraryDescriptionText(kind = libraryKind) {
    const descriptions = {
      card: "字卡按归属与分组整理；点分组尾的 ⋯ 可以启停整组、批量添加或重命名分组。",
      dictionary: "词典遵循多字卡总闸，可混入符合条件的短字卡；每条回复独立判定，可拼进同一句话或逐卡连发，emoji、颜文字与媒体不会混入。",
      emoji: "emoji 会按每个会话的概率跟在文字或图片配文后面，不参与词典拼接。",
      kaomoji: "颜文字会按每个会话的独立概率跟在普通字卡或图片配文后面，不参与词典拼接。",
      sticker: "表情包可以单独发送、带字卡配文，也可以按概率与普通字卡同发；支持 PNG、JPG、WebP 和 GIF 动图。",
      image: "图片先于表情包判定，可以单独发送或带配文；原图随完整 JSON 备份一起导出。",
      knowledge: "保存标题、选填出处和正文；角色主动私聊时只发标题小卡片，点开后看完整内容。普通回复和群聊不会抽取。"
    };
    return descriptions[kind] || descriptions.card;
  }

  function kindListClass(imageLibrary) {
    if (imageLibrary) return "is-media";
    if (libraryKind === "emoji" || libraryKind === "kaomoji") return "is-chips";
    return "";
  }

  function openGroupActions(encodedKey) {
    const [owner, group] = JSON.parse(encodedKey);
    const ownerName = owner === "shared" ? `公用${libraryNoun()}` : `${characterById(owner)?.name || "未知角色"}专属`;
    const allGroupCards = activeLibraryCards().filter(card => cardOwnerKey(card) === owner && (card.group || "默认") === group);
    const enabledCount = allGroupCards.filter(isCardEnabled).length;
    const allEnabled = allGroupCards.length > 0 && enabledCount === allGroupCards.length;
    openSheet("分组操作", `
      <p class="import-summary"><strong>${esc(ownerName)} · ${esc(group)}</strong><br>共 ${allGroupCards.length} 张 · 已启用 ${enabledCount} 张</p>
      <div class="menu-action-stack">
        <button class="setting-button" id="menuGroupToggleBtn" type="button">${allEnabled ? "停用整组" : "全部启用"}<small>${allEnabled ? "整组暂时退出抽取，卡片内容保留" : `当前 ${enabledCount}/${allGroupCards.length} 张启用中，点一下全部启用`}</small></button>
        <button class="setting-button" type="button" data-batch-group="${esc(encodedKey)}">往这一组批量添加<small>一行一句，直接写进「${esc(group)}」</small></button>
        <button class="setting-button" type="button" data-rename-group="${esc(encodedKey)}">重命名分组<small>如果新名字已经存在，两组会合并</small></button>
      </div>`);
    $("menuGroupToggleBtn").addEventListener("click", async () => {
      await closeSheet();
      await changeCardsEnabled(allGroupCards, !allEnabled);
    });
  }

  function openCardItemMenu(id) {
    const card = state.cards.find(item => item.id === id && !item.deletedAt);
    if (!card) return;
    const enabled = isCardEnabled(card);
    const ownerLabel = card.characterId === null ? "公用" : `${characterById(card.characterId)?.name || "未知角色"}专属`;
    const title = card.kind === "knowledge" ? (card.title || "知识字卡") : (card.text || "一张图片").slice(0, 80);
    openSheet("字卡操作", `
      <p class="import-summary"><strong>${esc(ownerLabel)} · ${esc(card.group || "默认")}${enabled ? "" : " · 已停用"}</strong><br>${esc(title)}</p>
      <div class="menu-action-stack">
        ${card.assetId ? '<button class="setting-button" id="menuViewCardImageBtn" type="button">查看大图</button>' : ""}
        <button class="setting-button" id="menuEditCardBtn" type="button">编辑这张卡</button>
        <button class="setting-button" id="menuToggleCardBtn" type="button">${enabled ? "停用这张卡" : "启用这张卡"}<small>${enabled ? "暂时不会被角色抽取，内容保留" : "重新放回抽取池"}</small></button>
        <button class="danger-button" id="menuDeleteCardBtn" type="button">移入回收站<small>不会直接消失，之后可在回收站恢复</small></button>
      </div>`);
    if (card.assetId) $("menuViewCardImageBtn").addEventListener("click", () => openImage(card.assetId));
    $("menuEditCardBtn").addEventListener("click", () => openCardForm(card.id));
    $("menuToggleCardBtn").addEventListener("click", async () => {
      await closeSheet();
      await changeCardsEnabled([card], !isCardEnabled(card));
    });
    $("menuDeleteCardBtn").addEventListener("click", async () => {
      await closeSheet();
      await deleteCard(card.id);
    });
  }

  function renderCards() {
    const scrollView = $("view-cards");
    const previousScroll = scrollView.scrollTop;
    const hadContent = els.cardList.childElementCount > 0;
    renderCardFilters();
    const noun = libraryNoun();
    const knowledge = libraryKind === "knowledge";
    const imageLibrary = isImageLibrary();
    const compact = !knowledge && state.settings.libraryCompact !== false;
    $("cardToolsBtn").textContent = "管理";
    $("cardDensityBtn").hidden = knowledge;
    $("collapseAllCardsBtn").hidden = knowledge;
    $("libraryFilterRow").hidden = knowledge;
    els.cardList.classList.toggle("is-compact", compact);
    $("cardDensityBtn").textContent = compact ? "紧凑" : "全文";
    $("cardDensityBtn").title = compact ? "当前是紧凑列表，点一下切换完整展开" : "当前是全文展开，点一下切换紧凑列表";
    document.querySelectorAll("[data-library-kind]").forEach(button => {
      const active = button.dataset.libraryKind === libraryKind;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
    });
    const titles = { card: "字卡", dictionary: "词典", emoji: "emoji", kaomoji: "颜文字", sticker: "表情包", image: "图片", knowledge: "知识库" };
    $("cardLibraryTitle").textContent = titles[libraryKind] || "字卡";
    const newButton = $("newCardBtn");
    newButton.setAttribute("aria-label", imageLibrary ? `添加${noun}` : `新建${noun}`);
    newButton.title = imageLibrary ? `添加${noun}` : `新建${noun}`;
    els.cardSearch.placeholder = knowledge ? "搜索标题、出处或正文" : `搜索${noun}内容或分组`;
    const keyword = els.cardSearch.value.trim().toLocaleLowerCase();
    const all = activeLibraryCards();
    const cards = filteredCards();
    els.cardCount.textContent = `显示 ${cards.length} 张 · 启用 ${all.filter(isCardEnabled).length}/${all.length} 张`;
    if (knowledge) {
      els.cardList.innerHTML = cards.length
        ? `<div class="lib-knowledge-list">${cards.map(knowledgeLibraryItem).join("")}</div>`
        : emptyState("book", all.length ? "没有找到这些知识字卡" : "知识库还空着", all.length ? "换个标题或正文关键词试试。" : "把想复习的知识按标题和正文存下来，角色会在主动私聊时随机提醒你。", all.length ? "" : "new-knowledge", all.length ? "" : "新建第一张知识字卡");
      if (hadContent) scrollView.scrollTop = previousScroll;
      return;
    }
    const prefs = cardCollapsePrefs();
    const ownerIds = ["shared", ...activeCharacters().sort((a, b) => a.createdAt - b.createdAt).map(character => character.id)].filter(id => cards.some(card => cardOwnerKey(card) === id));
    const allOwnersCollapsed = ownerIds.length > 0 && ownerIds.every(id => prefs.owners.includes(id));
    $("collapseAllCardsBtn").textContent = allOwnersCollapsed ? "全部展开" : "全部折叠";
    $("collapseAllCardsBtn").disabled = !ownerIds.length;
    if (!cards.length) {
      els.cardList.innerHTML = emptyState("book", all.length ? `没有找到这些${noun}` : `${libraryKind === "dictionary" ? "词典" : noun}仓库还空着`, all.length ? "换个关键词或筛选条件试试。" : `可以先点右上角写一条，也可以从「管理」里批量导入。`, all.length ? "" : "batch-cards", all.length ? "" : `批量导入${noun}`);
      return;
    }
    const listClass = kindListClass(imageLibrary);
    els.cardList.innerHTML = ownerIds.map(ownerId => {
      const ownerCards = cards.filter(card => cardOwnerKey(card) === ownerId);
      const allOwnerCards = all.filter(card => cardOwnerKey(card) === ownerId);
      const character = ownerId === "shared" ? null : characterById(ownerId);
      const ownerName = ownerId === "shared" ? `公用${noun}` : `${character?.name || "未知角色"}专属`;
      const ownerCollapsed = !keyword && prefs.owners.includes(ownerId);
      const groups = [...new Set(ownerCards.map(card => card.group || "默认"))].sort((a, b) => a.localeCompare(b, "zh-CN"));
      return `<section class="lib-owner"><div class="lib-owner-head"><button class="lib-owner-toggle" type="button" data-collapse-type="owner" data-collapse-key="${esc(ownerId)}" aria-expanded="${!ownerCollapsed}"><span class="collapse-arrow">${ownerCollapsed ? "▸" : "▾"}</span><span class="lib-owner-name">${esc(ownerName)}</span><span class="lib-owner-count">${ownerCards.length} 张</span></button>${gateMarkup("owner", ownerId, allOwnerCards, `${ownerName}全部启用或禁用`)}</div><div class="lib-owner-body" ${ownerCollapsed ? "hidden" : ""}>${groups.map(groupName => {
        const groupCards = ownerCards.filter(card => (card.group || "默认") === groupName);
        const allGroupCards = allOwnerCards.filter(card => (card.group || "默认") === groupName);
        const key = cardGroupKey(ownerId, groupName);
        const groupCollapsed = !keyword && prefs.groups.includes(key);
        const listExpanded = !compact || Boolean(keyword) || compactOpenGroups.has(key) || imageLibrary || libraryKind === "emoji" || libraryKind === "kaomoji";
        const visibleCards = listExpanded ? groupCards : groupCards.slice(0, 6);
        const moreButton = compact && !keyword && groupCards.length > 6
          ? `<button class="lib-more-cards-btn" type="button" data-toggle-group-list="${esc(key)}">${listExpanded ? "收起本组" : `展开其余 ${groupCards.length - 6} 张`}</button>`
          : "";
        const stickerClass = libraryKind === "sticker" ? " is-sticker-grid" : "";
        return `<section class="lib-group"><div class="lib-group-head"><button class="lib-group-toggle" type="button" data-collapse-type="group" data-collapse-key="${esc(key)}" aria-expanded="${!groupCollapsed}"><span class="collapse-arrow">${groupCollapsed ? "▸" : "▾"}</span><strong>${esc(groupName)}</strong><small>${groupCards.length}</small></button><div class="lib-group-actions"><button class="lib-more-btn" type="button" data-group-menu="${esc(key)}" aria-label="分组操作" title="分组启用、批量添加或改名">⋯</button></div></div><div class="lib-group-items ${listClass}${stickerClass}" ${groupCollapsed ? "hidden" : ""}>${visibleCards.map(card => cardLibraryItem(card, compact)).join("")}${moreButton}</div></section>`;
      }).join("")}</div></section>`;
    }).join("");
    els.cardList.querySelectorAll('input[data-partial="true"]').forEach(input => {
      input.indeterminate = true;
    });
    hydrateImages(els.cardList);
    if (hadContent) scrollView.scrollTop = previousScroll;
  }

  function socialPerson(id) {
    if (id === "me") return { name: state.settings.meName || "我", avatarId: state.settings.meAvatarId || "", color: "#c695ad" };
    const character = characterById(id);
    return character || { name: "角色", avatarId: "", color: colorFor(id) };
  }

  function socialName(id) {
    return socialPerson(id).name || "角色";
  }

  function activeMoments() {
    return state.moments.filter(moment => !moment.deletedAt).sort((a, b) => b.createdAt - a.createdAt);
  }

  function formatMomentTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = Math.max(0, now.getTime() - timestamp);
    if (diff < 60 * 1000) return "刚刚";
    if (diff < 60 * 60 * 1000) return `${Math.floor(diff / 60000)} 分钟前`;
    if (sameDay(date, now)) return `${Math.max(1, Math.floor(diff / 3600000))} 小时前`;
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    if (sameDay(date, yesterday)) return "昨天";
    if (date.getFullYear() === now.getFullYear()) return `${date.getMonth() + 1}月${date.getDate()}日`;
    return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`;
  }

  function formatMomentLikes(likes) {
    if (!likes.length) return "";
    const names = likes.slice(0, 4).map(socialName).join("、");
    return likes.length > 4 ? `${names} 等 ${likes.length} 人赞过` : `${names} 赞过`;
  }

  function momentMarkup(moment) {
    const person = socialPerson(moment.authorId);
    const likesList = Array.isArray(moment.likes) ? moment.likes : [];
    const commentList = Array.isArray(moment.comments) ? moment.comments : [];
    const liked = likesList.includes("me");
    const likesText = formatMomentLikes(likesList);
    const comments = commentList.map(comment => {
      const target = comment.replyTo ? commentList.find(item => item.id === comment.replyTo) : null;
      const body = `<strong>${esc(socialName(comment.authorId))}</strong>${target ? `<span class="moment-comment-reply">回复 ${esc(socialName(target.authorId))}</span>` : ""}<span class="moment-comment-text">${esc(comment.text)}</span>`;
      return comment.authorId !== "me"
        ? `<button type="button" class="moment-comment is-replyable" data-reply-comment="${esc(moment.id)}" data-comment-author="${esc(comment.id)}" title="点击回复 ${esc(socialName(comment.authorId))}">${body}</button>`
        : `<div class="moment-comment">${body}</div>`;
    }).join("");
    const imageMarkup = moment.assetId
      ? `<button class="social-image moment-image" type="button" data-view-image="${esc(moment.assetId)}" aria-label="查看这条朋友圈的大图"><img data-image-asset="${esc(moment.assetId)}" alt="${esc(person.name)}分享的图片"></button>`
      : "";
    const actionsMarkup = `<div class="moment-action-bar"><button type="button" class="moment-icon-button moment-like-button ${liked ? "is-liked" : ""}" data-like-moment="${esc(moment.id)}" aria-label="${liked ? "取消赞" : "赞"}" aria-pressed="${liked}" title="${liked ? "取消赞" : "赞"}"><span class="icon ${liked ? "icon-heart" : "icon-heart-line"}" aria-hidden="true"></span></button><button type="button" class="moment-icon-button moment-comment-button ${openMomentComposerId === moment.id ? "is-active" : ""}" data-comment-toggle="${esc(moment.id)}" aria-label="评论" aria-expanded="${openMomentComposerId === moment.id}" title="评论"><span class="icon icon-chat-line" aria-hidden="true"></span></button></div>`;
    const likesMarkup = likesText ? `<p class="moment-likes">${esc(likesText)}</p>` : "";
    const textMarkup = moment.text
      ? `<div class="moment-text-wrap ${moment.assetId ? "has-media" : ""}" data-moment-tap="${esc(moment.id)}"><p class="moment-text ${moment.text.length > 120 && !expandedMomentIds.has(moment.id) ? "is-collapsed" : ""}">${esc(moment.text)}</p>${moment.text.length > 120 ? `<button class="moment-expand-button" type="button" data-expand-moment="${esc(moment.id)}" aria-expanded="${expandedMomentIds.has(moment.id)}">${expandedMomentIds.has(moment.id) ? "收起" : "更多"}</button>` : ""}</div>`
      : "";
    const contentOrder = moment.assetId ? `${imageMarkup}${actionsMarkup}${likesMarkup}${textMarkup}` : `${textMarkup}${actionsMarkup}${likesMarkup}`;
    const composerOpen = openMomentComposerId === moment.id;
    const storedReplyTo = momentReplyTargets.get(moment.id) || "";
    const replyTarget = storedReplyTo ? commentList.find(item => item.id === storedReplyTo) : null;
    const replyTo = replyTarget ? replyTarget.id : "";
    const draft = momentDrafts.get(moment.id) || "";
    const composerMarkup = `<div class="moment-composer" data-moment-composer="${esc(moment.id)}"${composerOpen ? "" : " hidden"}>${replyTarget ? `<div class="moment-reply-banner"><span>回复 ${esc(socialName(replyTarget.authorId))}</span><button type="button" data-cancel-reply="${esc(moment.id)}" aria-label="取消回复">×</button></div>` : ""}<form class="moment-comment-form" data-comment-form="${esc(moment.id)}"><input data-comment-input="${esc(moment.id)}" data-reply-to="${esc(replyTo)}" value="${esc(draft)}" maxlength="500" placeholder="${replyTarget ? "回复这条评论…" : "写条评论…"}" aria-label="评论内容" autocomplete="off"><button class="moment-send-button" type="submit" aria-label="发送评论" title="发送评论"><span class="icon icon-send" aria-hidden="true"></span></button></form></div>`;
    const menuOpen = openMomentMenuId === moment.id;
    return `<article class="moment-card ${menuOpen ? "is-menu-open" : ""}" data-moment-id="${esc(moment.id)}"><header class="social-author moment-author">${avatarMarkup(person, "small")}<div class="moment-author-meta"><strong>${esc(person.name)}</strong><time datetime="${new Date(moment.createdAt).toISOString()}" title="${esc(formatFullTime(moment.createdAt))}">${esc(formatMomentTime(moment.createdAt))}</time></div><button class="moment-more-button" type="button" data-moment-menu="${esc(moment.id)}" aria-label="更多操作" aria-expanded="${menuOpen}">⋯</button></header>${contentOrder}${commentList.length ? `<div class="moment-comments">${comments}</div>` : ""}${composerMarkup}<div class="moment-actions-popover"${menuOpen ? "" : " hidden"}><button type="button" data-like-moment="${esc(moment.id)}">${liked ? "取消赞" : "赞一下"}</button><button type="button" data-comment-toggle="${esc(moment.id)}">写评论</button><button type="button" class="is-danger" data-delete-moment="${esc(moment.id)}">删除</button></div></article>`;
  }

  function renderMoments() {
    const scrollView = $("view-moments");
    const previousScroll = scrollView.scrollTop;
    const hadContent = els.momentList.childElementCount > 0;
    const moments = activeMoments();
    els.momentList.innerHTML = moments.length
      ? moments.map(momentMarkup).join("")
      : emptyState("camera-line", "朋友圈还空着", "写下第一条，或者等角色也来这里分享一点日常。", "new-moment", "发一条朋友圈");
    hydrateImages(els.momentList);
    if (hadContent) scrollView.scrollTop = previousScroll;
  }

  function syncMomentMenuDOM() {
    els.momentList.querySelectorAll(".moment-card").forEach(card => {
      const open = card.dataset.momentId === openMomentMenuId;
      card.classList.toggle("is-menu-open", open);
      card.querySelector(".moment-more-button")?.setAttribute("aria-expanded", String(open));
      const menu = card.querySelector(".moment-actions-popover");
      if (menu) menu.hidden = !open;
    });
  }

  function toggleMomentMenu(momentId) {
    openMomentMenuId = openMomentMenuId === momentId ? null : momentId;
    syncMomentMenuDOM();
  }

  function toggleMomentCommentComposer(momentId, replyTo = "") {
    if (openMomentComposerId === momentId && !replyTo) {
      openMomentComposerId = null;
      momentReplyTargets.delete(momentId);
    } else {
      openMomentComposerId = momentId;
      if (replyTo) momentReplyTargets.set(momentId, replyTo);
    }
    renderMoments();
    if (openMomentComposerId) {
      els.momentList.querySelector(`[data-comment-input="${CSS.escape(openMomentComposerId)}"]`)?.focus();
    }
  }

  function chooseSocialImage(callback, kind) {
    socialImageCallback = callback;
    socialImageKind = kind;
    els.socialImageInput.value = "";
    els.socialImageInput.click();
  }

  function openMomentComposer() {
    openSheet("发一条朋友圈", `
      <form class="form-stack moment-sheet-form" id="momentForm">
        <label class="field moment-sheet-field"><span>分享此刻</span><textarea id="momentText" maxlength="4000" placeholder="今天想记录什么？"></textarea></label>
        <input type="hidden" id="momentAssetId">
        <div class="moment-sheet-media" id="momentImagePreview" hidden><img id="momentImageThumb" alt="已选择的图片"><button type="button" class="moment-sheet-remove" id="momentImageRemoveBtn" aria-label="移除图片">×</button></div>
        <div class="moment-sheet-tools"><button class="moment-sheet-pick" id="momentImageBtn" type="button"><span class="icon icon-image-line" aria-hidden="true"></span><span>添加图片</span></button><span class="moment-sheet-tip" id="momentImageNote">文字、图片，或者只留一张照片。</span></div>
        <div class="form-actions moment-sheet-actions"><button class="small-button" id="cancelMomentBtn" type="button">取消</button><button class="small-button primary" type="submit">分享</button></div>
      </form>`);
    $("momentImageBtn").addEventListener("click", () => chooseSocialImage(id => {
      $("momentAssetId").value = id;
      modalTempAssets.add(id);
      $("momentImageNote").textContent = "已选 1 张图片";
      $("momentImagePreview").hidden = false;
      getAssetURL(id).then(url => {
        if (url && $("momentAssetId")?.value === id) $("momentImageThumb").src = url;
      });
    }, "moment"));
    $("momentImageRemoveBtn").addEventListener("click", () => {
      $("momentAssetId").value = "";
      $("momentImageThumb").removeAttribute("src");
      $("momentImagePreview").hidden = true;
      $("momentImageNote").textContent = "文字、图片，或者只留一张照片。";
    });
    $("cancelMomentBtn").addEventListener("click", closeSheet);
    $("momentForm").addEventListener("submit", async event => {
      event.preventDefault();
      const text = clampText($("momentText").value, 4000);
      const assetId = $("momentAssetId").value;
      if (!text && !assetId) {
        toast("写点什么或加一张图片");
        return;
      }
      const moment = addMoment("me", { text, assetId });
      modalTempAssets.delete(assetId);
      await persist();
      await closeSheet();
      renderAll();
      schedulePartnerReactions(moment.id);
      toast("朋友圈已发出");
    });
  }

  function addMoment(authorId, content) {
    const moment = {
      id: uid("moment"),
      authorId,
      text: String(content.text || ""),
      assetId: content.assetId || "",
      createdAt: Date.now(),
      likes: [],
      comments: [],
      deletedAt: null
    };
    state.moments.push(moment);
    if (authorId !== "me") markMomentUnread(moment.id);
    return moment;
  }

  async function toggleMomentLike(momentId, authorId) {
    const moment = state.moments.find(item => item.id === momentId && !item.deletedAt);
    if (!moment) return;
    const likes = Array.isArray(moment.likes) ? moment.likes : (moment.likes = []);
    const index = likes.indexOf(authorId);
    const added = index < 0;
    if (added) likes.push(authorId);
    else likes.splice(index, 1);
    if (authorId === "me") openMomentMenuId = null;
    if (authorId !== "me" && added) markMomentUnread(moment.id);
    await persist();
    renderMoments();
    if (authorId === "me" && added && moment.authorId !== "me") scheduleReturnLike(moment.authorId);
  }

  async function addMomentComment(momentId, authorId, text, replyTo = null) {
    const moment = state.moments.find(item => item.id === momentId && !item.deletedAt);
    if (!moment || !String(text || "").trim()) return null;
    if (!Array.isArray(moment.comments)) moment.comments = [];
    const comment = { id: uid("comment"), authorId, text: String(text).trim().slice(0, 500), replyTo, createdAt: Date.now() };
    moment.comments.push(comment);
    if (authorId === "me") {
      momentDrafts.delete(momentId);
      momentReplyTargets.delete(momentId);
      if (openMomentComposerId === momentId) openMomentComposerId = null;
    }
    if (authorId !== "me") markMomentUnread(moment.id);
    await persist();
    renderMoments();
    if (authorId === "me" && moment.authorId !== "me") {
      if (replyTo) {
        const target = moment.comments.find(item => item.id === replyTo);
        if (target && target.authorId !== "me") scheduleReplyResponse(momentId, comment.id, target.id);
      } else scheduleCommentResponse(momentId);
    }
    return comment;
  }

  async function deleteMoment(id) {
    const moment = state.moments.find(item => item.id === id && !item.deletedAt);
    if (!moment) return;
    const approved = await confirmAction("删除这条朋友圈？", "它和下面的评论会先进入回收站，不会直接消失。", "移到回收站");
    if (!approved) return;
    if (openMomentMenuId === id) openMomentMenuId = null;
    if (openMomentComposerId === id) openMomentComposerId = null;
    momentDrafts.delete(id);
    momentReplyTargets.delete(id);
    moveToTrash("moment", moment, moment.text.slice(0, 60) || "一条图片朋友圈");
    await persist();
    renderAll();
    toast("朋友圈已放进回收站");
  }

  function openMomentById(id) {
    navigate("moments");
    requestAnimationFrame(() => {
      const card = els.momentList.querySelector(`[data-moment-id="${CSS.escape(id)}"]`);
      if (card) card.scrollIntoView({ block: "center" });
    });
  }

  function activeLetters() {
    return state.letters.filter(letter => !letter.deletedAt).sort((a, b) => b.createdAt - a.createdAt);
  }

  function letterKindLabel(letter) {
    return letter.kind === "reply" ? "回信" : letter.kind === "proactive" ? "主动来信" : letter.direction === "sent" ? "寄出的信" : "来信";
  }

  function filteredLetters() {
    const query = letterQuery.trim().toLowerCase();
    const characterId = els.letterCharacterFilter.value || "all";
    return activeLetters().filter(letter => {
      if (letterFilterTab === "unread" && letter.read) return false;
      if ((letterFilterTab === "received" || letterFilterTab === "sent") && letter.direction !== letterFilterTab) return false;
      if (characterId !== "all" && letter.characterId !== characterId) return false;
      if (query && !socialName(letter.characterId).toLowerCase().includes(query) && !(letter.text || "").toLowerCase().includes(query)) return false;
      return true;
    });
  }

  function letterMarkup(letter) {
    const name = socialName(letter.characterId);
    const person = socialPerson(letter.characterId);
    const isSent = letter.direction === "sent";
    const title = isSent ? `寄给 ${name}` : name;
    const preview = (letter.text || "").replace(/\s*\n+\s*/g, " ").trim() || "一封带图片的信";
    const meta = [letter.kind === "reply" ? "回信" : "", letter.assetId ? "附图" : "", formatMomentTime(letter.createdAt)].filter(Boolean).join(" · ");
    if (letterManageMode) {
      const selected = selectedLetterIds.has(letter.id);
      return `<button class="letter-item letter-select-item ${selected ? "is-selected" : ""}" type="button" data-select-letter="${esc(letter.id)}" aria-pressed="${selected}"><span class="select-indicator" aria-hidden="true">${selected ? "✓" : ""}</span>${avatarMarkup(person)}<span class="letter-item-main"><span class="letter-item-top"><strong>${esc(title)}</strong><time>${esc(meta)}</time></span><span class="letter-item-preview">${esc(preview)}</span></span>${letter.read ? "" : '<span class="letter-unread-dot" aria-label="未读"></span>'}</button>`;
    }
    return `<div class="letter-row ${letter.read ? "" : "is-unread"}"><button class="letter-item" type="button" data-view-letter="${esc(letter.id)}">${avatarMarkup(person)}<span class="letter-item-main"><span class="letter-item-top"><strong>${esc(title)}</strong><time>${esc(meta)}</time></span><span class="letter-item-preview">${esc(preview)}</span></span>${letter.read ? "" : '<span class="letter-unread-dot" aria-label="未读"></span>'}</button><button class="row-more-button" type="button" data-letter-actions="${esc(letter.id)}" aria-label="这封信的更多操作" title="更多操作">⋯</button></div>`;
  }

  function renderLetters() {
    const scrollView = $("view-letters");
    const previousScroll = scrollView.scrollTop;
    const hadContent = els.letterList.childElementCount > 0;
    const before = els.letterCharacterFilter.value || "all";
    els.letterCharacterFilter.innerHTML = '<option value="all">全部角色</option>' + activeCharacters().map(character => `<option value="${esc(character.id)}">${esc(character.name)}</option>`).join("");
    els.letterCharacterFilter.value = [...els.letterCharacterFilter.options].some(option => option.value === before) ? before : "all";
    const allLetters = activeLetters();
    const unread = allLetters.filter(letter => !letter.read).length;
    const letters = filteredLetters();
    const activeIds = new Set(allLetters.map(letter => letter.id));
    for (const id of [...selectedLetterIds]) if (!activeIds.has(id)) selectedLetterIds.delete(id);

    els.letterSummary.textContent = `共 ${allLetters.length} 封 · ${unread ? `${unread} 封未读` : "没有未读"}`;
    els.letterMarkAllReadBtn.hidden = unread === 0;
    els.letterManageBtn.disabled = !allLetters.length;
    els.letterManageBtn.textContent = letterManageMode ? "完成" : "管理";
    els.letterManageBtn.classList.toggle("is-active", letterManageMode);
    scrollView.classList.toggle("is-managing", letterManageMode);
    els.letterSelectionDock.hidden = !letterManageMode;
    document.querySelectorAll("[data-letter-tab]").forEach(button => {
      const active = button.dataset.letterTab === letterFilterTab;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (letterManageMode) {
      const count = selectedLetterIds.size;
      els.letterSelectedCount.textContent = `已选 ${count} 项`;
      els.batchReadLettersBtn.disabled = !count;
      els.batchDeleteLettersBtn.disabled = !count;
      els.selectAllLettersBtn.textContent = letters.length && letters.every(item => selectedLetterIds.has(item.id)) ? "全不选" : "全选";
    }

    els.letterList.innerHTML = letters.length
      ? letters.map(letterMarkup).join("")
      : letterQuery.trim() || letterFilterTab !== "all" || (els.letterCharacterFilter.value || "all") !== "all"
        ? '<div class="list-no-result">没有找到符合条件的信件</div>'
        : emptyState("mail", "这个信箱还空着", activeCharacters().length ? "写一封信寄出去，回信会按概率和延迟来到这里。" : "先新建一个角色，才有可以寄信的人。", activeCharacters().length ? "new-letter" : "new-character", activeCharacters().length ? "写一封信" : "新建角色");
    hydrateImages(els.letterList);
    if (hadContent) scrollView.scrollTop = previousScroll;
  }

  function exitLetterManageMode() {
    letterManageMode = false;
    selectedLetterIds.clear();
    renderLetters();
  }

  function toggleLetterSelection(id) {
    if (selectedLetterIds.has(id)) selectedLetterIds.delete(id);
    else selectedLetterIds.add(id);
    renderLetters();
  }

  async function markLettersRead(ids) {
    const targets = state.letters.filter(item => ids.includes(item.id) && !item.deletedAt && !item.read);
    if (!targets.length) return;
    for (const letter of targets) letter.read = true;
    await persist();
    renderAll();
  }

  async function deleteLettersToTrash(ids) {
    const uniqueIds = [...new Set(ids)].filter(id => state.letters.some(item => item.id === id && !item.deletedAt));
    if (!uniqueIds.length) return false;
    const approved = uniqueIds.length === 1
      ? await confirmAction("删除这封信？", "它会先进入回收站，不会直接消失，之后可以恢复。", "移到回收站")
      : await confirmAction("把选中的信移到回收站？", `共 ${uniqueIds.length} 封信会从信箱收起，之后可在回收站恢复。`, "移到回收站");
    if (!approved) return false;
    const idSet = new Set(uniqueIds);
    for (const letter of state.letters) {
      if (idSet.has(letter.id)) {
        moveToTrash("letter", letter, letter.text.slice(0, 60) || "一封图片信");
        selectedLetterIds.delete(letter.id);
      }
    }
    if (letterReaderId && idSet.has(letterReaderId)) closeLetterReader();
    await persist();
    renderAll();
    toast(uniqueIds.length === 1 ? "信件已放进回收站" : `已将 ${uniqueIds.length} 封信放进回收站`);
    return true;
  }

  function openLetterActions(id) {
    const letter = state.letters.find(item => item.id === id && !item.deletedAt);
    if (!letter) return;
    const name = socialName(letter.characterId);
    const person = socialPerson(letter.characterId);
    openSheet("信件操作", `
      <div class="sheet-conversation-summary">${avatarMarkup(person, "small")}<div><strong>${esc(letter.direction === "sent" ? `寄给 ${name}` : name)}</strong><p>${esc(letterKindLabel(letter))} · ${esc(formatFullTime(letter.createdAt))}</p></div></div>
      <div class="menu-action-stack">
        <button class="setting-button" id="replyLetterFromSheetBtn" type="button">${letter.direction === "sent" ? "再写一封给 ta" : "写回信"}</button>
        <button class="setting-button" id="toggleReadLetterBtn" type="button">${letter.read ? "标为未读" : "标为已读"}</button>
        <button class="danger-button" id="deleteLetterFromSheetBtn" type="button">移到回收站<small>不会直接消失，之后可在回收站恢复</small></button>
      </div>`);
    hydrateImages(els.sheetBody);
    $("replyLetterFromSheetBtn").addEventListener("click", async () => {
      await closeSheet();
      openLetterComposer(letter.characterId);
    });
    $("toggleReadLetterBtn").addEventListener("click", async () => {
      letter.read = !letter.read;
      await persist();
      await closeSheet();
      renderAll();
    });
    $("deleteLetterFromSheetBtn").addEventListener("click", async () => {
      await closeSheet();
      await deleteLettersToTrash([letter.id]);
    });
  }

  function addLetter(direction, characterId, content) {
    const letter = {
      id: uid("letter"),
      direction,
      characterId,
      kind: content.kind || (direction === "sent" ? "manual" : "proactive"),
      text: String(content.text || ""),
      assetId: content.assetId || "",
      replyTo: content.replyTo || "",
      createdAt: Date.now(),
      read: direction === "sent",
      deletedAt: null
    };
    state.letters.push(letter);
    return letter;
  }

  function openLetterComposer(preferredCharacterId = "") {
    const characters = activeCharacters();
    if (!characters.length) {
      toast("先新建一个角色，才有可以寄信的人");
      return;
    }
    const selectedId = characters.some(character => character.id === preferredCharacterId) ? preferredCharacterId : characters[0].id;
    openSheet("写一封信", `
      <form class="form-stack" id="letterForm">
        <label class="field"><span>寄给谁</span><select id="letterCharacter">${characters.map(character => `<option value="${esc(character.id)}" ${character.id === selectedId ? "selected" : ""}>${esc(character.name)}</option>`).join("")}</select></label>
        <label class="field"><span>信里的话</span><textarea id="letterText" maxlength="8000" placeholder="慢慢写，信会替你送到。"></textarea></label>
        <input type="hidden" id="letterAssetId">
        <div class="letter-compose-preview" id="letterComposePreview" hidden><img id="letterComposePreviewImg" alt="信件附图预览"><button id="letterImageRemoveBtn" type="button" aria-label="移除图片">×</button></div>
        <div class="inline-buttons"><button class="small-button" id="letterImageBtn" type="button">附一张图片</button></div>
        <p class="data-note">寄出后有${LETTER_REPLY_CHANCE}%概率收到回信，回信会在1～480分钟内到来。</p>
        <div class="form-actions"><button class="small-button" id="cancelLetterBtn" type="button">取消</button><button class="small-button primary" type="submit">寄出</button></div>
      </form>`);
    const previewBox = $("letterComposePreview");
    const previewImg = $("letterComposePreviewImg");
    $("letterImageBtn").addEventListener("click", () => chooseSocialImage(id => {
      $("letterAssetId").value = id;
      modalTempAssets.add(id);
      previewBox.hidden = false;
      getAssetURL(id).then(url => {
        if (url && $("letterAssetId").value === id) previewImg.src = url;
      });
    }, "letter"));
    $("letterImageRemoveBtn").addEventListener("click", () => {
      $("letterAssetId").value = "";
      previewImg.removeAttribute("src");
      previewBox.hidden = true;
    });
    $("cancelLetterBtn").addEventListener("click", closeSheet);
    $("letterForm").addEventListener("submit", async event => {
      event.preventDefault();
      const characterId = $("letterCharacter").value;
      const text = clampText($("letterText").value, 8000);
      const assetId = $("letterAssetId").value;
      if (!text && !assetId) {
        toast("写句话或附一张图片");
        return;
      }
      const letter = addLetter("sent", characterId, { text, assetId, kind: "manual" });
      modalTempAssets.delete(assetId);
      await persist();
      await closeSheet();
      renderAll();
      schedulePartnerReply(characterId, letter.id);
      toast("信已寄出");
    });
  }

  function letterReaderQueue() {
    const filtered = filteredLetters();
    return filtered.some(item => item.id === letterReaderId) ? filtered : activeLetters();
  }

  async function openLetterById(id) {
    const letter = state.letters.find(item => item.id === id && !item.deletedAt);
    if (!letter) return;
    letterReaderId = id;
    if (!letter.read) {
      letter.read = true;
      await persist();
    }
    els.letterReaderView.hidden = false;
    els.mainNav.hidden = true;
    renderAll();
    els.letterReaderScroll.scrollTop = 0;
  }

  function closeLetterReader() {
    if (els.letterReaderView.hidden) return;
    letterReaderId = null;
    els.letterReaderView.hidden = true;
    els.mainNav.hidden = !els.conversationView.hidden;
    renderLetters();
    renderNotificationDots();
  }

  function renderLetterReader() {
    const letter = state.letters.find(item => item.id === letterReaderId && !item.deletedAt);
    if (!letter) {
      closeLetterReader();
      return;
    }
    const queue = letterReaderQueue();
    const index = queue.findIndex(item => item.id === letter.id);
    const name = socialName(letter.characterId);
    const direction = letter.direction === "sent" ? `寄给 ${name}` : `${name} 寄来`;
    els.letterReaderTitle.textContent = letter.direction === "sent" ? `寄给 ${name}` : `${name}的来信`;
    els.letterReaderSubtitle.textContent = queue.length > 1 && index >= 0 ? `${index + 1} / ${queue.length}` : letterKindLabel(letter);
    els.letterPrevBtn.disabled = index <= 0;
    els.letterNextBtn.disabled = index < 0 || index >= queue.length - 1;
    els.letterReplyBtn.textContent = letter.direction === "sent" ? "再写一封" : "写回信";
    els.letterReaderBody.innerHTML = `
      <article class="letter-reader-paper">
        <header class="letter-paper-author">${avatarMarkup(socialPerson(letter.characterId))}<span class="letter-paper-author-meta"><strong>${esc(direction)}</strong><small>${esc(formatFullTime(letter.createdAt))}</small></span><span class="letter-paper-kind">${esc(letterKindLabel(letter))}</span></header>
        <div class="letter-paper-divider"></div>
        ${letter.text ? `<p class="letter-reader-text">${esc(letter.text)}</p>` : ""}
        ${letter.assetId ? `<button class="social-image letter-reader-image" type="button" data-view-image="${esc(letter.assetId)}"><img data-image-asset="${esc(letter.assetId)}" alt="信件图片"></button>` : ""}
      </article>`;
    hydrateImages(els.letterReaderBody);
  }

  function stepLetterReader(delta) {
    const queue = letterReaderQueue();
    const index = queue.findIndex(item => item.id === letterReaderId);
    const next = queue[index + delta];
    if (next) openLetterById(next.id);
  }

  function composeSocialText(characterId, min, max, joinWithSpace = false) {
    const pool = cardsForCharacter(characterId);
    if (!pool.length) return "";
    const lower = Math.min(min, pool.length);
    const upper = Math.min(Math.max(lower, max), pool.length);
    const count = lower + Math.floor(Math.random() * (upper - lower + 1));
    const parts = [];
    for (let index = 0; index < count; index++) parts.push(pool[Math.floor(Math.random() * pool.length)].text);
    return joinWithSpace ? parts.join(" ") : ZikaUtils.joinCardTexts(parts);
  }

  function composeMomentContent(characterId) {
    const text = composeSocialText(characterId, 4, 15);
    if (!text) return null;
    const imagePool = state.messages.filter(message => message.senderId === characterId && message.assetId && !message.deletedAt);
    const assetId = imagePool.length && Math.random() * 100 < 15 ? imagePool[Math.floor(Math.random() * imagePool.length)].assetId : "";
    return { text, assetId };
  }

  function composeCommentText(characterId) {
    const pool = cardsForCharacter(characterId);
    if (!pool.length) return ["这个很可爱", "很好看", "我喜欢", "想多看两眼"][Math.floor(Math.random() * 4)];
    if (Math.random() * 100 < 80) return composeSocialText(characterId, 1, 5);
    return pool[Math.floor(Math.random() * pool.length)].text;
  }

  function addSocialSystemMessage(characterId, kind, targetId, text) {
    const conversation = state.conversations.find(item => !item.deletedAt && item.type === "private" && item.participantIds[0] === characterId);
    if (!conversation) return;
    conversation.updatedAt = Date.now();
    state.messages.push({
      id: uid("message"),
      conversationId: conversation.id,
      senderId: "system",
      senderName: "系统",
      text,
      momentId: kind === "moment" ? targetId : "",
      letterId: kind === "letter" ? targetId : "",
      assetId: "",
      createdAt: Date.now(),
      deletedAt: null
    });
    markConversationUnread(conversation.id);
  }

  function deliverProactiveMoment(characterId) {
    const content = composeMomentContent(characterId);
    if (!content) return false;
    const moment = addMoment(characterId, { ...content, kind: "proactive" });
    addSocialSystemMessage(characterId, "moment", moment.id, `${socialName(characterId)} 发了一条朋友圈 · 点开看`);
    return true;
  }

  function composeLetterText(characterId) {
    const pool = cardsForCharacter(characterId).map(card => String(card.text || "").trim()).filter(Boolean);
    if (!pool.length) return "";
    const count = Math.min(pool.length, 4 + Math.floor(Math.random() * 6));
    const bag = pool.slice();
    const picked = [];
    for (let index = 0; index < count; index++) {
      picked.push(bag.splice(Math.floor(Math.random() * bag.length), 1)[0]);
    }
    const paragraphCount = Math.min(3, Math.max(1, Math.ceil(picked.length / 3)));
    const perParagraph = Math.ceil(picked.length / paragraphCount);
    const paragraphs = [];
    for (let start = 0; start < picked.length; start += perParagraph) {
      paragraphs.push(ZikaUtils.joinCardTexts(picked.slice(start, start + perParagraph)));
    }
    return paragraphs.join("\n\n");
  }

  function deliverCharacterLetter(characterId, kind, replyTo = "") {
    let text = composeLetterText(characterId);
    if (!text) return false;
    if (kind === "reply" && Math.random() < 0.5) {
      const responses = ["那就好", "嗯，我知道", "慢慢来，不着急", "记下了", "有你这句话就够了"];
      text = `${responses[Math.floor(Math.random() * responses.length)]}\n\n${text}`;
    }
    const letter = addLetter("received", characterId, { text, kind, replyTo });
    addSocialSystemMessage(characterId, "letter", letter.id, `${socialName(characterId)} ${kind === "reply" ? "回了你一封信" : "给你寄来了一封信"} · 点开看`);
    return true;
  }

  function queueReaction(kind, delayMs, details) {
    state.reactions.push({ id: uid("reaction"), kind, at: Date.now() + Math.max(0, delayMs), ...details });
    if (state.reactions.length > 50) state.reactions.splice(0, state.reactions.length - 50);
    persist().catch(error => console.warn("延迟互动保存失败", error));
    setTimeout(() => {
      flushSocialQueue().catch(error => console.warn("延迟互动投递失败", error));
    }, Math.max(0, delayMs));
  }

  function schedulePartnerReactions(momentId) {
    for (const character of activeCharacters()) {
      if (Math.random() * 100 < 70) queueReaction("like", (2 + Math.random() * 118) * 1000, { momentId, authorId: character.id });
      if (Math.random() * 100 < 55) queueReaction("comment", (5 + Math.random() * 115) * 1000, { momentId, authorId: character.id });
    }
  }

  function scheduleCommentResponse(momentId) {
    const moment = state.moments.find(item => item.id === momentId);
    if (!moment) return;
    const candidates = moment.authorId === "me" ? activeCharacters() : [characterById(moment.authorId)].filter(Boolean);
    if (!candidates.length) return;
    const author = candidates[Math.floor(Math.random() * candidates.length)];
    if (Math.random() * 100 < 70) queueReaction("comment", (1 + Math.random() * 59) * 1000, { momentId, authorId: author.id });
  }

  function scheduleReplyResponse(momentId, myReplyId, replyToCommentId) {
    const moment = state.moments.find(item => item.id === momentId);
    const target = moment?.comments.find(comment => comment.id === replyToCommentId);
    if (!target || target.authorId === "me") return;
    if (Math.random() * 100 < 60) queueReaction("reply", (1 + Math.random() * 59) * 1000, { momentId, commentId: myReplyId, replyToCommentId, authorId: target.authorId });
  }

  function scheduleReturnLike(characterId) {
    if (Math.random() * 100 < 35) queueReaction("returnlike", (2 + Math.random() * 118) * 1000, { authorId: characterId });
  }

  function schedulePartnerReply(characterId, letterId) {
    if (Math.random() * 100 < LETTER_REPLY_CHANCE) queueReaction("letterReply", (1 + Math.random() * 479) * 60000, { characterId, letterId });
  }

  async function flushSocialQueue() {
    const now = Date.now();
    const due = state.reactions.filter(item => item.at <= now).sort((a, b) => a.at - b.at);
    if (!due.length) return false;
    const ids = new Set(due.map(item => item.id));
    state.reactions = state.reactions.filter(item => !ids.has(item.id));
    for (const item of due) {
      if (item.kind === "like") await toggleMomentLike(item.momentId, item.authorId);
      else if (item.kind === "comment") {
        const moment = state.moments.find(candidate => candidate.id === item.momentId && !candidate.deletedAt);
        const comment = await addMomentComment(item.momentId, item.authorId, composeCommentText(item.authorId));
        if (comment && moment?.authorId === "me") addSocialSystemMessage(item.authorId, "moment", item.momentId, `${socialName(item.authorId)} 评论了你的朋友圈 · 点开看`);
      } else if (item.kind === "reply") await addMomentComment(item.momentId, item.authorId, composeCommentText(item.authorId), item.commentId);
      else if (item.kind === "returnlike") {
        const moment = activeMoments().find(candidate => candidate.authorId === "me" && !candidate.likes.includes(item.authorId));
        if (moment) await toggleMomentLike(moment.id, item.authorId);
      } else if (item.kind === "letterReply") deliverCharacterLetter(item.characterId, "reply", item.letterId);
    }
    await persist();
    renderAll();
    return true;
  }

  function nextSocialDay() {
    const next = new Date();
    next.setDate(next.getDate() + 1);
    next.setHours(8 + Math.floor(Math.random() * 4), Math.floor(Math.random() * 60), 0, 0);
    return next.getTime();
  }

  function nextLetterCheck(initial = false) {
    const minimumHours = initial ? 12 : 24;
    return Date.now() + (minimumHours + Math.random() * 24) * 60 * 60000;
  }

  function canDeliverProactiveLetter(characterId, now = Date.now()) {
    let latestGlobal = 0;
    let latestCharacter = 0;
    for (const letter of state.letters) {
      if (letter.deletedAt || letter.direction !== "received" || letter.kind !== "proactive") continue;
      latestGlobal = Math.max(latestGlobal, letter.createdAt || 0);
      if (letter.characterId === characterId) latestCharacter = Math.max(latestCharacter, letter.createdAt || 0);
    }
    return now - latestGlobal >= PROACTIVE_LETTER_GLOBAL_COOLDOWN && now - latestCharacter >= PROACTIVE_LETTER_CHARACTER_COOLDOWN;
  }

  async function socialTick() {
    if (!state) return;
    let dirty = await flushSocialQueue();
    const now = Date.now();
    const resetLetterSchedule = state.settings.letterCadenceVersion !== LETTER_CADENCE_VERSION;
    for (const character of activeCharacters()) {
      const id = character.id;
      if (typeof state.settings.nextMomentAtBy[id] !== "number") {
        state.settings.nextMomentAtBy[id] = now + (120 + Math.random() * 480) * 1000;
        dirty = true;
      } else if (now >= state.settings.nextMomentAtBy[id]) {
        dirty = true;
        const today = state.moments.filter(moment => !moment.deletedAt && moment.authorId === id && localDayKey(new Date(moment.createdAt)) === localDayKey()).length;
        const delivered = today < 2 && Math.random() * 100 < 35 ? deliverProactiveMoment(id) : false;
        state.settings.nextMomentAtBy[id] = today + (delivered ? 1 : 0) >= 2 ? nextSocialDay() : now + (90 + Math.random() * 390) * 60000;
      }
      if (resetLetterSchedule || typeof state.settings.nextLetterAtBy[id] !== "number") {
        state.settings.nextLetterAtBy[id] = nextLetterCheck(true);
        dirty = true;
      } else if (now >= state.settings.nextLetterAtBy[id]) {
        dirty = true;
        if (canDeliverProactiveLetter(id, now) && Math.random() * 100 < PROACTIVE_LETTER_CHANCE) deliverCharacterLetter(id, "proactive");
        state.settings.nextLetterAtBy[id] = nextLetterCheck();
      }
    }
    if (resetLetterSchedule) {
      state.settings.letterCadenceVersion = LETTER_CADENCE_VERSION;
      dirty = true;
    }
    for (const conversation of activeConversations().filter(item => item.type === "private")) {
      const id = conversation.id;
      if (typeof state.settings.nextMessageAtBy[id] !== "number") {
        state.settings.nextMessageAtBy[id] = now + (5 + Math.random() * 15) * 60000;
        dirty = true;
      } else if (now >= state.settings.nextMessageAtBy[id]) {
        dirty = true;
        if (activeCall || replyTimers.has(id) || typingNames.has(id)) {
          state.settings.nextMessageAtBy[id] = now + (5 + Math.random() * 10) * 60000;
        } else {
          const settings = ZikaUtils.normalizeReplySettings(conversation.replySettings);
          if (Math.random() * 100 < settings.proactiveChance) scheduleReplies(conversation, "", { proactive: true });
          state.settings.nextMessageAtBy[id] = now + (60 + Math.random() * 120) * 60000;
        }
      }
    }
    if (dirty) {
      await persist();
      renderAll();
    }
  }

  function startSocialScheduler() {
    socialTick().catch(error => console.warn("社交调度初始化失败", error));
    setInterval(() => socialTick().catch(error => console.warn("社交调度失败", error)), 30000);
  }

  async function updateStorageInfo() {
    const usageLine = $("storageUsage");
    const persistButton = $("storagePersistBtn");
    const mineLabel = $("mineStorageLabel");
    if (!navigator.storage) {
      if (usageLine) usageLine.textContent = "这个浏览器没有提供存储估算";
      if (mineLabel) mineLabel.textContent = "本地存储";
      return;
    }
    try {
      const [estimate, persisted] = await Promise.all([
        navigator.storage.estimate ? navigator.storage.estimate() : Promise.resolve({}),
        navigator.storage.persisted ? navigator.storage.persisted() : Promise.resolve(false)
      ]);
      const usage = Number(estimate.usage || 0) / 1024 / 1024;
      const quota = Number(estimate.quota || 0) / 1024 / 1024 / 1024;
      if (usageLine) usageLine.textContent = quota ? `本地约占用 ${usage.toFixed(2)}MB · 浏览器可用额度约 ${quota.toFixed(1)}GB` : `本地约占用 ${usage.toFixed(2)}MB`;
      if (mineLabel) mineLabel.textContent = `${usage.toFixed(2)}MB`;
      if (persistButton) {
        persistButton.textContent = persisted ? "浏览器已允许持久保留" : "请求浏览器持久保留本地数据";
        persistButton.disabled = Boolean(persisted);
      }
    } catch {
      if (usageLine) usageLine.textContent = "暂时无法估算本地占用";
      if (mineLabel) mineLabel.textContent = "本地存储";
    }
  }

  function activeLedgerEntries() {
    return (state.ledgerEntries || []).filter(entry => !entry.deletedAt);
  }

  function formatMoney(value) {
    const amount = Number(value);
    const safe = Number.isFinite(amount) ? amount : 0;
    return `${safe < 0 ? "-" : ""}¥${Math.abs(safe).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  function ledgerTotals(entries, includeTransfers = false) {
    const cents = { income: 0, expense: 0 };
    for (const entry of entries) {
      if (!includeTransfers && entry.transferId) continue;
      const amount = Math.round(Number(entry.amount) * 100);
      if (!Number.isFinite(amount) || amount <= 0) continue;
      cents[entry.type === "income" ? "income" : "expense"] += amount;
    }
    return { income: cents.income / 100, expense: cents.expense / 100 };
  }

  function activeLedgerAccounts() {
    return (state.ledgerAccounts || []).filter(account => !account.deletedAt);
  }

  function ledgerAccountById(id) {
    return activeLedgerAccounts().find(account => account.id === id) || null;
  }

  function ledgerBalance(accountId = "all") {
    const accounts = activeLedgerAccounts().filter(account => accountId === "all" || account.id === accountId);
    const opening = accounts.reduce((sum, account) => sum + (Math.round(Number(account.openingBalance) * 100) || 0), 0);
    const entries = activeLedgerEntries().filter(entry => accountId === "all" || entry.accountId === accountId);
    const totals = ledgerTotals(entries, true);
    return (opening + Math.round(totals.income * 100) - Math.round(totals.expense * 100)) / 100;
  }

  function parseMoneyInput(value, allowZero = false) {
    if (!String(value ?? "").trim()) return null;
    const amount = Number(value);
    if (!Number.isFinite(amount) || Math.abs(amount) > 999999999.99 || (!allowZero && amount <= 0)) return null;
    const rounded = Math.round(amount * 100) / 100;
    return !allowZero && rounded <= 0 ? null : rounded;
  }

  function renderLedger() {
    const accounts = activeLedgerAccounts();
    const allEntries = activeLedgerEntries();
    const allTotals = ledgerTotals(allEntries);
    els.gringottsBalance.textContent = formatMoney(ledgerBalance());
    els.gringottsOverview.innerHTML = [
      [formatMoney(allTotals.income), "累计收入"],
      [formatMoney(allTotals.expense), "累计支出"],
      [accounts.length, "账户数量"]
    ].map(([value, label]) => `<div class="data-stat"><strong>${esc(value)}</strong><span>${label}</span></div>`).join("");
    els.ledgerAccountList.innerHTML = accounts.map(account => {
      const count = allEntries.filter(entry => entry.accountId === account.id).length;
      return `<article class="ledger-account-item"><button class="ledger-account-main" type="button" data-edit-ledger-account="${esc(account.id)}"><span><strong>${esc(account.name)}</strong><small>初始 ${esc(formatMoney(account.openingBalance))} · ${count} 笔流水</small></span><b>${esc(formatMoney(ledgerBalance(account.id)))}</b></button><button class="ledger-account-add" type="button" data-ledger-entry-account="${esc(account.id)}">记一笔</button></article>`;
    }).join("");
    document.querySelectorAll("[data-ledger-tab]").forEach(button => {
      const selected = button.dataset.ledgerTab === ledgerTab;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
    });
    els.ledgerGringottsPanel.hidden = ledgerTab !== "gringotts";
    els.ledgerBookkeepingPanel.hidden = ledgerTab !== "bookkeeping";
    if (ledgerSelectedAccount !== "all" && !ledgerAccountById(ledgerSelectedAccount)) ledgerSelectedAccount = "all";
    els.ledgerAccountFilter.innerHTML = '<option value="all">全部账户</option>' + accounts.map(account => `<option value="${esc(account.id)}">${esc(account.name)}</option>`).join("");
    els.ledgerAccountFilter.value = ledgerSelectedAccount;
    els.ledgerDateFilter.value = ledgerSelectedDate;
    els.ledgerMonthFilter.value = ledgerSelectedMonth;
    const entries = allEntries.filter(entry => ledgerSelectedAccount === "all" || entry.accountId === ledgerSelectedAccount);
    const dayEntries = entries.filter(entry => localDayKey(new Date(entry.occurredAt || entry.createdAt)) === ledgerSelectedDate);
    const monthEntries = entries.filter(entry => localDayKey(new Date(entry.occurredAt || entry.createdAt)).startsWith(ledgerSelectedMonth));
    const dayTotals = ledgerTotals(dayEntries);
    const monthTotals = ledgerTotals(monthEntries);
    els.ledgerTotals.innerHTML = [
      [dayTotals.expense, "日支出", "expense"],
      [dayTotals.income, "日收入", "income"],
      [monthTotals.expense, "月支出", "expense"],
      [monthTotals.income, "月收入", "income"]
    ].map(([value, label, kind]) => `<div class="ledger-total ${kind}"><span>${label}</span><strong>${esc(formatMoney(value))}</strong></div>`).join("");
    els.clearLedgerBtn.disabled = !entries.length;
    const sorted = [...entries].sort((a, b) => (b.occurredAt || b.createdAt) - (a.occurredAt || a.createdAt) || b.createdAt - a.createdAt);
    els.ledgerEntryList.innerHTML = sorted.length ? sorted.map(entry => {
      const income = entry.type === "income";
      const occurredAt = entry.occurredAt || entry.createdAt;
      const accountName = ledgerAccountById(entry.accountId)?.name || "默认账户";
      const transferAccountName = ledgerAccountById(entry.transferAccountId)?.name || "另一个账户";
      const transferLabel = income ? `从${transferAccountName}转入` : `转账至${transferAccountName}`;
      const label = entry.note || (entry.transferId ? transferLabel : income ? "收入" : "支出");
      const kindLabel = entry.transferId ? (income ? "转入" : "转出") : income ? "收入" : "支出";
      return `<article class="ledger-entry"><div class="ledger-entry-copy"><strong>${esc(label)}</strong><small>${esc(localDayKey(new Date(occurredAt)))} · ${esc(accountName)} · ${kindLabel}</small></div><strong class="ledger-entry-amount ${income ? "income" : "expense"}">${income ? "+" : "−"}${esc(formatMoney(entry.amount))}</strong><button class="ledger-entry-delete" type="button" data-delete-ledger-entry="${esc(entry.id)}" aria-label="删除这条流水" title="删除这条流水">×</button></article>`;
    }).join("") : `<div class="ledger-empty">${ledgerSelectedAccount === "all" ? "还没有流水。点右上角「记一笔」，写下第一笔收入或支出吧。" : "这个账户还没有流水，点右上角「记一笔」就能添加。"}</div>`;
  }

  function openLedgerAccountForm(accountId = null) {
    const existing = accountId ? ledgerAccountById(accountId) : null;
    openSheet(existing ? `编辑${existing.name}` : "新建古灵阁账户", `
      <form class="form-stack" id="ledgerAccountForm">
        <label class="field"><span>账户名称</span><input id="ledgerAccountName" maxlength="20" value="${esc(existing?.name || "")}" placeholder="例如：微信、银行卡、现金" required></label>
        <label class="field"><span>初始余额（元）</span><input id="ledgerAccountOpening" type="number" min="-999999999.99" max="999999999.99" step="0.01" value="${existing?.openingBalance ?? 0}" required></label>
        <p class="data-note">账户余额＝这里的初始余额＋这个账户的收入－支出。改名和调整初始余额都不会改动已有流水。</p>
        <div class="form-actions"><button class="small-button" id="cancelLedgerAccountBtn" type="button">取消</button><button class="small-button primary" type="submit">保存账户</button></div>
        ${existing ? '<button class="danger-button" id="deleteLedgerAccountBtn" type="button">删除这个空账户</button>' : ""}
      </form>`);
    $("cancelLedgerAccountBtn").addEventListener("click", closeSheet);
    if (existing) $("deleteLedgerAccountBtn").addEventListener("click", async () => {
      if (activeLedgerEntries().some(entry => entry.accountId === existing.id)) {
        toast("这个账户还有流水，先在记账页清空或删除流水，再删除账户", 3600);
        return;
      }
      if (activeLedgerAccounts().length <= 1) {
        toast("至少要保留一个账户");
        return;
      }
      const approved = await confirmAction(`删除账户「${existing.name}」？`, "这个账户没有流水，删除后不会影响其他账户。", "删除账户", true);
      if (!approved) return;
      state.ledgerAccounts = state.ledgerAccounts.filter(account => account.id !== existing.id);
      if (ledgerSelectedAccount === existing.id) ledgerSelectedAccount = "all";
      await persist();
      await closeSheet();
      renderAll();
      toast("空账户已删除");
    });
    $("ledgerAccountForm").addEventListener("submit", async event => {
      event.preventDefault();
      const name = clampText($("ledgerAccountName").value, 20);
      const amount = parseMoneyInput($("ledgerAccountOpening").value, true);
      if (!name) {
        toast("先给账户起个名字");
        return;
      }
      if (activeLedgerAccounts().some(account => account.id !== existing?.id && account.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
        toast("已经有同名账户了，换个名字更方便区分");
        return;
      }
      if (amount === null) {
        toast("请输入有效的初始余额，最多保留两位小数");
        return;
      }
      const now = Date.now();
      const account = existing || { id: uid("ledger-account"), createdAt: now };
      account.name = name;
      account.openingBalance = amount;
      account.updatedAt = now;
      if (!existing) {
        state.ledgerAccounts.push(account);
        ledgerSelectedAccount = account.id;
      }
      await persist();
      await closeSheet();
      renderAll();
      toast(existing ? "账户设置已保存" : `账户「${name}」已经建好`);
    });
  }

  function openLedgerEntryForm(accountId = null) {
    const accounts = activeLedgerAccounts();
    const selectedAccount = ledgerAccountById(accountId)?.id || (ledgerSelectedAccount !== "all" && ledgerAccountById(ledgerSelectedAccount) ? ledgerSelectedAccount : accounts[0]?.id);
    openSheet("记一笔", `
      <form class="form-stack" id="ledgerEntryForm">
        <label class="field"><span>计入账户</span><select id="ledgerEntryAccount" required>${accounts.map(account => `<option value="${esc(account.id)}" ${account.id === selectedAccount ? "selected" : ""}>${esc(account.name)}</option>`).join("")}</select></label>
        <label class="field"><span>类型</span><select id="ledgerEntryType"><option value="expense">支出</option><option value="income">收入</option></select></label>
        <label class="field"><span>金额（元）</span><input id="ledgerEntryAmount" type="number" min="0.01" max="999999999.99" step="0.01" inputmode="decimal" placeholder="0.00" required></label>
        <label class="field"><span>日期</span><input id="ledgerEntryDate" type="date" value="${esc(ledgerSelectedDate || localDayKey())}" required></label>
        <label class="field"><span>备注（可选）</span><input id="ledgerEntryNote" maxlength="60" placeholder="例如：蜂蜜公爵、稿费"></label>
        <div class="form-actions"><button class="small-button" id="cancelLedgerEntryBtn" type="button">取消</button><button class="small-button primary" type="submit">保存流水</button></div>
      </form>`);
    $("cancelLedgerEntryBtn").addEventListener("click", closeSheet);
    $("ledgerEntryForm").addEventListener("submit", async event => {
      event.preventDefault();
      const account = ledgerAccountById($("ledgerEntryAccount").value);
      if (!account) {
        toast("请选择要计入的账户");
        return;
      }
      const amount = parseMoneyInput($("ledgerEntryAmount").value);
      if (amount === null) {
        toast("请输入大于 0 的有效金额，最多保留两位小数");
        return;
      }
      const dateValue = $("ledgerEntryDate").value;
      const occurredAt = new Date(`${dateValue}T12:00:00`).getTime();
      if (!dateValue || !Number.isFinite(occurredAt)) {
        toast("请选择流水日期");
        return;
      }
      const now = Date.now();
      state.ledgerEntries.push({
        id: uid("ledger"),
        accountId: account.id,
        type: $("ledgerEntryType").value === "income" ? "income" : "expense",
        amount,
        note: clampText($("ledgerEntryNote").value, 60),
        occurredAt,
        createdAt: now,
        updatedAt: now
      });
      ledgerSelectedDate = localDayKey(new Date(occurredAt));
      ledgerSelectedMonth = ledgerSelectedDate.slice(0, 7);
      await persist();
      await closeSheet();
      renderAll();
      toast("这笔账已经记下了");
    });
  }

  function openLedgerTransferForm() {
    const accounts = activeLedgerAccounts();
    if (accounts.length < 2) {
      toast("先新建第二个账户，就能记录账户之间的转账了");
      return;
    }
    const selectedFrom = ledgerSelectedAccount !== "all" && ledgerAccountById(ledgerSelectedAccount) ? ledgerSelectedAccount : accounts[0].id;
    const selectedTo = accounts.find(account => account.id !== selectedFrom)?.id || accounts[1].id;
    openSheet("账户间转账", `
      <form class="form-stack" id="ledgerTransferForm">
        <label class="field"><span>转出账户</span><select id="ledgerTransferFrom" required>${accounts.map(account => `<option value="${esc(account.id)}" ${account.id === selectedFrom ? "selected" : ""}>${esc(account.name)} · ${esc(formatMoney(ledgerBalance(account.id)))}</option>`).join("")}</select></label>
        <label class="field"><span>转入账户</span><select id="ledgerTransferTo" required>${accounts.map(account => `<option value="${esc(account.id)}" ${account.id === selectedTo ? "selected" : ""}>${esc(account.name)} · ${esc(formatMoney(ledgerBalance(account.id)))}</option>`).join("")}</select></label>
        <label class="field"><span>金额（元）</span><input id="ledgerTransferAmount" type="number" min="0.01" max="999999999.99" step="0.01" inputmode="decimal" placeholder="1000.00" required></label>
        <label class="field"><span>日期</span><input id="ledgerTransferDate" type="date" value="${esc(ledgerSelectedDate || localDayKey())}" required></label>
        <label class="field"><span>备注（可选）</span><input id="ledgerTransferNote" maxlength="60" placeholder="例如：基金转到微信"></label>
        <p class="data-note">保存后会生成转出、转入两条关联流水，只改变两个账户的余额，不计入收入与支出统计。删除任一条会同时删除另一条。</p>
        <div class="form-actions"><button class="small-button" id="cancelLedgerTransferBtn" type="button">取消</button><button class="small-button primary" id="saveLedgerTransferBtn" type="submit">保存转账</button></div>
      </form>`);
    const fromSelect = $("ledgerTransferFrom");
    const toSelect = $("ledgerTransferTo");
    const syncTargetOptions = () => {
      for (const option of toSelect.options) option.disabled = option.value === fromSelect.value;
      if (toSelect.value === fromSelect.value) toSelect.value = [...toSelect.options].find(option => !option.disabled)?.value || "";
    };
    fromSelect.addEventListener("change", syncTargetOptions);
    syncTargetOptions();
    $("cancelLedgerTransferBtn").addEventListener("click", closeSheet);
    $("ledgerTransferForm").addEventListener("submit", async event => {
      event.preventDefault();
      const from = ledgerAccountById(fromSelect.value);
      const to = ledgerAccountById(toSelect.value);
      if (!from || !to || from.id === to.id) {
        toast("请选择两个不同的账户");
        return;
      }
      const amount = parseMoneyInput($("ledgerTransferAmount").value);
      if (amount === null) {
        toast("请输入大于 0 的有效金额，最多保留两位小数");
        return;
      }
      const dateValue = $("ledgerTransferDate").value;
      const occurredAt = new Date(`${dateValue}T12:00:00`).getTime();
      if (!dateValue || !Number.isFinite(occurredAt)) {
        toast("请选择转账日期");
        return;
      }
      $("saveLedgerTransferBtn").disabled = true;
      const now = Date.now();
      const transferId = uid("ledger-transfer");
      const note = clampText($("ledgerTransferNote").value, 60);
      state.ledgerEntries.push(
        { id: uid("ledger"), accountId: from.id, type: "expense", amount, note, occurredAt, createdAt: now, updatedAt: now, transferId, transferAccountId: to.id },
        { id: uid("ledger"), accountId: to.id, type: "income", amount, note, occurredAt, createdAt: now, updatedAt: now, transferId, transferAccountId: from.id }
      );
      ledgerSelectedDate = localDayKey(new Date(occurredAt));
      ledgerSelectedMonth = ledgerSelectedDate.slice(0, 7);
      await persist();
      await closeSheet();
      renderAll();
      toast(`已从「${from.name}」转出 ${formatMoney(amount)} 到「${to.name}」`);
    });
  }

  async function deleteLedgerEntry(id) {
    const entry = activeLedgerEntries().find(item => item.id === id);
    if (!entry) return;
    const linked = entry.transferId ? activeLedgerEntries().filter(item => item.transferId === entry.transferId) : [entry];
    const description = entry.transferId
      ? `这笔 ${formatMoney(entry.amount)} 的转账会同时删除转出、转入两条流水，两个账户的余额会一起恢复。`
      : `${entry.note || (entry.type === "income" ? "收入" : "支出")} · ${formatMoney(entry.amount)}。删除后余额和日／月统计会同步更新。`;
    const approved = await confirmAction(entry.transferId ? "删除这笔转账？" : "删除这条流水？", description, entry.transferId ? "删除转账" : "删除流水", true);
    if (!approved) return;
    const ids = new Set(linked.map(item => item.id));
    state.ledgerEntries = state.ledgerEntries.filter(item => !ids.has(item.id));
    await persist();
    renderAll();
    toast(entry.transferId ? "这笔转账已删除" : "这条流水已删除");
  }

  async function clearLedger() {
    const account = ledgerSelectedAccount === "all" ? null : ledgerAccountById(ledgerSelectedAccount);
    const selectedEntries = activeLedgerEntries().filter(entry => !account || entry.accountId === account.id);
    if (!selectedEntries.length) return;
    const transferIds = new Set(selectedEntries.map(entry => entry.transferId).filter(Boolean));
    const entries = account ? activeLedgerEntries().filter(entry => entry.accountId === account.id || transferIds.has(entry.transferId)) : selectedEntries;
    const scope = account ? `账户「${account.name}」的` : "全部账户的";
    const detail = account
      ? `${scope}${selectedEntries.length} 笔流水会被删除，关联转账会成对处理。相关账户的当前余额会转为新的初始余额，清空前后余额不变。清空前会自动留一份完整快照。`
      : `${scope}${entries.length} 笔流水都会被删除，当前余额会转为新的初始余额，因此清空前后余额不变。清空前会自动留一份完整快照。`;
    const approved = await confirmAction("一键清空记账流水？", detail, "清空流水", true);
    if (!approved) return;
    await ZikaDB.createSnapshot(state, account ? `清空${account.name}流水前` : "清空账本流水前");
    const affectedIds = new Set(entries.map(entry => entry.accountId));
    const entryIds = new Set(entries.map(entry => entry.id));
    const now = Date.now();
    for (const item of activeLedgerAccounts()) {
      if (!affectedIds.has(item.id)) continue;
      item.openingBalance = ledgerBalance(item.id);
      item.updatedAt = now;
    }
    state.ledgerEntries = account ? state.ledgerEntries.filter(entry => !entryIds.has(entry.id)) : [];
    await persist();
    renderAll();
    toast(account ? `「${account.name}」的流水已清空，余额保持不变` : "记账流水已清空，余额保持不变，可以从头记账了", 3200);
  }

  function dataStatsMarkup() {
    const counts = [
      [activeCharacters().length, "角色"],
      [activeConversations().length, "会话"],
      [activeCards().length, "字卡"],
      [state.messages.filter(item => !item.deletedAt).length, "消息"]
    ];
    return counts.map(([value, label]) => `<div class="data-stat"><strong>${value}</strong><span>${label}</span></div>`).join("");
  }

  function renderMine() {
    const me = { name: state.settings.meName || "我", avatarId: state.settings.meAvatarId, color: "#c695ad" };
    els.profileName.textContent = me.name;
    els.profileAvatar.innerHTML = avatarMarkup(me, "large");
    hydrateImages(els.profileAvatar);
    if ($("mineProfileMeta")) $("mineProfileMeta").textContent = `${activeCharacters().length} 名角色 · ${activeConversations().length} 个会话 · ${activeCards().length} 张字卡`;
    if ($("mineInteractionValueLabel")) $("mineInteractionValueLabel").textContent = state.settings.dreamLearn === false ? "学语已关" : `学语 ${state.settings.dreamLearnChance ?? 15}%`;
    const statsEl = $("dataStats");
    if (statsEl) statsEl.innerHTML = dataStatsMarkup();
    applyTheme();
    applyCustomFont();
    updateStorageInfo();
  }

  function openAppearanceSheet() {
    openSheet("主题与外观", `
      <div class="form-stack">
        <div class="field"><span>主题</span><div class="segmented" role="group" aria-label="主题">
          <button type="button" data-theme-value="light">浅色</button>
          <button type="button" data-theme-value="dark">深色</button>
          <button type="button" data-theme-value="eden">蛇院</button>
          <button type="button" data-theme-value="cream">奶油</button>
        </div></div>
        <div class="mine-sheet-box">
          <div class="setting-row"><span class="setting-grow" id="currentFontName">系统默认字体</span><span class="setting-actions"><button class="text-button" id="changeFontBtn" type="button">上传字体</button><button class="text-button muted" id="resetFontBtn" type="button">恢复默认</button></span></div>
          <div class="setting-row"><span>桌面壁纸</span><span class="setting-actions"><button class="text-button" id="changeWallpaperBtn" type="button">更换</button><button class="text-button muted" id="resetWallpaperBtn" type="button">恢复默认</button></span></div>
        </div>
        <p class="fine-print">桌面壁纸也可以在桌面点「壁纸」图标直接更换。</p>
      </div>`);
    applyTheme();
    updateFontLabel();
    $("changeFontBtn").addEventListener("click", () => {
      els.fontInput.value = "";
      els.fontInput.click();
    });
    $("resetFontBtn").addEventListener("click", async () => {
      const previousId = state.settings.fontAssetId;
      if (!previousId) {
        toast("现在就是系统默认字体");
        return;
      }
      state.settings.fontAssetId = "";
      state.settings.fontName = "";
      await persist();
      await applyCustomFont();
      const url = assetUrls.get(previousId);
      if (url) URL.revokeObjectURL(url);
      assetUrls.delete(previousId);
      await ZikaDB.deleteAsset(previousId);
      toast("已经恢复系统默认字体");
    });
    $("changeWallpaperBtn").addEventListener("click", () => {
      els.wallpaperInput.value = "";
      els.wallpaperInput.click();
    });
    $("resetWallpaperBtn").addEventListener("click", async () => {
      if (!state.settings.wallpaperId) {
        toast("现在就是默认壁纸");
        return;
      }
      state.settings.wallpaperId = "";
      await persist();
      applyWallpaper();
      toast("已经恢复默认壁纸");
    });
  }

  function openBubbleSheet() {
    openSheet("聊天气泡", `
      <div class="form-stack">
        <div class="segmented" role="group" aria-label="聊天气泡">
          <button type="button" data-bubble-value="default">默认</button>
          <button type="button" data-bubble-value="miffy">米菲兔</button>
          <button type="button" data-bubble-value="custom">自定义 CSS</button>
        </div>
        <div class="custom-bubble-editor" id="customBubbleEditor" hidden>
          <label class="field"><span>我的气泡 CSS</span><textarea id="customBubbleCss" maxlength="20000" spellcheck="false" placeholder="html[data-bubble=&quot;custom&quot;] .message-row:not(.mine) .message-bubble {&#10;  color: #333;&#10;  background: #f4dfe7;&#10;  border-radius: 18px 4px 18px 18px;&#10;}"></textarea><small>对方气泡用 <code>.message-row:not(.mine) .message-bubble</code>，自己的用 <code>.message-row.mine .message-bubble</code>。建议像示例一样带上 <code>html[data-bubble="custom"]</code> 前缀，确保覆盖内置样式。</small></label>
          <div class="form-actions"><button class="small-button primary" id="saveCustomBubbleCssBtn" type="button">保存并应用 CSS</button></div>
        </div>
      </div>`);
    applyTheme();
    $("customBubbleCss").addEventListener("input", event => {
      state.settings.customBubbleCss = event.target.value;
      if (state.settings.bubbleStyle === "custom") $("customBubbleStyle").textContent = state.settings.customBubbleCss;
    });
    $("saveCustomBubbleCssBtn").addEventListener("click", async () => {
      state.settings.bubbleStyle = "custom";
      state.settings.customBubbleCss = $("customBubbleCss").value;
      await persist();
      applyTheme();
      toast("气泡 CSS 已保存，去消息里看看效果吧");
    });
  }

  function openInteractionSheet() {
    openSheet("字卡与互动", `
      <div class="form-stack">
        <div class="mine-sheet-box">
          <label class="setting-row"><span>字卡心情小标记</span><input class="setting-switch" id="moodBadgesToggle" type="checkbox"></label>
          <label class="setting-row"><span>梦角学语</span><input class="setting-switch" id="dreamLearnToggle" type="checkbox"></label>
          <div class="setting-row"><span>学语触发概率</span><span class="mine-chance-unit"><input class="chance-input" id="dreamLearnChanceInput" type="number" min="0" max="100" step="1" inputmode="numeric" aria-label="学语触发概率百分比">%</span></div>
          <label class="setting-row"><span>关键词表情雨</span><input class="setting-switch" id="emojiRainToggle" type="checkbox"></label>
          <div class="setting-row"><span>表情雨规则</span><button class="text-button" id="editEmojiRainBtn" type="button">自定义规则 ›</button></div>
        </div>
        <p class="fine-print">梦角学语开启后，ta会把你说过的话捡进「学语」字卡。</p>
      </div>`);
    applyTheme();
    const syncChanceState = () => {
      $("dreamLearnChanceInput").disabled = !state.settings.dreamLearn;
    };
    syncChanceState();
    $("moodBadgesToggle").addEventListener("change", async event => {
      state.settings.moodBadges = event.target.checked;
      await persist();
      renderMessages();
    });
    $("emojiRainToggle").addEventListener("change", async event => {
      state.settings.emojiRain = event.target.checked;
      await persist();
      toast(state.settings.emojiRain ? "关键词表情雨已开启" : "关键词表情雨已关闭");
    });
    $("editEmojiRainBtn").addEventListener("click", openEmojiRainEditor);
    $("dreamLearnToggle").addEventListener("change", async event => {
      state.settings.dreamLearn = event.target.checked;
      await persist();
      syncChanceState();
      renderMine();
      toast(state.settings.dreamLearn ? "梦角学语已开启，ta会把你说过的话捡进「学语」字卡" : "梦角学语已关闭");
    });
    $("dreamLearnChanceInput").addEventListener("change", async event => {
      const raw = Number(event.target.value);
      const chance = Number.isFinite(raw) ? Math.max(0, Math.min(100, Math.round(raw))) : 15;
      event.target.value = chance;
      state.settings.dreamLearnChance = chance;
      await persist();
      renderMine();
      toast(chance > 0 ? `学语触发概率已设为 ${chance}%` : "概率为 0%，ta暂时不会学新话了");
    });
  }

  function openStorageSheet() {
    openSheet("存储详情", `
      <div class="form-stack">
        <div class="data-stats" id="dataStats">${dataStatsMarkup()}</div>
        <p class="storage-line" id="storageUsage">正在估算本地占用…</p>
        <button class="persist-button" id="storagePersistBtn" type="button">请求浏览器持久保留本地数据</button>
        <p class="fine-print">持久保留由浏览器决定，不等于备份。自动快照只能救操作失误，完整备份文件才能陪你换设备。</p>
      </div>`);
    $("storagePersistBtn").addEventListener("click", requestPersistentStorage);
    updateStorageInfo();
  }

  function renderNotificationDots() {
    const conversationIds = new Set(activeConversations().map(conversation => conversation.id));
    const momentIds = new Set(activeMoments().map(moment => moment.id));
    const counts = {
      chats: state.settings.unreadConversationIds.filter(id => conversationIds.has(id)).length,
      moments: state.settings.unreadMomentIds.filter(id => momentIds.has(id)).length,
      letters: activeLetters().filter(letter => !letter.read).length
    };
    document.querySelectorAll("[data-notification]").forEach(dot => {
      const count = counts[dot.dataset.notification] || 0;
      dot.hidden = !count;
      dot.setAttribute("aria-label", `${count} 条未读动静`);
    });
  }

  function markConversationUnread(conversationId) {
    if (activeConversationId === conversationId && !els.conversationView.hidden) return;
    if (!state.settings.unreadConversationIds.includes(conversationId)) state.settings.unreadConversationIds.push(conversationId);
    renderNotificationDots();
  }

  function markConversationRead(conversationId) {
    const before = state.settings.unreadConversationIds.length;
    state.settings.unreadConversationIds = state.settings.unreadConversationIds.filter(id => id !== conversationId);
    if (state.settings.unreadConversationIds.length !== before) persist().catch(error => console.warn("未读状态保存失败", error));
    renderNotificationDots();
  }

  function markMomentUnread(momentId) {
    if (currentView === "moments" && els.conversationView.hidden) return;
    if (!state.settings.unreadMomentIds.includes(momentId)) state.settings.unreadMomentIds.push(momentId);
    renderNotificationDots();
  }

  function clearMomentUnread() {
    if (!state.settings.unreadMomentIds.length) return;
    state.settings.unreadMomentIds = [];
    persist().catch(error => console.warn("朋友圈未读状态保存失败", error));
    renderNotificationDots();
  }

  function renderAll() {
    renderHome();
    renderConversationList();
    renderCharacters();
    renderCards();
    renderMoments();
    renderLetters();
    renderLedger();
    renderMine();
    if (activeConversationId && !els.conversationView.hidden) renderConversation();
    if (letterReaderId && !els.letterReaderView.hidden) renderLetterReader();
    renderNotificationDots();
  }

  async function persist() {
    await ZikaDB.saveState(state);
  }

  function chooseAvatar(callback) {
    avatarCallback = callback;
    els.avatarInput.value = "";
    els.avatarInput.click();
  }

  function moveToTrash(kind, target, label) {
    const deletedAt = Date.now();
    target.deletedAt = deletedAt;
    state.trash.push({
      id: uid("trash"),
      kind,
      targetId: target.id,
      label,
      deletedAt
    });
  }

  function openCharacterForm(characterId = null) {
    const existing = characterId ? characterById(characterId) : null;
    const character = existing || {
      name: "",
      avatarId: "",
      status: "",
      usePublicCards: true,
      anniversaryDate: "",
      anniversaryType: "partner",
      videoLocations: [],
      videoOutfits: [],
      color: avatarColors[state.characters.length % avatarColors.length]
    };
    openSheet(existing ? "编辑角色" : "新建角色", `
      <form class="form-stack" id="characterForm">
        <div class="avatar-editor">
          <span id="characterAvatarPreview"></span>
          <div class="avatar-editor-copy">
            <div class="inline-buttons">
              <button class="small-button" id="pickCharacterAvatarBtn" type="button">更换头像</button>
              <button class="text-button muted" id="removeCharacterAvatarBtn" type="button">移除</button>
            </div>
            <p>自动居中裁成方形，图片会跟着完整备份一起走。</p>
          </div>
        </div>
        <input type="hidden" id="characterAvatarId" value="${esc(character.avatarId)}">
        <label class="field"><span>名字</span><input id="characterName" maxlength="20" required value="${esc(character.name)}" placeholder="ta叫什么名字"></label>
        <p class="data-note">名字下方的状态会从预设池自动随机切换，不需要手动选择。</p>
        <label class="toggle-field"><input id="characterUsePublicCards" type="checkbox" ${character.usePublicCards === false ? "" : "checked"}><span><strong>使用公用字卡</strong><small>关闭后，这个角色只使用自己的专属字卡；公用词典、emoji、颜文字、表情包和图片不受影响。</small></span></label>
        <div class="field-grid">
          <label class="field"><span>纪念日（选填）</span><input id="characterAnniversaryDate" type="date" value="${esc(character.anniversaryDate || "")}"></label>
          <label class="field"><span>关系文案</span><select id="characterAnniversaryType"><option value="partner" ${character.anniversaryType === "friend" ? "" : "selected"}>我们已经在一起…天</option><option value="friend" ${character.anniversaryType === "friend" ? "selected" : ""}>我们已经成为朋友…天</option></select></label>
        </div>
        <p class="data-note">填写日期后显示在角色卡片上，开始当天记为第 1 天；留空则不显示。</p>
        <label class="field"><span>视频地点预设（选填）</span><textarea id="characterVideoLocations" maxlength="1200" placeholder="一行一个，例如：&#10;图书馆靠窗的位置&#10;家里的沙发">${esc((character.videoLocations || []).join("\n"))}</textarea><small>每次视频通话开始时随机挑选一个，并在这通电话里固定。</small></label>
        <label class="field"><span>视频穿着预设（选填）</span><textarea id="characterVideoOutfits" maxlength="1200" placeholder="一行一个，例如：&#10;宽松的白衬衫&#10;深色家居服">${esc((character.videoOutfits || []).join("\n"))}</textarea><small>表情会从「情绪／意图」预设中抽取，每隔 20～40 秒更换。</small></label>
        <label class="field"><span>默认头像颜色</span><input id="characterColor" type="color" value="${esc(safeColor(character.color, colorFor(character.name)))}"><small>有头像时显示图片，没有头像时用这个颜色托底。</small></label>
        <div class="form-actions ${existing ? "three" : ""}">
          ${existing ? '<button class="small-button danger" id="deleteCharacterFromFormBtn" type="button">删除</button>' : ""}
          <button class="small-button" id="cancelCharacterBtn" type="button">取消</button>
          <button class="small-button primary" id="saveCharacterBtn" type="submit">保存角色</button>
        </div>
      </form>`);

    const preview = () => {
      const current = {
        name: $("characterName").value || "角色",
        avatarId: $("characterAvatarId").value,
        color: $("characterColor").value
      };
      $("characterAvatarPreview").innerHTML = avatarMarkup(current, "large");
      hydrateImages($("characterAvatarPreview"));
    };
    preview();
    $("characterName").addEventListener("input", preview);
    $("characterColor").addEventListener("input", preview);
    $("pickCharacterAvatarBtn").addEventListener("click", () => {
      chooseAvatar(id => {
        $("characterAvatarId").value = id;
        modalTempAssets.add(id);
        preview();
      });
    });
    $("removeCharacterAvatarBtn").addEventListener("click", () => {
      $("characterAvatarId").value = "";
      preview();
    });
    $("cancelCharacterBtn").addEventListener("click", closeSheet);
    if (existing) {
      $("deleteCharacterFromFormBtn").addEventListener("click", async () => {
        await closeSheet();
        await deleteCharacter(existing.id);
      });
    }
    $("characterForm").addEventListener("submit", async event => {
      event.preventDefault();
      const name = clampText($("characterName").value, 20);
      if (!name) {
        toast("先给角色一个名字");
        return;
      }
      const duplicate = activeCharacters().some(item => item.id !== existing?.id && item.name.toLocaleLowerCase() === name.toLocaleLowerCase());
      if (duplicate) {
        toast("已经有同名角色了，群聊@会分不清楚");
        return;
      }
      $("saveCharacterBtn").disabled = true;
      const avatarId = $("characterAvatarId").value;
      const anniversaryDate = $("characterAnniversaryDate").value;
      const anniversaryType = $("characterAnniversaryType").value === "friend" ? "friend" : "partner";
      const videoLocations = ZikaUtils.parsePlainCardLines($("characterVideoLocations").value, 80);
      const videoOutfits = ZikaUtils.parsePlainCardLines($("characterVideoOutfits").value, 80);
      const now = Date.now();
      if (existing) {
        Object.assign(existing, {
          name,
          avatarId,
          usePublicCards: $("characterUsePublicCards").checked,
          anniversaryDate,
          anniversaryType,
          videoLocations,
          videoOutfits,
          color: $("characterColor").value,
          updatedAt: now
        });
        for (const message of state.messages) {
          if (message.senderId === existing.id) message.senderName = name;
        }
      } else {
        state.characters.push({
          id: uid("character"),
          name,
          avatarId,
          usePublicCards: $("characterUsePublicCards").checked,
          anniversaryDate,
          anniversaryType,
          videoLocations,
          videoOutfits,
          color: $("characterColor").value,
          createdAt: now,
          updatedAt: now,
          deletedAt: null
        });
      }
      modalTempAssets.delete(avatarId);
      await persist();
      await closeSheet();
      renderAll();
      toast(existing ? "角色已经更新" : `${name} 住进小手机了`);
    });
  }

  function openProfileForm() {
    const me = {
      name: state.settings.meName || "我",
      avatarId: state.settings.meAvatarId || "",
      color: "#c695ad"
    };
    openSheet("我的资料", `
      <form class="form-stack" id="profileForm">
        <div class="avatar-editor">
          <span id="profileAvatarPreview"></span>
          <div class="avatar-editor-copy">
            <div class="inline-buttons">
              <button class="small-button" id="pickProfileAvatarBtn" type="button">更换头像</button>
              <button class="text-button muted" id="removeProfileAvatarBtn" type="button">移除</button>
            </div>
            <p>这个头像会出现在你发出的每一条消息旁边。</p>
          </div>
        </div>
        <input type="hidden" id="profileAvatarId" value="${esc(me.avatarId)}">
        <label class="field"><span>我的称呼</span><input id="profileNameInput" maxlength="20" required value="${esc(me.name)}"></label>
        <div class="form-actions">
          <button class="small-button" id="cancelProfileBtn" type="button">取消</button>
          <button class="small-button primary" id="saveProfileBtn" type="submit">保存资料</button>
        </div>
      </form>`);
    const preview = () => {
      $("profileAvatarPreview").innerHTML = avatarMarkup({
        name: $("profileNameInput").value || "我",
        avatarId: $("profileAvatarId").value,
        color: me.color
      }, "large");
      hydrateImages($("profileAvatarPreview"));
    };
    preview();
    $("profileNameInput").addEventListener("input", preview);
    $("pickProfileAvatarBtn").addEventListener("click", () => {
      chooseAvatar(id => {
        $("profileAvatarId").value = id;
        modalTempAssets.add(id);
        preview();
      });
    });
    $("removeProfileAvatarBtn").addEventListener("click", () => {
      $("profileAvatarId").value = "";
      preview();
    });
    $("cancelProfileBtn").addEventListener("click", closeSheet);
    $("profileForm").addEventListener("submit", async event => {
      event.preventDefault();
      const name = clampText($("profileNameInput").value, 20);
      if (!name) {
        toast("称呼不能空着");
        return;
      }
      $("saveProfileBtn").disabled = true;
      state.settings.meName = name;
      state.settings.meAvatarId = $("profileAvatarId").value;
      modalTempAssets.delete(state.settings.meAvatarId);
      await persist();
      await closeSheet();
      renderAll();
      toast("你的资料已经更新");
    });
  }

  function openGroupForm(conversationId = null) {
    const existing = conversationId ? conversationById(conversationId) : null;
    const characters = activeCharacters();
    if (characters.length < 2) {
      toast("至少要有两名角色，才能建群聊");
      return;
    }
    const selected = new Set(existing?.participantIds || []);
    openSheet(existing ? "编辑群聊" : "新建群聊", `
      <form class="form-stack" id="groupForm">
        <label class="field"><span>群聊名字</span><input id="groupTitle" maxlength="30" value="${esc(existing?.title || "")}" placeholder="不填就用成员名字"></label>
        <div class="field"><span>选择至少两名成员</span><div class="character-picker">${characters.map(character => `<label class="character-option"><input type="checkbox" name="members" value="${esc(character.id)}" ${selected.has(character.id) ? "checked" : ""}><span>${avatarMarkup(character, "tiny")}<span class="item-title">${esc(character.name)}</span></span></label>`).join("")}</div></div>
        <div class="form-actions">
          <button class="small-button" id="cancelGroupBtn" type="button">取消</button>
          <button class="small-button primary" id="saveGroupBtn" type="submit">${existing ? "保存群聊" : "建好并进入"}</button>
        </div>
      </form>`);
    hydrateImages($("groupForm"));
    $("cancelGroupBtn").addEventListener("click", closeSheet);
    $("groupForm").addEventListener("submit", async event => {
      event.preventDefault();
      const members = [...$("groupForm").querySelectorAll('input[name="members"]:checked')].map(input => input.value);
      if (members.length < 2) {
        toast("再选一名成员，至少两名才能成群");
        return;
      }
      const fallbackTitle = members.slice(0, 3).map(id => characterById(id)?.name).filter(Boolean).join("、") + (members.length > 3 ? "…" : "");
      const title = clampText($("groupTitle").value, 30) || fallbackTitle;
      const now = Date.now();
      let conversation = existing;
      if (conversation) {
        conversation.title = title;
        conversation.participantIds = members;
        conversation.updatedAt = now;
      } else {
        conversation = {
          id: uid("conversation"),
          type: "group",
          title,
          participantIds: members,
          createdAt: now,
          updatedAt: now,
          deletedAt: null
        };
        state.conversations.push(conversation);
      }
      await persist();
      await closeSheet();
      renderAll();
      openConversation(conversation.id);
    });
  }

  function cardOwnerOptions(selected, kind = libraryKind) {
    const noun = ({ card: "字卡", dictionary: "词条", emoji: "emoji", kaomoji: "颜文字", sticker: "表情包", image: "图片" })[kind] || "字卡";
    return `<option value="shared">公用${noun}</option>` + activeCharacters().map(character => `<option value="${esc(character.id)}">${esc(character.name)}专属</option>`).join("") + `<option value="__selected__" hidden selected></option>`;
  }

  function openImageCardForm(cardId = null, target = null) {
    const existing = cardId ? state.cards.find(item => item.id === cardId && !item.deletedAt) : null;
    const kind = existing?.kind || libraryKind;
    const noun = kind === "sticker" ? "表情包" : "图片";
    const fixed = Boolean(target);
    const selectedOwner = existing?.characterId || target?.owner || "shared";
    const selectedGroup = existing?.group || target?.group || "默认";
    const fixedOwner = fixed && target.owner !== "shared" ? characterById(target.owner) : null;
    const targetName = fixed ? `${target.owner === "shared" ? `公用${noun}` : `${fixedOwner?.name || "未知角色"}专属`} · ${target.group}` : "";
    pendingLibraryImages = [];
    openSheet(existing ? `编辑${noun}` : fixed ? `批量添加${noun}` : `添加${noun}`, `
      <form class="form-stack" id="imageCardForm">
        ${fixed ? `<p class="import-summary"><strong>${esc(targetName)}</strong><br>选中的图片会一起放进这个分组。</p>` : `
          <label class="field"><span>归属</span><select id="imageCardOwner">${cardOwnerOptions(selectedOwner, kind)}</select></label>
          <label class="field"><span>分组</span><input id="imageCardGroup" maxlength="20" value="${esc(selectedGroup)}" placeholder="默认"></label>`}
        <label class="field"><span>备注名（可空）</span><input id="imageCardName" maxlength="80" value="${esc(existing?.text || "")}" placeholder="单张时显示这个名字，多张默认用文件名"></label>
        <button class="small-button" id="imageCardPickBtn" type="button">选择${noun}</button>
        <p class="data-note" id="imageCardFileNote">${existing ? "当前已有一张，重新选择可以替换；不选则保留原图。" : "可以一次选多张，最多 30 张；支持 PNG、JPG、WebP 和 GIF 动图。"}</p>
        <div class="form-actions">
          <button class="small-button" id="cancelImageCardBtn" type="button">取消</button>
          <button class="small-button primary" id="saveImageCardBtn" type="submit">保存到仓库</button>
        </div>
      </form>`);
    const owner = $("imageCardOwner");
    if (owner) {
      owner.querySelector('option[value="__selected__"]').remove();
      owner.value = selectedOwner;
    }
    $("imageCardPickBtn").addEventListener("click", () => {
      els.libraryImageInput.value = "";
      els.libraryImageInput.click();
    });
    $("cancelImageCardBtn").addEventListener("click", closeSheet);
    $("imageCardForm").addEventListener("submit", async event => {
      event.preventDefault();
      const characterId = fixed ? (target.owner === "shared" ? null : target.owner) : owner.value === "shared" ? null : owner.value;
      const group = fixed ? target.group : clampText($("imageCardGroup").value, 20) || "默认";
      const customName = clampText($("imageCardName").value, 80);
      if (characterId && !activeCharacters().some(item => item.id === characterId)) {
        toast("这个角色已经不在当前名册里了");
        return;
      }
      if (!existing && !pendingLibraryImages.length) {
        toast(`先选择至少一张${noun}`);
        return;
      }
      $("saveImageCardBtn").disabled = true;
      const now = Date.now();
      try {
        if (existing) {
          let assetId = existing.assetId;
          if (pendingLibraryImages.length) {
            assetId = await saveImage(pendingLibraryImages[0], kind);
            modalTempAssets.add(assetId);
          }
          Object.assign(existing, { text: customName || existing.text, characterId, group, assetId, updatedAt: now });
        } else {
          for (const file of pendingLibraryImages) {
            const assetId = await saveImage(file, kind);
            modalTempAssets.add(assetId);
            const fallbackName = String(file.name || noun).replace(/\.[^.]+$/, "").slice(0, 80);
            state.cards.push({
              id: uid(kind),
              kind,
              text: customName && pendingLibraryImages.length === 1 ? customName : fallbackName,
              characterId,
              group,
              assetId,
              enabled: true,
              createdAt: now,
              updatedAt: now,
              deletedAt: null
            });
          }
        }
        await persist();
        await closeSheet();
        renderAll();
        toast(existing ? `${noun}已更新` : `已把 ${pendingLibraryImages.length} 张${noun}收进仓库`);
      } catch (error) {
        $("saveImageCardBtn").disabled = false;
        toast(`保存失败：${error.message}`, 3600);
      }
    });
  }

  function openKnowledgeCardForm(cardId = null) {
    const existing = cardId ? state.cards.find(item => item.id === cardId && item.kind === "knowledge" && !item.deletedAt) : null;
    const card = existing || { title: "", text: "", source: "" };
    openSheet(existing ? "编辑知识字卡" : "新建知识字卡", `
      <form class="form-stack" id="knowledgeCardForm">
        <label class="field"><span>知识标题</span><input id="knowledgeCardTitle" maxlength="80" required value="${esc(card.title)}" placeholder="例如：英语不规则动词"></label>
        <label class="field"><span>出自何处（选填）</span><input id="knowledgeCardSource" maxlength="120" value="${esc(card.source || "")}" placeholder="例如：《魔法史》第三章"></label>
        <label class="field"><span>知识正文</span><textarea id="knowledgeCardText" maxlength="4000" required placeholder="写下想复习的概念、笔记或题目">${esc(card.text)}</textarea></label>
        <p class="data-note">推送时只显示复习提示语和标题小卡片，点开后才看完整正文。知识库由所有私聊角色共用，不进入普通字卡、词典或群聊回复池。</p>
        <div class="form-actions"><button class="small-button" id="cancelKnowledgeCardBtn" type="button">取消</button><button class="small-button primary" id="saveKnowledgeCardBtn" type="submit">保存知识字卡</button></div>
      </form>`);
    $("cancelKnowledgeCardBtn").addEventListener("click", closeSheet);
    $("knowledgeCardForm").addEventListener("submit", async event => {
      event.preventDefault();
      const title = clampText($("knowledgeCardTitle").value, 80);
      const source = clampText($("knowledgeCardSource").value, 120);
      const text = clampText($("knowledgeCardText").value, 4000);
      if (!title || !text) {
        toast("知识标题和正文都要写上");
        return;
      }
      const duplicate = activeCards("knowledge").some(item => item.id !== existing?.id && item.title === title && item.text === text);
      if (duplicate) {
        toast("这张知识字卡已经存在了");
        return;
      }
      $("saveKnowledgeCardBtn").disabled = true;
      const now = Date.now();
      if (existing) Object.assign(existing, { title, source, text, updatedAt: now });
      else state.cards.push({ id: uid("knowledge"), kind: "knowledge", title, source, text, characterId: null, group: "知识", enabled: true, createdAt: now, updatedAt: now, deletedAt: null });
      await persist();
      await closeSheet();
      renderAll();
      toast(existing ? "知识字卡已更新" : "知识字卡已收进知识库");
    });
  }

  function openCardForm(cardId = null, draft = null) {
    const existing = cardId ? state.cards.find(item => item.id === cardId && !item.deletedAt) : null;
    const requestedKind = existing?.kind || draft?.kind || libraryKind;
    if (requestedKind === "knowledge") {
      openKnowledgeCardForm(cardId);
      return;
    }
    if (isImageLibrary(requestedKind)) {
      openImageCardForm(cardId);
      return;
    }
    const kind = requestedKind;
    const noun = kind === "dictionary" ? "词条" : kind === "emoji" ? "emoji" : kind === "kaomoji" ? "颜文字" : "字卡";
    const maxLength = kind === "dictionary" ? 60 : kind === "emoji" ? 24 : kind === "kaomoji" ? 80 : 4000;
    const card = existing || draft || { text: "", characterId: null, group: "默认", kind };
    const selectedOwner = card.characterId || "shared";
    openSheet(existing ? `编辑${noun}` : `新建${noun}`, `
      <form class="form-stack" id="cardForm">
        <label class="field"><span>归属</span><select id="cardOwner">${cardOwnerOptions(selectedOwner, kind)}</select><small>公用${noun}会进入所有角色的回复池，专属${noun}只给当前角色。</small></label>
        <label class="field"><span>分组</span><input id="cardGroup" maxlength="20" value="${esc(card.group || "默认")}" placeholder="默认"></label>
        <label class="field"><span>${noun}内容</span><textarea id="cardText" maxlength="${maxLength}" required placeholder="${kind === "dictionary" ? "一个词语或短句" : kind === "emoji" ? "一个或几个 emoji，例如 🥺🥺" : kind === "kaomoji" ? "一条颜文字，例如 (⸝⸝ᵕᴗᵕ⸝⸝)" : "一句ta会说的话"}">${esc(card.text)}</textarea></label>
        ${kind === "card" ? `
          <label class="field"><span>译文（可选）</span><textarea id="cardTranslation" maxlength="4000" rows="2" placeholder="例如：我爱你">${esc(card.translation || "")}</textarea><small>角色发送这张字卡时，译文会作为第二行小字跟在原文下面。</small></label>
          <label class="field"><span>原文语言（可选）</span><input id="cardTranslationLanguage" maxlength="20" value="${esc(card.translationLanguage || "")}" placeholder="例如：英语、日语"><small>填写后会显示为「（英语）我爱你」；留空则只显示译文。</small></label>` : ""}
        <div class="form-actions">
          <button class="small-button" id="cancelCardBtn" type="button">取消</button>
          <button class="small-button primary" id="saveCardBtn" type="submit">保存${noun}</button>
        </div>
      </form>`);
    const owner = $("cardOwner");
    owner.querySelector('option[value="__selected__"]').remove();
    owner.value = selectedOwner;
    $("cancelCardBtn").addEventListener("click", closeSheet);
    $("cardForm").addEventListener("submit", async event => {
      event.preventDefault();
      const text = clampText($("cardText").value, maxLength);
      const characterId = owner.value === "shared" ? null : owner.value;
      const group = clampText($("cardGroup").value, 20) || "默认";
      const translation = kind === "card" ? clampText($("cardTranslation").value, 4000) : "";
      const translationLanguage = kind === "card" ? clampText($("cardTranslationLanguage").value, 20) : "";
      if (!text) {
        toast(`${noun}内容不能空着`);
        return;
      }
      if (kind === "emoji" && !ZikaUtils.isEmojiText(text)) {
        toast("这里只收 emoji，可以一个或几个组合，不要写普通文字");
        return;
      }
      if (characterId && !activeCharacters().some(item => item.id === characterId)) {
        toast("这个角色已经不在当前名册里了");
        return;
      }
      const duplicate = activeCards(kind).some(item => item.id !== existing?.id && item.characterId === characterId && item.group === group && item.text === text);
      if (duplicate) {
        toast(`同一归属和分组里已经有这条${noun}了`);
        return;
      }
      $("saveCardBtn").disabled = true;
      const now = Date.now();
      if (existing) Object.assign(existing, { text, characterId, group, kind, translation, translationLanguage, updatedAt: now });
      else state.cards.push({ id: uid(kind === "dictionary" ? "dictionary" : "card"), kind, text, characterId, group, translation, translationLanguage, createdAt: now, updatedAt: now, deletedAt: null });
      await persist();
      await closeSheet();
      renderAll();
      toast(existing ? `${noun}已更新` : `${noun}已收进仓库`);
    });
  }

  function openBatchCards(target = null) {
    if (isImageLibrary()) {
      openImageCardForm(null, target);
      return;
    }
    const kind = libraryKind;
    const noun = kind === "dictionary" ? "词条" : kind === "emoji" ? "emoji" : kind === "kaomoji" ? "颜文字" : "字卡";
    const maxLength = kind === "dictionary" ? 60 : kind === "emoji" ? 24 : kind === "kaomoji" ? 80 : 4000;
    const fixed = Boolean(target);
    const fixedOwner = fixed && target.owner !== "shared" ? characterById(target.owner) : null;
    const targetName = fixed ? `${fixed ? (target.owner === "shared" ? `公用${noun}` : `${fixedOwner?.name || "未知角色"}专属`) : ""} · ${target.group}` : "";
    if (!fixed && !activeCharacters().length) {
      toast(`可以先导入公用${noun}，角色以后再补`);
    }
    openSheet(fixed ? `批量添加到「${target.group}」` : `批量导入${noun}`, `
      <form class="form-stack" id="batchCardsForm">
        ${fixed ? `<p class="import-summary"><strong>${esc(targetName)}</strong><br>一行一句，保存后直接进入这个分组，不用再写【分组】。</p>` : `
          <label class="field"><span>放进哪里</span><select id="batchCardOwner">${cardOwnerOptions("shared")}</select></label>
          <label class="field"><span>未标分组时的默认分组</span><input id="batchCardGroup" maxlength="20" value="默认"></label>`}
        <label class="field"><span>${fixed ? `一行一条${noun}` : `一行一张${noun}，【】里写分组`}</span><textarea id="batchCardText" placeholder="${fixed ? `第一条${noun}&#10;第二条${noun}&#10;第三条${noun}` : "【早安】&#10;第一句&#10;第二句&#10;【晚安】这一句会直接进晚安组&#10;【闲聊】&#10;后面的句子进闲聊组"}"></textarea><small>${fixed ? `空行和重复内容会自动跳过，每条最多 ${maxLength} 字，一次最多 2000 条。` : `【分组】单独一行会管到下一个分组标题，也可以写成【分组】${noun}。没有标注的句子使用上面的默认分组；同归属同分组会查重，一次最多 2000 张。`}</small></label>
        <button class="small-button" id="pickTextFileBtn" type="button">从 TXT 文件读入</button>
        <div class="form-actions">
          <button class="small-button" id="cancelBatchBtn" type="button">取消</button>
          <button class="small-button primary" id="saveBatchBtn" type="submit">${fixed ? "添加到这个分组" : "开始导入"}</button>
        </div>
      </form>`);
    const owner = $("batchCardOwner");
    if (owner) {
      owner.querySelector('option[value="__selected__"]').remove();
      owner.value = "shared";
    }
    $("cancelBatchBtn").addEventListener("click", closeSheet);
    $("pickTextFileBtn").addEventListener("click", () => {
      els.textImportInput.value = "";
      els.textImportInput.click();
    });
    $("batchCardsForm").addEventListener("submit", async event => {
      event.preventDefault();
      const input = $("batchCardText").value;
      const fallbackGroup = fixed ? target.group : clampText($("batchCardGroup").value, 20) || "默认";
      let entries = fixed
        ? ZikaUtils.parsePlainCardLines(input, maxLength).map(text => ({ group: fallbackGroup, text }))
        : ZikaUtils.parseCardLines(input, fallbackGroup).map(entry => ({ ...entry, text: entry.text.slice(0, maxLength) }));
      if (kind === "emoji") entries = entries.filter(entry => ZikaUtils.isEmojiText(entry.text));
      if (!entries.length) {
        toast(fixed ? "先写至少一条内容" : `没有读到${noun}内容，分组标题后面也要写上句子`);
        return;
      }
      if (entries.length > 2000) {
        toast("一次最多导入 2000 张，分两批吧");
        return;
      }
      const characterId = fixed ? (target.owner === "shared" ? null : target.owner) : owner.value === "shared" ? null : owner.value;
      if (characterId && !activeCharacters().some(item => item.id === characterId)) {
        toast("这个角色已经不在当前名册里了");
        return;
      }
      const existingKeys = new Set(activeCards(kind).map(card => `${card.characterId || "shared"}\n${card.group}\n${card.text}`));
      const seen = new Set();
      const now = Date.now();
      let added = 0;
      let skipped = 0;
      for (const entry of entries) {
        const key = `${characterId || "shared"}\n${entry.group}\n${entry.text}`;
        if (existingKeys.has(key) || seen.has(key)) {
          skipped++;
          continue;
        }
        seen.add(key);
        state.cards.push({ id: uid(kind === "dictionary" ? "dictionary" : "card"), kind, text: entry.text, characterId, group: entry.group, createdAt: now, updatedAt: now, deletedAt: null });
        added++;
      }
      if (!added) {
        toast("这些内容已经在当前归属和分组里了");
        return;
      }
      $("saveBatchBtn").disabled = true;
      await persist();
      await closeSheet();
      renderAll();
      toast(`添加完成：新增 ${added} 张，跳过 ${skipped} 张`, 3200);
    });
  }

  function openPresetLibrary() {
    const section = (key, title, copy) => `<section class="preset-section"><div><h3>${title}</h3><p>${copy}</p></div><div class="preset-list">${state.settings[key].map((preset, index) => `<span class="preset-chip">${esc(preset)}<button type="button" data-preset-kind="${key}" data-preset-index="${index}" aria-label="删除预设${esc(preset)}">×</button></span>`).join("") || '<span class="list-caption">还没有预设</span>'}</div><form class="preset-add" id="${key}Form"><input id="${key}Input" maxlength="60" placeholder="写一条新预设" required><button class="small-button primary" type="submit">添加</button></form></section>`;
    openSheet("小注、状态与推送预设", `<div class="form-stack">${section("notePresets", "情绪／意图", "角色发言时按概率随机抽一条，跟在这条发言下面。")}${section("statusPresets", "角色状态", "每个角色各自随机抽取并定期更换；删掉当前项后，下次会自动换一条。")}${section("readPresets", "已读不回字卡", "抽中已读不回时，对方会从这里随机显示一条；历史回执不受修改影响。")}${section("knowledgePresets", "知识复习提示语", "角色推送知识字卡时随机附上一句，例如「想让你复习这个」。")}</div>`);
    const bindAdd = (key, label) => {
      $(`${key}Form`).addEventListener("submit", async event => {
        event.preventDefault();
        const value = clampText($(`${key}Input`).value, 60);
        if (!value) return;
        if (state.settings[key].some(preset => preset.toLocaleLowerCase() === value.toLocaleLowerCase())) {
          toast(`这条${label}预设已经存在了`);
          return;
        }
        if (state.settings[key].length >= 40) {
          toast("每类最多保留 40 条预设，先删掉不常用的吧");
          return;
        }
        state.settings[key].push(value);
        await persist();
        openPresetLibrary();
        toast(`已添加${label}预设`);
      });
    };
    bindAdd("notePresets", "小注");
    bindAdd("statusPresets", "状态");
    bindAdd("readPresets", "已读不回");
    bindAdd("knowledgePresets", "复习提示语");
    els.sheetBody.querySelectorAll("[data-preset-kind]").forEach(button => {
      button.addEventListener("click", async () => {
        const key = button.dataset.presetKind;
        const index = Number(button.dataset.presetIndex);
        if (!["notePresets", "statusPresets", "readPresets", "knowledgePresets"].includes(key) || !state.settings[key][index]) return;
        state.settings[key].splice(index, 1);
        await persist();
        openPresetLibrary();
        toast("预设已删除，历史消息不受影响");
      });
    });
  }

  function openSoundSettings() {
    const rows = [
      ["in", "私聊收消息"],
      ["out", "私聊发消息"],
      ["groupIn", "群聊收消息"],
      ["groupOut", "群聊发消息"],
      ["ring", "通话铃声"]
    ];
    const sounds = state.settings.sfx;
    openSheet("消息与来电音效", `<div class="form-stack"><p class="data-note">点一下音效名称就会试听并保存。全部使用本地合成声音，不上传音频，也不需要联网。</p><label class="field"><span>音量 <output id="sfxVolumeValue">${sounds.volume}%</output></span><input id="sfxVolume" type="range" min="0" max="100" step="5" value="${sounds.volume}"></label>${rows.map(([key, label]) => {
      const options = key === "ring" ? ZikaSFX.ringSounds : ZikaSFX.messageSounds;
      return `<section class="preset-section"><h3>${label}</h3><div class="preset-list sound-options">${options.map(id => `<button class="sound-option ${sounds[key] === id ? "is-active" : ""}" type="button" data-sfx-key="${key}" data-sfx-id="${id}">${esc(ZikaSFX.labels[id])}</button>`).join("")}</div></section>`;
    }).join("")}</div>`);
    $("sfxVolume").addEventListener("input", event => {
      $("sfxVolumeValue").textContent = `${event.target.value}%`;
    });
    $("sfxVolume").addEventListener("change", async event => {
      state.settings.sfx.volume = Number(event.target.value);
      await persist();
    });
    els.sheetBody.querySelectorAll("[data-sfx-key]").forEach(button => {
      button.addEventListener("click", async () => {
        const key = button.dataset.sfxKey;
        const id = button.dataset.sfxId;
        state.settings.sfx[key] = id;
        if (key === "ring") ZikaSFX.stopRing();
        else playSound(key);
        if (key === "ring") ZikaSFX.play(id, state.settings.sfx.volume);
        await persist();
        els.sheetBody.querySelectorAll(`[data-sfx-key="${key}"]`).forEach(option => option.classList.toggle("is-active", option.dataset.sfxId === id));
      });
    });
  }

  function openRenameGroup(encodedKey) {
    const [owner, oldName] = JSON.parse(encodedKey);
    const cards = state.cards.filter(card => (card.kind || "card") === libraryKind && cardOwnerKey(card) === owner && (card.group || "默认") === oldName);
    if (!cards.length) {
      toast("这个分组已经不在了");
      return;
    }
    const ownerName = owner === "shared" ? `公用${libraryNoun()}` : `${characterById(owner)?.name || "未知角色"}专属`;
    openSheet("重命名分组", `<form class="form-stack" id="renameGroupForm"><p class="import-summary"><strong>${esc(ownerName)} · ${esc(oldName)}</strong><br>共 ${cards.filter(card => !card.deletedAt).length} 张${libraryNoun()}，只改分组名，不改内容。</p><label class="field"><span>新的分组名</span><input id="renameGroupName" maxlength="20" value="${esc(oldName)}" required></label><p class="data-note" id="renameGroupHint">如果新名字已经存在，两组会合并。</p><div class="form-actions"><button class="small-button" id="cancelRenameGroupBtn" type="button">取消</button><button class="small-button primary" type="submit">保存分组名</button></div></form>`);
    $("cancelRenameGroupBtn").addEventListener("click", closeSheet);
    $("renameGroupForm").addEventListener("submit", async event => {
      event.preventDefault();
      const newName = clampText($("renameGroupName").value, 20);
      if (!newName) return;
      if (newName === oldName) {
        await closeSheet();
        return;
      }
      const now = Date.now();
      for (const card of cards) {
        card.group = newName;
        card.updatedAt = now;
      }
      const prefs = cardCollapsePrefs();
      const oldKey = cardGroupKey(owner, oldName);
      const newKey = cardGroupKey(owner, newName);
      const index = prefs.groups.indexOf(oldKey);
      if (index >= 0) prefs.groups.splice(index, 1, newKey);
      if (compactOpenGroups.delete(oldKey)) compactOpenGroups.add(newKey);
      await persist();
      await closeSheet();
      renderAll();
      toast(`已把「${oldName}」改名为「${newName}」`);
    });
  }

  function openCardTools() {
    const noun = libraryNoun();
    const knowledge = libraryKind === "knowledge";
    const imageLibrary = isImageLibrary();
    openSheet("仓库管理", `
      <div class="form-stack">
        <p class="data-note">${esc(libraryDescriptionText(libraryKind))}</p>
        <div class="menu-action-stack">
          ${knowledge ? "" : `
            <button class="setting-button" id="openBatchImportFromToolsBtn" type="button">${imageLibrary ? `批量添加${noun}` : `批量导入${noun}`}<small>${imageLibrary ? "一次挑选多张图片加入仓库" : "一行一句，一次写进一批"}</small></button>
            <button class="setting-button" id="openBatchMoveBtn" type="button">批量移动${noun}<small>从当前筛选结果里勾选，换归属或分组</small></button>
            <button class="setting-button" id="openBatchDeleteBtn" type="button">批量删除${noun}<small>勾选后统一移入回收站，可恢复</small></button>
            ${imageLibrary ? "" : '<button class="setting-button" id="openCardExportBtn" type="button">按角色／分组导出 TXT<small>单独选择角色与分组导出纯文本</small></button>'}`}
          <button class="setting-button" id="openPresetFromToolsBtn" type="button">${knowledge ? "复习提示语与其他预设" : "情绪／意图、角色状态与已读预设"}<small>管理角色小注、状态与回执文案</small></button>
        </div>
      </div>`);
    if (!knowledge) {
      $("openBatchImportFromToolsBtn").addEventListener("click", () => openBatchCards());
      $("openBatchMoveBtn").addEventListener("click", openBatchMove);
      $("openBatchDeleteBtn").addEventListener("click", openBatchDelete);
      if (!imageLibrary) $("openCardExportBtn").addEventListener("click", openCardExport);
    }
    $("openPresetFromToolsBtn").addEventListener("click", openPresetLibrary);
  }

  function openBatchMove() {
    const candidates = filteredCards();
    if (!candidates.length) {
      toast("当前筛选结果里没有可移动的字卡");
      return;
    }
    const currentOwner = els.cardOwnerFilter.value;
    const selectedOwner = currentOwner === "all" ? "shared" : currentOwner;
    const currentGroup = els.cardGroupFilter.value;
    openSheet("批量移动字卡", `
      <form class="form-stack" id="batchMoveForm">
        <p class="data-note">当前筛选共有 ${candidates.length} 张。勾选后选择新归属和分组；会造成重复或已经在原位的字卡会跳过，不会自动删除。</p>
        <div class="move-card-list">${candidates.map(card => {
          const ownerName = card.characterId === null ? "公用" : `${characterById(card.characterId)?.name || "未知角色"}专属`;
          return `<label class="move-card-option"><input type="checkbox" name="moveCards" value="${esc(card.id)}"><span><small>${esc(ownerName)} · ${esc(card.group || "默认")}</small>${esc(card.text)}</span></label>`;
        }).join("")}</div>
        <label class="field"><span>移动到</span><select id="batchMoveOwner">${cardOwnerOptions(selectedOwner)}</select></label>
        <label class="field"><span>新分组</span><input id="batchMoveGroup" maxlength="20" value="${currentGroup === "all" ? "" : esc(currentGroup)}" placeholder="例如：闲聊" required></label>
        <div class="form-actions">
          <button class="small-button" id="cancelBatchMoveBtn" type="button">取消</button>
          <button class="small-button primary" id="saveBatchMoveBtn" type="submit">移动所选字卡</button>
        </div>
      </form>`);
    const owner = $("batchMoveOwner");
    owner.querySelector('option[value="__selected__"]').remove();
    owner.value = selectedOwner;
    $("cancelBatchMoveBtn").addEventListener("click", closeSheet);
    $("batchMoveForm").addEventListener("submit", async event => {
      event.preventDefault();
      const selectedIds = new Set([...$("batchMoveForm").querySelectorAll('input[name="moveCards"]:checked')].map(input => input.value));
      if (!selectedIds.size) {
        toast("先勾选至少一张字卡");
        return;
      }
      const characterId = owner.value === "shared" ? null : owner.value;
      const group = clampText($("batchMoveGroup").value, 20);
      if (!group) {
        toast("新分组不能空着");
        return;
      }
      if (characterId && !activeCharacters().some(item => item.id === characterId)) {
        toast("这个角色已经不在当前名册里了");
        return;
      }
      const occupied = new Set(activeLibraryCards().filter(card => !selectedIds.has(card.id) && card.characterId === characterId && (card.group || "默认") === group).map(card => isImageLibrary(card.kind || "card") ? card.assetId : card.text));
      let moved = 0;
      let skipped = 0;
      const now = Date.now();
      for (const card of candidates) {
        if (!selectedIds.has(card.id)) continue;
        const identity = isImageLibrary(card.kind || "card") ? card.assetId : card.text;
        if ((card.characterId === characterId && (card.group || "默认") === group) || occupied.has(identity)) {
          skipped++;
          continue;
        }
        card.characterId = characterId;
        card.group = group;
        card.updatedAt = now;
        occupied.add(identity);
        moved++;
      }
      if (!moved) {
        toast("所选字卡已经在原位，或目标分组里已有相同内容");
        return;
      }
      $("saveBatchMoveBtn").disabled = true;
      await persist();
      await closeSheet();
      renderAll();
      toast(`已移动 ${moved} 张${skipped ? `，跳过 ${skipped} 张` : ""}`, 3200);
    });
  }

  function openBatchDelete() {
    const candidates = filteredCards();
    if (!candidates.length) {
      toast("当前筛选结果里没有可删除的字卡");
      return;
    }
    const groups = [...new Set(candidates.map(card => cardGroupKey(cardOwnerKey(card), card.group || "默认")))].map(key => {
      const [owner, group] = JSON.parse(key);
      return { key, owner, group, count: candidates.filter(card => cardOwnerKey(card) === owner && (card.group || "默认") === group).length };
    });
    openSheet("批量删除字卡", `
      <form class="form-stack" id="batchDeleteForm">
        <p class="data-note">可以按分组整组删除，也可以从当前筛选的 ${candidates.length} 张里逐张勾选。删除后都会进入回收站。</p>
        <div class="delete-group-list">${groups.map(item => {
          const ownerName = item.owner === "shared" ? "公用" : `${characterById(item.owner)?.name || "未知角色"}专属`;
          return `<button class="small-button" type="button" data-batch-delete-group="${esc(item.key)}">整组删除：${esc(ownerName)} · ${esc(item.group)}（${item.count}）</button>`;
        }).join("")}</div>
        <button class="small-button" id="selectAllDeleteBtn" type="button">全选当前筛选</button>
        <div class="move-card-list">${candidates.map(card => {
          const ownerName = card.characterId === null ? "公用" : `${characterById(card.characterId)?.name || "未知角色"}专属`;
          return `<label class="move-card-option"><input type="checkbox" name="deleteCards" value="${esc(card.id)}"><span><small>${esc(ownerName)} · ${esc(card.group || "默认")}</small>${esc(card.text)}</span></label>`;
        }).join("")}</div>
        <div class="form-actions">
          <button class="small-button" id="cancelBatchDeleteBtn" type="button">取消</button>
          <button class="small-button danger" type="submit">删除所选字卡</button>
        </div>
      </form>`);
    els.sheetBody.querySelectorAll("[data-batch-delete-group]").forEach(button => {
      button.addEventListener("click", async () => {
        const [owner, group] = JSON.parse(button.dataset.batchDeleteGroup);
        const selected = candidates.filter(card => cardOwnerKey(card) === owner && (card.group || "默认") === group);
        const approved = await confirmAction(`整组删除「${group}」的 ${selected.length} 张字卡？`, "这个分组在当前筛选里的字卡会一起进入回收站，之后可以逐张恢复。", "整组移到回收站");
        if (!approved) return;
        await closeSheet();
        await moveCardsToTrash(selected);
        toast(`已把「${group}」的 ${selected.length} 张字卡放进回收站`, 3200);
      });
    });
    $("selectAllDeleteBtn").addEventListener("click", () => {
      const boxes = [...$("batchDeleteForm").querySelectorAll('input[name="deleteCards"]')];
      const shouldCheck = boxes.some(box => !box.checked);
      for (const box of boxes) box.checked = shouldCheck;
      $("selectAllDeleteBtn").textContent = shouldCheck ? "取消全选" : "全选当前筛选";
    });
    $("cancelBatchDeleteBtn").addEventListener("click", closeSheet);
    $("batchDeleteForm").addEventListener("submit", async event => {
      event.preventDefault();
      const selectedIds = new Set([...$("batchDeleteForm").querySelectorAll('input[name="deleteCards"]:checked')].map(input => input.value));
      if (!selectedIds.size) {
        toast("先勾选至少一张字卡");
        return;
      }
      const selected = candidates.filter(card => selectedIds.has(card.id));
      const approved = await confirmAction(`删除这 ${selected.length} 张字卡？`, "它们会一起进入回收站，之后可以逐张恢复。永久删除仍需另外确认。", "移到回收站");
      if (!approved) return;
      await closeSheet();
      await moveCardsToTrash(selected);
      toast(`已把 ${selected.length} 张字卡放进回收站`, 3200);
    });
  }

  function downloadTextFile(filename, text) {
    const blob = new Blob(["\ufeff", text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename.replace(/[\\/:*?"<>|]/g, "_");
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  function openCardExport() {
    const currentOwner = els.cardOwnerFilter.value;
    const selectedOwner = currentOwner === "all" ? "shared" : currentOwner;
    openSheet("导出字卡TXT", `
      <form class="form-stack" id="cardExportForm">
        <p class="data-note">每次导出一名角色的专属卡或公用卡。选择全部分组时，会按【分组】写进同一个TXT，之后可以重新导入。TXT会保留正文和分组，可以重新导入。</p>
        <label class="field"><span>字卡归属</span><select id="exportCardOwner">${cardOwnerOptions(selectedOwner)}</select></label>
        <label class="field"><span>分组</span><select id="exportCardGroup"></select></label>
        <div class="form-actions">
          <button class="small-button" id="cancelCardExportBtn" type="button">取消</button>
          <button class="small-button primary" type="submit">导出TXT</button>
        </div>
      </form>`);
    const owner = $("exportCardOwner");
    owner.querySelector('option[value="__selected__"]').remove();
    owner.value = selectedOwner;
    const groupSelect = $("exportCardGroup");
    const updateGroups = () => {
      const characterId = owner.value === "shared" ? null : owner.value;
      const groups = [...new Set(activeLibraryCards().filter(card => card.characterId === characterId).map(card => card.group || "默认"))].sort((a, b) => a.localeCompare(b, "zh-CN"));
      groupSelect.innerHTML = '<option value="all">全部分组</option>' + groups.map(group => `<option value="${esc(group)}">${esc(group)}</option>`).join("");
    };
    updateGroups();
    owner.addEventListener("change", updateGroups);
    $("cancelCardExportBtn").addEventListener("click", closeSheet);
    $("cardExportForm").addEventListener("submit", event => {
      event.preventDefault();
      const characterId = owner.value === "shared" ? null : owner.value;
      const group = groupSelect.value;
      const cards = activeLibraryCards().filter(card => card.characterId === characterId && (group === "all" || (card.group || "默认") === group)).sort((a, b) => a.createdAt - b.createdAt);
      if (!cards.length) {
        toast("这个范围里没有可导出的字卡");
        return;
      }
      const ownerName = characterId === null ? "公用字卡" : `${characterById(characterId)?.name || "角色"}专属`;
      downloadTextFile(`${ownerName}_${group === "all" ? "全部分组" : group}_${dateStamp()}.txt`, ZikaUtils.cardsToTxt(cards));
      toast(`已导出 ${cards.length} 张字卡`);
    });
  }

  async function deleteCharacter(id) {
    const character = characterById(id);
    if (!character || character.deletedAt) return;
    const approved = await confirmAction("把角色移到回收站？", `${character.name} 会暂时离开名册和私聊，专属字卡、图片和聊天记录都会保留。恢复后一起回来。`, "移到回收站");
    if (!approved) return;
    moveToTrash("character", character, character.name);
    for (const conversation of state.conversations) {
      if (conversation.participantIds.includes(id)) cancelReplyJob(conversation.id);
    }
    if (activeConversationId) {
      const current = conversationById(activeConversationId);
      if (current?.type === "private" && current.participantIds.includes(id)) closeConversation();
    }
    await persist();
    renderAll();
    toast("角色已在回收站，记录没有丢");
  }

  async function deleteConversation(id) {
    await deleteConversationsToTrash([id]);
  }

  async function deleteConversationsToTrash(ids) {
    const uniqueIds = [...new Set(ids)].filter(id => conversationById(id) && !conversationById(id).deletedAt);
    if (!uniqueIds.length) return false;
    const approved = uniqueIds.length === 1
      ? await confirmAction("把会话移到回收站？", `「${conversationTitle(conversationById(uniqueIds[0]))}」的消息会一起保留，恢复会话后还能接着看。`, "移到回收站")
      : await confirmAction("把选中的会话移到回收站？", `共 ${uniqueIds.length} 个会话会从列表移除，聊天记录一起保留。之后可在回收站逐个恢复。`, "移到回收站");
    if (!approved) return false;
    const idSet = new Set(uniqueIds);
    for (const id of uniqueIds) {
      const conversation = conversationById(id);
      moveToTrash("conversation", conversation, conversationTitle(conversation));
      cancelReplyJob(id);
    }
    state.settings.unreadConversationIds = state.settings.unreadConversationIds.filter(id => !idSet.has(id));
    if (activeConversationId && idSet.has(activeConversationId)) closeConversation();
    await persist();
    renderAll();
    toast(uniqueIds.length === 1 ? "会话已放进回收站" : `已将 ${uniqueIds.length} 个会话放进回收站`);
    return true;
  }

  async function moveCardsToTrash(cards) {
    for (const card of cards) {
      if (!card.deletedAt) moveToTrash("card", card, (card.title || card.text).slice(0, 60));
    }
    await persist();
    renderAll();
  }

  async function deleteCard(id) {
    const card = state.cards.find(item => item.id === id && !item.deletedAt);
    if (!card) return;
    const noun = ({ dictionary: "词条", emoji: "emoji", kaomoji: "颜文字", sticker: "表情包", image: "图片", knowledge: "知识字卡" })[card.kind] || "字卡";
    const approved = await confirmAction(`删除这张${noun}？`, "它会先进入回收站，不会直接消失。", "移到回收站");
    if (!approved) return;
    await moveCardsToTrash([card]);
    toast(`${noun}已放进回收站`);
  }

  function saveMessageToCard(id) {
    const message = state.messages.find(item => item.id === id && item.senderId === "me" && !item.deletedAt && item.text);
    if (!message) return;
    const conversation = conversationById(message.conversationId);
    const character = privateCharacter(conversation);
    openCardForm(null, {
      kind: "card",
      text: message.text,
      characterId: character?.id || null,
      group: "默认"
    });
  }

  async function deleteMessage(id) {
    const message = state.messages.find(item => item.id === id && !item.deletedAt);
    if (!message) return;
    const approved = await confirmAction("删除这条消息？", "仍然可以从回收站恢复，图片也暂时保留。", "移到回收站");
    if (!approved) return;
    moveToTrash("message", message, `${message.senderName || "我"}的一条消息`);
    await persist();
    renderAll();
    toast("消息已放进回收站");
  }

  async function clearConversationMessages(conversationId) {
    await clearConversationRecords([conversationId]);
  }

  async function clearConversationRecords(ids) {
    const uniqueIds = [...new Set(ids)].filter(id => conversationById(id) && !conversationById(id).deletedAt);
    if (!uniqueIds.length) return false;
    const idSet = new Set(uniqueIds);
    const messages = state.messages.filter(item => idSet.has(item.conversationId) && !item.deletedAt);
    if (!messages.length) {
      toast(uniqueIds.length === 1 ? "这个会话里已经没有可清空的记录了" : "所选会话里没有可清空的记录了");
      return false;
    }
    const approved = uniqueIds.length === 1
      ? await confirmAction("一键清空这个会话的记录？", `${messages.length} 条消息会整批移入回收站，会话和角色都保留。以后想找回时，可以整批恢复。`, "清空记录")
      : await confirmAction("批量清空所选会话的记录？", `${uniqueIds.length} 个会话共 ${messages.length} 条消息会打包成一批移入回收站，会话和角色都保留。之后可在回收站一键恢复这一整批。`, "清空记录");
    if (!approved) return false;
    const deletedAt = Date.now();
    const messageIds = [];
    for (const message of messages) {
      message.deletedAt = deletedAt;
      messageIds.push(message.id);
    }
    state.trash.push({
      id: uid("trash"),
      kind: "messageBatch",
      targetId: uniqueIds[0],
      conversationIds: uniqueIds,
      messageIds,
      label: uniqueIds.length === 1 ? `${conversationTitle(conversationById(uniqueIds[0]))}的 ${messageIds.length} 条消息` : `所选 ${uniqueIds.length} 个会话的 ${messageIds.length} 条消息`,
      deletedAt
    });
    for (const id of uniqueIds) cancelReplyJob(id);
    state.settings.unreadConversationIds = state.settings.unreadConversationIds.filter(id => !idSet.has(id));
    await persist();
    renderAll();
    toast(uniqueIds.length === 1 ? `已清空 ${messageIds.length} 条消息，可在回收站整批恢复` : `已清空 ${uniqueIds.length} 个会话的 ${messageIds.length} 条消息，可在回收站整批恢复`, 3200);
    return true;
  }

  function trashTarget(entry) {
    if (entry.kind === "messageBatch") {
      const ids = new Set(entry.messageIds || []);
      return state.messages.some(item => ids.has(item.id)) ? { id: entry.targetId } : null;
    }
    const collections = {
      character: state.characters,
      conversation: state.conversations,
      card: state.cards,
      moment: state.moments,
      letter: state.letters,
      message: state.messages
    };
    return collections[entry.kind]?.find(item => item.id === entry.targetId) || null;
  }

  function openTrash() {
    const entries = [...state.trash].sort((a, b) => b.deletedAt - a.deletedAt);
    openSheet("回收站", entries.length
      ? `<div class="trash-toolbar"><span>共 ${entries.length} 项</span><button class="small-button danger" id="emptyTrashBtn" type="button">一键清空回收站</button></div><p class="data-note" style="margin-bottom:12px">这里不会自动清空。单条永久删除或一键清空前都会再次确认，并自动留下快照。</p><div class="trash-list">${entries.map(entry => `<article class="trash-item"><strong>${esc(kindLabels[entry.kind] || "记录")} · ${esc(entry.label || "未命名")}</strong><p>移入时间：${esc(formatFullTime(entry.deletedAt))}${trashTarget(entry) ? "" : " · 原记录已不存在"}</p><div class="trash-actions"><button class="small-button danger" type="button" data-purge-trash="${esc(entry.id)}">永久删除</button><button class="small-button primary" type="button" data-restore-trash="${esc(entry.id)}" ${trashTarget(entry) ? "" : "disabled"}>恢复</button></div></article>`).join("")}</div>`
      : emptyState("clock", "回收站是空的", "误删的角色、会话、字卡和消息会先来到这里。"));
    if (entries.length) $("emptyTrashBtn").addEventListener("click", emptyTrash);
  }

  async function restoreTrash(id) {
    const entry = state.trash.find(item => item.id === id);
    if (!entry) return;
    const target = trashTarget(entry);
    if (!target) {
      toast("原记录已经不在了，可以试试恢复更早的快照");
      return;
    }
    if (entry.kind === "messageBatch") {
      const ids = new Set(entry.messageIds || []);
      for (const message of state.messages) {
        if (ids.has(message.id)) message.deletedAt = null;
      }
    } else {
      target.deletedAt = null;
    }
    state.trash = state.trash.filter(item => item.id !== id);
    await persist();
    renderAll();
    openTrash();
    toast(`${kindLabels[entry.kind] || "记录"}已经恢复`);
  }

  async function cleanupUnusedAssets() {
    const used = new Set([state.settings.meAvatarId, state.settings.wallpaperId, state.settings.fontAssetId]);
    for (const character of state.characters) used.add(character.avatarId);
    for (const card of state.cards) used.add(card.assetId);
    for (const message of state.messages) used.add(message.assetId);
    for (const moment of state.moments) used.add(moment.assetId);
    for (const letter of state.letters) used.add(letter.assetId);
    used.delete("");
    used.delete(undefined);
    const assets = await ZikaDB.getAllAssets();
    for (const asset of assets) {
      if (used.has(asset.id)) continue;
      const url = assetUrls.get(asset.id);
      if (url) URL.revokeObjectURL(url);
      assetUrls.delete(asset.id);
      await ZikaDB.deleteAsset(asset.id);
    }
  }

  function permanentlyDeleteTrashEntry(entry) {
    const target = trashTarget(entry);
    const removedTargets = new Set(entry.kind === "messageBatch" ? (entry.messageIds || []) : [entry.targetId]);
    if (entry.kind === "messageBatch") {
      state.messages = state.messages.filter(item => !removedTargets.has(item.id));
    } else if (target && entry.kind === "character") {
      const privateIds = state.conversations.filter(item => item.type === "private" && item.participantIds.includes(target.id)).map(item => item.id);
      for (const conversationId of privateIds) {
        removedTargets.add(conversationId);
        cancelReplyJob(conversationId);
        for (const message of state.messages) if (message.conversationId === conversationId) removedTargets.add(message.id);
      }
      for (const card of state.cards) if (card.characterId === target.id) removedTargets.add(card.id);
      state.conversations = state.conversations.filter(item => !privateIds.includes(item.id));
      state.messages = state.messages.filter(item => !privateIds.includes(item.conversationId));
      state.calls = state.calls.filter(item => !privateIds.includes(item.conversationId));
      state.cards = state.cards.filter(item => item.characterId !== target.id);
      for (const moment of state.moments) if (moment.authorId === target.id) removedTargets.add(moment.id);
      for (const letter of state.letters) if (letter.characterId === target.id) removedTargets.add(letter.id);
      state.moments = state.moments.filter(item => item.authorId !== target.id);
      state.letters = state.letters.filter(item => item.characterId !== target.id);
      state.reactions = state.reactions.filter(item => item.authorId !== target.id && item.characterId !== target.id);
      for (const conversation of state.conversations) {
        if (conversation.type === "group") conversation.participantIds = conversation.participantIds.filter(memberId => memberId !== target.id);
      }
      state.characters = state.characters.filter(item => item.id !== target.id);
    } else if (target && entry.kind === "conversation") {
      cancelReplyJob(target.id);
      for (const message of state.messages) if (message.conversationId === target.id) removedTargets.add(message.id);
      state.messages = state.messages.filter(item => item.conversationId !== target.id);
      state.calls = state.calls.filter(item => item.conversationId !== target.id);
      state.conversations = state.conversations.filter(item => item.id !== target.id);
    } else if (target && entry.kind === "card") {
      state.cards = state.cards.filter(item => item.id !== target.id);
    } else if (target && entry.kind === "moment") {
      state.moments = state.moments.filter(item => item.id !== target.id);
      state.reactions = state.reactions.filter(item => item.momentId !== target.id);
    } else if (target && entry.kind === "letter") {
      state.letters = state.letters.filter(item => item.id !== target.id);
      state.reactions = state.reactions.filter(item => item.letterId !== target.id);
    } else if (target && entry.kind === "message") {
      state.messages = state.messages.filter(item => item.id !== target.id);
    }
    state.trash = state.trash.filter(item => item.id !== entry.id && !removedTargets.has(item.targetId));
  }

  async function finishTrashPurge(message) {
    if (activeConversationId && !conversationById(activeConversationId)) closeConversation();
    await persist();
    await cleanupUnusedAssets();
    renderAll();
    openTrash();
    toast(message);
  }

  async function purgeTrash(id) {
    const entry = state.trash.find(item => item.id === id);
    if (!entry) return;
    const approved = await confirmAction("永久删除这份记录？", `这次会真正删除${kindLabels[entry.kind] || "记录"}「${entry.label}」。操作前会自动留快照，但永久删除本身不能直接从回收站撤回。`, "永久删除", true);
    if (!approved) return;
    await ZikaDB.createSnapshot(state, "永久删除前");
    permanentlyDeleteTrashEntry(entry);
    await finishTrashPurge("已永久删除，删除前的快照仍在");
  }

  async function emptyTrash() {
    if (!state.trash.length) return;
    const count = state.trash.length;
    const approved = await confirmAction("一键清空回收站？", `回收站里的 ${count} 项记录都会被永久删除，角色、会话、字卡和消息无法再从回收站恢复。操作前会自动留一份完整快照。`, "永久清空", true);
    if (!approved) return;
    await ZikaDB.createSnapshot(state, "清空回收站前");
    const entries = [...state.trash];
    for (const entry of entries) permanentlyDeleteTrashEntry(entry);
    state.trash = [];
    await finishTrashPurge(`已清空回收站的 ${count} 项记录，清空前的快照仍在`);
  }

  async function openSnapshots() {
    openSheet("本地快照", '<p class="data-note">正在读取快照…</p>');
    const snapshots = await ZikaDB.listSnapshots();
    if (els.modalLayer.hidden || els.sheetTitle.textContent !== "本地快照") return;
    els.sheetBody.innerHTML = snapshots.length
      ? `<p class="data-note" style="margin-bottom:12px">导入、清空和永久删除前会自动留下。最多保留最近 10 份；它们仍在这个浏览器里，不能代替导出文件。</p><div class="snapshot-list">${snapshots.map(item => `<article class="snapshot-item"><strong>${esc(item.reason)}</strong><p>${esc(formatFullTime(item.createdAt))} · ${item.characters} 名角色 · ${item.conversations} 个会话 · ${item.cards} 张字卡 · ${item.calls || 0} 次通话 · ${item.moments} 条朋友圈 · ${item.letters} 封信 · ${item.ledgerAccounts || 0} 个账户 · ${item.ledgerEntries || 0} 笔流水 · ${item.assets} 个本地资产</p><div class="snapshot-actions"><button class="small-button primary" type="button" data-restore-snapshot="${esc(item.id)}">恢复到这一刻</button></div></article>`).join("")}</div>`
      : emptyState("clock", "还没有本地快照", "第一次导入、清空或永久删除前，会自动留下一份。");
  }

  function resetRuntimeAfterReplace() {
    clearAllReplyJobs();
    discardActiveCall();
    clearAssetURLs();
    appliedFontAssetId = null;
    activeConversationId = null;
    els.conversationView.hidden = true;
    els.mainNav.hidden = false;
    currentView = "home";
  }

  async function restoreSnapshotById(id) {
    const snapshot = await ZikaDB.getSnapshot(id);
    if (!snapshot) {
      toast("这份快照已经不在了");
      return;
    }
    const approved = await confirmAction("恢复到这份快照？", `当前页面会回到 ${formatFullTime(snapshot.createdAt)}。恢复前会先给现在再留一份快照。`, "恢复");
    if (!approved) return;
    await ZikaDB.createSnapshot(state, "恢复快照前");
    state = await ZikaDB.restoreSnapshot(id);
    resetRuntimeAfterReplace();
    await closeSheet();
    navigate("home");
    renderAll();
    toast("已经回到所选快照");
  }

  async function exportBackup() {
    const button = $("exportBtn");
    button.disabled = true;
    try {
      const assets = await ZikaDB.getAllAssets();
      const packedAssets = [];
      for (const asset of assets) {
        packedAssets.push({
          id: asset.id,
          kind: asset.kind || "image",
          name: asset.name,
          type: asset.type,
          width: asset.width,
          height: asset.height,
          createdAt: asset.createdAt,
          dataUrl: await blobToDataURL(asset.blob)
        });
      }
      const backup = {
        kind: "zika-phone-backup",
        version: 1,
        exportedAt: Date.now(),
        state: structuredClone(state),
        assets: packedAssets
      };
      const blob = new Blob([JSON.stringify(backup)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `伊甸园_${dateStamp()}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      toast(`完整备份已导出，含 ${packedAssets.length} 个本地资产`, 3200);
    } catch (error) {
      toast(`导出失败：${error.message}`, 3600);
    } finally {
      button.disabled = false;
    }
  }

  function validateBackup(data) {
    if (!data || data.kind !== "zika-phone-backup" || data.version !== 1) throw new Error("这不是伊甸园的 v1 完整备份");
    if (!data.state || typeof data.state !== "object") throw new Error("备份里缺少主体数据");
    data.state = ZikaDB.normalizeState(data.state);
    for (const key of ["moments", "letters", "reactions"]) {
      if (data.state[key] === undefined) data.state[key] = [];
    }
    for (const key of ["characters", "conversations", "messages", "calls", "cards", "moments", "letters", "reactions", "ledgerEntries", "ledgerAccounts", "trash"]) {
      if (!Array.isArray(data.state[key])) throw new Error(`备份里的 ${key} 格式不完整`);
      for (const item of data.state[key]) {
        if (!item || typeof item.id !== "string" || !item.id) throw new Error(`备份里的 ${key} 有缺失 ID`);
      }
    }
    if (!Array.isArray(data.assets)) throw new Error("备份里缺少本地资产列表");
    for (const asset of data.assets) {
      const imageAsset = asset?.dataUrl?.startsWith("data:image/");
      const fontAsset = /^data:(font\/|application\/(octet-stream|x-font|font))/.test(asset?.dataUrl || "");
      if (!asset || typeof asset.id !== "string" || typeof asset.dataUrl !== "string" || (!imageAsset && !fontAsset)) throw new Error("备份里有无法识别的图片或字体");
    }
    return data;
  }

  function openImportDialog(data) {
    pendingImport = data;
    const counts = ["characters", "conversations", "cards", "messages"].map(key => data.state[key].length);
    openSheet("导入完整备份", `
      <div class="import-summary">
        备份时间：<strong>${esc(data.exportedAt ? formatFullTime(data.exportedAt) : "未知")}</strong><br>
        角色 <strong>${counts[0]}</strong> · 会话 <strong>${counts[1]}</strong> · 字卡 <strong>${counts[2]}</strong> · 消息 <strong>${counts[3]}</strong> · 账本账户 <strong>${data.state.ledgerAccounts.length}</strong> · 流水 <strong>${data.state.ledgerEntries.length}</strong> · 本地资产 <strong>${data.assets.length}</strong>
      </div>
      <p class="import-warning">合并导入：保留本机现有内容，同 ID 记录以本机版本为准。<br>全量恢复：用备份替换当前小手机，操作前会自动给现在留快照。</p>
      <div class="form-actions" style="margin-top:16px">
        <button class="small-button" id="mergeImportBtn" type="button">合并导入</button>
        <button class="small-button danger" id="replaceImportBtn" type="button">全量恢复</button>
      </div>`);
    $("mergeImportBtn").addEventListener("click", () => performImport("merge"));
    $("replaceImportBtn").addEventListener("click", async () => {
      const approved = await confirmAction("用备份替换当前小手机？", "当前角色、聊天和设置会被备份版本替换。现在这份会先自动留快照，但换设备前仍建议另外导出。", "全量恢复", true);
      if (approved) await performImport("replace");
    });
  }

  async function unpackAssets(assets) {
    const result = [];
    for (const asset of assets) {
      const blob = await dataURLToBlob(asset.dataUrl);
      result.push({
        id: asset.id,
        kind: asset.kind || "image",
        blob,
        name: asset.name || "本地资产",
        type: blob.type || asset.type,
        width: asset.width || 0,
        height: asset.height || 0,
        createdAt: asset.createdAt || Date.now()
      });
    }
    return result;
  }

  async function performImport(mode) {
    if (!pendingImport) return;
    const data = pendingImport;
    $("mergeImportBtn").disabled = true;
    $("replaceImportBtn").disabled = true;
    try {
      validateBackup(data);
      await ZikaDB.createSnapshot(state, mode === "replace" ? "全量恢复前" : "合并导入前");
      const assets = await unpackAssets(data.assets);
      if (mode === "replace") {
        state = await ZikaDB.replaceAll(data.state, assets);
        resetRuntimeAfterReplace();
      } else {
        const existingAssets = new Set((await ZikaDB.getAllAssets()).map(asset => asset.id));
        for (const asset of assets) {
          if (!existingAssets.has(asset.id)) await ZikaDB.putAsset(asset);
        }
        const summary = {};
        for (const key of ["characters", "conversations", "messages", "calls", "cards", "moments", "letters", "reactions", "ledgerEntries", "ledgerAccounts", "trash"]) {
          const ids = new Set(state[key].map(item => item.id));
          let added = 0;
          let skipped = 0;
          for (const item of data.state[key]) {
            if (ids.has(item.id)) {
              skipped++;
              continue;
            }
            state[key].push(structuredClone(item));
            ids.add(item.id);
            added++;
          }
          summary[key] = { added, skipped };
        }
        await persist();
        toast(`合并完成：新增 ${summary.characters.added} 名角色、${summary.cards.added} 张字卡、${summary.messages.added} 条消息`, 3600);
      }
      await closeSheet();
      navigate("home");
      renderAll();
      if (mode === "replace") toast("完整备份已经恢复", 3200);
    } catch (error) {
      $("mergeImportBtn").disabled = false;
      $("replaceImportBtn").disabled = false;
      toast(`导入失败：${error.message}`, 4000);
    }
  }

  async function clearAll() {
    const first = await confirmAction("清空当前小手机？", "角色、聊天、字卡、图片、字体和设置都会从当前数据里移除。清空前会自动留一份本地快照。", "继续", true);
    if (!first) return;
    const second = await confirmAction("再确认一次", "这一步会清空当前浏览器里的小手机数据。清空前会自动留下本地快照，确定继续吗？", "清空并留快照", true);
    if (!second) return;
    await ZikaDB.createSnapshot(state, "清空前");
    state = await ZikaDB.replaceAll(ZikaDB.blankState(), []);
    resetRuntimeAfterReplace();
    await closeSheet();
    navigate("home");
    renderAll();
    toast("已经清空，清空前的记录仍在本地快照里", 3400);
  }

  async function requestPersistentStorage() {
    if (!navigator.storage?.persist) {
      toast("这个浏览器没有开放持久存储请求，请照常导出备份");
      return;
    }
    try {
      const granted = await navigator.storage.persist();
      toast(granted ? "浏览器已同意持久保留，仍请定期导出" : "浏览器这次没有同意，完整备份仍然可用", 3400);
      updateStorageInfo();
    } catch {
      toast("暂时无法请求，导出备份不受影响");
    }
  }

  function navigate(view) {
    if (!["home", "chats", "characters", "cards", "moments", "letters", "ledger", "mine"].includes(view)) return;
    if (view !== "chats" && conversationManageMode) {
      conversationManageMode = false;
      selectedConversationIds.clear();
    }
    if (!els.conversationView.hidden) closeConversation();
    closeLetterReader();
    if (letterManageMode && view !== "letters") exitLetterManageMode();
    currentView = view;
    if (view === "moments") clearMomentUnread();
    document.querySelectorAll(".view[data-view]").forEach(section => {
      section.classList.toggle("is-active", section.dataset.view === view);
    });
    els.mainNav.querySelectorAll("[data-nav]").forEach(button => {
      const selected = button.dataset.nav === view;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-current", selected ? "page" : "false");
    });
    if (view === "home") renderHome();
    else if (view === "chats") renderConversationList();
    else if (view === "characters") renderCharacters();
    else if (view === "cards") renderCards();
    else if (view === "moments") renderMoments();
    else if (view === "letters") renderLetters();
    else if (view === "ledger") renderLedger();
    else if (view === "mine") renderMine();
    renderNotificationDots();
  }

  async function openCharacterChat(characterId) {
    const character = activeCharacters().find(item => item.id === characterId);
    if (!character) return;
    let conversation = state.conversations.find(item => !item.deletedAt && item.type === "private" && item.participantIds.length === 1 && item.participantIds[0] === characterId);
    if (!conversation) {
      const now = Date.now();
      conversation = {
        id: uid("conversation"),
        type: "private",
        title: character.name,
        participantIds: [characterId],
        createdAt: now,
        updatedAt: now,
        deletedAt: null
      };
      state.conversations.push(conversation);
      await persist();
    }
    openConversation(conversation.id);
  }

  function setPendingQuote(message = null) {
    pendingQuote = message ? {
      id: message.id,
      text: String(message.text || "").slice(0, 160),
      senderName: message.senderName || characterById(message.senderId)?.name || "对方"
    } : null;
    $("composerQuote").hidden = !pendingQuote;
    $("composerQuoteText").textContent = pendingQuote ? `引用 ${pendingQuote.senderName}：${pendingQuote.text}` : "";
    if (pendingQuote) els.messageInput.focus();
  }

  function openConversation(id) {
    const conversation = activeConversations().find(item => item.id === id);
    if (!conversation) {
      toast("这个会话当前不在消息列表里");
      return;
    }
    activeConversationId = id;
    markConversationRead(id);
    setPendingQuote();
    els.mainNav.hidden = true;
    els.conversationView.hidden = false;
    renderConversation();
    scrollMessagesToBottom();
  }

  function closeConversation() {
    activeConversationId = null;
    setPendingQuote();
    els.conversationView.hidden = true;
    els.mainNav.hidden = false;
    els.messageInput.value = "";
    els.messageInput.style.height = "auto";
    els.typingIndicator.hidden = true;
    renderHome();
    renderConversationList();
  }

  function updateComposerHint() {
    const conversation = conversationById(activeConversationId);
    if (composerBusy) {
      els.composerHint.textContent = "正在把图片收进小手机…";
      return;
    }
    if (!conversation) {
      els.composerHint.textContent = "";
      return;
    }
    els.composerHint.textContent = conversation.type === "group"
      ? "@角色名 可指定回应 · 回复只来自你的字卡"
      : `${privateCharacter(conversation)?.usePublicCards === false ? "仅角色专属卡" : "公用卡 + 角色专属卡"} · 不使用 AI 生成`;
  }

  function setComposerBusy(value) {
    composerBusy = value;
    els.sendMessageBtn.disabled = value;
    els.chatImageBtn.disabled = value;
    els.talkBtn.disabled = value;
    updateComposerHint();
  }

  function renderConversation() {
    const conversation = conversationById(activeConversationId);
    if (!conversation || conversation.deletedAt) {
      closeConversation();
      return;
    }
    els.conversationTitle.textContent = conversationTitle(conversation);
    const canCall = conversation.type === "private";
    $("voiceCallBtn").hidden = !canCall;
    $("videoCallBtn").hidden = !canCall;
    if (conversation.type === "group") {
      const members = conversation.participantIds.map(characterById).filter(item => item && !item.deletedAt);
      els.conversationAvatar.innerHTML = groupAvatarMarkup("small");
      els.conversationSubtitle.textContent = `${members.length} 名成员 · ${members.map(item => item.name).join("、") || "暂无可用成员"}`;
    } else {
      const character = privateCharacter(conversation);
      els.conversationAvatar.innerHTML = avatarMarkup(character, "small");
      els.conversationSubtitle.textContent = statusForCharacter(character);
    }
    hydrateImages(els.conversationAvatar);
    updateComposerHint();
    renderMessages();
    renderTyping();
  }

  function quizType(quiz) {
    return ["choice", "rating", "text"].includes(quiz?.type) ? quiz.type : "choice";
  }

  function quizHasAnswer(quiz) {
    return Boolean(quiz?.answeredAt);
  }

  function quizMarkup(message) {
    const quiz = message.quiz;
    const type = quizType(quiz);
    const answered = quizHasAnswer(quiz);
    const responder = characterById(quiz.responderId);
    const name = esc(responder?.name || "对方");
    const labels = { choice: "选择问卷", rating: "满意度问卷", text: "文字问卷" };
    let body = "";
    let status = "";
    if (type === "rating") {
      const score = Number(quiz.answer);
      body = `<div class="quiz-rating" aria-label="${answered ? `对方给出 ${score} 分` : "1 到 10 分，等待作答"}">${Array.from({ length: 10 }, (_, index) => index + 1).map(value => `<span class="quiz-score ${answered && score === value ? "is-picked" : ""}">${value}</span>`).join("")}</div>`;
      status = answered ? `${name}给了 <strong>${score} 分</strong>` : "等待对方给出 1～10 分…";
    } else if (type === "text") {
      body = answered ? `<p class="quiz-text-answer">${esc(quiz.answer)}</p>` : "";
      const cardCount = Math.max(1, Number(quiz.answerCardCount) || 1);
      status = answered
        ? `${name}${cardCount > 1 ? `拼了 ${cardCount} 张字卡回答` : "抽了 1 张字卡回答"}`
        : quiz.error ? esc(quiz.error) : "等待对方从字卡库作答…";
    } else {
      body = `<div class="quiz-options">${(quiz.options || []).map(option => `<span class="quiz-option ${answered && quiz.answer === option ? "is-picked" : ""}">${esc(option)}${answered && quiz.answer === option ? '<span aria-hidden="true"> ✓</span>' : ""}</span>`).join("")}</div>`;
      status = answered ? `${name}选了「${esc(quiz.answer)}」` : "等待对方作答…";
    }
    return `<div class="quiz-card ${answered ? "is-answered" : ""}"><div class="quiz-heading"><span>${labels[type]}</span><small>${answered ? "已作答" : "待作答"}</small></div><p class="quiz-question">${esc(message.text)}</p>${body}<p class="quiz-status">${status}</p></div>`;
  }

  function knowledgeMessageText(message) {
    if (message.knowledgeText) return message.text;
    const marker = `\n《${message.knowledgeTitle}》\n`;
    const markerIndex = String(message.text || "").indexOf(marker);
    return markerIndex >= 0 ? message.text.slice(0, markerIndex) : message.text;
  }

  function openKnowledgeMessage(messageId) {
    const message = state.messages.find(item => item.id === messageId && !item.deletedAt);
    if (!message?.knowledgeId) return;
    const card = state.cards.find(item => item.id === message.knowledgeId);
    const title = card?.title || message.knowledgeTitle || "知识字卡";
    const text = message.knowledgeText || card?.text || "";
    const source = message.knowledgeSource || card?.source || "";
    if (!text) {
      toast("这张知识字卡的正文已经找不到了");
      return;
    }
    openSheet(title, `<article class="knowledge-detail"><span class="soft-tag shared">知识库</span><h3>${esc(title)}</h3>${source ? `<p class="knowledge-detail-source">出自：${esc(source)}</p>` : ""}<p class="knowledge-detail-text">${esc(text)}</p></article>`);
  }

  function moodBadgeEmoji(note) {
    const text = String(note || "").trim();
    if (!text) return "";
    const rules = [
      [/开心|高兴|快乐|雀跃/, "✨"],
      [/难过|委屈|伤心|低落/, "💧"],
      [/撒娇|可爱|娇/, "💚"],
      [/认真|思考|严肃/, "👓"],
      [/安慰|抱抱|温柔/, "☕"],
      [/调侃|坏笑|逗你|戏谑/, "🐍"],
      [/生气|气呼呼|恼/, "💢"],
      [/害羞|脸红/, "🌸"]
    ];
    for (const [pattern, icon] of rules) if (pattern.test(text)) return icon;
    return "";
  }

  function parseEmojiRainRules(raw = state.settings.emojiRainRules) {
    return String(raw || "").split(/\r?\n/).map(line => line.trim()).filter(line => line && !line.startsWith("#")).map(line => {
      const parts = line.split(/[|：:]/);
      if (parts.length < 2) return null;
      const keywords = parts[0].split(/[,，\s]+/).map(item => item.trim()).filter(Boolean).slice(0, 30);
      const emojis = parts.slice(1).join(" ").split(/[,，\s]+/).map(item => item.trim()).filter(Boolean).slice(0, 20);
      return keywords.length && emojis.length ? { keywords, emojis } : null;
    }).filter(Boolean);
  }

  let lastEmojiRainAt = 0;

  function spawnEmojiRain(emojis) {
    if (state.settings.emojiRain === false || !Array.isArray(emojis) || !emojis.length) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = $("emojiRainLayer");
    if (!layer) return;
    while (layer.childElementCount > 40) layer.firstElementChild?.remove();
    const fall = `${Math.max(320, layer.clientHeight) + 90}px`;
    const count = 3 + Math.floor(Math.random() * 3);
    for (let index = 0; index < count; index++) {
      const lane = ((index + 0.5) / count) * 100;
      const item = document.createElement("span");
      item.className = "emoji-rain-item";
      item.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      item.style.left = `${Math.max(4, Math.min(92, lane + (Math.random() * 18 - 9))).toFixed(2)}%`;
      item.style.fontSize = `${Math.round(22 + Math.random() * 10)}px`;
      item.style.setProperty("--fall", fall);
      item.style.setProperty("--drift", `${Math.round(Math.random() * 90 - 45)}px`);
      item.style.setProperty("--spin", `${Math.round(Math.random() * 80 - 40)}deg`);
      item.style.animationDuration = `${(5.4 + Math.random() * 2).toFixed(2)}s`;
      item.style.animationDelay = `${(Math.random() * 1.2).toFixed(2)}s`;
      item.addEventListener("animationend", () => item.remove(), { once: true });
      layer.appendChild(item);
    }
  }

  function maybeTriggerEmojiRain(message) {
    if (state.settings.emojiRain === false || !message || message.deletedAt || !message.text) return;
    if (message.senderId === "system" || ["read", "gringottsBalance"].includes(message.special)) return;
    if (message.conversationId !== activeConversationId || els.conversationView.hidden) return;
    const now = Date.now();
    if (now - lastEmojiRainAt < 3000) return;
    const matchedEmojis = new Set();
    for (const rule of parseEmojiRainRules()) {
      if (rule.keywords.some(keyword => message.text.includes(keyword))) {
        rule.emojis.forEach(emoji => matchedEmojis.add(emoji));
      }
    }
    const emojis = [...matchedEmojis].slice(0, 10);
    if (!emojis.length) return;
    lastEmojiRainAt = now;
    spawnEmojiRain(emojis);
  }

  function openEmojiRainEditor() {
    const fallback = ZikaDB.defaultEmojiRainRules;
    openSheet("自定义表情雨规则", `
      <p class="emoji-rain-rules-help">一行一条规则：左边写触发关键词（多个用逗号隔开），右边写掉落的小表情，中间用 <code>|</code> 分隔。比如 <code>蛇,蛇院|🐍,💚</code>。角色或你发的消息里包含关键词时，在当前聊天页触发掉落。</p>
      <div class="form-stack">
        <label class="field"><span>掉落规则</span><textarea id="emojiRainRulesInput" rows="7" maxlength="4000" spellcheck="false">${esc(state.settings.emojiRainRules || fallback)}</textarea></label>
        <div class="form-actions">
          <button class="small-button primary" id="saveEmojiRainRulesBtn" type="button">保存并试一场</button>
          <button class="small-button" id="resetEmojiRainRulesBtn" type="button">恢复默认</button>
        </div>
      </div>
    `);
    $("saveEmojiRainRulesBtn").addEventListener("click", async () => {
      const value = $("emojiRainRulesInput").value;
      if (!parseEmojiRainRules(value).length) {
        toast("还没有能识别的规则，记得用「关键词 | 表情」的格式哦", 3000);
        return;
      }
      state.settings.emojiRainRules = value.slice(0, 4000);
      state.settings.emojiRain = true;
      await persist();
      applyTheme();
      await closeSheet();
      const firstRule = parseEmojiRainRules(state.settings.emojiRainRules)[0];
      spawnEmojiRain(firstRule.emojis);
      toast("表情雨规则已保存，当前聊天页触发关键词就会掉落", 2800);
    });
    $("resetEmojiRainRulesBtn").addEventListener("click", () => {
      $("emojiRainRulesInput").value = fallback;
      state.settings.emojiRainRules = fallback;
    });
  }

  function messageMarkup(message, conversation, showTime) {
    if (message.senderId === "system") {
      const action = message.momentId ? `data-open-moment="${esc(message.momentId)}"` : message.letterId ? `data-open-letter="${esc(message.letterId)}"` : "";
      return `${showTime ? `<div class="message-time">${esc(formatMessageDivider(message.createdAt))}</div>` : ""}<div class="system-message"><button type="button" ${action}>${esc(message.text)}</button></div>`;
    }
    const mine = message.senderId === "me";
    const character = mine ? null : characterById(message.senderId);
    const person = mine
      ? { name: state.settings.meName || "我", avatarId: state.settings.meAvatarId, color: "#c695ad" }
      : character || { name: message.senderName || "角色", avatarId: "", color: colorFor(message.senderName) };
    const sender = conversation.type === "group" && !mine ? `<span class="message-sender">${esc(character?.name || message.senderName || "角色")}</span>` : "";
    const isSticker = message.mediaKind === "sticker";
    const image = message.assetId ? `<div class="message-bubble image-only${isSticker ? " sticker-only" : ""}"><button class="message-image-button" type="button" data-view-image="${esc(message.assetId)}" aria-label="放大${isSticker ? "表情包" : "图片"}"><img class="message-image${isSticker ? " sticker-image" : ""}" data-image-asset="${esc(message.assetId)}" alt="${isSticker ? "聊天表情包" : "聊天图片"}"></button></div>` : "";
    const quote = message.quoteText ? `<div class="message-quote">${esc(message.quoteText)}</div>` : "";
    const quiz = message.quiz ? quizMarkup(message) : "";
    const knowledgeCard = message.knowledgeId ? `<button class="knowledge-message-card" type="button" data-open-knowledge="${esc(message.id)}"><span>知识字卡</span><strong>《${esc(message.knowledgeTitle || "未命名")}》</strong>${message.knowledgeSource ? `<small>出自：${esc(message.knowledgeSource)}</small>` : ""}<span class="knowledge-message-open">点开复习 ›</span></button>` : "";
    const allowedReplyTags = ["多字卡回复", "词典拼词", "词典拼句", "词典", "词典逐卡连发", "学语"];
    const rawReplyTags = Array.isArray(message.replyTags) ? message.replyTags : message.source === "dictionary" ? ["词典"] : [];
    const replyTags = mine ? [] : [...new Set(rawReplyTags.filter(tag => allowedReplyTags.includes(tag)))];
    const sourceTags = replyTags.length ? `<div class="message-source-tags">${replyTags.map(tag => `<span class="message-source-tag">${esc(tag)}</span>`).join("")}</div>` : "";
    const text = message.special === "gringottsBalance"
      ? `<button class="message-bubble gringotts-message-card" type="button" data-open-gringotts><span>古灵阁 · 余额查询</span><strong>${esc(message.text)}</strong><small>查看账本 ›</small></button>`
      : message.special === "read"
      ? `<div class="message-bubble read-receipt">${esc(message.text || "已读不回")}</div>`
      : message.knowledgeId ? `<div class="message-bubble knowledge-message-bubble">${quote}${esc(knowledgeMessageText(message))}${knowledgeCard}</div>`
      : message.text && !message.quiz ? `<div class="message-bubble ${message.assetId ? "message-caption" : ""}">${quote}${esc(message.text)}${message.translation ? `<span class="message-translation">${esc(message.translation)}</span>` : ""}${sourceTags}</div>` : "";
    const note = message.note ? `<div class="message-note">${esc(message.note)}</div>` : "";
    const moodIcon = state.settings.moodBadges !== false && message.senderId !== "system" && !["read", "gringottsBalance"].includes(message.special) ? moodBadgeEmoji(message.note) : "";
    const avatarCell = `<span class="message-avatar-wrap">${avatarMarkup(person, "tiny")}${moodIcon ? `<span class="mood-badge" title="${esc(message.note)}" aria-hidden="true">${moodIcon}</span>` : ""}</span>`;
    const saveAction = mine && message.text && !message.quiz ? `<button class="message-action" type="button" data-save-message="${esc(message.id)}" aria-label="把这条消息收进字卡" title="收进字卡">存卡</button>` : "";
    const quoteAction = !mine && message.text && !message.quiz && !["read", "gringottsBalance"].includes(message.special) ? `<button class="message-action quote-message-action" type="button" data-quote-message="${esc(message.id)}" title="引用这句字卡">引用</button>` : "";
    return `${showTime ? `<div class="message-time">${esc(formatMessageDivider(message.createdAt))}</div>` : ""}<div class="message-row ${mine ? "mine" : ""}" data-message-id="${esc(message.id)}">${avatarCell}<div class="message-body"><div class="message-content">${sender}${quiz}${image}${text}${note}</div><div class="message-actions">${quoteAction}${saveAction}<button class="message-action delete-message-action" type="button" data-delete-message="${esc(message.id)}" aria-label="删除这条消息" title="删除这条消息">删除</button></div></div></div>`;
  }

  function renderMessages() {
    const conversation = conversationById(activeConversationId);
    if (!conversation) return;
    const messages = state.messages.filter(item => item.conversationId === conversation.id && !item.deletedAt).sort((a, b) => a.createdAt - b.createdAt);
    let previous = null;
    els.messageList.innerHTML = messages.map(message => {
      const showTime = !previous || message.createdAt - previous.createdAt > 5 * 60 * 1000 || !sameDay(new Date(message.createdAt), new Date(previous.createdAt));
      const html = messageMarkup(message, conversation, showTime);
      previous = message;
      return html;
    }).join("");
    hydrateImages(els.messageList);
    scrollMessagesToBottom();
  }

  function scrollMessagesToBottom() {
    requestAnimationFrame(() => {
      if (!els.conversationView.hidden) els.messageScroll.scrollTop = els.messageScroll.scrollHeight;
    });
  }

  function renderTyping() {
    const conversation = conversationById(activeConversationId);
    const typers = typingNames.get(activeConversationId);
    const count = typers?.size || 0;
    els.typingIndicator.hidden = !count;
    if (!conversation) return;
    if (conversation.type === "group") {
      const members = conversation.participantIds.map(characterById).filter(item => item && !item.deletedAt);
      const subtitle = count ? `当前有 ${count} 人正在输入…` : `${members.length} 名成员 · ${members.map(item => item.name).join("、") || "暂无可用成员"}`;
      els.conversationSubtitle.textContent = subtitle;
      if (count) els.typingText.textContent = subtitle;
    } else {
      const character = privateCharacter(conversation);
      els.conversationSubtitle.textContent = statusForCharacter(character);
      if (count) {
        const settings = ZikaUtils.normalizeReplySettings(conversation.replySettings);
        els.typingText.textContent = `${[...typers.values()][0]} ${settings.typingText}`;
      }
    }
    if (count) scrollMessagesToBottom();
  }

  function callStatusLabel(status, direction = "out") {
    if (status === "rejected") return direction === "in" ? "我拒绝了" : "对方拒绝";
    return ({ calling: "呼叫中", ringing: "等待接听", connected: "通话中", completed: "已完成", busy: "对方忙线", cancelled: "已取消", missed: "未接听", partnerEnded: "对方已挂断", interrupted: "通话中断" })[status] || "已结束";
  }

  function addCallSystemMessage(conversation, text, createdAt = Date.now()) {
    if (!conversation) return;
    state.messages.push({
      id: uid("message"),
      conversationId: conversation.id,
      senderId: "system",
      text,
      createdAt,
      deletedAt: null
    });
    conversation.updatedAt = createdAt;
    markConversationUnread(conversation.id);
  }

  function pickPreset(values, fallback = "") {
    const pool = Array.isArray(values) ? values.map(value => String(value || "").trim()).filter(Boolean) : [];
    return pool.length ? pool[Math.floor(Math.random() * pool.length)] : fallback;
  }

  function renderCallScene() {
    const video = activeCall?.kind === "video";
    els.callScene.hidden = !video;
    if (!video) return;
    els.callExpression.textContent = activeCall.expression || "平静";
    els.callLocation.textContent = activeCall.location || "未设置";
    els.callOutfit.textContent = activeCall.outfit || "未设置";
  }

  function updateCallExpression(now = Date.now()) {
    if (!activeCall || activeCall.kind !== "video") return;
    const pool = state.settings.notePresets.map(item => String(item || "").trim()).filter(Boolean);
    const candidates = pool.length > 1 ? pool.filter(item => item !== activeCall.expression) : pool;
    activeCall.expression = candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : "平静";
    activeCall.nextExpressionAt = now + (20 + Math.floor(Math.random() * 21)) * 1000;
    els.callExpression.textContent = activeCall.expression;
  }

  function clearCallViewPosition() {
    for (const property of ["left", "top", "right", "bottom"]) els.callView.style.removeProperty(property);
  }

  function applyCallMiniPosition() {
    if (!activeCall?.minimized || !activeCall.miniPosition) return;
    const bounds = els.callView.parentElement.getBoundingClientRect();
    const rect = els.callView.getBoundingClientRect();
    const left = Math.max(8, Math.min(bounds.width - rect.width - 8, activeCall.miniPosition.left));
    const top = Math.max(8, Math.min(bounds.height - rect.height - 8, activeCall.miniPosition.top));
    activeCall.miniPosition = { left, top };
    els.callView.style.left = `${left}px`;
    els.callView.style.top = `${top}px`;
    els.callView.style.right = "auto";
    els.callView.style.bottom = "auto";
  }

  function setCallMinimized(minimized) {
    if (!activeCall) return;
    activeCall.minimized = Boolean(minimized);
    els.callView.classList.toggle("is-minimized", activeCall.minimized);
    els.callView.setAttribute("aria-label", activeCall.minimized ? "已最小化的模拟通话，可拖动位置" : "模拟通话");
    if (activeCall.minimized) requestAnimationFrame(applyCallMiniPosition);
    else clearCallViewPosition();
  }

  function beginCallDrag(event) {
    if (!activeCall?.minimized || event.button !== 0) return;
    const bounds = els.callView.parentElement.getBoundingClientRect();
    const rect = els.callView.getBoundingClientRect();
    callDrag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      left: rect.left - bounds.left,
      top: rect.top - bounds.top,
      moved: false
    };
    els.callExpandBtn.setPointerCapture(event.pointerId);
    event.preventDefault();
  }

  function moveCallDrag(event) {
    if (!callDrag || callDrag.pointerId !== event.pointerId || !activeCall?.minimized) return;
    const dx = event.clientX - callDrag.startX;
    const dy = event.clientY - callDrag.startY;
    if (!callDrag.moved && Math.hypot(dx, dy) < 5) return;
    callDrag.moved = true;
    els.callView.classList.add("is-dragging");
    activeCall.miniPosition = { left: callDrag.left + dx, top: callDrag.top + dy };
    applyCallMiniPosition();
  }

  function endCallDrag(event) {
    if (!callDrag || callDrag.pointerId !== event.pointerId) return;
    if (callDrag.moved) {
      suppressCallExpandClick = true;
      setTimeout(() => { suppressCallExpandClick = false; }, 0);
    }
    callDrag = null;
    els.callView.classList.remove("is-dragging");
    if (els.callExpandBtn.hasPointerCapture(event.pointerId)) els.callExpandBtn.releasePointerCapture(event.pointerId);
  }

  function updateCallDuration() {
    if (!activeCall?.connectedAt) return;
    const now = Date.now();
    els.callDuration.textContent = formatDuration((now - activeCall.connectedAt) / 1000);
    if (activeCall.nextExpressionAt && now >= activeCall.nextExpressionAt) updateCallExpression(now);
    if (activeCall.nextHangupCheckAt && now >= activeCall.nextHangupCheckAt) {
      activeCall.nextHangupCheckAt = now + 60000;
      const conversation = conversationById(activeCall.conversationId);
      const settings = ZikaUtils.normalizeReplySettings(conversation?.replySettings);
      if (Math.random() * 100 < settings.callAutoHangupChance) {
        finishCall("partnerEnded");
        return;
      }
    }
  }

  function discardActiveCall() {
    if (activeCall) {
      clearTimeout(activeCall.timer);
      clearInterval(activeCall.interval);
    }
    activeCall = null;
    callDrag = null;
    ZikaSFX.stopRing();
    els.callView.hidden = true;
    els.callView.classList.remove("is-minimized", "is-dragging");
    els.callScene.hidden = true;
    clearCallViewPosition();
  }

  async function finishCall(status) {
    if (!activeCall) return;
    const call = activeCall;
    clearTimeout(call.timer);
    clearInterval(call.interval);
    ZikaSFX.stopRing();
    const record = state.calls.find(item => item.id === call.id);
    const endedAt = Date.now();
    const duration = call.connectedAt ? Math.max(0, Math.floor((endedAt - call.connectedAt) / 1000)) : 0;
    if (record) {
      record.status = status;
      record.endedAt = endedAt;
      record.duration = duration;
    }
    const conversation = conversationById(call.conversationId);
    const label = call.kind === "video" ? "视频通话" : "语音通话";
    addCallSystemMessage(conversation, `${label} · ${callStatusLabel(status, call.direction)}${call.connectedAt ? ` · ${formatDuration(duration)}` : ""}`, endedAt);
    activeCall = null;
    callDrag = null;
    els.callView.hidden = true;
    els.callView.classList.remove("is-minimized", "is-dragging");
    els.callScene.hidden = true;
    clearCallViewPosition();
    $("callIncomingActions").hidden = true;
    $("callHangupBtn").hidden = false;
    await persist();
    renderAll();
  }

  async function connectActiveCall(id) {
    if (!activeCall || activeCall.id !== id || !["calling", "ringing"].includes(activeCall.status)) return;
    clearTimeout(activeCall.timer);
    const record = state.calls.find(item => item.id === id);
    activeCall.status = "connected";
    activeCall.connectedAt = Date.now();
    activeCall.nextHangupCheckAt = activeCall.connectedAt + 180000;
    if (record) {
      record.status = "connected";
      record.connectedAt = activeCall.connectedAt;
    }
    ZikaSFX.stopRing();
    $("callIncomingActions").hidden = true;
    $("callHangupBtn").hidden = false;
    $("callHangupBtn").textContent = "挂断";
    els.callStatus.textContent = "正在通话…";
    updateCallDuration();
    activeCall.interval = setInterval(updateCallDuration, 1000);
    await persist();
  }

  async function resolveOutgoingCall(id) {
    if (!activeCall || activeCall.id !== id || activeCall.status !== "calling") return;
    const roll = Math.random() * 100;
    if (roll >= 70) await finishCall(roll < 85 ? "busy" : "rejected");
    else await connectActiveCall(id);
  }

  async function answerIncomingCall() {
    if (!activeCall || activeCall.direction !== "in" || activeCall.status !== "ringing") return;
    await connectActiveCall(activeCall.id);
  }

  function endActiveCallByUser() {
    if (!activeCall) return;
    const status = activeCall.connectedAt ? "completed" : activeCall.direction === "in" ? "rejected" : "cancelled";
    return finishCall(status);
  }

  async function beginCall(kind, direction, conversationId) {
    const conversation = conversationById(conversationId);
    if (!conversation || conversation.deletedAt) return false;
    if (conversation.type !== "private") {
      if (direction === "out") toast("群聊不支持通话，请到角色私聊里拨打");
      return false;
    }
    if (activeCall) {
      if (direction === "out") toast("已经有一场通话了");
      return false;
    }
    const participants = conversation.participantIds.map(characterById).filter(character => character && !character.deletedAt);
    if (!participants.length) {
      if (direction === "out") toast("这个会话里还没有能接听的角色");
      return false;
    }
    const incoming = direction === "in";
    const now = Date.now();
    const record = {
      id: uid("call"),
      conversationId: conversation.id,
      title: conversationTitle(conversation),
      participantIds: participants.map(character => character.id),
      kind: kind === "video" ? "video" : "voice",
      direction: incoming ? "in" : "out",
      status: incoming ? "ringing" : "calling",
      createdAt: now,
      connectedAt: 0,
      endedAt: 0,
      duration: 0,
      deletedAt: null
    };
    state.calls.push(record);
    const character = participants[0];
    activeCall = {
      id: record.id,
      conversationId: conversation.id,
      kind: record.kind,
      direction: record.direction,
      status: record.status,
      connectedAt: 0,
      timer: 0,
      interval: 0,
      nextHangupCheckAt: 0,
      minimized: false,
      miniPosition: null,
      location: pickPreset(character.videoLocations, "未设置"),
      outfit: pickPreset(character.videoOutfits, "未设置"),
      expression: pickPreset(state.settings.notePresets, "平静"),
      nextExpressionAt: now + (20 + Math.floor(Math.random() * 21)) * 1000
    };
    const label = record.kind === "video" ? "视频通话" : "语音通话";
    addCallSystemMessage(conversation, incoming ? `${conversationTitle(conversation)} 发来${label}` : `我发起了${label}`, now);
    if (!els.imageViewer.hidden) closeImageViewer();
    els.callView.classList.toggle("is-video", record.kind === "video");
    els.callView.classList.remove("is-minimized", "is-dragging");
    clearCallViewPosition();
    els.callView.setAttribute("aria-label", "模拟通话");
    els.callKind.textContent = label;
    els.callName.textContent = conversationTitle(conversation);
    els.callAvatar.innerHTML = conversationAvatarMarkup(conversation, "call-avatar");
    els.callStatus.textContent = incoming ? "等待你接听…" : "正在呼叫…";
    els.callDuration.textContent = "00:00";
    els.callSelfView.hidden = record.kind !== "video";
    els.callSelfView.innerHTML = avatarMarkup({ name: state.settings.meName || "我", avatarId: state.settings.meAvatarId, color: "#c695ad" }, "call-self-avatar");
    renderCallScene();
    $("callIncomingActions").hidden = !incoming;
    $("callHangupBtn").hidden = incoming;
    $("callHangupBtn").textContent = "取消";
    els.callView.hidden = false;
    hydrateImages(els.callView);
    playSound("ring", true);
    await persist();
    renderAll();
    if (!activeCall || activeCall.id !== record.id) return false;
    activeCall.timer = incoming
      ? setTimeout(() => finishCall("missed"), 30000)
      : setTimeout(() => resolveOutgoingCall(record.id), 1800 + Math.floor(Math.random() * 1500));
    return true;
  }

  async function startCall(kind) {
    return beginCall(kind, "out", activeConversationId);
  }

  async function startIncomingCall(conversationId, kind = "voice") {
    return beginCall(kind, "in", conversationId);
  }

  async function callSchedulerTick() {
    if (callSchedulerBusy || !state) return;
    callSchedulerBusy = true;
    try {
      const now = Date.now();
      let dirty = false;
      for (const conversation of activeConversations().filter(item => item.type === "private")) {
        const next = state.settings.nextCallAtBy[conversation.id];
        if (typeof next !== "number") {
          state.settings.nextCallAtBy[conversation.id] = now + (3 + Math.random() * 12) * 60000;
          dirty = true;
          continue;
        }
        if (now < next) continue;
        const settings = ZikaUtils.normalizeReplySettings(conversation.replySettings);
        let delivered = false;
        if (!activeCall && Math.random() * 100 < settings.callIncomingChance) {
          delivered = await startIncomingCall(conversation.id, Math.random() < 0.25 ? "video" : "voice");
        }
        const delay = delivered ? 30 + Math.random() * 90 : activeCall ? 5 + Math.random() * 5 : 10 + Math.random() * 20;
        state.settings.nextCallAtBy[conversation.id] = now + delay * 60000;
        dirty = true;
      }
      if (dirty) await persist();
    } finally {
      callSchedulerBusy = false;
    }
  }

  function startCallScheduler() {
    callSchedulerTick().catch(error => console.warn("来电调度初始化失败", error));
    setInterval(() => callSchedulerTick().catch(error => console.warn("来电调度失败", error)), 60000);
  }

  function callRecordDuration(record) {
    if (record.status === "connected" && activeCall?.id === record.id) return Math.max(0, Math.floor((Date.now() - record.connectedAt) / 1000));
    return Number(record.duration) || 0;
  }

  function callStatsByCharacter(records) {
    const stats = new Map();
    for (const record of records) {
      const conversation = conversationById(record.conversationId);
      const characterId = record.participantIds?.[0] || privateCharacter(conversation)?.id || "";
      const key = characterId || record.conversationId;
      if (!stats.has(key)) stats.set(key, { name: characterById(characterId)?.name || record.title || "未知角色", total: 0, connected: 0, duration: 0 });
      const item = stats.get(key);
      item.total += 1;
      if (record.connectedAt) {
        item.connected += 1;
        item.duration += callRecordDuration(record);
      }
    }
    return [...stats.values()].sort((a, b) => b.duration - a.duration || a.name.localeCompare(b.name, "zh-CN"));
  }

  function openCallStats(conversationId = null) {
    const records = state.calls.filter(record => !record.deletedAt && (!conversationId || record.conversationId === conversationId)).sort((a, b) => b.createdAt - a.createdAt);
    const connected = records.filter(record => record.connectedAt);
    const duration = connected.reduce((sum, record) => sum + callRecordDuration(record), 0);
    const voice = records.filter(record => record.kind === "voice").length;
    const video = records.filter(record => record.kind === "video").length;
    const characterStats = callStatsByCharacter(records);
    const title = conversationId ? `${conversationTitle(conversationById(conversationId))} · 通话统计` : "通话统计";
    const characterMarkup = characterStats.length ? `<section class="call-character-stats"><h3>分角色时长</h3>${characterStats.map(item => `<article class="call-character-stat"><div><strong>${esc(item.name)}</strong><small>接通 ${item.connected} 次 · 共 ${item.total} 次</small></div><span>${esc(formatDuration(item.duration))}</span></article>`).join("")}</section>` : "";
    openSheet(title, `<div class="form-stack"><div class="call-stats-grid"><div class="data-stat"><strong>${records.length}</strong><span>总计</span></div><div class="data-stat"><strong>${connected.length}</strong><span>接通</span></div><div class="data-stat"><strong>${esc(formatDuration(duration))}</strong><span>累计时长</span></div></div><p class="data-note">语音 ${voice} 次 · 视频 ${video} 次。时长按接通到挂断计算，未接通不计时。</p>${characterMarkup}</div>`);
  }

  async function clearLegacyCallHistory() {
    if (state.settings.callHistoryReset20261119 === true) return;
    state.calls = [];
    state.settings.nextCallAtBy = {};
    state.settings.callHistoryReset20261119 = true;
    await persist();
  }

  async function recoverInterruptedCalls() {
    let changed = false;
    for (const record of state.calls) {
      if (!["calling", "ringing", "connected"].includes(record.status)) continue;
      record.status = "interrupted";
      record.endedAt = Date.now();
      record.duration = record.connectedAt ? Math.max(0, Math.floor((record.endedAt - record.connectedAt) / 1000)) : 0;
      changed = true;
    }
    if (changed) await persist();
  }

  function addReplyTimer(conversationId, timer) {
    const timers = replyTimers.get(conversationId) || [];
    timers.push(timer);
    replyTimers.set(conversationId, timers);
  }

  function removeReplyTimer(conversationId, timer) {
    const timers = replyTimers.get(conversationId);
    if (!timers) return;
    const remaining = timers.filter(item => item !== timer);
    if (remaining.length) replyTimers.set(conversationId, remaining);
    else replyTimers.delete(conversationId);
  }

  function replyQueueKey(conversationId, characterId) {
    return `${conversationId}:${characterId}`;
  }

  function cancelReplyJob(conversationId, includeQuizzes = true) {
    const timers = replyTimers.get(conversationId) || [];
    for (const timer of timers) clearTimeout(timer);
    replyTimers.delete(conversationId);
    for (const key of replyQueueEnds.keys()) {
      if (key.startsWith(`${conversationId}:`)) replyQueueEnds.delete(key);
    }
    if (includeQuizzes) {
      for (const [messageId, timer] of quizTimers) {
        const message = state.messages.find(item => item.id === messageId);
        if (!message || message.conversationId === conversationId) {
          clearTimeout(timer);
          quizTimers.delete(messageId);
        }
      }
    }
    typingNames.delete(conversationId);
    typingJobCounts.delete(conversationId);
    if (activeConversationId === conversationId) renderTyping();
  }

  function clearAllReplyJobs() {
    const conversationIds = new Set([...replyTimers.keys(), ...typingNames.keys()]);
    for (const id of conversationIds) cancelReplyJob(id);
    for (const timer of quizTimers.values()) clearTimeout(timer);
    quizTimers.clear();
    typingNames.clear();
    typingJobCounts.clear();
    replyQueueEnds.clear();
  }

  function pickReplyCards(character, settings) {
    const pool = cardsForCharacter(character.id);
    if (!pool.length) return { character, cards: [] };
    const recent = recentCards.get(character.id) || [];
    let available = recent.length >= pool.length ? [...pool] : pool.filter(card => !recent.includes(card.id));
    if (!available.length) available = [...pool];
    const count = settings.countMin + Math.floor(Math.random() * (settings.countMax - settings.countMin + 1));
    const picked = [];
    while (picked.length < count && available.length) {
      const index = Math.floor(Math.random() * available.length);
      const [card] = available.splice(index, 1);
      picked.push(card);
      if (!available.length && picked.length < count) available = pool.filter(card => !picked.includes(card));
    }
    const nextRecent = [...recent, ...picked.map(card => card.id)].slice(-8);
    recentCards.set(character.id, nextRecent);
    return { character, cards: picked };
  }

  function scheduleReadReceipt(conversation, text) {
    let candidates = conversation.participantIds.map(characterById).filter(character => character && !character.deletedAt);
    const lowered = String(text || "").toLocaleLowerCase();
    const mentioned = candidates.filter(character => lowered.includes(`@${character.name.toLocaleLowerCase()}`));
    if (mentioned.length) candidates = mentioned;
    if (!candidates.length) return;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    const presets = state.settings.readPresets.map(preset => String(preset || "").trim()).filter(Boolean);
    const receipt = presets.length ? presets[Math.floor(Math.random() * presets.length)] : "已读不回";
    const queueKey = replyQueueKey(conversation.id, chosen.id);
    const queuedDelay = Math.max(0, (replyQueueEnds.get(queueKey) || 0) - Date.now());
    const delay = queuedDelay + 1000 + Math.floor(Math.random() * 3000);
    replyQueueEnds.set(queueKey, Date.now() + delay);
    const timer = setTimeout(async () => {
      removeReplyTimer(conversation.id, timer);
      const current = conversationById(conversation.id);
      const character = characterById(chosen.id);
      if (!current || current.deletedAt || !character || character.deletedAt) return;
      state.messages.push({
        id: uid("message"),
        conversationId: current.id,
        senderId: character.id,
        senderName: character.name,
        text: receipt,
        special: "read",
        source: "readReceipt",
        createdAt: Date.now(),
        deletedAt: null
      });
      current.updatedAt = Date.now();
      markConversationUnread(current.id);
      await persist();
      renderAll();
    }, delay);
    addReplyTimer(conversation.id, timer);
  }

  function scheduleReplies(conversation, text, options = {}) {
    if (!conversation || conversation.deletedAt) return false;
    const proactive = options.proactive === true;
    const groupMember = Boolean(options.responderId);
    const settings = ZikaUtils.normalizeReplySettings(conversation.replySettings);
    if (!proactive && conversation.type !== "group" && Math.random() * 100 < settings.ignoreChance) {
      scheduleReadReceipt(conversation, text);
      return true;
    }
    let candidates = conversation.participantIds.map(characterById).filter(character => character && !character.deletedAt);
    const lowered = String(text || "").toLocaleLowerCase();
    const mentioned = candidates.filter(character => lowered.includes(`@${character.name.toLocaleLowerCase()}`));
    if (conversation.type === "group" && !groupMember) {
      let scheduled = false;
      for (const character of candidates) {
        const mustReply = mentioned.some(item => item.id === character.id);
        if (!mustReply && Math.random() * 100 >= settings.groupReplyChance) continue;
        scheduled = scheduleReplies(conversation, text, { responderId: character.id }) || scheduled;
      }
      return scheduled;
    }
    if (groupMember) candidates = candidates.filter(character => character.id === options.responderId);
    else if (mentioned.length) candidates = mentioned;
    if (!candidates.length) return false;
    const randomCount = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
    const knowledgePool = proactive && conversation.type === "private" && !groupMember ? knowledgeCards() : [];
    const useKnowledge = knowledgePool.length > 0 && Math.random() * 100 < settings.knowledgeChance;
    let chosen;
    const outgoing = [];
    const withEmoji = (character, text) => {
      if (!text) return "";
      const pool = emojiCardsForCharacter(character.id);
      if (!pool.length || Math.random() * 100 >= settings.emojiChance) return text;
      return `${text} ${pool[Math.floor(Math.random() * pool.length)].text}`;
    };
    const withKaomoji = (character, text) => {
      if (!text) return "";
      const pool = kaomojiCardsForCharacter(character.id);
      if (!pool.length || Math.random() * 100 >= settings.kaomojiChance) return text;
      return `${text} ${pool[Math.floor(Math.random() * pool.length)].text}`;
    };
    const drawText = character => {
      const combine = settings.mergeCards && Math.random() * 100 < settings.multiChance;
      const drawSettings = combine
        ? { ...settings, countMin: settings.multiMin, countMax: settings.multiMax }
        : { ...settings, countMin: 1, countMax: 1 };
      const reply = pickReplyCards(character, drawSettings);
      const multi = combine && reply.cards.length > 1;
      const text = multi
        ? ZikaUtils.composeReplyText(reply.cards.map(card => card.text), settings)
        : reply.cards[0]?.text || "";
      const translation = reply.cards.map(formatCardTranslation).filter(Boolean).join("\n");
      return { text: withKaomoji(character, withEmoji(character, text)), translation, multi };
    };
    const drawDictionary = (character, pool) => {
      const entries = ZikaUtils.pickDictionaryEntries(pool, settings.dictionaryMin, settings.dictionaryMax);
      const single = settings.dictionarySingle && (!settings.dictionaryMulti || Math.random() >= 0.2);
      if (single) {
        const dictionaryTag = entries.every(text => text.length > 4) ? "词典拼句" : "词典拼词";
        return [{
          text: withEmoji(character, ZikaUtils.joinCardTexts(entries)),
          source: "dictionary",
          replyTags: [dictionaryTag, ...(entries.length > 1 ? ["多字卡回复"] : [])]
        }];
      }
      return entries.map(text => ({
        text: withEmoji(character, text),
        source: "dictionary",
        replyTags: ["词典", "词典逐卡连发"]
      }));
    };
    if (useKnowledge) {
      chosen = candidates[0];
      const card = knowledgePool[Math.floor(Math.random() * knowledgePool.length)];
      const presets = state.settings.knowledgePresets.map(preset => String(preset || "").trim()).filter(Boolean);
      const preset = presets.length ? presets[Math.floor(Math.random() * presets.length)] : "想让你复习这个";
      outgoing.push({ text: formatKnowledgePush(card, preset), source: "knowledge", knowledgeId: card.id, knowledgeTitle: card.title, knowledgeText: card.text, knowledgeSource: card.source || "" });
    } else {
      const available = candidates.map(character => ({
        character,
        main: cardsForCharacter(character.id),
        dictionary: dictionaryPoolForCharacter(character, settings),
        stickers: mediaCardsForCharacter("sticker", character.id),
        images: mediaCardsForCharacter("image", character.id)
      })).filter(item => item.main.length || item.dictionary.length || item.stickers.length || item.images.length);
      if (!available.length) {
        const shouldWarn = !proactive && (!groupMember || mentioned.some(item => item.id === options.responderId));
        if (shouldWarn && mentioned.length) toast(`${groupMember ? candidates[0].name : mentioned[0].name} 还没有可用内容，先去仓库加一些吧`, 3200);
        else if (shouldWarn) toast("这些角色还没有可用内容，先去仓库加一些吧", 3200);
        return false;
      }
      const selected = available[Math.floor(Math.random() * available.length)];
      chosen = selected.character;
      const messageCount = randomCount(settings.countMin, settings.countMax);
      for (let index = 0; index < messageCount; index++) {
        if (selected.dictionary.length && Math.random() * 100 < settings.dictionaryChance) {
          outgoing.push(...drawDictionary(chosen, selected.dictionary));
          continue;
        }
        let kind = selected.images.length && Math.random() * 100 < settings.imageChance
          ? "image"
          : selected.stickers.length && Math.random() * 100 < settings.stickerChance ? "sticker" : "text";
        if (kind === "text" && !selected.main.length && selected.dictionary.length) {
          outgoing.push(...drawDictionary(chosen, selected.dictionary));
          continue;
        }
        if (kind === "text" && !selected.main.length) {
          if (selected.images.length) kind = "image";
          else if (selected.stickers.length) kind = "sticker";
          else continue;
        }
        if (kind === "image" || kind === "sticker") {
          const pool = kind === "image" ? selected.images : selected.stickers;
          const card = pool[Math.floor(Math.random() * pool.length)];
          const caption = settings.mediaCaption ? drawText(chosen) : { text: "", multi: false };
          outgoing.push({ text: caption.text, translation: caption.translation || "", assetId: card.assetId, mediaKind: kind, source: kind, replyTags: caption.multi ? ["多字卡回复"] : [] });
        } else {
          const reply = drawText(chosen);
          if (reply.text) {
            const sticker = settings.mediaCaption && selected.stickers.length && Math.random() * 100 < settings.stickerWithTextChance
              ? selected.stickers[Math.floor(Math.random() * selected.stickers.length)]
              : null;
            outgoing.push({ text: reply.text, translation: reply.translation, source: "cards", replyTags: reply.multi ? ["多字卡回复"] : [], assetId: sticker?.assetId || "", mediaKind: sticker ? "sticker" : "" });
          }
        }
      }
    }
    if (Math.random() * 100 < settings.balanceChance) {
      const balance = ledgerBalance();
      outgoing.unshift({
        text: `[查询了你的古灵阁余额，有${formatMoney(balance)}]`,
        source: "gringotts",
        special: "gringottsBalance",
        balance
      });
    }
    if (!outgoing.length) return false;
    const quoteCardIndex = outgoing.findIndex(card => !card.special);
    const quoteCandidates = state.messages.filter(message => message.conversationId === conversation.id && message.senderId === "me" && !message.deletedAt && !message.quiz && message.text).sort((a, b) => a.createdAt - b.createdAt).slice(-10);
    const quoted = !proactive && quoteCandidates.length && Math.random() * 100 < settings.quoteChance
      ? quoteCandidates[Math.floor(Math.random() * quoteCandidates.length)]
      : null;
    const notePool = state.settings.notePresets.filter(note => note);
    if (!typingNames.has(conversation.id)) typingNames.set(conversation.id, new Map());
    if (!typingJobCounts.has(conversation.id)) typingJobCounts.set(conversation.id, new Map());
    typingNames.get(conversation.id).set(chosen.id, chosen.name);
    const jobCounts = typingJobCounts.get(conversation.id);
    jobCounts.set(chosen.id, (jobCounts.get(chosen.id) || 0) + 1);
    renderTyping();
    const queueKey = replyQueueKey(conversation.id, chosen.id);
    let finalDelay = 0;
    let elapsed = Math.max(0, (replyQueueEnds.get(queueKey) || 0) - Date.now());
    outgoing.forEach((card, index) => {
      const min = index === 0 ? settings.delayMin : settings.gapMin;
      const max = index === 0 ? settings.delayMax : settings.gapMax;
      elapsed += randomCount(min, max) * 1000;
      const delay = elapsed;
      finalDelay = delay;
      const timer = setTimeout(async () => {
        removeReplyTimer(conversation.id, timer);
        const current = conversationById(conversation.id);
        const currentCharacter = characterById(chosen.id);
        if (!current || current.deletedAt || !currentCharacter || currentCharacter.deletedAt) return;
        const createdMessage = {
          id: uid("message"),
          conversationId: current.id,
          senderId: currentCharacter.id,
          senderName: currentCharacter.name,
          text: card.text || "",
          translation: card.translation || "",
          source: card.source || (card.dictionary ? "dictionary" : "cards"),
          special: card.special || "",
          balance: Number.isFinite(card.balance) ? card.balance : null,
          replyTags: Array.isArray(card.replyTags) ? card.replyTags : [],
          knowledgeId: card.knowledgeId || "",
          knowledgeTitle: card.knowledgeTitle || "",
          knowledgeText: card.knowledgeText || "",
          knowledgeSource: card.knowledgeSource || "",
          proactive,
          mediaKind: card.mediaKind || "",
          note: !card.special && notePool.length && Math.random() * 100 < settings.noteChance ? notePool[Math.floor(Math.random() * notePool.length)] : "",
          quoteMessageId: index === quoteCardIndex && quoted ? quoted.id : "",
          quoteText: index === quoteCardIndex && quoted ? quoted.text.slice(0, 160) : "",
          assetId: card.assetId || "",
          createdAt: Date.now(),
          deletedAt: null
        };
        state.messages.push(createdMessage);
        current.updatedAt = Date.now();
        markConversationUnread(current.id);
        playConversationSound(current, "in");
        await persist();
        renderAll();
        maybeTriggerEmojiRain(createdMessage);
      }, delay);
      addReplyTimer(conversation.id, timer);
    });
    replyQueueEnds.set(queueKey, Date.now() + finalDelay + 500);
    const finishTimer = setTimeout(() => {
      removeReplyTimer(conversation.id, finishTimer);
      const typers = typingNames.get(conversation.id);
      const counts = typingJobCounts.get(conversation.id);
      const remaining = (counts?.get(chosen.id) || 1) - 1;
      if (remaining > 0) counts.set(chosen.id, remaining);
      else {
        counts?.delete(chosen.id);
        typers?.delete(chosen.id);
      }
      if (!typers?.size) {
        typingNames.delete(conversation.id);
        typingJobCounts.delete(conversation.id);
      }
      if (activeConversationId === conversation.id) renderTyping();
    }, finalDelay + 500);
    addReplyTimer(conversation.id, finishTimer);
    return true;
  }

  function maybeLearnUserLanguage(conversation, message) {
    if (state.settings.dreamLearn === false) return null;
    const chance = Number(state.settings.dreamLearnChance ?? 15);
    if (!(chance > 0) || Math.random() * 100 >= chance) return null;
    const content = String(message.text || "");
    const trimmed = content.trim();
    if (!trimmed || trimmed.length > 200 || message.quiz) return null;
    let learners = conversation.participantIds.map(characterById).filter(character => character && !character.deletedAt);
    if (!learners.length) return null;
    if (conversation.type === "group") {
      const lowered = content.toLocaleLowerCase();
      const mentioned = learners.filter(character => lowered.includes(`@${character.name.toLocaleLowerCase()}`));
      if (mentioned.length) learners = mentioned;
    }
    const learner = learners[Math.floor(Math.random() * learners.length)];
    const alreadyLearned = activeCards().some(card => card.characterId === learner.id && (card.group || "默认") === "学语" && card.text === content);
    if (alreadyLearned) return null;
    const now = Date.now();
    const card = {
      id: uid("card"),
      kind: "card",
      text: content,
      characterId: learner.id,
      group: "学语",
      translation: "",
      translationLanguage: "",
      enabled: true,
      sourceMessageId: message.id,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
    state.cards.push(card);
    state.messages.push({
      id: uid("message"),
      conversationId: conversation.id,
      senderId: "system",
      senderName: "系统",
      text: `[${learner.name} 学习了你的语言]`,
      assetId: "",
      createdAt: now,
      deletedAt: null
    });
    conversation.updatedAt = now;
    return { learner, card };
  }

  function scheduleLearnedEcho(conversation, learner, text) {
    const settings = ZikaUtils.normalizeReplySettings(conversation.replySettings);
    const queueKey = replyQueueKey(conversation.id, learner.id);
    const earliest = Date.now() + Math.max(1.2, settings.delayMin + 0.3) * 1000;
    const startAt = Math.max(earliest, replyQueueEnds.get(queueKey) || 0);
    const delay = Math.max(1200, startAt - Date.now());
    replyQueueEnds.set(queueKey, startAt + 500);
    const timer = setTimeout(async () => {
      removeReplyTimer(conversation.id, timer);
      const current = conversationById(conversation.id);
      const currentCharacter = characterById(learner.id);
      if (!current || current.deletedAt || !currentCharacter || currentCharacter.deletedAt) return;
      const notePool = state.settings.notePresets.filter(note => note);
      const createdMessage = {
        id: uid("message"),
        conversationId: current.id,
        senderId: currentCharacter.id,
        senderName: currentCharacter.name,
        text,
        translation: "",
        source: "cards",
        special: "",
        balance: null,
        replyTags: ["学语"],
        knowledgeId: "",
        knowledgeTitle: "",
        knowledgeText: "",
        knowledgeSource: "",
        proactive: false,
        mediaKind: "",
        note: notePool.length && Math.random() * 100 < settings.noteChance ? notePool[Math.floor(Math.random() * notePool.length)] : "",
        quoteMessageId: "",
        quoteText: "",
        assetId: "",
        createdAt: Date.now(),
        deletedAt: null
      };
      state.messages.push(createdMessage);
      current.updatedAt = createdMessage.createdAt;
      markConversationUnread(current.id);
      playConversationSound(current, "in");
      await persist();
      renderAll();
      maybeTriggerEmojiRain(createdMessage);
    }, delay);
    addReplyTimer(conversation.id, timer);
  }

  async function sendCurrentMessage(assetId = "") {
    const conversation = conversationById(activeConversationId);
    if (!conversation || conversation.deletedAt || composerBusy) return;
    const text = clampText(els.messageInput.value, 4000);
    if (!text && !assetId) return;
    const message = {
      id: uid("message"),
      conversationId: conversation.id,
      senderId: "me",
      senderName: state.settings.meName || "我",
      text,
      assetId,
      quoteMessageId: pendingQuote?.id || "",
      quoteText: pendingQuote?.text || "",
      createdAt: Date.now(),
      deletedAt: null
    };
    state.messages.push(message);
    conversation.updatedAt = message.createdAt;
    els.messageInput.value = "";
    els.messageInput.style.height = "auto";
    setPendingQuote();
    const learned = maybeLearnUserLanguage(conversation, message);
    await persist();
    renderAll();
    maybeTriggerEmojiRain(message);
    playConversationSound(conversation, "out");
    if (learned) scheduleLearnedEcho(conversation, learned.learner, learned.card.text);
    scheduleReplies(conversation, text);
  }

  function openComposerMenu() {
    if (composerBusy) return;
    openSheet("发点什么", `
      <div class="form-stack">
        <button class="setting-button" id="chooseChatImageBtn" type="button">发送图片</button>
        <button class="setting-button" id="createQuizBtn" type="button">出一份问卷</button>
        <p class="data-note">可以出选择题、1～10 分满意度问卷，或让角色抽取自己的字卡作文字回答。</p>
      </div>`);
    $("chooseChatImageBtn").addEventListener("click", async () => {
      await closeSheet();
      els.chatImageInput.value = "";
      els.chatImageInput.click();
    });
    $("createQuizBtn").addEventListener("click", openQuizForm);
  }

  function openQuizForm() {
    const conversation = conversationById(activeConversationId);
    if (!conversation || conversation.deletedAt) return;
    const candidates = conversation.participantIds.map(characterById).filter(character => character && !character.deletedAt);
    if (!candidates.length) {
      toast("这个会话里还没有能作答的角色");
      return;
    }
    const privatePerson = privateCharacter(conversation);
    openSheet("出一份问卷", `
      <form class="form-stack" id="quizForm">
        <label class="field"><span>问卷类型</span><select id="quizType"><option value="choice">选择题</option><option value="rating">满意度评分（1～10 分）</option><option value="text">文字回答（抽取角色字卡）</option></select></label>
        <label class="field"><span>问题</span><textarea id="quizQuestion" maxlength="500" required placeholder="你想问ta什么？"></textarea></label>
        <label class="field" id="quizOptionsField"><span>选项</span><textarea id="quizOptions" maxlength="606" required placeholder="一行一个选项，例如：&#10;想出去散步&#10;在家看电影&#10;先睡一觉"></textarea><small>一行一个，2～6项；重复选项会自动合并。</small></label>
        <p class="data-note" id="quizTypeHint"></p>
        ${conversation.type === "group" ? `<label class="field"><span>谁来作答</span><select id="quizResponder"><option value="">随机一名成员</option>${candidates.map(character => `<option value="${esc(character.id)}">${esc(character.name)}</option>`).join("")}</select></label>` : `<p class="data-note">由 ${esc(privatePerson?.name || "对方")} 作答。</p>`}
        <div class="form-actions">
          <button class="small-button" id="cancelQuizBtn" type="button">取消</button>
          <button class="small-button primary" type="submit">发出问卷</button>
        </div>
      </form>`);
    const syncQuizType = () => {
      const type = $("quizType").value;
      $("quizOptionsField").hidden = type !== "choice";
      $("quizOptions").required = type === "choice";
      $("quizTypeHint").textContent = ({
        choice: "对方会在回复延迟后随机选一项。",
        rating: "对方会在回复延迟后随机给出 1～10 分。",
        text: "对方会从当前可用的专属与公用字卡里抽答；多字卡概率沿用这个会话的回复手感。"
      })[type];
    };
    $("quizType").addEventListener("change", syncQuizType);
    syncQuizType();
    $("cancelQuizBtn").addEventListener("click", closeSheet);
    $("quizForm").addEventListener("submit", async event => {
      event.preventDefault();
      const type = $("quizType").value;
      const question = clampText($("quizQuestion").value, 500);
      const options = type === "choice" ? ZikaUtils.parseQuizOptions($("quizOptions").value) : [];
      if (!question) {
        toast("先写上问题");
        return;
      }
      if (type === "choice" && options.length < 2) {
        toast("至少写两个不同的选项");
        return;
      }
      const responderId = conversation.type === "private" ? privatePerson.id : $("quizResponder").value;
      if (type === "text") {
        const eligible = candidates.filter(character => cardsForCharacter(character.id).length);
        if (!eligible.length) {
          toast("这些角色还没有可抽取的字卡，先去仓库加一些吧");
          return;
        }
        if (responderId && !eligible.some(character => character.id === responderId)) {
          toast("这个角色还没有可抽取的字卡，先去仓库加一些吧");
          return;
        }
      }
      const now = Date.now();
      const message = {
        id: uid("message"),
        conversationId: conversation.id,
        senderId: "me",
        senderName: state.settings.meName || "我",
        text: question,
        quiz: {
          type,
          options,
          responderId,
          answer: "",
          answerCardCount: 0,
          answeredAt: null,
          error: ""
        },
        assetId: "",
        createdAt: now,
        deletedAt: null
      };
      state.messages.push(message);
      conversation.updatedAt = now;
      await persist();
      await closeSheet();
      renderAll();
      scheduleQuizAnswer(message.id);
    });
  }

  function scheduleQuizAnswer(messageId) {
    const message = state.messages.find(item => item.id === messageId && !item.deletedAt);
    const conversation = message && conversationById(message.conversationId);
    if (!message?.quiz || quizHasAnswer(message.quiz) || !conversation || conversation.deletedAt) return;
    const type = quizType(message.quiz);
    const candidates = conversation.participantIds.map(characterById).filter(character => character && !character.deletedAt);
    const eligible = type === "text" ? candidates.filter(character => cardsForCharacter(character.id).length) : candidates;
    const responder = candidates.find(character => character.id === message.quiz.responderId) || eligible[Math.floor(Math.random() * eligible.length)];
    if (!responder) return;
    const settings = ZikaUtils.normalizeReplySettings(conversation.replySettings);
    const delay = (settings.delayMin + Math.floor(Math.random() * (settings.delayMax - settings.delayMin + 1))) * 1000;
    const timer = setTimeout(async () => {
      quizTimers.delete(messageId);
      const current = state.messages.find(item => item.id === messageId && !item.deletedAt);
      const currentResponder = characterById(responder.id);
      if (!current?.quiz || quizHasAnswer(current.quiz) || !currentResponder || currentResponder.deletedAt) return;
      current.quiz.responderId = responder.id;
      current.quiz.error = "";
      if (type === "rating") {
        current.quiz.answer = 1 + Math.floor(Math.random() * 10);
      } else if (type === "text") {
        const combine = settings.mergeCards && Math.random() * 100 < settings.multiChance;
        const drawSettings = combine
          ? { ...settings, countMin: settings.multiMin, countMax: settings.multiMax }
          : { ...settings, countMin: 1, countMax: 1 };
        const reply = pickReplyCards(currentResponder, drawSettings);
        if (!reply.cards.length) {
          current.quiz.answer = "";
          current.quiz.answerCardCount = 0;
          current.quiz.error = "这个角色当前没有可用字卡，暂时无法作答";
        } else {
          current.quiz.answer = reply.cards.length > 1
            ? ZikaUtils.composeReplyText(reply.cards.map(card => card.text), settings)
            : reply.cards[0].text;
          current.quiz.answerCardIds = reply.cards.map(card => card.id);
          current.quiz.answerCardCount = reply.cards.length;
        }
      } else {
        current.quiz.answer = current.quiz.options[Math.floor(Math.random() * current.quiz.options.length)];
      }
      current.quiz.answeredAt = current.quiz.error ? null : Date.now();
      const currentConversation = conversationById(current.conversationId);
      if (currentConversation) {
        currentConversation.updatedAt = Date.now();
        markConversationUnread(currentConversation.id);
      }
      await persist();
      renderAll();
    }, delay);
    quizTimers.set(messageId, timer);
  }

  function requestReply() {
    const conversation = conversationById(activeConversationId);
    if (!conversation || conversation.deletedAt || composerBusy) return;
    scheduleReplies(conversation, "");
  }

  function openReplySettings(conversationId) {
    const conversation = conversationById(conversationId);
    if (!conversation || conversation.deletedAt) return;
    const settings = ZikaUtils.normalizeReplySettings(conversation.replySettings);
    const isPrivate = conversation.type === "private";
    openSheet(isPrivate ? "回复与通话手感" : "回复手感", `
      <form class="form-stack" id="replySettingsForm">
        <p class="data-note">这套规则只用于「${esc(conversationTitle(conversation))}」。${isPrivate ? "发送消息、点击说话和主动私聊都会使用它。" : "发送消息和点击说话按钮都会使用它。"}</p>
        <div class="field-grid">
          <label class="field"><span>首条最短延迟（秒）</span><input id="replyDelayMin" type="number" min="0" max="300" step="1" value="${settings.delayMin}" required></label>
          <label class="field"><span>首条最长延迟（秒）</span><input id="replyDelayMax" type="number" min="0" max="300" step="1" value="${settings.delayMax}" required></label>
          <label class="field"><span>后续最短间隔（秒）</span><input id="replyGapMin" type="number" min="0" max="300" step="1" value="${settings.gapMin}" required></label>
          <label class="field"><span>后续最长间隔（秒）</span><input id="replyGapMax" type="number" min="0" max="300" step="1" value="${settings.gapMax}" required></label>
          <label class="field"><span>最少回复条数</span><input id="replyCountMin" type="number" min="1" max="10" step="1" value="${settings.countMin}" required></label>
          <label class="field"><span>最多回复条数</span><input id="replyCountMax" type="number" min="1" max="10" step="1" value="${settings.countMax}" required></label>
          ${isPrivate ? `<label class="field"><span>已读不回概率（%）</span><input id="replyIgnoreChance" type="number" min="0" max="100" step="1" value="${settings.ignoreChance}" required></label>` : `<label class="field"><span>每名成员回复概率（%）</span><input id="replyGroupReplyChance" type="number" min="0" max="100" step="1" value="${settings.groupReplyChance}" required><small>每名成员独立判定；@角色名必回。</small></label>`}
          <label class="field"><span>引用回复概率（%）</span><input id="replyQuoteChance" type="number" min="0" max="100" step="1" value="${settings.quoteChance}" required></label>
          <label class="field"><span>情绪／意图小注概率（%）</span><input id="replyNoteChance" type="number" min="0" max="100" step="1" value="${settings.noteChance}" required></label>
          <label class="field"><span>古灵阁查询概率（%）</span><input id="replyBalanceChance" type="number" min="0" max="100" step="1" value="${settings.balanceChance}" required><small>每次回复独立判定；查询卡片会作为额外一条消息发出，0% 关闭。</small></label>
        </div>
        <label class="toggle-field"><input id="replyMergeCards" type="checkbox" ${settings.mergeCards ? "checked" : ""}><span><strong>多字卡回复</strong><small>开启后，每条回复按下面的概率抽多张字卡并拼成一条；它也是词典回复的总开关。</small></span></label>
        <div class="field-grid">
          <label class="field"><span>多字卡概率（%）</span><input id="replyMultiChance" type="number" min="0" max="100" step="1" value="${settings.multiChance}" required></label>
          <label class="field"><span>按标点拆句概率（%）</span><input id="replySplitChance" type="number" min="0" max="100" step="1" value="${settings.splitChance}" required></label>
          <label class="field"><span>每次最少字卡</span><input id="replyMultiMin" type="number" min="1" max="10" step="1" value="${settings.multiMin}" required></label>
          <label class="field"><span>每次最多字卡</span><input id="replyMultiMax" type="number" min="1" max="10" step="1" value="${settings.multiMax}" required></label>
        </div>
        <label class="toggle-field"><input id="replySplitCards" type="checkbox" ${settings.splitCards ? "checked" : ""}><span><strong>按自然标点拆开长字卡</strong><small>只在句号、逗号、分号、省略号和换行等边界拆句，保持各句原有顺序，不从词语中间切断。</small></span></label>
        <label class="toggle-field"><input id="replyRandomPunctuation" type="checkbox" ${settings.randomPunctuation ? "checked" : ""}><span><strong>随机拼接符号</strong><small>没有句尾标点的片段之间随机使用逗号、省略号、波浪号或空格；已有标点会保留，不重复叠加。</small></span></label>
        <div class="field-grid">
          <label class="field"><span>词典触发概率（%）</span><input id="replyDictionaryChance" type="number" min="0" max="100" step="1" value="${settings.dictionaryChance}" required></label>
          <span></span>
          <label class="field"><span>词典最少抽取</span><input id="replyDictionaryMin" type="number" min="1" max="10" step="1" value="${settings.dictionaryMin}" required></label>
          <label class="field"><span>词典最多抽取</span><input id="replyDictionaryMax" type="number" min="1" max="10" step="1" value="${settings.dictionaryMax}" required></label>
        </div>
        <label class="toggle-field"><input id="replyDictionaryMixShort" type="checkbox" ${settings.dictionaryMixShort ? "checked" : ""}><span><strong>词典混入短字卡</strong><small>按 mochi 的规则，混入 2～26 字且至少两个汉字的启用字卡；emoji、颜文字、图片和其他媒体不会混入。关闭多字卡回复时，词典也停用。</small></span></label>
        <label class="toggle-field"><input id="replyDictionarySingle" type="checkbox" ${settings.dictionarySingle ? "checked" : ""}><span><strong>词典单气泡拼字</strong><small>把抽中的词条拼进同一条消息，显示「词典拼词」或「词典拼句」。</small></span></label>
        <label class="toggle-field"><input id="replyDictionaryMulti" type="checkbox" ${settings.dictionaryMulti ? "checked" : ""}><span><strong>词典逐卡连发</strong><small>每张词条单独发一条，显示「词典」与「词典逐卡连发」。两种形态都开启时，80% 单气泡、20% 逐卡连发。</small></span></label>
        <div class="field-grid">
          <label class="field"><span>emoji 后缀概率（%）</span><input id="replyEmojiChance" type="number" min="0" max="100" step="1" value="${settings.emojiChance}" required></label>
          <label class="field"><span>颜文字后缀概率（%）</span><input id="replyKaomojiChance" type="number" min="0" max="100" step="1" value="${settings.kaomojiChance}" required><small>只跟在普通字卡与媒体配文后，0% 关闭。</small></label>
          <label class="field"><span>表情包概率（%）</span><input id="replyStickerChance" type="number" min="0" max="100" step="1" value="${settings.stickerChance}" required></label>
          <label class="field"><span>字卡附表情包概率（%）</span><input id="replyStickerWithTextChance" type="number" min="0" max="100" step="1" value="${settings.stickerWithTextChance}" required><small>普通字卡回复按此概率额外附一张表情包，100% 表示有可用表情包时必带。</small></label>
          <label class="field"><span>图片概率（%）</span><input id="replyImageChance" type="number" min="0" max="100" step="1" value="${settings.imageChance}" required></label>
          <span></span>
        </div>
        <label class="toggle-field"><input id="replyMediaCaption" type="checkbox" ${settings.mediaCaption ? "checked" : ""}><span><strong>图片、表情包与字卡可以同发</strong><small>开启后，媒体触发时会带字卡，普通字卡也可按上方概率附表情包；关闭时媒体只单独发送。图片概率先于表情包判定。</small></span></label>
        ${isPrivate ? `<div class="field-grid"><label class="field"><span>主动消息概率（%）</span><input id="replyProactiveChance" type="number" min="0" max="100" step="1" value="${settings.proactiveChance}" required></label>
        <label class="field"><span>知识推送概率（%）</span><input id="replyKnowledgeChance" type="number" min="0" max="100" step="1" value="${settings.knowledgeChance}" required></label></div>
        <p class="data-note">私聊角色每隔 60～180 分钟判定一次，默认 35% 概率主动开口；0% 关闭。主动开口后再按知识推送概率决定发普通主动消息还是复习一张知识字卡，默认 20%，0% 关闭。主动消息不会引用旧话，正在回复或通话时会稍后再试。</p>
        <div class="field-grid">
          <label class="field"><span>主动来电概率（%）</span><input id="replyCallIncomingChance" type="number" min="0" max="100" step="1" value="${settings.callIncomingChance}" required></label>
          <label class="field"><span>对方主动挂断概率（%）</span><input id="replyCallAutoHangupChance" type="number" min="0" max="100" step="1" value="${settings.callAutoHangupChance}" required></label>
        </div>
        <p class="data-note">来电按私聊独立调度，语音与视频都可能出现；0% 关闭主动来电。接通满 3 分钟后，每分钟按挂断概率判定一次，0% 表示对方不会主动挂断。</p>` : ""}
        <p class="data-note">每条回复独立判定是否触发词典，词条不重复；只使用当前角色可用的公用与专属词条。普通单字卡不显示来源，实际拼入至少两张字卡时才显示「多字卡回复」。两种词典形态都关闭时，词典不参与回复。</p>
        <label class="field"><span>正在输入的文案</span><input id="replyTypingText" maxlength="30" value="${esc(settings.typingText)}" placeholder="正在输入…"><small>引用从近十条文字消息中挑选；小注从预设库随机抽取，概率为0%即关闭。</small></label>
        <div class="form-actions">
          <button class="small-button" id="cancelReplySettingsBtn" type="button">取消</button>
          <button class="small-button primary" type="submit">保存这套手感</button>
        </div>
      </form>`);
    $("cancelReplySettingsBtn").addEventListener("click", closeSheet);
    $("replySettingsForm").addEventListener("submit", async event => {
      event.preventDefault();
      conversation.replySettings = ZikaUtils.normalizeReplySettings({
        delayMin: $("replyDelayMin").value,
        delayMax: $("replyDelayMax").value,
        gapMin: $("replyGapMin").value,
        gapMax: $("replyGapMax").value,
        countMin: $("replyCountMin").value,
        countMax: $("replyCountMax").value,
        ignoreChance: isPrivate ? $("replyIgnoreChance").value : settings.ignoreChance,
        groupReplyChance: isPrivate ? settings.groupReplyChance : $("replyGroupReplyChance").value,
        quoteChance: $("replyQuoteChance").value,
        noteChance: $("replyNoteChance").value,
        balanceChance: $("replyBalanceChance").value,
        mergeCards: $("replyMergeCards").checked,
        multiChance: $("replyMultiChance").value,
        multiMin: $("replyMultiMin").value,
        multiMax: $("replyMultiMax").value,
        splitCards: $("replySplitCards").checked,
        splitChance: $("replySplitChance").value,
        randomPunctuation: $("replyRandomPunctuation").checked,
        dictionaryChance: $("replyDictionaryChance").value,
        dictionaryMin: $("replyDictionaryMin").value,
        dictionaryMax: $("replyDictionaryMax").value,
        dictionaryMixShort: $("replyDictionaryMixShort").checked,
        dictionarySingle: $("replyDictionarySingle").checked,
        dictionaryMulti: $("replyDictionaryMulti").checked,
        emojiChance: $("replyEmojiChance").value,
        kaomojiChance: $("replyKaomojiChance").value,
        stickerChance: $("replyStickerChance").value,
        stickerWithTextChance: $("replyStickerWithTextChance").value,
        imageChance: $("replyImageChance").value,
        mediaCaption: $("replyMediaCaption").checked,
        proactiveChance: isPrivate ? $("replyProactiveChance").value : settings.proactiveChance,
        knowledgeChance: isPrivate ? $("replyKnowledgeChance").value : settings.knowledgeChance,
        callIncomingChance: isPrivate ? $("replyCallIncomingChance").value : settings.callIncomingChance,
        callAutoHangupChance: isPrivate ? $("replyCallAutoHangupChance").value : settings.callAutoHangupChance,
        typingText: $("replyTypingText").value
      });
      cancelReplyJob(conversation.id);
      await persist();
      await closeSheet();
      renderAll();
      toast("这个会话的回复手感已经保存");
    });
  }

  function openConversationMenu() {
    const conversation = conversationById(activeConversationId);
    if (!conversation) return;
    const character = privateCharacter(conversation);
    openSheet("会话设置", `
      <div class="import-summary"><strong>${esc(conversationTitle(conversation))}</strong><br>${conversation.type === "group" ? `${conversation.participantIds.length} 名成员` : "私聊"} · ${state.messages.filter(item => item.conversationId === conversation.id && !item.deletedAt).length} 条消息</div>
      <div class="form-stack" style="margin-top:14px">
        ${conversation.type === "group" ? '<button class="setting-button" id="editGroupFromMenuBtn" type="button">编辑群名和成员</button>' : '<button class="setting-button" id="editCharacterFromMenuBtn" type="button">编辑这个角色</button>'}
        <button class="setting-button" id="replySettingsBtn" type="button">${conversation.type === "group" ? "回复手感：延迟、连句与词典" : "回复与通话：主动消息、来电与挂断"}</button>
        ${conversation.type === "private" ? '<button class="setting-button" id="callHistoryBtn" type="button">这个会话的通话统计</button>' : ""}
        <button class="setting-button" id="clearConversationMessagesBtn" type="button">一键清空这个会话的聊天记录</button>
        <button class="danger-button" id="deleteConversationFromMenuBtn" type="button">把这个会话放进回收站</button>
      </div>`);
    if (conversation.type === "group") $("editGroupFromMenuBtn").addEventListener("click", () => openGroupForm(conversation.id));
    else $("editCharacterFromMenuBtn").addEventListener("click", () => openCharacterForm(character.id));
    $("replySettingsBtn").addEventListener("click", () => openReplySettings(conversation.id));
    if (conversation.type === "private") $("callHistoryBtn").addEventListener("click", () => openCallStats(conversation.id));
    $("clearConversationMessagesBtn").addEventListener("click", async () => {
      await closeSheet();
      await clearConversationMessages(conversation.id);
    });
    $("deleteConversationFromMenuBtn").addEventListener("click", async () => {
      await closeSheet();
      await deleteConversation(conversation.id);
    });
  }

  async function openImage(assetId) {
    const url = await getAssetURL(assetId);
    if (!url) {
      toast("没有找到这张图片，可以检查备份或快照");
      return;
    }
    els.viewerImage.src = url;
    els.imageViewer.hidden = false;
  }

  function closeImageViewer() {
    els.imageViewer.hidden = true;
    els.viewerImage.removeAttribute("src");
  }

  function autoResizeComposer() {
    els.messageInput.style.height = "auto";
    els.messageInput.style.height = `${Math.min(112, els.messageInput.scrollHeight)}px`;
  }

  function bindEvents() {
    document.addEventListener("click", async event => {
      const target = event.target;
      const nav = target.closest("[data-nav]");
      if (nav) {
        navigate(nav.dataset.nav);
        return;
      }
      const ledgerTabButton = target.closest("[data-ledger-tab]");
      if (ledgerTabButton) {
        ledgerTab = ledgerTabButton.dataset.ledgerTab === "bookkeeping" ? "bookkeeping" : "gringotts";
        renderLedger();
        return;
      }
      const editLedgerAccountButton = target.closest("[data-edit-ledger-account]");
      if (editLedgerAccountButton) {
        openLedgerAccountForm(editLedgerAccountButton.dataset.editLedgerAccount);
        return;
      }
      const accountEntryButton = target.closest("[data-ledger-entry-account]");
      if (accountEntryButton) {
        openLedgerEntryForm(accountEntryButton.dataset.ledgerEntryAccount);
        return;
      }
      const deleteLedgerButton = target.closest("[data-delete-ledger-entry]");
      if (deleteLedgerButton) {
        await deleteLedgerEntry(deleteLedgerButton.dataset.deleteLedgerEntry);
        return;
      }
      const openGringottsButton = target.closest("[data-open-gringotts]");
      if (openGringottsButton) {
        ledgerTab = "gringotts";
        navigate("ledger");
        return;
      }
      const action = target.closest("[data-action]");
      if (action) {
        if (action.dataset.action === "new-character") openCharacterForm();
        else if (action.dataset.action === "new-group") openGroupForm();
        else if (action.dataset.action === "batch-cards") openBatchCards();
        else if (action.dataset.action === "new-knowledge") openKnowledgeCardForm();
        else if (action.dataset.action === "new-moment") openMomentComposer();
        else if (action.dataset.action === "new-letter") openLetterComposer();
        return;
      }
      const selectConversationButton = target.closest("[data-select-conversation]");
      if (selectConversationButton) {
        toggleConversationSelection(selectConversationButton.dataset.selectConversation);
        return;
      }
      const conversationActionsButton = target.closest("[data-conversation-actions]");
      if (conversationActionsButton) {
        openConversationActions(conversationActionsButton.dataset.conversationActions);
        return;
      }
      const conversationButton = target.closest("[data-conversation-id]");
      if (conversationButton) {
        openConversation(conversationButton.dataset.conversationId);
        return;
      }
      const chatCharacter = target.closest("[data-chat-character]");
      if (chatCharacter) {
        await openCharacterChat(chatCharacter.dataset.chatCharacter);
        return;
      }
      const editCharacter = target.closest("[data-edit-character]");
      if (editCharacter) {
        openCharacterForm(editCharacter.dataset.editCharacter);
        return;
      }
      const groupMenuButton = target.closest("[data-group-menu]");
      if (groupMenuButton) {
        openGroupActions(groupMenuButton.dataset.groupMenu);
        return;
      }
      const cardMenuButton = target.closest("[data-card-menu]");
      if (cardMenuButton) {
        openCardItemMenu(cardMenuButton.dataset.cardMenu);
        return;
      }
      const renameGroupButton = target.closest("[data-rename-group]");
      if (renameGroupButton) {
        openRenameGroup(renameGroupButton.dataset.renameGroup);
        return;
      }
      const batchGroupButton = target.closest("[data-batch-group]");
      if (batchGroupButton) {
        const [owner, group] = JSON.parse(batchGroupButton.dataset.batchGroup);
        openBatchCards({ owner, group });
        return;
      }
      const collapseButton = target.closest("[data-collapse-type]");
      if (collapseButton) {
        await toggleCardCollapse(collapseButton.dataset.collapseType, collapseButton.dataset.collapseKey);
        return;
      }
      const groupListButton = target.closest("[data-toggle-group-list]");
      if (groupListButton) {
        const key = groupListButton.dataset.toggleGroupList;
        if (compactOpenGroups.has(key)) compactOpenGroups.delete(key);
        else compactOpenGroups.add(key);
        renderCards();
        return;
      }
      const cardText = target.closest("[data-expand-card-text]");
      if (cardText) {
        cardText.classList.toggle("is-expanded");
        return;
      }
      const toggleCardButton = target.closest("[data-toggle-card-enabled]");
      if (toggleCardButton) {
        const card = state.cards.find(item => item.id === toggleCardButton.dataset.toggleCardEnabled && !item.deletedAt);
        if (card) await changeCardsEnabled([card], !isCardEnabled(card));
        return;
      }
      const editCard = target.closest("[data-edit-card]");
      if (editCard) {
        openCardForm(editCard.dataset.editCard);
        return;
      }
      const deleteCardButton = target.closest("[data-delete-card]");
      if (deleteCardButton) {
        await deleteCard(deleteCardButton.dataset.deleteCard);
        return;
      }
      const restoreTrashButton = target.closest("[data-restore-trash]");
      if (restoreTrashButton) {
        await restoreTrash(restoreTrashButton.dataset.restoreTrash);
        return;
      }
      const purgeTrashButton = target.closest("[data-purge-trash]");
      if (purgeTrashButton) {
        await purgeTrash(purgeTrashButton.dataset.purgeTrash);
        return;
      }
      const restoreSnapshotButton = target.closest("[data-restore-snapshot]");
      if (restoreSnapshotButton) {
        await restoreSnapshotById(restoreSnapshotButton.dataset.restoreSnapshot);
        return;
      }
      const quoteMessageButton = target.closest("[data-quote-message]");
      if (quoteMessageButton) {
        const message = state.messages.find(item => item.id === quoteMessageButton.dataset.quoteMessage && !item.deletedAt);
        if (message) setPendingQuote(message);
        return;
      }
      const saveMessageButton = target.closest("[data-save-message]");
      if (saveMessageButton) {
        saveMessageToCard(saveMessageButton.dataset.saveMessage);
        return;
      }
      const deleteMessageButton = target.closest("[data-delete-message]");
      if (deleteMessageButton) {
        await deleteMessage(deleteMessageButton.dataset.deleteMessage);
        return;
      }
      const expandMomentButton = target.closest("[data-expand-moment]");
      if (expandMomentButton) {
        const momentId = expandMomentButton.dataset.expandMoment;
        const willExpand = !expandedMomentIds.has(momentId);
        if (willExpand) expandedMomentIds.add(momentId);
        else expandedMomentIds.delete(momentId);
        const wrap = expandMomentButton.closest(".moment-text-wrap");
        wrap?.querySelector(".moment-text")?.classList.toggle("is-collapsed", !willExpand);
        expandMomentButton.textContent = willExpand ? "收起" : "更多";
        expandMomentButton.setAttribute("aria-expanded", String(willExpand));
        return;
      }
      const momentMenuButton = target.closest("[data-moment-menu]");
      if (momentMenuButton) {
        toggleMomentMenu(momentMenuButton.dataset.momentMenu);
        return;
      }
      const commentToggleButton = target.closest("[data-comment-toggle]");
      if (commentToggleButton) {
        toggleMomentCommentComposer(commentToggleButton.dataset.commentToggle);
        return;
      }
      const cancelReplyButton = target.closest("[data-cancel-reply]");
      if (cancelReplyButton) {
        const momentId = cancelReplyButton.dataset.cancelReply;
        momentReplyTargets.delete(momentId);
        renderMoments();
        els.momentList.querySelector(`[data-comment-input="${CSS.escape(momentId)}"]`)?.focus();
        return;
      }
      const likeMomentButton = target.closest("[data-like-moment]");
      if (likeMomentButton) {
        await toggleMomentLike(likeMomentButton.dataset.likeMoment, "me");
        return;
      }
      const replyCommentButton = target.closest("[data-reply-comment]");
      if (replyCommentButton) {
        toggleMomentCommentComposer(replyCommentButton.dataset.replyComment, replyCommentButton.dataset.commentAuthor);
        return;
      }
      const deleteMomentButton = target.closest("[data-delete-moment]");
      if (deleteMomentButton) {
        openMomentMenuId = null;
        await deleteMoment(deleteMomentButton.dataset.deleteMoment);
        return;
      }
      const openKnowledgeButton = target.closest("[data-open-knowledge]");
      if (openKnowledgeButton) {
        openKnowledgeMessage(openKnowledgeButton.dataset.openKnowledge);
        return;
      }
      const openMomentButton = target.closest("[data-open-moment]");
      if (openMomentButton) {
        openMomentById(openMomentButton.dataset.openMoment);
        return;
      }
      const openLetterButton = target.closest("[data-open-letter]");
      if (openLetterButton) {
        openLetterById(openLetterButton.dataset.openLetter);
        return;
      }
      const selectLetterButton = target.closest("[data-select-letter]");
      if (selectLetterButton) {
        toggleLetterSelection(selectLetterButton.dataset.selectLetter);
        return;
      }
      const letterActionsButton = target.closest("[data-letter-actions]");
      if (letterActionsButton) {
        openLetterActions(letterActionsButton.dataset.letterActions);
        return;
      }
      const letterTabButton = target.closest("[data-letter-tab]");
      if (letterTabButton) {
        letterFilterTab = letterTabButton.dataset.letterTab;
        renderLetters();
        return;
      }
      const viewLetterButton = target.closest("[data-view-letter]");
      if (viewLetterButton) {
        openLetterById(viewLetterButton.dataset.viewLetter);
        return;
      }
      const imageButton = target.closest("[data-view-image]");
      if (imageButton) await openImage(imageButton.dataset.viewImage);

      const momentTapTarget = !imageButton && target.closest("[data-moment-tap]");
      if (momentTapTarget && !target.closest("button, a, input, textarea")) {
        toggleMomentMenu(momentTapTarget.dataset.momentTap);
        return;
      }
      if (openMomentMenuId && !target.closest(".moment-actions-popover")) {
        openMomentMenuId = null;
        syncMomentMenuDOM();
      }

      const plainBubble = !imageButton && target.closest(".message-content")?.querySelector(":scope > .message-bubble:not(button):not(.knowledge-message-bubble):not(.gringotts-message-card)");
      if (plainBubble && target.closest(".message-bubble") === plainBubble) {
        const row = plainBubble.closest(".message-row");
        const willOpen = !row.classList.contains("is-actions-open");
        els.messageList.querySelectorAll(".message-row.is-actions-open").forEach(item => item.classList.remove("is-actions-open"));
        row.classList.toggle("is-actions-open", willOpen);
      } else if (!target.closest(".message-actions")) {
        els.messageList.querySelectorAll(".message-row.is-actions-open").forEach(item => item.classList.remove("is-actions-open"));
      }
    });

    document.addEventListener("input", event => {
      const input = event.target.closest?.("[data-comment-input]");
      if (input) momentDrafts.set(input.dataset.commentInput, input.value);
    });

    document.addEventListener("submit", async event => {
      const form = event.target.closest("[data-comment-form]");
      if (!form) return;
      event.preventDefault();
      const momentId = form.dataset.commentForm;
      const input = form.querySelector("[data-comment-input]");
      const text = clampText(input.value, 500);
      if (!text) {
        toast("先写一句评论");
        return;
      }
      const replyTo = input.dataset.replyTo || momentReplyTargets.get(momentId) || null;
      input.value = "";
      await addMomentComment(momentId, "me", text, replyTo);
    });

    $("newCharacterBtn").addEventListener("click", () => openCharacterForm());
    $("newGroupBtn").addEventListener("click", () => openGroupForm());
    els.conversationSearch.addEventListener("input", event => {
      conversationQuery = event.target.value;
      renderConversationList();
    });
    els.characterSearch.addEventListener("input", event => {
      characterQuery = event.target.value;
      renderCharacters();
    });
    els.conversationManageBtn.addEventListener("click", () => {
      if (conversationManageMode) exitConversationManageMode();
      else {
        conversationManageMode = true;
        renderConversationList();
      }
    });
    els.selectAllConversationsBtn.addEventListener("click", () => {
      const query = conversationQuery.trim().toLowerCase();
      const visible = sortedConversations().filter(item => !query || conversationTitle(item).toLowerCase().includes(query) || messagePreview(item).toLowerCase().includes(query));
      const allSelected = visible.length > 0 && visible.every(item => selectedConversationIds.has(item.id));
      for (const item of visible) {
        if (allSelected) selectedConversationIds.delete(item.id);
        else selectedConversationIds.add(item.id);
      }
      renderConversationList();
    });
    els.batchClearMessagesBtn.addEventListener("click", async () => {
      const ok = await clearConversationRecords([...selectedConversationIds]);
      if (ok) exitConversationManageMode();
    });
    els.batchDeleteConversationsBtn.addEventListener("click", async () => {
      const ok = await deleteConversationsToTrash([...selectedConversationIds]);
      if (ok) exitConversationManageMode();
    });
    $("newMomentBtn").addEventListener("click", openMomentComposer);
    $("newLetterBtn").addEventListener("click", openLetterComposer);
    $("newLedgerEntryBtn").addEventListener("click", () => openLedgerEntryForm());
    $("newLedgerTransferBtn").addEventListener("click", openLedgerTransferForm);
    $("newLedgerAccountBtn").addEventListener("click", () => openLedgerAccountForm());
    els.clearLedgerBtn.addEventListener("click", clearLedger);
    els.ledgerAccountFilter.addEventListener("change", () => {
      ledgerSelectedAccount = els.ledgerAccountFilter.value;
      renderLedger();
    });
    els.ledgerDateFilter.addEventListener("change", () => {
      ledgerSelectedDate = els.ledgerDateFilter.value || localDayKey();
      renderLedger();
    });
    els.ledgerMonthFilter.addEventListener("change", () => {
      ledgerSelectedMonth = els.ledgerMonthFilter.value || localDayKey().slice(0, 7);
      renderLedger();
    });
    els.letterCharacterFilter.addEventListener("change", renderLetters);
    els.letterSearch.addEventListener("input", event => {
      letterQuery = event.target.value;
      renderLetters();
    });
    els.letterManageBtn.addEventListener("click", () => {
      if (letterManageMode) exitLetterManageMode();
      else {
        letterManageMode = true;
        renderLetters();
      }
    });
    els.selectAllLettersBtn.addEventListener("click", () => {
      const visible = filteredLetters();
      const allSelected = visible.length > 0 && visible.every(item => selectedLetterIds.has(item.id));
      for (const item of visible) {
        if (allSelected) selectedLetterIds.delete(item.id);
        else selectedLetterIds.add(item.id);
      }
      renderLetters();
    });
    els.batchReadLettersBtn.addEventListener("click", async () => {
      await markLettersRead([...selectedLetterIds]);
      exitLetterManageMode();
    });
    els.batchDeleteLettersBtn.addEventListener("click", async () => {
      const ok = await deleteLettersToTrash([...selectedLetterIds]);
      if (ok) exitLetterManageMode();
    });
    els.letterMarkAllReadBtn.addEventListener("click", async () => {
      await markLettersRead(activeLetters().map(letter => letter.id));
      toast("全部信件已标为已读");
    });
    $("closeLetterReaderBtn").addEventListener("click", closeLetterReader);
    $("letterReaderMenuBtn").addEventListener("click", () => {
      if (letterReaderId) openLetterActions(letterReaderId);
    });
    els.letterPrevBtn.addEventListener("click", () => stepLetterReader(-1));
    els.letterNextBtn.addEventListener("click", () => stepLetterReader(1));
    els.letterReplyBtn.addEventListener("click", () => {
      const letter = state.letters.find(item => item.id === letterReaderId && !item.deletedAt);
      if (letter) openLetterComposer(letter.characterId);
    });
    $("newCardBtn").addEventListener("click", () => openCardForm());
    $("cardToolsBtn").addEventListener("click", openCardTools);
    $("cardDensityBtn").addEventListener("click", async () => {
      state.settings.libraryCompact = state.settings.libraryCompact === false;
      compactOpenGroups.clear();
      await persist();
      renderCards();
    });
    $("collapseAllCardsBtn").addEventListener("click", toggleAllCardOwners);
    $("soundSettingsBtn").addEventListener("click", openSoundSettings);
    document.querySelectorAll("[data-library-kind]").forEach(button => {
      button.addEventListener("click", () => {
        libraryKind = ["card", "dictionary", "emoji", "kaomoji", "sticker", "image", "knowledge"].includes(button.dataset.libraryKind) ? button.dataset.libraryKind : "card";
        compactOpenGroups.clear();
        renderCards();
        $("view-cards").scrollTop = 0;
      });
    });
    $("editProfileBtn").addEventListener("click", openProfileForm);
    $("homeTrashBtn").addEventListener("click", openTrash);
    $("trashBtn").addEventListener("click", openTrash);
    $("snapshotsBtn").addEventListener("click", openSnapshots);
    $("exportBtn").addEventListener("click", exportBackup);
    $("importBtn").addEventListener("click", () => {
      els.importInput.value = "";
      els.importInput.click();
    });
    $("clearAllBtn").addEventListener("click", clearAll);
    $("appearanceSettingsBtn").addEventListener("click", openAppearanceSheet);
    $("bubbleSettingsBtn").addEventListener("click", openBubbleSheet);
    $("interactionSettingsBtn").addEventListener("click", openInteractionSheet);
    $("storageSettingsBtn").addEventListener("click", openStorageSheet);
    $("homeWallpaperBtn").addEventListener("click", () => {
      els.wallpaperInput.value = "";
      els.wallpaperInput.click();
    });
    document.addEventListener("click", async event => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      const themeButton = target.closest("[data-theme-value]");
      if (themeButton) {
        state.settings.theme = themeButton.dataset.themeValue;
        await persist();
        applyTheme();
        return;
      }
      const bubbleButton = target.closest("[data-bubble-value]");
      if (bubbleButton) {
        state.settings.bubbleStyle = bubbleButton.dataset.bubbleValue;
        await persist();
        applyTheme();
      }
    });

    document.addEventListener("change", async event => {
      const gate = event.target.closest("[data-card-gate]");
      if (!gate) return;
      const type = gate.dataset.cardGate;
      const key = gate.dataset.gateKey;
      let cards = [];
      if (type === "owner") {
        cards = activeLibraryCards().filter(card => cardOwnerKey(card) === key);
      } else {
        const [owner, group] = JSON.parse(key);
        cards = activeLibraryCards().filter(card => cardOwnerKey(card) === owner && (card.group || "默认") === group);
      }
      await changeCardsEnabled(cards, gate.checked);
    });

    els.cardSearch.addEventListener("input", renderCards);
    els.cardOwnerFilter.addEventListener("change", renderCards);
    els.cardGroupFilter.addEventListener("change", renderCards);
    $("backFromChatBtn").addEventListener("click", () => {
      closeConversation();
      navigate("chats");
    });
    $("conversationMenuBtn").addEventListener("click", openConversationMenu);
    $("voiceCallBtn").addEventListener("click", () => startCall("voice"));
    $("videoCallBtn").addEventListener("click", () => startCall("video"));
    $("callHangupBtn").addEventListener("click", endActiveCallByUser);
    $("callMinimizeBtn").addEventListener("click", () => setCallMinimized(true));
    $("callExpandBtn").addEventListener("click", () => {
      if (!suppressCallExpandClick) setCallMinimized(false);
    });
    $("callExpandBtn").addEventListener("pointerdown", beginCallDrag);
    $("callExpandBtn").addEventListener("pointermove", moveCallDrag);
    $("callExpandBtn").addEventListener("pointerup", endCallDrag);
    $("callExpandBtn").addEventListener("pointercancel", endCallDrag);
    window.addEventListener("resize", applyCallMiniPosition);
    $("answerCallBtn").addEventListener("click", answerIncomingCall);
    $("rejectCallBtn").addEventListener("click", () => finishCall("rejected"));
    $("callStatsBtn").addEventListener("click", () => openCallStats());
    els.composerForm.addEventListener("submit", event => {
      event.preventDefault();
      sendCurrentMessage();
    });
    els.talkBtn.addEventListener("click", requestReply);
    $("clearQuoteBtn").addEventListener("click", () => setPendingQuote());
    els.messageInput.addEventListener("input", autoResizeComposer);
    els.messageInput.addEventListener("keydown", event => {
      if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
        event.preventDefault();
        sendCurrentMessage();
      }
    });
    els.chatImageBtn.addEventListener("click", openComposerMenu);

    els.avatarInput.addEventListener("change", async () => {
      const file = els.avatarInput.files[0];
      const callback = avatarCallback;
      avatarCallback = null;
      if (!file) return;
      try {
        const id = await saveImage(file, "avatar");
        if (callback) callback(id);
        else await ZikaDB.deleteAsset(id);
      } catch (error) {
        toast(error.message, 3400);
      } finally {
        els.avatarInput.value = "";
      }
    });

    els.wallpaperInput.addEventListener("change", async () => {
      const file = els.wallpaperInput.files[0];
      if (!file) return;
      try {
        const id = await saveImage(file, "wallpaper");
        state.settings.wallpaperId = id;
        await persist();
        applyWallpaper();
        toast("桌面壁纸已经换好");
      } catch (error) {
        toast(error.message, 3400);
      } finally {
        els.wallpaperInput.value = "";
      }
    });

    els.fontInput.addEventListener("change", async () => {
      const file = els.fontInput.files[0];
      if (!file) return;
      const previousId = state.settings.fontAssetId;
      const previousName = state.settings.fontName;
      let newId = "";
      let saved = false;
      try {
        newId = await saveFont(file);
        state.settings.fontAssetId = newId;
        state.settings.fontName = String(file.name || "已上传字体").slice(0, 120);
        if (!await applyCustomFont()) throw new Error("字体文件无法读取，请确认文件没有损坏");
        await persist();
        saved = true;
      } catch (error) {
        state.settings.fontAssetId = previousId;
        state.settings.fontName = previousName;
        await applyCustomFont();
        if (newId) await ZikaDB.deleteAsset(newId);
        toast(`字体没有换上：${error.message}`, 3600);
      } finally {
        els.fontInput.value = "";
      }
      if (!saved) return;
      if (previousId && previousId !== newId) {
        const url = assetUrls.get(previousId);
        if (url) URL.revokeObjectURL(url);
        assetUrls.delete(previousId);
        await ZikaDB.deleteAsset(previousId);
      }
      toast("字体已经换好，并会随完整备份一起保存");
    });

    els.chatImageInput.addEventListener("change", async () => {
      const file = els.chatImageInput.files[0];
      if (!file) return;
      setComposerBusy(true);
      try {
        const id = await saveImage(file, "chat");
        setComposerBusy(false);
        await sendCurrentMessage(id);
      } catch (error) {
        toast(`图片没有发出去：${error.message}`, 3600);
      } finally {
        setComposerBusy(false);
        els.chatImageInput.value = "";
      }
    });

    els.socialImageInput.addEventListener("change", async () => {
      const file = els.socialImageInput.files[0];
      const callback = socialImageCallback;
      socialImageCallback = null;
      if (!file) return;
      try {
        const id = await saveImage(file, socialImageKind);
        if (callback) callback(id);
        else await ZikaDB.deleteAsset(id);
      } catch (error) {
        toast(error.message, 3400);
      } finally {
        els.socialImageInput.value = "";
      }
    });

    els.libraryImageInput.addEventListener("change", () => {
      const files = [...els.libraryImageInput.files];
      pendingLibraryImages = files.slice(0, 30);
      const note = $("imageCardFileNote");
      if (note) {
        const names = pendingLibraryImages.slice(0, 3).map(file => file.name).join("、");
        note.textContent = pendingLibraryImages.length
          ? `已选 ${pendingLibraryImages.length} 张：${names}${pendingLibraryImages.length > 3 ? "…" : ""}`
          : "还没有选择图片";
      }
      if (files.length > 30) toast("一次最多添加 30 张，已先选前 30 张");
      els.libraryImageInput.value = "";
    });

    els.importInput.addEventListener("change", async () => {
      const file = els.importInput.files[0];
      if (!file) return;
      try {
        if (file.size > 150 * 1024 * 1024) throw new Error("备份超过 150MB，请先联系哥哥处理大文件");
        const data = validateBackup(JSON.parse(await file.text()));
        openImportDialog(data);
      } catch (error) {
        toast(`备份读取失败：${error.message}`, 4000);
      } finally {
        els.importInput.value = "";
      }
    });

    els.textImportInput.addEventListener("change", async () => {
      const file = els.textImportInput.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const textarea = $("batchCardText");
        if (!textarea) throw new Error("批量导入窗口已经关闭了");
        textarea.value = text;
        toast(`已读入 ${file.name}，检查后再开始导入`);
      } catch (error) {
        toast(error.message, 3400);
      } finally {
        els.textImportInput.value = "";
      }
    });

    $("closeSheetBtn").addEventListener("click", closeSheet);
    $("modalBackdrop").addEventListener("click", closeSheet);
    els.confirmCancelBtn.addEventListener("click", () => settleConfirm(false));
    els.confirmOkBtn.addEventListener("click", () => settleConfirm(true));
    $("closeViewerBtn").addEventListener("click", closeImageViewer);
    els.imageViewer.addEventListener("click", event => {
      if (event.target === els.imageViewer) closeImageViewer();
    });
    document.addEventListener("keydown", event => {
      if (!els.letterReaderView.hidden && els.modalLayer.hidden && els.confirmLayer.hidden && els.imageViewer.hidden) {
        if (event.key === "ArrowLeft" && !els.letterPrevBtn.disabled) {
          stepLetterReader(-1);
          return;
        }
        if (event.key === "ArrowRight" && !els.letterNextBtn.disabled) {
          stepLetterReader(1);
          return;
        }
      }
      if (event.key !== "Escape") return;
      if (!els.confirmLayer.hidden) settleConfirm(false);
      else if (!els.callView.hidden) endActiveCallByUser();
      else if (!els.imageViewer.hidden) closeImageViewer();
      else if (!els.modalLayer.hidden) closeSheet();
      else if (!els.letterReaderView.hidden) closeLetterReader();
      else if (openMomentMenuId) {
        openMomentMenuId = null;
        syncMomentMenuDOM();
      } else if (conversationManageMode && currentView === "chats") exitConversationManageMode();
      else if (letterManageMode && currentView === "letters") exitLetterManageMode();
      else if (!els.conversationView.hidden) closeConversation();
    });
    document.addEventListener("visibilitychange", updateClock);
  }

  async function init() {
    bindEvents();
    updateClock();
    setInterval(updateClock, 30000);
    setInterval(() => {
      if (!state) return;
      renderCharacters();
      if (activeConversationId && !els.conversationView.hidden) renderConversation();
    }, 60000);
    try {
      state = await ZikaDB.init();
      await clearLegacyCallHistory();
      await recoverInterruptedCalls();
      renderAll();
      navigate("home");
      startSocialScheduler();
      startCallScheduler();
      els.loadingScreen.hidden = true;
    } catch (error) {
      els.loadingScreen.innerHTML = `<span class="loading-logo"><span class="icon icon-eden" aria-hidden="true"></span></span><strong>伊甸园暂时没有打开</strong><span>${esc(error.message || "本地数据库初始化失败")}</span><button class="small-button primary" id="reloadAppBtn" type="button">重新打开</button>`;
      $("reloadAppBtn").addEventListener("click", () => location.reload());
    }
  }

  init();
})();
