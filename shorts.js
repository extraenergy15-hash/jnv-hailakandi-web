const SCHOOL_SHORTS = [
  {
    id: 1,
    youtubeId: "yCs9XTQTet4",
    title: "Morning Assembly & Prayer",
    category: "Assembly",
    description: "Daily discipline, pledge, thought for the day & news reading at JNV Hailakandi.",
    likes: 128
  },
  {
    id: 2,
    youtubeId: "YiS2PcrwjL8",
    title: "Cultural Programme Highlights",
    category: "Cultural",
    description: "Music, folk dance, and stage performances by talented Navodayans.",
    likes: 214
  },
  {
    id: 3,
    youtubeId: "huRRxNAL_yY",
    title: "Inside JNV Hailakandi Campus",
    category: "Campus",
    description: "A quick look at our 33-acre green residential campus at Monacherra.",
    likes: 186
  },
  {
    id: 4,
    youtubeId: "dib0UTJSoh0",
    title: "Inter-House Sports Action",
    category: "Sports",
    description: "Athletics, Kho-Kho & team spirit across Aravali, Nilgiri, Shivalik & Udaygiri.",
    likes: 173
  },
  {
    id: 5,
    youtubeId: "MMhGdq1wuso",
    title: "Exposure Visit Moments",
    category: "Tour",
    description: "Learning beyond classrooms through educational and heritage visits.",
    likes: 142
  },
  {
    id: 6,
    youtubeId: "sIiWhrwPxh4",
    title: "School Event Live Replay",
    category: "Live",
    description: "Special ceremony highlights from @ourjnvhailakandi.",
    likes: 98
  },
  {
    id: 7,
    youtubeId: "Iih8NLYIrA4",
    title: "Invitation for Alumni",
    category: "Shorts",
    description: "Invitation for Alumni.",
    likes: 20
  },
  {
    id: 8,
    youtubeId: "e6Q8aYzB28Q",
    title: "Live Highlight",
    category: "Live",
    description: "Live highlight.",
    likes: 11
  },
  {
    id: 9,
    youtubeId: "dLFS66ivR8k",
    title: "Invitation of Alumni Meet",
    category: "Shorts",
    description: "Invitation of Alumni Meet.",
    likes: 43
  },
  {
    id: 10,
    youtubeId: "fpe65VmLOgU",
    title: "Live Highlight",
    category: "Live",
    description: "Live highlight.",
    likes: 5
  },
  {
    id: 11,
    youtubeId: "5H2Ub7_dipk",
    title: "Parents Day — 12th December, 2026",
    category: "Shorts",
    description: "Parents Day — 12th December, 2026.",
    likes: 68
  },
  {
    id: 12,
    youtubeId: "yHMIzCKMhjw",
    title: "PROUD TO BE A NAVODAYAN",
    category: "Shorts",
    description: "PROUD TO BE A NAVODAYAN.",
    likes: 46
  },
  {
    id: 13,
    youtubeId: "jSPPP67aXtA",
    title: "Inter-House Cricket",
    category: "Shorts",
    description: "Inter-House Cricket.",
    likes: 46
  },
  {
    id: 14,
    youtubeId: "jSPPP67aXtA",
    title: "Inter-House Cricket",
    category: "Shorts",
    description: "Inter-House Cricket.",
    likes: 32
  },
  {
    id: 15,
    youtubeId: "YVbnzCSw46o", 
    title: "Inter-House Cricket",
    category: "Shorts",
    description: "Inter-House Cricket.",
    likes: 25
  },
  {
    id: 16,
    youtubeId: "FrkF-AjGnTE",
    title: "Live Highlight",
    category: "Live",
    description: "Live highlight.",
    likes: 6
  },
  {
    id: 17,
    youtubeId: "NOdSWOgOZcM",
    title: "Our Meghalaya",
    category: "Shorts",
    description: "Our Meghalaya.",
    likes: 17
  },
  {
    id: 18,
    youtubeId: "nZj2ZKBZMIY",
    title: "Waste Material Use",
    category: "Shorts",
    description: "Waste material use.",
    likes: 28
  }
];

const feed = document.getElementById('shorts-feed');
const globalMuteBtn = document.getElementById('global-mute-btn');
const soundHint = document.getElementById('sound-hint');
const toast = document.getElementById('shorts-toast');

const players = {};
const playerLoading = {};
let activeIndex = 0;
let isMuted = true;
let apiReady = false;
let progressTimer = null;
let likedIds = JSON.parse(localStorage.getItem('jnv_liked_shorts') || '[]');

function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}

