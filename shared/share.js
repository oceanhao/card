const ICONS = {
  wechat: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.8 4C4.9 4 1.8 6.7 1.8 10c0 1.9 1 3.6 2.6 4.7l-.7 2 2.2-1.1c.9.3 1.9.4 2.9.4.3 0 .6 0 .9-.1-.2-.6-.3-1.2-.3-1.9 0-3.1 2.9-5.6 6.5-5.6.3 0 .6 0 .9.1C16.1 5.9 12.8 4 8.8 4zm-2.3 4.8a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8zm4.6 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8zm11.1 5.3c0-2.7-2.6-4.9-5.9-4.9s-5.9 2.2-5.9 4.9 2.6 4.9 5.9 4.9c.7 0 1.4-.1 2-.3l1.9 1-.5-1.8c1.5-.9 2.5-2.3 2.5-3.8zm-7.8-.7a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6zm3.8 0a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"/></svg>',
  xhs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7.5 15.5V8.5l4.5 7V8.5M15.5 8.5v7M14 12h3.2"/></svg>',
  weibo: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10.1 19.8c-4.5 0-8.1-2.3-8.1-5.2 0-1.6 1.1-3.4 2.9-4.9 2.4-2 5.1-2.9 6.3-2 .6.4.7 1.2.4 2-.1.2.2.3.4.2 1.7-.7 3.7-.7 4.7.3.6.6.6 1.5.2 2.4-.1.2.1.3.3.3 1.4.4 2.3 1.4 2.3 2.6 0 2.4-4.2 4.3-9.4 4.3zm-.4-7.6c-2.5.2-4.4 1.6-4.3 3.2.1 1.6 2.2 2.6 4.7 2.4 2.5-.2 4.4-1.6 4.3-3.2-.1-1.6-2.2-2.6-4.7-2.4zm-.4 4.1c-.9.1-1.7-.3-1.8-.9-.1-.6.6-1.2 1.5-1.3.9-.1 1.7.3 1.8.9.1.6-.6 1.2-1.5 1.3zm8.2-6.7c-.4 0-.8-.3-.8-.7 0-1.5-1.3-2.7-2.9-2.7-.4 0-.8-.3-.8-.8s.3-.8.8-.8c2.5 0 4.5 1.9 4.5 4.2 0 .5-.3.8-.8.8zm3.1.9c-.4 0-.8-.3-.8-.8 0-3.2-2.7-5.8-6-5.8-.4 0-.8-.3-.8-.8s.3-.8.8-.8c4.2 0 7.6 3.3 7.6 7.4 0 .5-.4.8-.8.8z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.2c.2-.8-.5-1.4-1.2-1.1L2.6 10.1c-.9.3-.8 1.6.1 1.9l4.5 1.4 1.7 5.3c.2.7 1.1.9 1.6.4l2.5-2.4 4.8 3.5c.7.5 1.6.1 1.8-.7l2.3-15.3zM8.5 12.7l9.2-5.8-7.4 7.2-.3 3.2-1.5-4.6z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91A9.88 9.88 0 0 0 12.04 2zm5.77 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.14.11-1.84-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.6-1.2-3.05s.76-2.16 1.03-2.46c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.34 2.4 1.49.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.57.35.07.12.07.72-.17 1.4z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
  reddit: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm5.8 11.4a1.7 1.7 0 0 1 .1.6c0 2.7-3.1 4.9-6.9 4.9s-6.9-2.2-6.9-4.9a1.7 1.7 0 0 1 .1-.6 1.4 1.4 0 0 1-.8-1.3 1.4 1.4 0 0 1 2.4-1 7.6 7.6 0 0 1 4.7-1.7l.9-4.1a.4.4 0 0 1 .5-.3l2.9.6a1 1 0 1 1-.2.8l-2.4-.5-.7 3.5a7.6 7.6 0 0 1 4.6 1.7 1.4 1.4 0 1 1 1.6 2.3zM9.2 13a1.1 1.1 0 1 0 1.1 1.1A1.1 1.1 0 0 0 9.2 13zm5.6 0a1.1 1.1 0 1 0 1.1 1.1A1.1 1.1 0 0 0 14.8 13zm-5.2 3.1a.4.4 0 0 0 0 .6 4.4 4.4 0 0 0 4.8 0 .4.4 0 0 0-.5-.6 3.6 3.6 0 0 1-3.8 0 .4.4 0 0 0-.5 0z"/></svg>',
  bluesky: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.6 4.1c2.5 1.9 5.2 5.7 6.4 7.7 1.2-2 3.9-5.8 6.4-7.7 1.9-1.4 4.6-2.5 4.6.9 0 .7-.4 5.7-.6 6.5-.8 2.9-3.7 3.6-6.2 3.2 4.5.8 5.6 3.3 3.2 5.8-4.7 4.8-6.7-1.2-7.3-2.7-.1-.3-.1-.5-.1-.5s0 .2-.1.5c-.6 1.5-2.6 7.5-7.3 2.7-2.4-2.5-1.3-5 3.2-5.8-2.5.4-5.4-.3-6.2-3.2C1.4 10.7 1 5.7 1 5c0-3.4 2.7-2.3 4.6-.9z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/></svg>',
};

