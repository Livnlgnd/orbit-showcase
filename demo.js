// Orbit showcase — interactive, dependency-free product demo.
// Everything below is simulated in the browser: no network, no payments, no backend.
(function () {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const money = (value) => "$" + (Number.isInteger(value) ? value : Number(value).toFixed(2));
  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  const BRANDS = {
    orbit: { name: "Orbit", url: "app.orbit.example/lena-vale" },
    lumen: { name: "Lumen", url: "app.lumen.example/lena-vale" },
    haven: { name: "Haven", url: "app.haven.example/lena-vale" },
    pulse: { name: "Pulse", url: "app.pulse.example/lena-vale" },
  };
  const BRAND_ORDER = ["orbit", "lumen", "haven", "pulse"];

  const TIERS = {
    free: {
      key: "free",
      name: "Free",
      price: 0,
      level: 1,
      desc: "Public sketchbook updates and studio news.",
      perks: ["Public posts", "Poll voting", "Community comments"],
    },
    supporter: {
      key: "supporter",
      name: "Supporter",
      price: 5,
      level: 2,
      desc: "The full process, every week.",
      perks: ["Members-only posts", "High-res process files", "Monthly wallpaper"],
      popular: true,
    },
    vip: {
      key: "vip",
      name: "VIP",
      price: 15,
      level: 3,
      desc: "Studio access, monthly print, first dibs.",
      perks: ["Everything in Supporter", "Monthly signed print", "Full studio films", "Direct messages"],
    },
  };

  const COLORS = {
    priya: "linear-gradient(135deg,#22d3ee,#164e63)",
    devon: "linear-gradient(135deg,#fbbf24,#ea580c)",
    amara: "linear-gradient(135deg,#34d399,#065f46)",
    theo: "linear-gradient(135deg,#a78bfa,#4c1d95)",
    you: "linear-gradient(135deg,#22d3ee,#164e63)",
  };

  const POSTS = [
    {
      id: "welcome",
      pinned: true,
      access: "public",
      type: "text",
      title: "Welcome to the studio",
      body:
        "Eight years of illustration, and this is the first time the whole process has a home. Here you'll find the warmups, the failed thumbnails, the brushes, and the monthly print — posted in the order it actually happens.\n\nStart with the free sketchbook posts. If you want the messy middle, the Supporter tier gets you every process file. VIPs get the studio films and a signed print every month.",
      hours: 6,
      likes: 312,
      commentCount: 28,
      comments: [
        { who: "Priya Shah", initials: "PS", time: "4h", color: COLORS.priya, text: "So glad the sketchbook has a proper home. The warmups alone are worth it." },
        { who: "Theo Lindqvist", initials: "TL", time: "2h", color: COLORS.theo, text: "Joined for the process files, staying for the print drops." },
      ],
    },
    {
      id: "studio-film",
      access: "vip",
      type: "video",
      title: "Inside the studio: painting ‘Afterglow’",
      body:
        "A full 14-minute walkthrough of the painting currently on my easel — underpainting, the mistake I almost abandoned, and the one brush that rescued it.\n\nI narrate the decisions as they happen, including the bit where I scrape off an hour of work. The reference photo is attached in the Supporter feed so you can paint along.",
      hours: 5,
      likes: 214,
      commentCount: 23,
      duration: "14:02",
      comments: [
        { who: "Amara Okafor", initials: "AO", time: "3h", color: COLORS.amara, text: "The scrape-off moment is the most honest thing I've watched all week." },
      ],
    },
    {
      id: "sketchbook",
      access: "public",
      type: "image",
      images: ["art-a", "art-b", "art-c"],
      title: "Sunday sketchbook — three warmups",
      body:
        "Three ten-minute warmups from this morning's coffee. I've been trying to draw with a bigger brush and fewer decisions.\n\nThe last one is my favourite, even though the perspective is nonsense. That's usually the sign that I was actually looking.",
      hours: 26,
      likes: 486,
      commentCount: 41,
      comments: [
        { who: "Devon Park", initials: "DP", time: "22h", color: COLORS.devon, text: "The third one has such good energy. Bigger brush is working." },
        { who: "Priya Shah", initials: "PS", time: "18h", color: COLORS.priya, text: "Perspective is overrated. These are lovely." },
      ],
    },
    {
      id: "process",
      access: "members",
      type: "image",
      images: ["art-c", "art-f"],
      title: "From thumbnails to final ink",
      body:
        "The full process for this month's print: nine thumbnails, three comps, and the final gouache. I've annotated every stage with what I was actually thinking, including the two ideas I killed.\n\nScroll to the end for the high-res scan and the paper I use.",
      hours: 48,
      likes: 302,
      commentCount: 18,
      comments: [
        { who: "Theo Lindqvist", initials: "TL", time: "1d", color: COLORS.theo, text: "The killed comps are more useful than the final, honestly." },
      ],
    },
    {
      id: "poll",
      access: "public",
      type: "poll",
      title: "Which print should I release next?",
      body: "Three candidates for next month's print. I'll paint whichever wins — and share the process with everyone who votes.",
      hours: 72,
      likes: 190,
      commentCount: 62,
      poll: {
        options: ["Afterglow (warm)", "The Long Way Home (blue)", "Three Windows (quiet)"],
        votes: [412, 388, 275],
      },
      comments: [
        { who: "Amara Okafor", initials: "AO", time: "2d", color: COLORS.amara, text: "Three Windows, no contest. That quiet blue is doing something." },
      ],
    },
    {
      id: "zine",
      access: "public",
      type: "image",
      ppv: 12,
      images: ["art-e", "art-d"],
      title: "Ink & Light — 24-page digital zine",
      body:
        "A small, strange collection of night paintings and the notes that go with them. 24 pages, print-ready, plus a wallpaper pack. This one is a one-time unlock — yours to keep.",
      hours: 144,
      likes: 158,
      commentCount: 9,
      comments: [
        { who: "Priya Shah", initials: "PS", time: "4d", color: COLORS.priya, text: "Bought it twice by accident, zero regrets." },
      ],
    },
    {
      id: "brushes",
      access: "members",
      type: "file",
      title: "Soft Graphite — brush pack + paper texture",
      body: "The exact brushes from the process post, plus a 4K paper texture I scanned on my studio table. Commercial use is fine, resale is not.",
      hours: 96,
      likes: 233,
      commentCount: 12,
      file: { name: "soft-graphite-v2.zip", meta: "ZIP · 82 MB · commercial use" },
      comments: [
        { who: "Devon Park", initials: "DP", time: "3d", color: COLORS.devon, text: "The paper texture is unreal at 4K. Thank you for the license clarity." },
      ],
    },
    {
      id: "audio",
      access: "vip",
      type: "audio",
      title: "Studio diary — read aloud",
      body:
        "A short recording about deadlines, the pressure to post, and why I started painting landscapes again. Rough audio, no edits, recorded at the kitchen table.",
      hours: 120,
      likes: 96,
      commentCount: 7,
      duration: "4:32",
      comments: [],
    },
    {
      id: "note",
      access: "public",
      type: "text",
      title: "A note on slowing down",
      body:
        "I spent most of this year painting faster. More pieces, more posts, more prints. It worked, in the way that a treadmill works.\n\nLast week I spent four days on a single sky and didn't photograph any of it. That's the whole post, really. The work gets better when I stop performing it.",
      hours: 168,
      likes: 640,
      commentCount: 87,
      comments: [
        { who: "Theo Lindqvist", initials: "TL", time: "5d", color: COLORS.theo, text: "Needed this. The four-day sky sounds like the right pace." },
        { who: "Amara Okafor", initials: "AO", time: "5d", color: COLORS.amara, text: "The treadmill line is going straight in my notebook." },
      ],
    },
  ];

  const DEFAULT_NOTIFS = [
    { icon: "♥", text: "Priya Shah liked your comment on ‘Sunday sketchbook’.", time: "12m" },
    { icon: "✎", text: "Lena posted ‘Inside the studio: painting Afterglow’.", time: "5h" },
    { icon: "★", text: "The new print poll is live. Supporter votes count double.", time: "3d" },
  ];

  const state = {
    brand: "orbit",
    filter: "all",
    membership: null,
    following: false,
    unlocked: {},
    likes: {},
    saved: {},
    votes: {},
    unread: 3,
    notifs: DEFAULT_NOTIFS.map((entry) => ({ ...entry })),
  };

  const app = $("#app");
  const feedEl = $("#feed");
  const dlg = $("#demo-dialog");
  const toastEl = $("#toast");
  let toastTimer = null;
  let audio = null;

  // ── Helpers ────────────────────────────────────────────────────────────────
  function memberLevel() {
    return state.membership ? TIERS[state.membership].level : 1;
  }
  function isLocked(post) {
    if (post.ppv) return !state.unlocked[post.id];
    if (post.access === "members") return memberLevel() < 2;
    if (post.access === "vip") return memberLevel() < 3;
    return false;
  }
  function timeAgo(hours) {
    if (hours < 1) return "just now";
    if (hours < 24) return hours + "h ago";
    return Math.round(hours / 24) + "d ago";
  }
  function initials(name) {
    return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  }
  function toast(message, kind) {
    toastEl.textContent = message;
    toastEl.className = "toast show" + (kind === "error" ? " error" : "");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toastEl.className = "toast"), 3400);
  }
  function lockIcon() {
    return '<span class="lock-icon"><svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></span>';
  }
  function heartIcon() {
    return '<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>';
  }
  function commentIcon() {
    return '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.9 9.9 0 0 1-4-.9L3 21l1.9-4.9A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5Z"/></svg>';
  }
  function tipIcon() {
    return '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M15 9.5c0-1.4-1.3-2.5-3-2.5s-3 1.1-3 2.5S10.3 12 12 12s3 1.1 3 2.5S13.7 17 12 17s-3-1.1-3-2.5"/></svg>';
  }
  function bookmarkIcon() {
    return '<svg viewBox="0 0 24 24"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/></svg>';
  }
  function shareIcon() {
    return '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/></svg>';
  }

  // ── Rendering ──────────────────────────────────────────────────────────────
  function renderBrand() {
    const brand = BRANDS[state.brand];
    app.dataset.brand = state.brand;
    $$("[data-brand-url]").forEach((el) => (el.textContent = brand.url));
    $$("[data-brand-name]").forEach((el) => (el.textContent = brand.name));
    $$(".brand-chip").forEach((chip) => {
      const active = chip.dataset.brand === state.brand;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
  }

  function renderProfile() {
    const count = 1284 + (state.membership ? 1 : 0);
    $("#stat-members").textContent = count.toLocaleString("en-US");
    const card = $("#membership-card");
    if (!state.membership) {
      card.innerHTML =
        '<div class="free-note"><p><strong>Free member.</strong> Some of Lena\'s posts are locked.</p>' +
        '<button type="button" data-action="checkout" data-tier="supporter">Join</button></div>';
      return;
    }
    const tier = TIERS[state.membership];
    const renew = new Date(Date.now() + 30 * 86400000).toLocaleDateString("en-US", { month: "short", day: "numeric" });
    card.innerHTML =
      '<div class="member-now"><div class="member-now-top"><strong>' + tier.name + " member</strong>" +
      '<span class="member-plan">' + tier.name + "</span></div>" +
      "<p>Renews " + renew + " · mock billing</p>" +
      '<button class="manage-btn" type="button" data-action="manage">Manage membership</button></div>';
  }

  function renderTiers() {
    const stack = $("#tier-stack");
    stack.innerHTML = Object.values(TIERS).map((tier) => {
      let label;
      let action;
      let attrs = "";
      let primary = false;
      if (tier.key === "free") {
        label = state.following ? "Following" : "Follow for free";
        action = "follow";
      } else if (state.membership === tier.key) {
        label = "Current tier";
        action = "";
        attrs = " disabled";
      } else {
        label = (state.membership ? "Switch to " : "Join for ") + money(tier.price) + "/mo";
        action = "checkout";
        primary = tier.popular;
      }
      return (
        '<div class="tier' + (tier.popular ? " is-popular" : "") + '">' +
        '<div class="tier-head"><span class="tier-name">' + tier.name +
        (tier.popular ? '<span class="tier-flag">Popular</span>' : "") + "</span>" +
        '<span class="tier-price">' + (tier.price === 0 ? "Free" : money(tier.price) + ' <span>/mo</span>') + "</span></div>" +
        '<p class="tier-desc">' + tier.desc + "</p>" +
        '<ul class="tier-perks">' + tier.perks.slice(0, 3).map((perk) => "<li>" + perk + "</li>").join("") + "</ul>" +
        '<button class="tier-btn' + (primary ? " primary" : "") + '" type="button" data-action="' + action +
        '" data-tier="' + tier.key + '"' + attrs + ">" + label + "</button></div>"
      );
    }).join("");
  }

  function commentHTML(comment) {
    return (
      '<div class="comment"><span class="comment-avatar" style="background:' + comment.color + '">' + comment.initials +
      '</span><div class="comment-body"><div class="comment-name">' + esc(comment.who) +
      "<span>" + esc(comment.time) + "</span></div><p class=\"comment-text\">" + esc(comment.text) + "</p></div></div>"
    );
  }

  function pollHTML(post) {
    const voted = state.votes[post.id];
    const votes = post.poll.votes.slice();
    if (voted !== undefined) votes[voted] += 1;
    const total = votes.reduce((sum, value) => sum + value, 0);
    const options = post.poll.options.map((option, index) => {
      const pct = Math.round((votes[index] / total) * 100);
      const chosen = voted === index;
      return (
        '<button type="button" class="poll-opt' + (voted !== undefined ? (chosen ? " is-voted is-chosen" : " is-voted") : "") +
        '" data-action="vote" data-post="' + post.id + '" data-option="' + index + '">' +
        (voted !== undefined ? '<span class="poll-bar" style="width:' + pct + '%"></span>' : "") +
        '<span class="poll-label">' + esc(option) + "</span>" +
        (voted !== undefined ? '<span class="poll-pct">' + pct + "%</span>" : "") +
        "</button>"
      );
    }).join("");
    return (
      '<div class="poll" data-poll="' + post.id + '">' + options +
      '<div class="poll-total"><span>' + total.toLocaleString("en-US") + " votes</span>" +
      "<span>" + (voted !== undefined ? "<strong>Vote counted</strong> · tap to change" : "Vote to see results") + "</span></div></div>"
    );
  }

  function mediaHTML(post) {
    let inner = "";
    if (post.type === "image") {
      inner =
        '<div class="media-grid n' + post.images.length + '">' +
        post.images.map((art, index) => '<div class="art ' + art + '"><span>0' + (index + 1) + "</span></div>").join("") +
        "</div>";
    } else if (post.type === "video") {
      inner =
        '<div class="video-card"><button class="play-btn" type="button" data-action="play-video" aria-label="Play video">' +
        '<svg viewBox="0 0 24 24"><path d="m7 4 13 8-13 8V4Z"/></svg></button>' +
        '<span class="video-caption">Studio film · painting Afterglow</span>' +
        '<span class="video-duration">' + post.duration + "</span></div>";
    } else if (post.type === "audio") {
      inner =
        '<div class="audio-card" data-seconds="272"><button class="audio-play" type="button" data-action="play-audio" aria-label="Play audio">' +
        '<svg viewBox="0 0 24 24"><path d="m7 4 13 8-13 8V4Z"/></svg></button><div class="wave">' +
        Array.from({ length: 44 }, () => '<span></span>').join("") +
        '</div><span class="audio-time">0:00 / ' + post.duration + "</span></div>";
    } else if (post.type === "file") {
      inner =
        '<div class="file-card"><span class="file-icon"><svg viewBox="0 0 24 24"><path d="M4 3h9l5 5v13H4V3Z"/><path d="M13 3v5h5"/></svg></span>' +
        '<div class="file-info"><strong>' + post.file.name + "</strong><span>" + post.file.meta + "</span></div>" +
        '<button class="file-btn" type="button" data-action="download" data-post="' + post.id + '">Download</button></div>';
    } else if (post.type === "poll") {
      inner = pollHTML(post);
    }
    if (!inner) return "";

    if (!isLocked(post)) return '<div class="post-media">' + inner + "</div>";
    return (
      '<div class="post-media media-locked"><div class="media-blur" aria-hidden="true">' + inner + "</div>" +
      lockCardHTML(post) + "</div>"
    );
  }

  function lockCardHTML(post) {
    if (post.ppv) {
      return (
        '<div class="lock-card">' + lockIcon() +
        '<p class="lock-title">One-time unlock</p>' +
        '<p class="lock-copy">24 pages, print-ready, yours to keep. No subscription needed.</p>' +
        '<span class="lock-price">' + money(post.ppv) + "</span>" +
        '<button class="lock-btn" type="button" data-action="unlock" data-post="' + post.id + '">Unlock post</button></div>'
      );
    }
    const vip = post.access === "vip";
    const tier = vip ? TIERS.vip : TIERS.supporter;
    return (
      '<div class="lock-card">' + lockIcon() +
      '<p class="lock-title">' + (vip ? "VIP only" : "Members only") + "</p>" +
      '<p class="lock-copy">' + (vip
        ? "Studio films, direct messages and the monthly signed print."
        : "Join Supporter to see this post and every process file in the archive.") + "</p>" +
      '<button class="lock-btn" type="button" data-action="checkout" data-tier="' + tier.key + '">' +
      "Join " + tier.name + " · " + money(tier.price) + "/mo</button></div>"
    );
  }

  function tierChip(post) {
    if (post.ppv) return '<span class="tier-chip ppv">PPV · ' + money(post.ppv) + "</span>";
    if (post.access === "vip") return '<span class="tier-chip vip">VIP</span>';
    if (post.access === "members") return '<span class="tier-chip members">Members</span>';
    return '<span class="tier-chip public">Public</span>';
  }

  function postHTML(post) {
    const liked = !!state.likes[post.id];
    const saved = !!state.saved[post.id];
    const locked = isLocked(post);
    const likeCount = post.likes + (liked ? 1 : 0);

    return (
      '<article class="post' + (post.pinned ? " is-pinned" : "") + '" id="post-' + post.id + '" data-post="' + post.id + '">' +
        '<div class="post-head">' +
          '<span class="post-avatar" aria-hidden="true">LV</span>' +
          '<div class="post-author"><div class="author-name">Lena Vale <span class="author-check" aria-label="Verified">✓</span></div>' +
          '<div class="author-meta">' + (post.pinned ? "Pinned<i></i>" : "") + timeAgo(post.hours) + "<i></i>" + tierChip(post) + "</div></div>" +
          '<button class="post-save' + (saved ? " is-saved" : "") + '" type="button" data-action="save" aria-label="Save post">' + bookmarkIcon() + "</button>" +
        "</div>" +
        "<h3 class=\"post-title\">" + esc(post.title) + "</h3>" +
        '<p class="post-body' + (locked ? " clamped" : "") + '">' + esc(post.body) + "</p>" +
        mediaHTML(post) +
        '<div class="post-actions">' +
          '<button class="act' + (liked ? " liked" : "") + '" type="button" data-action="like" aria-label="Like post">' +
          heartIcon() + "<span>" + likeCount + "</span></button>" +
          '<button class="act" type="button" data-action="toggle-comments" aria-label="Show comments">' +
          commentIcon() + '<span data-comment-count>' + post.commentCount + "</span></button>" +
          '<button class="act tip" type="button" data-action="tip">' + tipIcon() + "<span>Tip</span></button>" +
          '<button class="act spacer" type="button" data-action="share" aria-label="Share post">' + shareIcon() + "</button>" +
        "</div>" +
        '<div class="comments" hidden>' +
          '<div class="comment-list">' + post.comments.map(commentHTML).join("") + "</div>" +
          '<form class="comment-form" data-post="' + post.id + '">' +
          '<input type="text" placeholder="Add a comment…" maxlength="240" aria-label="Add a comment" />' +
          "<button type=\"submit\">Post</button></form>" +
        "</div>" +
      "</article>"
    );
  }

  function filteredPosts() {
    return POSTS.filter((post) => {
      if (state.filter === "all") return true;
      if (state.filter === "free") return post.access === "public";
      return post.access === state.filter;
    });
  }

  function renderFeed() {
    const posts = filteredPosts();
    feedEl.innerHTML = posts.map(postHTML).join("");
    $("#feed-count").textContent = posts.length + (posts.length === 1 ? " post" : " posts");
    const copy = {
      all: "Everything Lena has shared, newest first.",
      free: "Public posts anyone can read.",
      members: "Supporter posts — process files, downloads and work in progress.",
      vip: "VIP posts — studio films, audio diaries and early access.",
    };
    $("#feed-subtitle").textContent = copy[state.filter];
    $$(".tab").forEach((tab) => {
      const active = tab.dataset.filter === state.filter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  function renderNotifications() {
    const dot = $("#notif-dot");
    dot.textContent = String(state.unread);
    dot.classList.toggle("is-hidden", state.unread === 0);
    $("#notif-list").innerHTML = state.notifs.map((entry) =>
      '<div class="notif-item"><span class="notif-icon">' + entry.icon + "</span><div><p>" + esc(entry.text) +
      "</p><span>" + entry.time + "</span></div></div>"
    ).join("");
  }

  function render() {
    renderProfile();
    renderTiers();
    renderFeed();
    renderNotifications();
  }

  // ── Dialog plumbing ────────────────────────────────────────────────────────
  function openDialog(html) {
    dlg.innerHTML = html;
    if (!dlg.open) dlg.showModal();
  }
  function closeDialog() {
    if (dlg.open) dlg.close();
  }
  function dialogHead(title, subtitle) {
    return '<div class="dlg-head"><div><h2>' + title + "</h2>" +
      (subtitle ? "<p>" + subtitle + "</p>" : "") +
      '</div><button class="dlg-close" type="button" data-close aria-label="Close">×</button></div>';
  }
  function dialogFoot(text) {
    return '<div class="dlg-foot">' + (text || "Mock checkout · no card is charged and nothing leaves your browser.") + "</div>";
  }
  function summaryHTML(tier) {
    return (
      '<div class="summary"><div class="summary-top"><span class="summary-avatar">LV</span>' +
      "<div><strong>Lena Vale</strong><span>" + tier.desc + "</span></div>" +
      '<span class="summary-price">' + money(tier.price) + "/mo</span></div>" +
      '<div class="summary-rows"><div class="summary-row"><span>' + tier.name + " membership</span><span>" + money(tier.price) + ".00</span></div>" +
      '<div class="summary-row"><span>Platform fee (8%, demo)</span><span>' + money(Math.round(tier.price * 0.08 * 100) / 100) + "</span></div>" +
      '<div class="summary-row total"><span>Total per month</span><span>' + money(tier.price) + ".00</span></div></div></div>"
    );
  }

  function checkoutHTML(tier) {
    const switching = !!state.membership;
    return (
      dialogHead((switching ? "Switch to " : "Join ") + tier.name, "Lena Vale · monthly membership · cancel anytime") +
      '<div class="dlg-body">' + summaryHTML(tier) +
      '<form id="pay-form" data-tier="' + tier.key + '">' +
      '<label class="field"><span>Email</span><input type="email" value="priya@orbit.example" autocomplete="email" required /></label>' +
      '<label class="field"><span>Card number</span><input inputmode="numeric" value="4242 4242 4242 4242" autocomplete="cc-number" required /></label>' +
      '<div class="pay-row"><label class="field"><span>Expiry</span><input value="12 / 29" autocomplete="cc-exp" required /></label>' +
      '<label class="field"><span>CVC</span><input value="123" inputmode="numeric" autocomplete="cc-csc" required /></label></div>' +
      '<button class="btn btn-primary btn-block" type="submit">Pay ' + money(tier.price) + ".00 / month</button></form>" +
      '<p class="mock-note"><svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>' +
      "Demo mode — the real kit ships Stripe Checkout and signed webhooks.</p></div>" +
      dialogFoot()
    );
  }

  function unlockHTML(post) {
    return (
      dialogHead("Unlock this post", "One-time purchase · yours to keep") +
      '<div class="dlg-body"><div class="summary"><div class="summary-top"><span class="summary-avatar">LV</span>' +
      "<div><strong>" + esc(post.title) + "</strong><span>Digital zine · 24 pages + wallpapers</span></div>" +
      '<span class="summary-price">' + money(post.ppv) + "</span></div>" +
      '<div class="summary-rows"><div class="summary-row"><span>One-time unlock</span><span>' + money(post.ppv) + ".00</span></div>" +
      '<div class="summary-row total"><span>Total today</span><span>' + money(post.ppv) + ".00</span></div></div></div>" +
      '<form id="pay-form" data-unlock="' + post.id + '">' +
      '<label class="field"><span>Email</span><input type="email" value="priya@orbit.example" autocomplete="email" required /></label>' +
      '<label class="field"><span>Card number</span><input inputmode="numeric" value="4242 4242 4242 4242" autocomplete="cc-number" required /></label>' +
      '<div class="pay-row"><label class="field"><span>Expiry</span><input value="12 / 29" required /></label>' +
      '<label class="field"><span>CVC</span><input value="123" required /></label></div>' +
      '<button class="btn btn-primary btn-block" type="submit">Pay ' + money(post.ppv) + ".00 once</button></form>" +
      '<p class="mock-note"><svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>' +
      "PPV unlocks are separate from memberships in the real API.</p></div>" + dialogFoot()
    );
  }

  function successHTML(title, copy, rows, button) {
    return (
      dialogHead("Payment complete", "Simulated · no card was charged") +
      '<div class="dlg-body"><div class="success">' +
      '<span class="success-icon"><svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg></span>' +
      "<h3>" + title + "</h3><p>" + copy + "</p>" +
      '<div class="summary"><div class="summary-rows">' + rows + "</div></div>" +
      '<p class="receipt">Receipt ORB-' + Math.random().toString(36).slice(2, 8).toUpperCase() + " · " +
      new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) + "</p>" +
      '<button class="btn btn-primary btn-block" type="button" data-close>' + button + "</button></div></div>" +
      dialogFoot("This demo stores your selections in memory only. Reload to start over.")
    );
  }

  function openCheckout(tierKey) {
    const tier = TIERS[tierKey];
    if (!tier || !tier.price) return;
    openDialog(checkoutHTML(tier));
  }

  function openUnlock(post) {
    if (!post) return;
    openDialog(unlockHTML(post));
  }

  function openTip(post) {
    openDialog(
      dialogHead("Send a tip", "One-time support for Lena Vale") +
      '<div class="dlg-body"><p style="margin:0 0 12px;font-size:11px;color:var(--muted);line-height:1.6">Tips go straight to the creator. The real kit records them in the ledger and splits the platform fee automatically.</p>' +
      '<div class="tip-grid">' +
      [3, 5, 10, 25].map((amount) => '<button class="tip-chip' + (amount === 5 ? " is-active" : "") + '" type="button" data-tip="' + amount + '">' + money(amount) + "</button>").join("") +
      "</div>" +
      '<label class="tip-custom"><span>$</span><input id="tip-amount" type="number" min="1" max="500" step="1" value="5" aria-label="Custom tip amount" /></label>' +
      '<button class="btn btn-primary btn-block" type="button" data-action="send-tip" data-post="' + post.id + '">Send tip</button>' +
      '<p class="mock-note"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v10"/></svg>Mock payment. No money moves.</p></div>' +
      dialogFoot()
    );
  }

  function openManage() {
    if (!state.membership) return;
    const tier = TIERS[state.membership];
    const renew = new Date(Date.now() + 30 * 86400000).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    openDialog(
      dialogHead("Manage membership", "Lena Vale · " + tier.name) +
      '<div class="dlg-body">' + summaryHTML(tier) +
      '<p style="margin:0 0 14px;font-size:10.5px;color:var(--muted);line-height:1.6">Next renewal: <strong style="color:var(--fg)">' + renew +
      '</strong>. In the full product this screen can upgrade, downgrade, pause or cancel through the API and Stripe portal.</p>' +
      '<button class="btn btn-secondary btn-block" type="button" data-action="cancel-membership">Cancel membership</button></div>' +
      dialogFoot("Cancelling keeps access until the end of the period in the real product. Here it takes effect immediately.")
    );
  }

  function confirmCancelHTML() {
    return (
      dialogHead("Cancel membership?", "This is reversible in the full product") +
      '<div class="dlg-body"><p style="margin:0 0 16px;font-size:11.5px;color:var(--muted);line-height:1.65">' +
      "Locked posts will blur again and your member badge will disappear. In this demo you can rejoin at any time." +
      '</p><button class="btn btn-primary btn-block" type="button" data-close>Keep my membership</button>' +
      '<button class="btn btn-secondary btn-block" type="button" data-action="confirm-cancel" style="margin-top:8px">Yes, cancel</button></div>' +
      dialogFoot()
    );
  }

  function openMessages() {
    if (memberLevel() < 3) {
      openDialog(
        dialogHead("Messages", "A VIP perk") +
        '<div class="dlg-body"><div class="chat-locked">' + lockIcon() +
        "<p>Direct messages are included with the VIP tier. Join to ask Lena about process, prints or commissions.</p>" +
        '<button class="btn btn-primary btn-block" type="button" data-action="checkout" data-tier="vip">Join VIP · ' + money(15) + "/mo</button></div></div>" +
        dialogFoot()
      );
      return;
    }
    const messages = state.chat || [
      { from: "them", text: "Hey Priya — thanks for joining VIP. The new studio film is uploading now.", time: "9:12" },
      { from: "you", text: "The Afterglow walkthrough was exactly what I needed. How did you decide to scrape it back?", time: "9:14" },
      { from: "them", text: "Honestly? I left it overnight and hated it in the morning. Trust the second look.", time: "9:18" },
    ];
    state.chat = messages;
    openDialog(
      dialogHead("Lena Vale", "VIP direct message · replies within a day") +
      '<div class="dlg-body"><div class="chat" id="chat">' + chatHTML() + "</div>" +
      '<form class="comment-form" id="chat-form"><input type="text" placeholder="Write a message…" maxlength="300" aria-label="Message" autocomplete="off" />' +
      "<button type=\"submit\">Send</button></form></div>" + dialogFoot("Messages are mocked in the demo.")
    );
    const chat = $("#chat");
    if (chat) chat.scrollTop = chat.scrollHeight;
  }

  function chatMessageHTML(message) {
    return '<div class="chat-msg ' + message.from + '">' + esc(message.text) +
      '<span class="chat-time">' + esc(message.time) + "</span></div>";
  }

  function chatHTML() {
    return (state.chat || []).map(chatMessageHTML).join("");
  }

  // ── Payment simulation ─────────────────────────────────────────────────────
  function startPayment(form) {
    const button = form.querySelector('button[type="submit"]');
    if (button.disabled) return;
    button.disabled = true;
    button.innerHTML = '<span class="spinner"></span>Processing…';
    const tierKey = form.dataset.tier;
    const unlockId = form.dataset.unlock;

    setTimeout(() => {
      if (unlockId) {
        const post = POSTS.find((entry) => entry.id === unlockId);
        state.unlocked[unlockId] = true;
        renderFeed();
        state.notifs.unshift({ icon: "↓", text: "You unlocked ‘" + post.title + "’.", time: "now" });
        state.unread += 1;
        renderNotifications();
        openDialog(
          successHTML(
            "It's yours to keep",
            "The zine is unlocked. Scroll to the post — it stays available for this session.",
            '<div class="summary-row"><span>Ink & Light — digital zine</span><span>' + money(post.ppv) + ".00</span></div>" +
            '<div class="summary-row total"><span>Paid today</span><span>' + money(post.ppv) + ".00</span></div>",
            "View the unlocked post"
          )
        );
        requestAnimationFrame(() => {
          const target = $("#post-" + unlockId);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
        });
        toast("Zine unlocked — " + money(post.ppv) + " paid (demo)");
        return;
      }

      const tier = TIERS[tierKey];
      state.membership = tierKey;
      state.following = true;
      renderProfile();
      renderTiers();
      renderFeed();
      state.notifs.unshift({ icon: "★", text: "Welcome to the " + tier.name + " tier. Everything is unlocked.", time: "now" });
      state.unread += 1;
      renderNotifications();
      openDialog(
        successHTML(
          "Welcome to " + tier.name,
          "Your membership is active — the feed behind this dialog has already unlocked.",
          '<div class="summary-row"><span>Lena Vale · ' + tier.name + "</span><span>" + money(tier.price) + ".00/mo</span></div>" +
          '<div class="summary-row"><span>First renewal</span><span>' +
          new Date(Date.now() + 30 * 86400000).toLocaleDateString("en-US", { month: "short", day: "numeric" }) + "</span></div>",
          "Explore the unlocked feed"
        )
      );
      toast("You're now a " + tier.name + " member");
    }, 1000);
  }

  // ── Interactions ───────────────────────────────────────────────────────────
  document.addEventListener("click", (event) => {
    const close = event.target.closest("[data-close]");
    if (close) {
      closeDialog();
      return;
    }

    const actionEl = event.target.closest("[data-action]");
    if (!actionEl) return;
    const action = actionEl.dataset.action;
    const postId = actionEl.dataset.post || actionEl.closest("[data-post]")?.dataset.post;
    const post = postId ? POSTS.find((entry) => entry.id === postId) : null;
    const postEl = postId ? $("#post-" + postId) : null;

    if (action === "checkout") {
      openCheckout(actionEl.dataset.tier);
      return;
    }
    if (action === "unlock") {
      openUnlock(post);
      return;
    }
    if (action === "follow") {
      state.following = !state.following;
      renderTiers();
      toast(state.following ? "You're following Lena — public posts appear in your feed." : "Unfollowed Lena.");
      return;
    }
    if (action === "manage") {
      openManage();
      return;
    }
    if (action === "cancel-membership") {
      openDialog(confirmCancelHTML());
      return;
    }
    if (action === "confirm-cancel") {
      state.membership = null;
      renderProfile();
      renderTiers();
      renderFeed();
      closeDialog();
      toast("Membership cancelled — locked posts are hidden again.");
      return;
    }
    if (action === "mark-read") {
      state.unread = 0;
      renderNotifications();
      return;
    }
    if (action === "like" && post && postEl) {
      const liked = !state.likes[post.id];
      state.likes[post.id] = liked;
      actionEl.classList.toggle("liked", liked);
      actionEl.querySelector("span").textContent = post.likes + (liked ? 1 : 0);
      return;
    }
    if (action === "save" && post) {
      const saved = !state.saved[post.id];
      state.saved[post.id] = saved;
      actionEl.classList.toggle("is-saved", saved);
      toast(saved ? "Saved to your library" : "Removed from your library");
      return;
    }
    if (action === "toggle-comments" && postEl) {
      const panel = postEl.querySelector(".comments");
      panel.hidden = !panel.hidden;
      if (!panel.hidden) {
        const input = panel.querySelector("input");
        if (input) setTimeout(() => input.focus({ preventScroll: true }), 40);
      }
      return;
    }
    if (action === "vote" && post && postEl) {
      const option = Number(actionEl.dataset.option);
      state.votes[post.id] = option;
      const poll = postEl.querySelector('[data-poll="' + post.id + '"]');
      if (poll) poll.outerHTML = pollHTML(post);
      toast("Vote counted — " + post.poll.options[option]);
      return;
    }
    if (action === "tip") {
      openTip(post);
      return;
    }
    if (action === "send-tip") {
      const input = $("#tip-amount");
      const amount = input ? Number(input.value) : 5;
      if (!amount || amount < 1) {
        toast("Enter a tip of at least $1", "error");
        return;
      }
      closeDialog();
      toast("Sent " + money(amount) + " to Lena — thank you!");
      return;
    }
    if (action === "share") {
      const url = window.location.href.split("#")[0] + "#demo";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(
          () => toast("Link copied to clipboard"),
          () => toast("Copy the address bar to share this demo")
        );
      } else {
        toast("Copy the address bar to share this demo");
      }
      return;
    }
    if (action === "play-video") {
      toast("Video playback is mocked — the kit streams YouTube, Vimeo or HLS.");
      return;
    }
    if (action === "play-audio") {
      toggleAudio(actionEl);
      return;
    }
    if (action === "download") {
      toast("Demo download — the real API signs a short-lived file URL.");
      return;
    }
  });

  function toggleAudio(button) {
    const card = button.closest(".audio-card");
    if (!card) return;
    if (audio && audio.card === card) {
      stopAudio();
      return;
    }
    stopAudio();
    const total = Number(card.dataset.seconds) || 272;
    let elapsed = 0;
    const bars = $$(".wave span", card);
    const time = $(".audio-time", card);
    const icon = button.querySelector("svg");
    card.classList.add("playing");
    if (icon) icon.innerHTML = '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>';
    const timer = setInterval(() => {
      elapsed += 1;
      const ratio = Math.min(elapsed / total, 1);
      bars.forEach((bar, index) => bar.classList.toggle("on", index / bars.length <= ratio));
      if (time) time.textContent = formatTime(elapsed) + " / " + formatTime(total);
      if (elapsed >= total) stopAudio();
    }, 1000);
    audio = { card, timer };
  }

  function stopAudio() {
    if (!audio) return;
    clearInterval(audio.timer);
    const { card } = audio;
    card.classList.remove("playing");
    const icon = card.querySelector(".audio-play svg");
    if (icon) icon.innerHTML = '<path d="m7 4 13 8-13 8V4Z"/>';
    audio = null;
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins + ":" + String(secs).padStart(2, "0");
  }

  // ── Forms ──────────────────────────────────────────────────────────────────
  document.addEventListener("submit", (event) => {
    const payForm = event.target.closest("#pay-form");
    if (payForm) {
      event.preventDefault();
      startPayment(payForm);
      return;
    }

    const commentForm = event.target.closest(".comment-form");
    if (commentForm && commentForm.dataset.post) {
      event.preventDefault();
      const input = commentForm.querySelector("input");
      const text = input.value.trim();
      if (!text) return;
      const post = POSTS.find((entry) => entry.id === commentForm.dataset.post);
      if (!post) return;
      const comment = { who: "You", initials: "PS", time: "now", color: COLORS.you, text };
      post.comments.push(comment);
      post.commentCount += 1;
      const list = commentForm.closest(".comments").querySelector(".comment-list");
      if (list) list.insertAdjacentHTML("beforeend", commentHTML(comment));
      const counter = commentForm.closest(".post")?.querySelector("[data-comment-count]");
      if (counter) counter.textContent = post.commentCount;
      input.value = "";
      toast("Comment posted");
      return;
    }

    const chatForm = event.target.closest("#chat-form");
    if (chatForm) {
      event.preventDefault();
      const input = chatForm.querySelector("input");
      const text = input.value.trim();
      if (!text) return;
      const now = new Date();
      const message = { from: "you", text, time: now.getHours() + ":" + String(now.getMinutes()).padStart(2, "0") };
      state.chat.push(message);
      const chat = $("#chat");
      if (chat) {
        chat.insertAdjacentHTML("beforeend", chatMessageHTML(message));
        chat.scrollTop = chat.scrollHeight;
      }
      input.value = "";
      chatForm.scrollIntoView({ block: "nearest" });
      setTimeout(() => {
        if (!dlg.open) return;
        const reply = { from: "them", text: "Got it — I'll come back to this properly after the studio day.", time: "now" };
        state.chat.push(reply);
        if (chat) {
          chat.insertAdjacentHTML("beforeend", chatMessageHTML(reply));
          chat.scrollTop = chat.scrollHeight;
        }
      }, 1400);
      return;
    }
  });

  // ── Toolbar / tabs / misc ──────────────────────────────────────────────────
  function setBrand(key) {
    if (!BRANDS[key]) return;
    const changed = state.brand !== key;
    state.brand = key;
    renderBrand();
    if (changed) toast("Rebranded to " + BRANDS[key].name + " — one config in the real kit.");
  }

  $$(".brand-chip").forEach((chip) =>
    chip.addEventListener("click", () => setBrand(chip.dataset.brand))
  );

  $("#reset-demo").addEventListener("click", () => {
    stopAudio();
    state.filter = "all";
    state.membership = null;
    state.following = false;
    state.unlocked = {};
    state.likes = {};
    state.saved = {};
    state.votes = {};
    state.unread = 3;
    state.chat = null;
    state.notifs = DEFAULT_NOTIFS.map((entry) => ({ ...entry }));
    state.brand = "orbit";
    renderBrand();
    render();
    closeDialog();
    dlg.innerHTML = "";
    toast("Demo reset — you're back to a free member.");
    window.scrollTo({ top: $(".demo-stage").offsetTop - 80, behavior: "smooth" });
  });

  $$(".tab").forEach((tab) =>
    tab.addEventListener("click", () => {
      state.filter = tab.dataset.filter;
      renderFeed();
    })
  );

  const notifBtn = $("#notif-btn");
  const notifPanel = $("#notif-panel");
  notifBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    notifPanel.hidden = !notifPanel.hidden;
    notifBtn.setAttribute("aria-expanded", String(!notifPanel.hidden));
  });
  notifPanel.addEventListener("click", (event) => event.stopPropagation());
  document.addEventListener("click", () => {
    if (!notifPanel.hidden) {
      notifPanel.hidden = true;
      notifBtn.setAttribute("aria-expanded", "false");
    }
  });

  $("#message-btn").addEventListener("click", openMessages);

  $$(".app-tab").forEach((tab) =>
    tab.addEventListener("click", () => {
      $$(".app-tab").forEach((other) => other.classList.remove("is-active"));
      tab.classList.add("is-active");
      const target = document.getElementById(tab.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    })
  );

  $("#back-to-top").addEventListener("click", () => {
    $(".app-window").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $$("[data-demo-action]").forEach((button) =>
    button.addEventListener("click", () => {
      const action = button.dataset.demoAction;
      if (action === "join-supporter") openCheckout("supporter");
      if (action === "join-vip") openCheckout("vip");
      if (action === "open-ppv") openUnlock(POSTS.find((post) => post.id === "zine"));
      if (action === "cycle-brand") {
        const next = BRAND_ORDER[(BRAND_ORDER.indexOf(state.brand) + 1) % BRAND_ORDER.length];
        setBrand(next);
        $(".app-window").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    })
  );

  dlg.addEventListener("click", (event) => {
    if (event.target === dlg) closeDialog();
    const tipChip = event.target.closest("[data-tip]");
    if (tipChip) {
      $$(".tip-chip", dlg).forEach((chip) => chip.classList.remove("is-active"));
      tipChip.classList.add("is-active");
      const input = $("#tip-amount");
      if (input) input.value = tipChip.dataset.tip;
    }
  });

  // ── Boot ───────────────────────────────────────────────────────────────────
  renderBrand();
  render();
})();