function formatTime(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function renderSlides() {
  feed.innerHTML = SCHOOL_SHORTS.map((item, idx) => {
    const isLiked = likedIds.includes(item.id);
    const count = item.likes + (isLiked ? 1 : 0);
    const thumbUrl = `https://img.youtube.com/vi/${item.youtubeId}/hqdefault.jpg`;

    return `
      <section class="short-slide" data-index="${idx}">
        <div class="reel-frame">
          <!-- Instant thumbnail preview so the screen is never black while loading -->
          <img
            id="poster-${idx}"
            src="${thumbUrl}"
            alt="${item.title}"
            loading="${idx === 0 ? 'eager' : 'lazy'}"
            style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;transition:opacity 0.35s ease;background:#000;"
          >

          <div class="yt-holder" style="z-index:2;">
            <div id="yt-player-${idx}"></div>
          </div>

          <div class="gesture-layer" data-index="${idx}"></div>
          <div class="center-flash" id="flash-${idx}">&#10074;&#10074;</div>
          <div class="heart-burst" id="heart-${idx}">&#10084;</div>

          <div class="reel-bottom">
            <div class="reel-author">
              <img src="jnv-logo.jpg" alt="JNV Logo">
              <span>@ourjnvhailakandi</span>
              <span class="reel-cat">${item.category}</span>
            </div>
            <div class="reel-title">${item.title}</div>
            <div class="reel-desc">${item.description}</div>

            <div class="reel-controls">
              <button class="ctrl-btn" onclick="skipShort(${idx}, -5)" title="Back 5s">&#8634; -5s</button>
              <button class="ctrl-btn" id="playbtn-${idx}" onclick="togglePlay(${idx})">Loading…</button>
              <button class="ctrl-btn" onclick="skipShort(${idx}, 5)" title="Forward 5s">+5s &#8635;</button>
              <span class="time-label" id="time-${idx}">0:00 / 0:00</span>
            </div>

            <div class="progress-track" onclick="seekBar(event, ${idx})">
              <div class="progress-fill" id="progress-${idx}"></div>
            </div>
          </div>

          <div class="action-rail">
            <button class="rail-btn ${isLiked ? 'liked' : ''}" id="likebtn-${idx}" onclick="toggleLike(${idx})">
              <span class="rail-icon">&#10084;</span>
              <span id="likecount-${idx}">${count}</span>
            </button>
            <button class="rail-btn" onclick="toggleMute()">
              <span class="rail-icon mute-icon">${isMuted ? '&#128263;' : '&#128266;'}</span>
              <span>Sound</span>
            </button>
            <button class="rail-btn" onclick="shareShort(${idx})">
              <span class="rail-icon">&#10148;</span>
              <span>Share</span>
            </button>
            <button class="rail-btn" onclick="scrollShort(${idx + 1})" title="Next Short">
              <span class="rail-icon">&#8595;</span>
              <span>Next</span>
            </button>
          </div>
        </div>
      </section>
    `;
  }).join('');

  attachTapGestures();
}

function attachTapGestures() {
  document.querySelectorAll('.gesture-layer').forEach(layer => {
    let lastTap = 0;
    layer.addEventListener('click', () => {
      const idx = parseInt(layer.dataset.index, 10);
      const now = Date.now();
      if (now - lastTap < 280) {
        if (!likedIds.includes(SCHOOL_SHORTS[idx].id)) toggleLike(idx);
        const h = document.getElementById(`heart-${idx}`);
        h.classList.remove('pop');
        void h.offsetWidth;
        h.classList.add('pop');
      } else {
        togglePlay(idx);
      }
      lastTap = now;
    });
  });
}

// Lazy-load YouTube player ONLY when that slide is scrolled into view
function ensurePlayer(idx) {
  if (!apiReady || players[idx] || playerLoading[idx]) return;
  const item = SCHOOL_SHORTS[idx];
  if (!item) return;

  playerLoading[idx] = true;
  players[idx] = new YT.Player(`yt-player-${idx}`, {
    videoId: item.youtubeId,
    playerVars: {
      autoplay: idx === activeIndex ? 1 : 0,
      mute: isMuted ? 1 : 0,
      controls: 0,
      rel: 0,
      loop: 1,
      playlist: item.youtubeId,
      playsinline: 1,
      modestbranding: 1,
      iv_load_policy: 3
    },
    events: {
      onReady: (e) => {
        playerLoading[idx] = false;
        if (idx === activeIndex) {
          isMuted ? e.target.mute() : e.target.unMute();
          e.target.playVideo();
        }
      },
      onStateChange: (e) => {
        const btn = document.getElementById(`playbtn-${idx}`);
        const poster = document.getElementById(`poster-${idx}`);
        if (e.data === YT.PlayerState.PLAYING) {
          if (btn) btn.textContent = 'Pause';
          if (poster) poster.style.opacity = '0';
        } else if (e.data === YT.PlayerState.PAUSED) {
          if (btn) btn.textContent = 'Play';
        } else if (e.data === YT.PlayerState.BUFFERING) {
          if (btn) btn.textContent = 'Buffering…';
        }
      }
    }
  });
}

function initYouTubeAPI() {
  if (apiReady) return;
  apiReady = true;
  ensurePlayer(activeIndex);
  startProgressLoop();
  observeSlides();
}

window.onYouTubeIframeAPIReady = initYouTubeAPI;

function startProgressLoop() {
  if (progressTimer) clearInterval(progressTimer);
  progressTimer = setInterval(() => {
    const p = players[activeIndex];
    if (!p || typeof p.getCurrentTime !== 'function') return;
    const cur = p.getCurrentTime() || 0;
    const dur = p.getDuration() || 0;
    const fill = document.getElementById(`progress-${activeIndex}`);
    const lbl = document.getElementById(`time-${activeIndex}`);
    if (fill && dur > 0) fill.style.width = `${(cur / dur) * 100}%`;
    if (lbl) lbl.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
  }, 250);
}

function observeSlides() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const idx = parseInt(entry.target.dataset.index, 10);
      if (entry.isIntersecting) {
        activeIndex = idx;
        ensurePlayer(idx);
        const p = players[idx];
        if (p && typeof p.playVideo === 'function') {
          isMuted ? p.mute() : p.unMute();
          p.playVideo();
        }
      } else {
        const p = players[idx];
        if (p && typeof p.pauseVideo === 'function') p.pauseVideo();
      }
    });
  }, { root: feed, threshold: 0.65 });

  document.querySelectorAll('.short-slide').forEach(slide => observer.observe(slide));
}