const ZH_APPS = [
  ["wechat", "微信"],
  ["xhs", "小红书"],
  ["weibo", "微博"],
  ["x", "X"],
  ["telegram", "Telegram"],
  ["whatsapp", "WhatsApp"],
];

const EN_APPS = [
  ["x", "X"],
  ["linkedin", "LinkedIn"],
  ["reddit", "Reddit"],
  ["bluesky", "Bluesky"],
  ["whatsapp", "WhatsApp"],
  ["telegram", "Telegram"],
];

async function copyText(text, host) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {}
  const ta = document.createElement("textarea");
  ta.readOnly = true;
  ta.value = text;
  ta.className = "sc-share-sr";
  const parent = host.closest("dialog") || document.body;
  const active = document.activeElement;
  parent.append(ta);
  ta.focus({ preventScroll: true });
  ta.select();
  ta.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {}
  ta.remove();
  active?.focus?.({ preventScroll: true });
  return ok;
}

export function mountShareApps(host, opts = {}) {
  if (!host) return;
  const zh = (document.documentElement.lang || "").toLowerCase().startsWith("zh");
  const getUrl = () => (typeof opts.url === "function" ? opts.url() : opts.url) || location.href;
  const getText = () => (typeof opts.text === "function" ? opts.text() : opts.text) || document.title;

  let cachedFile = null;
  if (opts.canvas && typeof opts.canvas.toBlob === "function") {
    const fileName = opts.filename || "card-share.png";
    opts.canvas.toBlob((blob) => {
      if (blob) cachedFile = new File([blob], fileName, { type: "image/png" });
    }, "image/png");
  }

  let statusEl = opts.statusEl || host.querySelector(".sc-share-status");
  if (!statusEl) {
    statusEl = document.createElement("p");
    statusEl.className = "sc-share-status";
    statusEl.setAttribute("role", "status");
    host.append(statusEl);
  }
  const notify = (msg) => {
    statusEl.textContent = msg;
  };

  async function runNative(withImage = true) {
    if (!navigator.share) return false;
    const data = { title: document.title, text: getText(), url: getUrl() };
    if (withImage && cachedFile) {
      try {
        if (navigator.canShare?.({ files: [cachedFile] })) data.files = [cachedFile];
      } catch {}
    }
    try {
      await navigator.share(data);
      return true;
    } catch (err) {
      return err?.name === "AbortError";
    }
  }

  const grid = document.createElement("div");
  grid.className = "sc-share-apps";
  grid.setAttribute("role", "group");
  grid.setAttribute("aria-label", zh ? "分享到" : "Share to");

  const apps = zh ? ZH_APPS : EN_APPS;
  for (const [id, label] of apps) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sc-share-btn";
    btn.dataset.app = id;
    btn.innerHTML = ICONS[id] + "<span>" + label + "</span>";
    btn.onclick = async () => {
      const url = getUrl();
      const text = getText();
      const enc = encodeURIComponent;
      if (id === "wechat") {
        if (await runNative(false)) return;
        const ok = await copyText(url, host);
        notify(ok ? "已复制链接，打开微信粘贴发送" : "请手动复制上方链接并在微信粘贴发送");
        return;
      }
      if (id === "xhs") {
        if (await runNative(true)) return;
        if (typeof opts.saveImage === "function") {
          opts.saveImage();
          const ok = await copyText(text + " " + url, host);
          notify(ok ? "已保存图片并复制文案，去小红书发布" : "已保存图片，请复制上方链接去小红书发布");
        } else {
          const ok = await copyText(text + " " + url, host);
          notify(ok ? "已复制文案与链接，打开小红书粘贴发布" : "请手动复制上方链接去小红书发布");
        }
        return;
      }
      const intent = {
        x: "https://x.com/intent/post?text=" + enc(text) + "&url=" + enc(url),
        weibo: "https://service.weibo.com/share/share.php?url=" + enc(url) + "&title=" + enc(text),
        telegram: "https://t.me/share/url?url=" + enc(url) + "&text=" + enc(text),
        whatsapp: "https://wa.me/?text=" + enc(text + " " + url),
        linkedin: "https://www.linkedin.com/sharing/share-offsite/?url=" + enc(url),
        reddit: "https://www.reddit.com/submit?url=" + enc(url) + "&title=" + enc(text),
        bluesky: "https://bsky.app/intent/compose?text=" + enc(text + " " + url),
      }[id];
      if (intent) window.open(intent, "_blank", "noopener,noreferrer");
    };
    grid.append(btn);
  }

  if (opts.before && opts.before.parentNode === host) {
    host.insertBefore(grid, opts.before);
  } else {
    host.append(grid);
  }

  if (navigator.share) {
    const nativeBtn = document.createElement("button");
    nativeBtn.type = "button";
    nativeBtn.className = "sc-share-native";
    nativeBtn.innerHTML = ICONS.share + "<span>" + (zh ? "系统分享" : "Share via…") + "</span>";
    nativeBtn.onclick = async () => {
      if (await runNative(true)) return;
      const ok = await copyText(getUrl(), host);
      notify(ok ? (zh ? "链接已复制" : "Link copied") : (zh ? "请手动复制上方链接" : "Copy the link above"));
    };
    host.insertBefore(nativeBtn, statusEl);
  }
}
