// /watchlist.js
// Coloque este arquivo na MESMA pasta do watchlist.html

(function () {
  // =========================
  // WATCHLIST — fonte de verdade simples
  // =========================
  // Regra-mãe:
  // - Você NÃO precisa preencher status manualmente.
  // - Para séries, edite só: season, episode, progress e access.
  // - Se progress === 100, o painel entende: episódio assistido até ali.
  // - O próximo episódio e o próximo lançamento são calculados pelo calendário.
  //
  // access = estado logístico, não estado de progresso:
  // - "downloaded" = já baixado / já disponível para você
  // - "streaming"   = disponível em streaming
  // - "need"        = precisa baixar/encontrar
  // =========================

  const rawItems = [
    // =========================
    // SÉRIES
    // =========================
    {
      id: "theboys",
      type: "series",
      title: "The Boys",
      season: 5,
      episode: 7,
      progress: 100,
      access: "streaming",
      tags: ["super herói", "violência", "comecei"],
      note: "",
    },
    {
      id: "rhobh",
      type: "series",
      title: "The Real Housewives of Beverly Hills",
      season: 15,
      episode: 12,
      progress: 100,
      access: "downloaded",
      tags: ["reality show", "comecei"],
      note: "",
    },
    {
      id: "shameless",
      type: "series",
      title: "Shameless",
      season: 5,
      episode: 4,
      progress: 100,
      access: "downloaded",
      tags: ["drama", "comédia dramática"],
      note: "",
    },
    {
      id: "serial_experiments_lain",
      type: "series",
      title: "Serial Experiments Lain",
      season: 1,
      episode: 1,
      progress: 20,
      access: "downloaded",
      totalEpisodes: 13,
      tags: ["anime", "cyber", "psicológico"],
    },
    {
      id: "normal_people",
      type: "series",
      title: "Normal People",
      season: 1,
      episode: 9,
      progress: 100,
      access: "downloaded",
      tags: ["drama", "romance"],
    },
    {
      id: "chainsaw_man",
      type: "series",
      title: "Chainsaw Man",
      season: 1,
      episode: 1,
      progress: 0,
      access: "downloaded",
      tags: ["anime", "ação", "sombrio"],
    },
    {
      id: "silent_witch",
      type: "series",
      title: "Silent Witch",
      season: 1,
      episode: 1,
      progress: 0,
      access: "downloaded",
      tags: ["anime", "fantasia", "magia"],
    },
    {
      id: "orange",
      type: "series",
      title: "Orange",
      season: 1,
      episode: 1,
      progress: 0,
      access: "downloaded",
      tags: ["anime"],
    },

    // =========================
    // FILMES
    // =========================
    {
      id: "caligula",
      type: "movie",
      title: "Caligula",
      tags: ["clássico", "ano-1979", "comecei"],
      access: "downloaded",
      progress: 60,
    },
    {
      id: "everything_everywhere_all_at_once",
      type: "movie",
      title: "Everything Everywhere All at Once",
      tags: ["ano-2022"],
      access: "downloaded",
      progress: 0,
    },
    {
      id: "the_florida_project",
      type: "movie",
      title: "The Florida Project",
      tags: ["ano-2017", "drama", "independente"],
      access: "downloaded",
      progress: 0,
    },
  ];

  // =========================
  // CALENDÁRIO DE LANÇAMENTOS
  // Pode usar chave por id ou por título exato.
  // Datas aceitas: YYYY-MM-DD ou DD/MM/YY(YY)
  // =========================
  const releases = {
    rhobh: [
      { season: 15, episode: 1,  date: "2025-12-04", title: "Hot Girl Summer" },
      { season: 15, episode: 2,  date: "2025-12-11", title: "Bearing It All" },
      { season: 15, episode: 3,  date: "2025-12-18", title: "A Match Made in Beverly Hills" },
      { season: 15, episode: 4,  date: "2026-01-08", title: "A Housewives Heatwave" },
      { season: 15, episode: 5,  date: "2026-01-15", title: "Not Feeling the Healing" },
      { season: 15, episode: 6,  date: "2026-01-22", title: "Star Signs and Bad Times" },
      { season: 15, episode: 7,  date: "2026-01-29", title: "Headlines and Heartbreak" },
      { season: 15, episode: 8,  date: "2026-02-05", title: "Do You Remember?!?" },
      { season: 15, episode: 9,  date: "2026-02-12", title: "Vacation and Manifestation" },
      { season: 15, episode: 10, date: "2026-02-19", title: "The Cult's Out of the Bag" },
      { season: 15, episode: 11, date: "2026-02-26", title: "The Price of Divorce" },
      { season: 15, episode: 12, date: "2026-03-05", title: "Arrivederci Beverly Hills" },
      { season: 15, episode: 13, date: "2026-03-12", title: "Read the Room" },
      { season: 15, episode: 14, date: "2026-03-19", title: "Unmasking the Truth" },
      { season: 15, episode: 15, date: "2026-03-26", title: "Stranded Under the Tuscan Sun" },
      { season: 15, episode: 16, date: "2026-04-02", title: "The Last Supper" },
      { season: 15, episode: 17, date: "2026-04-09", title: "Drama on the Dance Floor" },
      { season: 15, episode: 18, date: "2026-04-16", title: "Closing Chapters" },
      { season: 15, episode: 19, date: "2026-04-23", title: "Reunion Part 1" },
      { season: 15, episode: 20, date: "2026-04-30", title: "Reunion Part 2" },
      { season: 15, episode: 21, date: "2026-05-07", title: "Reunion Part 3" },
    ],
    theboys: [
      { season: 5, episode: 1, date: "2026-04-08", title: "Fifteen Inches of Sheer Dynamite" },
      { season: 5, episode: 2, date: "2026-04-08", title: "Teenage Kix" },
      { season: 5, episode: 3, date: "2026-04-15", title: "Every One of You Sons of Bitches" },
      { season: 5, episode: 4, date: "2026-04-22", title: "King of Hell" },
      { season: 5, episode: 5, date: "2026-04-29", title: "One-Shots" },
      { season: 5, episode: 6, date: "2026-05-06", title: "TBA" },
      { season: 5, episode: 7, date: "2026-05-13", title: "TBA" },
      { season: 5, episode: 8, date: "2026-05-20", title: "TBA" },
    ],
  };

  // =========================
  // OVERVIEWS DE SÉRIE
  // Útil para calcular progresso da série inteira e próximo episódio quando não há calendário detalhado.
  // =========================
  const seriesOverviews = {
    shameless: [
      { season: 1, episodes: 12, firstRelease: "2011-01-09", lastRelease: "2011-03-27" },
      { season: 2, episodes: 12, firstRelease: "2012-01-08", lastRelease: "2012-04-01" },
      { season: 3, episodes: 12, firstRelease: "2013-01-13", lastRelease: "2013-04-07" },
      { season: 4, episodes: 12, firstRelease: "2014-01-12", lastRelease: "2014-04-06" },
      { season: 5, episodes: 12, firstRelease: "2015-01-11", lastRelease: "2015-04-05" },
      { season: 6, episodes: 12, firstRelease: "2016-01-10", lastRelease: "2016-04-03" },
      { season: 7, episodes: 12, firstRelease: "2016-10-02", lastRelease: "2016-12-18" },
      { season: 8, episodes: 12, firstRelease: "2017-11-05", lastRelease: "2018-01-28" },
      { season: 9, episodes: 14, firstRelease: "2018-09-09", lastRelease: "2019-03-10" },
      { season: 10, episodes: 12, firstRelease: "2019-11-10", lastRelease: "2020-01-26" },
      { season: 11, episodes: 12, firstRelease: "2020-12-06", lastRelease: "2021-04-11" },
    ],
    normal_people: [
      { season: 1, episodes: 12, firstRelease: "2020-04-26", lastRelease: "2020-04-26" },
    ],
    serial_experiments_lain: [
      { season: 1, episodes: 13, firstRelease: "1998-07-06", lastRelease: "1998-09-28" },
    ],
    chainsaw_man: [
      { season: 1, episodes: 12, firstRelease: "2022-10-12", lastRelease: "2022-12-28" },
    ],
    orange: [
      { season: 1, episodes: 13, firstRelease: "2016-07-04", lastRelease: "2016-09-26" },
    ],
  };

  // =========================
  // NORMALIZAÇÃO / INTELIGÊNCIA DO PAINEL
  // =========================

  function clampProgress(value) {
    const n = Number(value ?? 0);
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(100, Math.round(n)));
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function parseDateOnly(input) {
    if (!input) return null;
    const raw = String(input).trim();

    const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (iso) return new Date(`${iso[1]}-${iso[2]}-${iso[3]}T00:00:00`);

    const br = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/);
    if (br) {
      const day = pad2(br[1]);
      const month = pad2(br[2]);
      const year = br[3].length === 2 ? `20${br[3]}` : br[3];
      return new Date(`${year}-${month}-${day}T00:00:00`);
    }

    const fallback = new Date(raw);
    return Number.isNaN(fallback.getTime()) ? null : fallback;
  }

  function todayStart() {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function dateKey(date) {
    if (!date) return "";
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function formatDate(input) {
    const d = input instanceof Date ? input : parseDateOnly(input);
    if (!d) return "data não informada";
    return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  }

  function epLabel(season, episode) {
    if (!season || !episode) return "episódio atual";
    return `T${season}E${episode}`;
  }

  function compareEpisode(a, b) {
    const seasonDiff = Number(a.season ?? 0) - Number(b.season ?? 0);
    if (seasonDiff !== 0) return seasonDiff;
    return Number(a.episode ?? 0) - Number(b.episode ?? 0);
  }

  function getReleaseList(item) {
    return releases[item.id] || releases[item.title] || [];
  }

  function findNextCalendarEpisode(item) {
    const list = getReleaseList(item)
      .map((entry) => ({ ...entry, parsedDate: parseDateOnly(entry.date) }))
      .filter((entry) => Number.isFinite(Number(entry.season)) && Number.isFinite(Number(entry.episode)))
      .sort(compareEpisode);

    return list.find((entry) => compareEpisode(entry, item) > 0) || null;
  }

  function findNextOverviewEpisode(item) {
    const overview = seriesOverviews[item.id] || [];
    const seasonInfo = overview.find((s) => Number(s.season) === Number(item.season));

    if (seasonInfo && Number(item.episode) < Number(seasonInfo.episodes)) {
      return {
        season: Number(item.season),
        episode: Number(item.episode) + 1,
        date: seasonInfo.lastRelease,
        title: "",
        source: "overview",
      };
    }

    const nextSeason = overview.find((s) => Number(s.season) > Number(item.season));
    if (nextSeason) {
      return {
        season: Number(nextSeason.season),
        episode: 1,
        date: nextSeason.firstRelease,
        title: "",
        source: "overview",
      };
    }

    return null;
  }

  function getNextEpisode(item) {
    return findNextCalendarEpisode(item) || findNextOverviewEpisode(item);
  }

  function getReleaseState(release) {
    const d = parseDateOnly(release?.date);
    if (!d) return "unknown";
    const today = todayStart();
    if (dateKey(d) === dateKey(today)) return "today";
    return d > today ? "future" : "past";
  }

  function makeHumanSummary(item, nextEpisode) {
    const progress = clampProgress(item.progress);

    if (item.type === "movie") {
      if (progress >= 100) return "Você já assistiu este filme.";
      if (progress > 0) return `Você está assistindo este filme — ${progress}%.`;
      return "Você ainda não começou este filme.";
    }

    const current = epLabel(item.season, item.episode);

    if (progress > 0 && progress < 100) {
      return `Você está assistindo ${current} — ${progress}%.`;
    }

    if (progress <= 0) {
      return `Você ainda vai começar ${current}.`;
    }

    if (!nextEpisode) {
      return `Você assistiu até ${current}. Sem próximo episódio cadastrado.`;
    }

    const next = epLabel(nextEpisode.season, nextEpisode.episode);
    const title = nextEpisode.title && nextEpisode.title !== "TBA" ? ` (${nextEpisode.title})` : "";
    const releaseState = getReleaseState(nextEpisode);

    if (releaseState === "future") {
      return `Você assistiu até ${current}. Próximo: ${next}${title} • ${formatDate(nextEpisode.date)}.`;
    }

    if (releaseState === "today") {
      return `Você assistiu até ${current}. Próximo: ${next}${title} • hoje.`;
    }

    if (releaseState === "past") {
      return `Você assistiu até ${current}. Próximo: ${next}${title} • disponível desde ${formatDate(nextEpisode.date)}.`;
    }

    return `Você assistiu até ${current}. Próximo: ${next}${title}.`;
  }

  function deriveLegacyStatus(item, nextEpisode) {
    const progress = clampProgress(item.progress);
    const access = item.access || "need";

    if (item.type === "movie") {
      if (progress >= 100) return "watched";
      return access;
    }

    if (progress > 0 && progress < 100) return access;
    if (progress <= 0) return access;

    const releaseState = getReleaseState(nextEpisode);
    if (releaseState === "future" || releaseState === "today") return "waiting";
    if (releaseState === "past") return access;
    return "watched";
  }

  function deriveSeriesProgress(item) {
    const overview = seriesOverviews[item.id] || [];
    if (!overview.length) return item.seriesProgress;

    const total = overview.reduce((sum, s) => sum + Number(s.episodes || 0), 0);
    if (!total) return item.seriesProgress;

    let completedBefore = 0;
    for (const s of overview) {
      if (Number(s.season) < Number(item.season)) completedBefore += Number(s.episodes || 0);
    }

    const currentEpisodeCredit = Math.max(0, Number(item.episode || 0) - 1) + clampProgress(item.progress) / 100;
    return Math.round(((completedBefore + currentEpisodeCredit) / total) * 100);
  }

  function normalizeItem(raw) {
    if (raw.progressKnown === false) return {...raw, status: raw.access || "need", watchSummary: "Progresso não informado.", note: raw.note || "Progresso não informado."};
    const progress = clampProgress(raw.progress ?? raw.currentEpisodeProgress ?? 0);
    const base = { ...raw, progress };
    const nextEpisode = raw.type === "series" ? getNextEpisode(base) : null;
    const watchSummary = makeHumanSummary(base, nextEpisode);
    const status = deriveLegacyStatus(base, nextEpisode);

    if (raw.type === "movie") {
      return {
        ...base,
        status,
        watchSummary,
        note: raw.note || watchSummary,
      };
    }

    return {
      ...base,
      status,
      nextEpisode,
      nextRelease: nextEpisode?.date || "",
      watchSummary,
      note: raw.note || watchSummary,

      // Compatibilidade com o HTML atual:
      currentSeason: raw.currentSeason ?? raw.season,
      currentEpisode: raw.currentEpisode ?? raw.episode,
      currentEpisodeProgress: progress,
      seriesProgress: raw.seriesProgress ?? deriveSeriesProgress(base),
    };
  }

  function injectMobileChipLayoutPatch() {
    if (typeof document === "undefined") return;
    if (document.getElementById("watchlist-mobile-chip-layout-patch")) return;

    const css = `
      @media (max-width: 640px) {
        .desk {
          padding: 18px 6px !important;
          place-items: start center !important;
        }

        .window {
          width: min(100%, 100vw) !important;
        }

        .content,
        .panel-list,
        .panel-filters {
          padding: 10px !important;
        }

        .list-head {
          align-items: flex-start !important;
          flex-direction: column !important;
        }

        .card {
          padding: 12px 10px !important;
        }

        .card-top {
          display: grid !important;
          grid-template-columns: 1fr !important;
          gap: 10px !important;
        }

        .sticker {
          width: 100% !important;
          min-width: 0 !important;
        }

        .titleline {
          min-width: 0 !important;
          flex: 1 1 auto !important;
        }

        .card-title {
          white-space: normal !important;
          overflow: visible !important;
          text-overflow: clip !important;
          line-height: 1.15 !important;
          max-width: 100% !important;
        }

        .status {
          width: 100% !important;
          align-items: stretch !important;
        }

        .ledrow {
          display: grid !important;
          grid-template-columns: repeat(5, minmax(0, 1fr)) !important;
          gap: 8px !important;
          max-width: none !important;
          width: 100% !important;
        }

        .led {
          width: 100% !important;
          height: 30px !important;
        }

        .legend {
          text-align: left !important;
          font-size: 12px !important;
          padding: 0 2px !important;
        }

        .card-meta {
          display: grid !important;
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          gap: 8px !important;
          align-items: stretch !important;
          width: 100% !important;
        }

        .mini {
          width: 100% !important;
          min-width: 0 !important;
          justify-content: center !important;
          min-height: 36px !important;
          border-radius: 18px !important;
          white-space: normal !important;
          text-align: center !important;
          line-height: 1.2 !important;
        }

        .mini-note {
          grid-column: 1 / -1 !important;
          justify-content: flex-start !important;
          text-align: left !important;
          border-radius: 16px !important;
          padding: 10px 12px !important;
          line-height: 1.35 !important;
        }

        .release {
          grid-column: 1 / -1 !important;
          justify-content: center !important;
          border-radius: 999px !important;
          padding: 9px 12px !important;
        }

        .release .release-date,
        .release .release-text {
          white-space: nowrap !important;
        }

        .tags {
          gap: 8px !important;
        }

        .tag {
          flex: 1 1 auto !important;
          min-width: max-content !important;
          text-align: center !important;
        }
      }

      @media (max-width: 390px) {
        .mini {
          font-size: 11px !important;
          padding: 7px 8px !important;
        }

        .mini-note {
          font-size: 12px !important;
        }

        .release {
          font-size: 12px !important;
        }

        .tag {
          font-size: 11px !important;
          padding: 6px 8px !important;
        }
      }
    `;

    const style = document.createElement("style");
    style.id = "watchlist-mobile-chip-layout-patch";
    style.textContent = css;
    document.head.appendChild(style);
  }

  injectMobileChipLayoutPatch();


  // Public title-only projection from 2026-12-08 census; private device data stays local.
  const censusMatches = {"shameless":"e9a159f7a6e2763d229f","serial_experiments_lain":"29da9cbdee3dd64af0d1","chainsaw_man":"892168d9618f90f8a827","silent_witch":"d1f3de1fcd1f5ce55263","orange":"8651920609dcb37cf267","caligula":"c1ca6022b6e156f773c1","everything_everywhere_all_at_once":"8d035c9313818d4f3db0","the_florida_project":"20d03ce911a2bfe4a627"};
  for (const item of rawItems) if(censusMatches[item.id]) item.inCensus=true;
  const censusTitles = [
  [
    "869014a0fe6421d07e68",
    "movie",
    "A Procura da Felicidade"
  ],
  [
    "bd1e2f0dd60724975873",
    "movie",
    "Avatar: The Legend of Aang (arquivo 2026)",
    2026
  ],
  [
    "2d186604a56a71c998ac",
    "movie",
    "Belladonna of Sadness",
    1973
  ],
  [
    "a3f11cbc5ba3f86ceda7",
    "movie",
    "Blink Twice",
    2024
  ],
  [
    "80c8b1f11295e7dfe155",
    "series",
    "Brave New World",
    2020
  ],
  [
    "0150a62c395e50c8ee91",
    "movie",
    "Call Me by Your Name",
    2017
  ],
  [
    "6000d57cc159f6fa1ed4",
    "movie",
    "Chernobyl: The Lost Tapes",
    2022
  ],
  [
    "cba850e5c1f6c1f8b3f8",
    "movie",
    "Coherence",
    2013
  ],
  [
    "341003a5ae45cb88b4fc",
    "series",
    "Cunk on Earth"
  ],
  [
    "ff37d6fb58ee886cfaab",
    "movie",
    "Dia do Sim",
    2021
  ],
  [
    "2cb2f696196b55f22995",
    "movie",
    "Disclosure Day",
    2026
  ],
  [
    "33c06fb699d0246c2fb5",
    "movie",
    "Divertida Mente 2",
    2024
  ],
  [
    "5aa2fe73a0b9e1d35513",
    "movie",
    "Good Luck, Have Fun, Don’t Die",
    2026
  ],
  [
    "eccd6f0dbc35c760f1f7",
    "movie",
    "Harry Potter e a Pedra Filosofal",
    2001
  ],
  [
    "f72391c126f4f813820f",
    "series",
    "Interspecies Reviewers"
  ],
  [
    "942107df068cf3c0cdd7",
    "movie",
    "Junk Head",
    2017
  ],
  [
    "b48560bd237ba9379165",
    "movie",
    "Midnight Special",
    2016
  ],
  [
    "ad8cc730abcd85e6fe76",
    "movie",
    "Monstros S.A."
  ],
  [
    "777ea4cb3f5fcdbe8376",
    "movie",
    "Other Mommy",
    2026
  ],
  [
    "5a9c2105572302a805fd",
    "movie",
    "Red - Crescer é uma Fera",
    2022
  ],
  [
    "1a9f76fd1949d2dd4625",
    "series",
    "Rick and Morty"
  ],
  [
    "d1dbe4d0f3c6990e257a",
    "movie",
    "Tarzan",
    1999
  ],
  [
    "4f7a1514dfaa30a40113",
    "movie",
    "The Adventures of Sharkboy and Lavagirl",
    2005
  ],
  [
    "9e7038259d99fb6b4d37",
    "movie",
    "The Big Sick",
    2017
  ],
  [
    "88ebc60307273fb55342",
    "series",
    "The Dragon Prince"
  ],
  [
    "3b7d4b7b95602ecf7f9b",
    "series",
    "The Secret Lives of Animals"
  ],
  [
    "816d3da0810d9e106156",
    "movie",
    "The Secret of NIMH",
    1982
  ],
  [
    "9209dcc43d2dc2253847",
    "movie",
    "The Starving Games",
    2013
  ],
  [
    "68be7d3e82177c4db5d0",
    "movie",
    "To Wong Foo Thanks For Everything, Julie Newmar",
    1995
  ],
  [
    "631f158ef61c32d1be0f",
    "movie",
    "Up - Altas Aventuras",
    2009
  ],
  [
    "1cbc61c6fd003c716ea6",
    "movie",
    "Valente",
    2012
  ],
  [
    "1728f17c2cec2deece55",
    "movie",
    "Viva - A Vida é uma Festa",
    2018
  ]
];
  rawItems.push(...censusTitles.map(([id,type,title,year])=>({id:'vault_'+id,type,title,yearHint:year||null,tags:year?['ano-'+year,'acervo']:['acervo'],access:'downloaded',progressKnown:false,inCensus:true})));

  const items = rawItems.map(normalizeItem);

  // =========================
  // EXPORTA EM window
  // =========================
  window.WATCHLIST_DATA = { items };
  window.WATCHLIST_RELEASES = releases;
  window.WATCHLIST_SERIES_OVERVIEWS = seriesOverviews;
  window.WATCHLIST_RAW_ITEMS = rawItems;
  window.WATCHLIST_NORMALIZE_ITEM = normalizeItem;

  // Helper público para debug rápido no console:
  window.getWatchState = function getWatchState(id) {
    return items.find((item) => item.id === id || item.title === id) || null;
  };

  // flags de debug
  window.__WATCHLIST_JS_LOADED__ = true;
  console.log(
    "✅ watchlist.js executou:",
    window.WATCHLIST_DATA?.items?.length ?? "sem items",
    "| releases:",
    window.WATCHLIST_RELEASES ? "OK" : "N/A",
    "| overviews:",
    window.WATCHLIST_SERIES_OVERVIEWS ? "OK" : "N/A",
    "| schema:",
    "progress_driven_v2_mobile_patch"
  );
})();

// Moon Media Vault: projection and browser-only state. No personal inventory embedded.
(function(){
  const factory = function vaultFactory(storage, normalizeItem, rawItems) {
  "use strict";
  const vaultKey="moon.mediaVault.watchlist.v1", queueKey="moon.watchlist.local.v1";
  const finite=n=>typeof n==="number"&&Number.isSafeInteger(n)&&n>=0;
  const str=(x,max=250)=>typeof x==="string"?x.trim().slice(0,max):"";
  const episodeList=x=>Array.isArray(x)?[...new Set(x.filter(e=>typeof e==="string"&&/^S\d{2,3}E\d{2,4}$/.test(e)))].sort():[];
  const norm=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const aliases={"caligula the ultimate cut":"caligula","shameless us":"shameless"};
  const key=s=>aliases[norm(s)]||norm(s);
  function project(input){
    if(!input||!Array.isArray(input.works)||input.works.length>5000||!/^20\d{2}-\d{2}-\d{2}$/.test(input.as_of||""))throw Error("JSON inválido: esperado catálogo Moon Media Vault com obras e data de censo.");
    if(!input.works.length)throw Error("Catálogo vazio. O inventário anterior foi preservado.");
    const seen=new Set(), works=[];
    for(const w of input.works){
      if(!w||!["filme","serie"].includes(w.kind)||!str(w.title)||!/^[a-f0-9]{20}$/i.test(w.work_id||"")||seen.has(w.work_id)||!w.devices||typeof w.devices!=="object")throw Error("Registro de obra inválido ou duplicado.");
      seen.add(w.work_id);
      const devices={};
      for(const name of ["pc","celular"]){
        const d=w.devices[name]; if(!d)continue;
        if(!finite(d.bytes)||!finite(d.videos)||!finite(d.subtitles))throw Error("Contagens inválidas no acervo.");
        devices[name]={bytes:d.bytes,videos:d.videos,subtitles:d.subtitles,episodes:episodeList(d.episodes),archive_hint:d.archive_hint===true};
      }
      if(!Object.keys(devices).length)throw Error("Obra sem dispositivo reconhecido.");
      const ds=Object.values(devices);
      const bytes=ds.reduce((s,d)=>s+d.bytes,0);
      if(!finite(bytes)||w.bytes!==bytes)throw Error("Tamanho inconsistente entre obra e dispositivos.");
      const episodes=episodeList(ds.flatMap(d=>d.episodes));
      works.push({work_id:w.work_id,title:str(w.title),kind:w.kind,year_hint:finite(w.year_hint)&&w.year_hint>=1800&&w.year_hint<=2100?w.year_hint:null,devices,bytes,episodes,watch_status:w.watch_status==="indicado_pela_pasta"?"indicado_pela_pasta":"desconhecido"});
    }
    const duplicate_candidates=(Array.isArray(input.duplicate_candidates)?input.duplicate_candidates:[]).filter(d=>d&&seen.has(d.work_id)&&finite(d.potential_redundant_bytes)).slice(0,50000).map(d=>({work_id:d.work_id,potential_redundant_bytes:d.potential_redundant_bytes,confidence:"nome e tamanho; hash não verificado"}));
    const scopes=(Array.isArray(input.scopes)?input.scopes:[]).filter(s=>s&&["pc","celular"].includes(s.device)).map(s=>({device:s.device,status:str(s.status,100)}));
    return {version:str(input.version,30),as_of:input.as_of,works,duplicate_candidates,scopes};
  }
  function read(k,fallback){try{return JSON.parse(storage?.getItem(k)||"null")??fallback}catch{return fallback}}
  function write(k,v){try{if(!storage)return false;storage.setItem(k,JSON.stringify(v));return true}catch{return false}}
  let catalog=null;
  try{const saved=read(vaultKey,null);if(saved)catalog=project(saved)}catch{}
  let queue=read(queueKey,{added:[],overrides:{}});
  if(!queue||!Array.isArray(queue.added)||!queue.overrides||typeof queue.overrides!=="object")queue={added:[],overrides:{}};
  // Existing source remains authoritative unless a user explicitly changes an item in this browser.
  function queueItems(){
    return [...rawItems,...queue.added.filter(r=>r&&!rawItems.some(base=>base.id===r.id)&&/^vault_[a-f0-9]{20}$/.test(r.id)&&["movie","series"].includes(r.type)&&str(r.title))].map(r=>{
      const o=Object.prototype.hasOwnProperty.call(queue.overrides,r.id)?queue.overrides[r.id]:null;
      const next={...r};
      if(o&&o.progressKnown===true){next.progressKnown=true;next.progress=Math.max(0,Math.min(100,Number(o.progress)||0));if(r.type==="series"){next.season=Math.max(1,Math.min(999,Number(o.season)||1));next.episode=Math.max(1,Math.min(9999,Number(o.episode)||1));delete next.currentSeason;delete next.currentEpisode;delete next.seriesProgress;}}
      const item=normalizeItem(next);
      if(o&&["need","downloaded","streaming","waiting","watched"].includes(o.status))item.status=o.status;
      return item;
    });
  }
  function match(work,items){
    const exact=items.filter(i=>i.type===(work.kind==="filme"?"movie":"series")&&key(i.title)===key(work.title));
    return exact.length===1?exact[0]:null;
  }
  function workFor(item){if(!catalog)return null;const a=catalog.works.filter(w=>(w.kind==="filme"?"movie":"series")===item.type&&key(w.title)===key(item.title));return a.length===1?a[0]:null}
  function targetEpisode(item){
    if(item.type!=="series"||item.progressKnown===false)return null;
    const next=Number(item.progress)>=100?item.nextEpisode:item;
    if(!next)return null;
    const s=Number(next.season??next.currentSeason),e=Number(next.episode??next.currentEpisode);
    return s>0&&e>0?"S"+String(s).padStart(2,"0")+"E"+String(e).padStart(2,"0"):null;
  }
  function targetDevices(item,work){const ep=targetEpisode(item);return ep?Object.keys(work.devices).filter(d=>work.devices[d].episodes.includes(ep)):[]}
  function duplicateInfo(work){const ds=(catalog?.duplicate_candidates||[]).filter(d=>d.work_id===work.work_id);return {count:ds.length,bytes:ds.reduce((s,d)=>s+d.potential_redundant_bytes,0)}}
  function importCatalog(data){const next=project(data);catalog=next;return write(vaultKey,next)}
  function clearCatalog(){catalog=null;try{storage?.removeItem(vaultKey);return !!storage}catch{return false}}
  function addToQueue(work){
    if(match(work,queueItems()))return {changed:false,saved:true};
    const id="vault_"+work.work_id;
    if(queue.added.some(r=>r.id===id))return {changed:false,saved:true};
    queue.added.push({id,type:work.kind==="filme"?"movie":"series",title:work.title,access:"downloaded",progressKnown:false,tags:work.year_hint?["ano-"+work.year_hint]:[]});
    return {changed:true,saved:write(queueKey,queue)};
  }
  function status(id,s){if(!["need","downloaded","streaming","waiting","watched"].includes(s))return false;queue.overrides[id]={...(queue.overrides[id]||{}),status:s};return write(queueKey,queue)}
  function progress(id,p,s,e){
    if(!finite(p)||p>100||!finite(s)||!finite(e)||s<1||e<1||s>999||e>9999)throw Error("Progresso ou episódio inválido.");
    queue.overrides[id]={progressKnown:true,progress:p,season:s,episode:e};
    return write(queueKey,queue);
  }
  function removeAdded(id){if(!queue.added.some(r=>r.id===id))return false;queue.added=queue.added.filter(r=>r.id!==id);delete queue.overrides[id];return write(queueKey,queue)}
  return {project,norm,match,workFor,targetEpisode,targetDevices,duplicateInfo,importCatalog,clearCatalog,queueItems,addToQueue,status,progress,removeAdded,get catalog(){return catalog}};
};
  let storage;try{storage=window.localStorage}catch{}
  window.MOON_MEDIA_VAULT=factory(storage,window.WATCHLIST_NORMALIZE_ITEM,window.WATCHLIST_RAW_ITEMS);
})();