function flashIcon(idx, symbol) {
  const el = document.getElementById(`flash-${idx}`);
  if (!el) return;
  el.innerHTML = symbol;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 420);
}

function togglePlay(idx) {
  ensurePlayer(idx);
  const p = players[idx];
  if (!p || typeof p.getPlayerState !== 'function') return;
  if (p.getPlayerState() === YT.PlayerState.PLAYING) {
    p.pauseVideo();
    flashIcon(idx, '&#10074;&#10074;');
  } else {
    p.playVideo();
    flashIcon(idx, '&#9654;');
  }
}

function skipShort(idx, delta) {
  const p = players[idx];
  if (!p || typeof p.getCurrentTime !== 'function') return;
  const target = Math.max(0, Math.min((p.getDuration() || 0), (p.getCurrentTime() || 0) + delta));
  p.seekTo(target, true);
  flashIcon(idx, delta > 0 ? '+5s' : '-5s');
}

function seekBar(event, idx) {
  const p = players[idx];
  if (!p || typeof p.getDuration !== 'function') return;
  const rect = event.currentTarget.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  p.seekTo(ratio * (p.getDuration() || 0), true);
}

function toggleMute() {
  isMuted = !isMuted;
  soundHint?.classList.add('hide');
  Object.values(players).forEach(p => {
    if (p && typeof p.mute === 'function') isMuted ? p.mute() : p.unMute();
  });
  if (globalMuteBtn) globalMuteBtn.innerHTML = isMuted ? '&#128263; Unmute' : '&#128266; Mute';
  document.querySelectorAll('.mute-icon').forEach(el => {
    el.innerHTML = isMuted ? '&#128263;' : '&#128266;';
  });
}

globalMuteBtn?.addEventListener('click', toggleMute);
soundHint?.addEventListener('click', () => {
  if (isMuted) toggleMute();
  soundHint.classList.add('hide');
});

function toggleLike(idx) {
  const item = SCHOOL_SHORTS[idx];
  const btn = document.getElementById(`likebtn-${idx}`);
  const countEl = document.getElementById(`likecount-${idx}`);
  const exists = likedIds.includes(item.id);
  if (exists) {
    likedIds = likedIds.filter(id => id !== item.id);
    btn.classList.remove('liked');
  } else {
    likedIds.push(item.id);
    btn.classList.add('liked');
  }
  localStorage.setItem('jnv_liked_shorts', JSON.stringify(likedIds));
  countEl.textContent = item.likes + (likedIds.includes(item.id) ? 1 : 0);
}

function shareShort(idx) {
  const item = SCHOOL_SHORTS[idx];
  const url = `${window.location.origin}/shorts.html#short-${item.id}`;
  if (navigator.share) {
    navigator.share({ title: item.title, text: item.description, url }).catch(() => {});
  } else {
    navigator.clipboard?.writeText(url);
    showToast('Link copied to clipboard!');
  }
}

function scrollShort(idx) {
  const targetIdx = idx >= SCHOOL_SHORTS.length ? 0 : Math.max(0, idx);
  const el = document.querySelector(`.short-slide[data-index="${targetIdx}"]`);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// Keyboard Shortcuts (Desktop)
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { e.preventDefault(); scrollShort(activeIndex + 1); }
  if (e.key === 'ArrowUp') { e.preventDefault(); scrollShort(activeIndex - 1); }
  if (e.key === 'ArrowRight') { e.preventDefault(); skipShort(activeIndex, 5); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); skipShort(activeIndex, -5); }
  if (e.key === ' ') { e.preventDefault(); togglePlay(activeIndex); }
  if (e.key.toLowerCase() === 'm') toggleMute();
});

renderSlides();

// Fallback check in case YT API finished loading before shorts.js ran
if (window.YT && window.YT.Player) {
  initYouTubeAPI();
}