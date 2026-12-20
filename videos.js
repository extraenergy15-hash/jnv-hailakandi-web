const SCHOOL_VIDEOS = [
  {
    id: 1,
    title: "Morning Assembly & Prayer Highlights",
    category: "Morning Assembly",
    description: "Discipline, pledge, thought for the day, and news reading at JNV Hailakandi.",
    youtubeId: "yCs9XTQTet4", // Paste 11-char YouTube Video ID from @ourjnvhailakandi here
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 2,
    title: "Annual Cultural Programme Celebration",
    category: "Cultural Events",
    description: "Music, folk dance, and stage performances by talented Navodayans.",
    youtubeId: "YiS2PcrwjL8",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 3,
    title: "JNV Hailakandi Full Campus Tour",
    category: "Campus Tour",
    description: "Explore our green residential campus, classrooms, hostels, and playgrounds.",
    youtubeId: "huRRxNAL_yY",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 4,
    title: "Inter-House Sports & Athletics Meet",
    category: "Sports",
    description: "Track events, Kho-Kho, volleyball, and team spirit across all four houses.",
    youtubeId: "dib0UTJSoh0",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 5,
    title: "Student Exposure Visit & Educational Tour",
    category: "Exposure Visits",
    description: "Hands-on learning outside the classroom through field and heritage visits.",
    youtubeId: "MMhGdq1wuso",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 6,
    title: "School Event Live Stream Replay",
    category: "Live Streams",
    description: "Watch recorded live broadcasts of special ceremonies and celebrations.",
    youtubeId: "sIiWhrwPxh4",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 7,
    title: "Jana gana mana",
    category: "Live Streams",
    description: "Jana gana mana.",
    youtubeId: "OV_rFs5lF6s",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 8,
    title: "Morning Assembly December 2026",
    category: "Live Streams",
    description: "Morning Assembly December 2026.",
    youtubeId: "8Otz5RcztPo",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 9,
    title: "Chol Chol Chol",
    category: "Live Streams",
    description: "Morning Assembly 2026.",
    youtubeId: "lnsXdPda1Lg",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 10,
    title: "Morning Assembly 16th December 2026",
    category: "Live Streams",
    description: "Morning Assembly 16th December 2026.",
    youtubeId: "b6pAWtNhAjo",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 11,
    title: "Morning Assembly 12th December 2026",
    category: "Live Streams",
    description: "Morning Assembly 12th December 2026.",
    youtubeId: "f2BHX6DypmY",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 12,
    title: "Dining Hall Manners",
    category: "Live Streams",
    description: "Dining Hall Manners December 2026.",
    youtubeId: "6tOK5PoJRWo",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 13,
    title: "Alumni Meet 2026",
    category: "Live Streams",
    description: "Alumni Meet December 2026 JNV Hailakandi.",
    youtubeId: "CIdwyJJx-Ec",
    fallbackThumb: "assembly.jpg"
  },
   {
    id: 14,
    title: "Morning Assembly",
    category: "Live Streams",
    description: "Morning Assembly 4th December 2026 JNV Hailakandi.",
    youtubeId: "XxGbYiA_HzU",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 15,
    title: "World AIDS Day",
    category: "Live Streams",
    description: "World AIDS Day December 2026 JNV Hailakandi.",
    youtubeId: "OCGnuhMPeCo",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 16,
    title: "World AIDS Day Campaign",
    category: "Live Streams",
    description: "World AIDS Day Campaign December 2026 JNV Hailakandi.",
    youtubeId: "n0m6sMa9KGI",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 17,
    title: "About Indian Constitution",
    category: "Live Streams",
    description: "About Indian Constitution December 2026 JNV Hailakandi.",
    youtubeId: "A13ywsLVOd8",
    fallbackThumb: "assembly.jpg"
  },
  {
    id: 18,
    title: "Constitution Day oath taking ",
    category: "Live Streams",
    description: "Constitution Day oath taking December 2026 JNV Hailakandi.",
    youtubeId: "SoqDPcxcuTc",
    fallbackThumb: "assembly.jpg"
  }
];

const videoGrid = document.getElementById('video-grid');
const filterBtns = document.querySelectorAll('.stream-filter');
const modal = document.getElementById('player-modal');
const frameWrap = document.getElementById('player-frame-wrap');
const playerTitle = document.getElementById('player-title');
const playerDesc = document.getElementById('player-desc');
const playerClose = document.getElementById('player-close');

function renderVideos(category = 'All') {
  if (!videoGrid) return;
  const list = category === 'All'
    ? SCHOOL_VIDEOS
    : SCHOOL_VIDEOS.filter(v => v.category === category);

  videoGrid.innerHTML = list.map(v => {
    const thumb = v.youtubeId
      ? `https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`
      : v.fallbackThumb;
    return `
      <article class="video-card" onclick="openPlayer(${v.id})">
        <div class="video-thumb">
          <img src="${thumb}" alt="${v.title}" loading="lazy">
          <span class="video-cat-tag">${v.category}</span>
          <div class="play-overlay"><div class="play-circle">&#9654;</div></div>
        </div>
        <div class="video-meta">
          <h3>${v.title}</h3>
          <p>${v.description}</p>
        </div>
      </article>
    `;
  }).join('');
}

function openPlayer(id) {
  const video = SCHOOL_VIDEOS.find(v => v.id === id);
  if (!video) return;
  playerTitle.textContent = video.title;
  playerDesc.textContent = video.description;

  if (video.youtubeId) {
    frameWrap.innerHTML = `<iframe
      src="https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&iv_load_policy=3&playsinline=1"
      title="${video.title}"
      allow="autoplay; encrypted-media; picture-in-picture"
      allowfullscreen></iframe>`;
  } else {
    frameWrap.innerHTML = `
      <div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;color:#cbd5e1;">
        <p style="font-size:1.1rem;color:#f59e0b;font-weight:600;margin-bottom:8px;">Ready for YouTube Video ID</p>
        <p style="max-width:460px;font-size:0.9rem;">Paste any Video ID from <strong>@ourjnvhailakandi</strong> inside <code>videos.js</code> to stream it directly in this view-only theatre player.</p>
      </div>`;
  }
  modal.classList.add('open');
}

function closePlayer() {
  modal.classList.remove('open');
  frameWrap.innerHTML = '';
}

playerClose?.addEventListener('click', closePlayer);
modal?.addEventListener('click', e => { if (e.target === modal) closePlayer(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePlayer(); });

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderVideos(btn.dataset.category);
  });
});

renderVideos('All');
