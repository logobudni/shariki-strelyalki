(() => {
  "use strict";

  // A genuinely wide playfield: sixteen larger bubbles fill almost its full
  // width. Keep all shooting, snapping and bounce coordinates in these units.
  const W = 1800, H = 900, R = 50, GAP_X = 2 * R, GAP_Y = Math.sqrt(3) * R;
  const EVEN_COLUMNS = 16, ODD_COLUMNS = 15;
  const LEFT = (W - EVEN_COLUMNS * GAP_X) / 2 + R;
  const TOP = 132, WALL_L = R + 5, WALL_R = W - R - 5;
  const CANNON_X = W / 2, CANNON_Y = 840;
  const MAX_ROWS = 9, DANGER_Y = 712;
  const INITIAL_WORDS = [
    { id: "rak", word: "РАК", image: "./images/rak.webp", bubble: "./bubbles/ruby-solid.webp" },
    { id: "raketa", word: "РАКЕТА", image: "./images/raketa.webp", bubble: "./bubbles/orange-solid.webp" },
    { id: "raketka", word: "РАКЕТКА", image: "./images/raketka.webp", bubble: "./bubbles/peach-solid.webp" },
    { id: "rakovina", word: "РАКОВИНА", image: "./images/rakovina.webp", bubble: "./bubbles/lemon-solid.webp" },
    { id: "raduga", word: "РАДУГА", image: "./images/raduga.webp", bubble: "./bubbles/lime-solid.webp" },
    { id: "radio", word: "РАДИО", image: "./images/radio.webp", bubble: "./bubbles/emerald-solid.webp" },
    { id: "rama", word: "РАМА", image: "./images/rama.webp", bubble: "./bubbles/turquoise-solid.webp" },
    { id: "robot", word: "РОБОТ", image: "./images/robot.webp", bubble: "./bubbles/ice-solid.webp" },
    { id: "roga", word: "РОГА", image: "./images/roga.webp", bubble: "./bubbles/sapphire-solid.webp" },
    { id: "roza", word: "РОЗА", image: "./images/roza.webp", bubble: "./bubbles/indigo-solid.webp" },
    { id: "romb", word: "РОМБ", image: "./images/romb.webp", bubble: "./bubbles/fuchsia-solid.webp" },
    { id: "rot", word: "РОТ", image: "./images/rot.webp", bubble: "./bubbles/pearl-solid.webp" },
    { id: "rubin", word: "РУБИН", image: "./images/rubin.webp", bubble: "./bubbles/green-glass-solid.webp" },
    { id: "ryba", word: "РЫБА", image: "./images/ryba.webp", bubble: "./bubbles/golden-glass-solid.webp" },
    { id: "rybak", word: "РЫБАК", image: "./images/rybak.webp", bubble: "./bubbles/indigo-glass-solid.webp" },
    { id: "rynok", word: "РЫНОК", image: "./images/rynok.webp", bubble: "./bubbles/aqua-glass-solid.webp" },
    { id: "rys", word: "РЫСЬ", image: "./images/rys.webp", bubble: "./bubbles/pink-glass-solid.webp" }
  ];

  const MIDDLE_WORDS = [
  {
    "id": "baraban",
    "word": "БАРАБАН",
    "image": "./images/baraban.webp",
    "bubble": "./bubbles/ruby-solid.webp"
  },
  {
    "id": "baran",
    "word": "БАРАН",
    "image": "./images/baran-transparent.png",
    "bubble": "./bubbles/orange-solid.webp"
  },
  {
    "id": "vorona",
    "word": "ВОРОНА",
    "image": "./images/vorona-transparent.png",
    "bubble": "./bubbles/peach-solid.webp"
  },
  {
    "id": "gitara",
    "word": "ГИТАРА",
    "image": "./images/gitara-transparent.png",
    "bubble": "./bubbles/lemon-solid.webp"
  },
  {
    "id": "dyra",
    "word": "ДЫРА",
    "image": "./images/dyra-transparent.png",
    "bubble": "./bubbles/lime-solid.webp"
  },
  {
    "id": "gora",
    "word": "ГОРА",
    "image": "./images/gora.webp",
    "bubble": "./bubbles/emerald-solid.webp"
  },
  {
    "id": "kamera",
    "word": "КАМЕРА",
    "image": "./images/kamera-transparent.png",
    "bubble": "./bubbles/turquoise-solid.webp"
  },
  {
    "id": "kenguru",
    "word": "КЕНГУРУ",
    "image": "./images/kenguru-transparent.png",
    "bubble": "./bubbles/ice-solid.webp"
  },
  {
    "id": "korobka",
    "word": "КОРОБКА",
    "image": "./images/korobka-transparent.png",
    "bubble": "./bubbles/sapphire-solid.webp"
  },
  {
    "id": "korova",
    "word": "КОРОВА",
    "image": "./images/korova-transparent.png",
    "bubble": "./bubbles/indigo-solid.webp"
  },
  {
    "id": "korona",
    "word": "КОРОНА",
    "image": "./images/korona.webp",
    "bubble": "./bubbles/fuchsia-solid.webp"
  },
  {
    "id": "kukuruza",
    "word": "КУКУРУЗА",
    "image": "./images/kukuruza-transparent.png",
    "bubble": "./bubbles/pearl-solid.webp"
  },
  {
    "id": "fary",
    "word": "ФАРЫ",
    "image": "./images/fary-transparent.png",
    "bubble": "./bubbles/green-glass-solid.webp"
  },
  {
    "id": "muravey",
    "word": "МУРАВЕЙ",
    "image": "./images/muravey-transparent.png",
    "bubble": "./bubbles/golden-glass-solid.webp"
  },
  {
    "id": "nora",
    "word": "НОРА",
    "image": "./images/nora-transparent.png",
    "bubble": "./bubbles/indigo-glass-solid.webp"
  },
  {
    "id": "pantera",
    "word": "ПАНТЕРА",
    "image": "./images/pantera-transparent.png",
    "bubble": "./bubbles/aqua-glass-solid.webp"
  },
  {
    "id": "pero",
    "word": "ПЕРО",
    "image": "./images/pero-transparent.png",
    "bubble": "./bubbles/pink-glass-solid.webp"
  },
  {
    "id": "piramidka",
    "word": "ПИРАМИДКА",
    "image": "./images/piramidka.webp",
    "bubble": "./bubbles/ruby-solid.webp"
  },
  {
    "id": "pirat",
    "word": "ПИРАТ",
    "image": "./images/pirat-transparent.png",
    "bubble": "./bubbles/orange-solid.webp"
  },
  {
    "id": "sarafan",
    "word": "САРАФАН",
    "image": "./images/sarafan-transparent.png",
    "bubble": "./bubbles/peach-solid.webp"
  }
];
  const FINAL_WORDS = [
  {
    "id": "bober",
    "word": "БОБЁР",
    "image": "./images/bober.webp",
    "bubble": "./bubbles/ruby-solid.webp"
  },
  {
    "id": "veer",
    "word": "ВЕЕР",
    "image": "./images/veer.webp",
    "bubble": "./bubbles/orange-solid.webp"
  },
  {
    "id": "ventilyator",
    "word": "ВЕНТИЛЯТОР",
    "image": "./images/ventilyator.webp",
    "bubble": "./bubbles/peach-solid.webp"
  },
  {
    "id": "vor",
    "word": "ВОР",
    "image": "./images/vor.webp",
    "bubble": "./bubbles/lemon-solid.webp"
  },
  {
    "id": "zabor",
    "word": "ЗАБОР",
    "image": "./images/zabor.webp",
    "bubble": "./bubbles/lime-solid.webp"
  },
  {
    "id": "kalmar",
    "word": "КАЛЬМАР",
    "image": "./images/kalmar.webp",
    "bubble": "./bubbles/emerald-solid.webp"
  },
  {
    "id": "komar",
    "word": "КОМАР",
    "image": "./images/komar.webp",
    "bubble": "./bubbles/turquoise-solid.webp"
  },
  {
    "id": "kompyuter",
    "word": "КОМПЬЮТЕР",
    "image": "./images/kompyuter.webp",
    "bubble": "./bubbles/ice-solid.webp"
  },
  {
    "id": "koster",
    "word": "КОСТЁР",
    "image": "./images/koster.webp",
    "bubble": "./bubbles/sapphire-solid.webp"
  },
  {
    "id": "muhomor",
    "word": "МУХОМОР",
    "image": "./images/muhomor.webp",
    "bubble": "./bubbles/indigo-solid.webp"
  },
  {
    "id": "povar",
    "word": "ПОВАР",
    "image": "./images/povar.webp",
    "bubble": "./bubbles/fuchsia-solid.webp"
  },
  {
    "id": "pomidor",
    "word": "ПОМИДОР",
    "image": "./images/pomidor.webp",
    "bubble": "./bubbles/pearl-solid.webp"
  },
  {
    "id": "samovar",
    "word": "САМОВАР",
    "image": "./images/samovar.webp",
    "bubble": "./bubbles/green-glass-solid.webp"
  },
  {
    "id": "sahar",
    "word": "САХАР",
    "image": "./images/sahar.webp",
    "bubble": "./bubbles/golden-glass-solid.webp"
  },
  {
    "id": "svetofor",
    "word": "СВЕТОФОР",
    "image": "./images/svetofor.webp",
    "bubble": "./bubbles/indigo-glass-solid.webp"
  },
  {
    "id": "sviter",
    "word": "СВИТЕР",
    "image": "./images/sviter.webp",
    "bubble": "./bubbles/aqua-glass-solid.webp"
  },
  {
    "id": "syr",
    "word": "СЫР",
    "image": "./images/syr.webp",
    "bubble": "./bubbles/pink-glass-solid.webp"
  },
  {
    "id": "topor",
    "word": "ТОПОР",
    "image": "./images/topor.webp",
    "bubble": "./bubbles/ruby-solid.webp"
  },
  {
    "id": "hor",
    "word": "ХОР",
    "image": "./images/hor.webp",
    "bubble": "./bubbles/orange-solid.webp"
  },
  {
    "id": "ekskavator",
    "word": "ЭКСКАВАТОР",
    "image": "./images/ekskavator.webp",
    "bubble": "./bubbles/peach-solid.webp"
  }
];
  const SCENES = [{"id": "sky", "name": "Небо и холмы", "image": "./backgrounds/Яркое небо и зелёные холмы.png"}, {"id": "spring", "name": "Весенний сад", "image": "./backgrounds/spring.webp"}, {"id": "castle", "name": "Сказочный замок", "image": "./backgrounds/castle.webp"}, {"id": "space", "name": "Космос", "image": "./backgrounds/space.webp"}, {"id": "autumn", "name": "Золотая осень", "image": "./backgrounds/autumn.webp"}, {"id": "winter", "name": "Зимняя поляна", "image": "./backgrounds/winter.webp"}, {"id": "forest", "name": "Волшебный лес", "image": "./backgrounds/forest.webp"}, {"id": "island", "name": "Остров сокровищ", "image": "./backgrounds/island.webp"}, {"id": "underwater", "name": "Подводный мир", "image": "./backgrounds/underwater.webp"}];
  const PB_WORDS = [
  {
    "id": "braslet",
    "word": "БРАСЛЕТ",
    "image": "./images/braslet.png",
    "bubble": "./bubbles/ruby-solid.webp"
  },
  {
    "id": "kobra",
    "word": "КОБРА",
    "image": "./images/kobra.png",
    "bubble": "./bubbles/orange-solid.webp"
  },
  {
    "id": "zebra",
    "word": "ЗЕБРА",
    "image": "./images/zebra.png",
    "bubble": "./bubbles/lemon-solid.webp"
  },
  {
    "id": "brovi",
    "word": "БРОВИ",
    "image": "./images/brovi.png",
    "bubble": "./bubbles/emerald-solid.webp"
  },
  {
    "id": "bobry",
    "word": "БОБРЫ",
    "image": "./images/bobry.png",
    "bubble": "./bubbles/sapphire-solid.webp"
  },
  {
    "id": "brusnika",
    "word": "БРУСНИКА",
    "image": "./images/brusnika.png",
    "bubble": "./bubbles/fuchsia-solid.webp"
  },
  {
    "id": "produkty",
    "word": "ПРОДУКТЫ",
    "image": "./images/produkty.png",
    "bubble": "./bubbles/turquoise-solid.webp"
  },
  {
    "id": "prud",
    "word": "ПРУД",
    "image": "./images/prud.png",
    "bubble": "./bubbles/peach-solid.webp"
  }
];
  const D_WORDS = [
  {
    "id": "drova",
    "word": "ДРОВА",
    "image": "./images/drova.png",
    "bubble": "./bubbles/ruby-solid.webp"
  },
  {
    "id": "vedro",
    "word": "ВЕДРО",
    "image": "./images/vedro.png",
    "bubble": "./bubbles/sapphire-solid.webp"
  },
  {
    "id": "drotik",
    "word": "ДРОТИК",
    "image": "./images/drotik.png",
    "bubble": "./bubbles/lemon-solid.webp"
  },
  {
    "id": "drozd",
    "word": "ДРОЗД",
    "image": "./images/drozd.png",
    "bubble": "./bubbles/orange-solid.webp"
  },
  {
    "id": "drakon",
    "word": "ДРАКОН",
    "image": "./images/drakon.png",
    "bubble": "./bubbles/emerald-solid.webp"
  },
  {
    "id": "kvadrat",
    "word": "КВАДРАТ",
    "image": "./images/kvadrat.png",
    "bubble": "./bubbles/fuchsia-solid.webp"
  }
];
  const T_WORDS = [
  {
    "id": "truba",
    "word": "ТРУБА",
    "image": "./images/truba.png",
    "bubble": "./bubbles/lemon-solid.webp"
  },
  {
    "id": "trava",
    "word": "ТРАВА",
    "image": "./images/trava.png",
    "bubble": "./bubbles/emerald-solid.webp"
  },
  {
    "id": "tramvay",
    "word": "ТРАМВАЙ",
    "image": "./images/tramvay.png",
    "bubble": "./bubbles/ruby-solid.webp"
  },
  {
    "id": "matras",
    "word": "МАТРАС",
    "image": "./images/matras.png",
    "bubble": "./bubbles/sapphire-solid.webp"
  },
  {
    "id": "tetrad",
    "word": "ТЕТРАДЬ",
    "image": "./images/tetrad.png",
    "bubble": "./bubbles/turquoise-solid.webp"
  },
  {
    "id": "teatr",
    "word": "ТЕАТР",
    "image": "./images/teatr.png",
    "bubble": "./bubbles/orange-solid.webp"
  }
];
  const KG_WORDS = [
  {
    "id": "krot",
    "word": "КРОТ",
    "image": "./images/krot.png",
    "bubble": "./bubbles/ruby-solid.webp"
  },
  {
    "id": "krysa",
    "word": "КРЫСА",
    "image": "./images/krysa.png",
    "bubble": "./bubbles/sapphire-solid.webp"
  },
  {
    "id": "vinograd",
    "word": "ВИНОГРАД",
    "image": "./images/vinograd.png",
    "bubble": "./bubbles/emerald-solid.webp"
  },
  {
    "id": "tigr",
    "word": "ТИГР",
    "image": "./images/tigr.png",
    "bubble": "./bubbles/orange-solid.webp"
  },
  {
    "id": "fotografiya",
    "word": "ФОТОГРАФИЯ",
    "image": "./images/fotografiya.png",
    "bubble": "./bubbles/turquoise-solid.webp"
  },
  {
    "id": "granata",
    "word": "ГРАНАТА",
    "image": "./images/granata.png",
    "bubble": "./bubbles/lemon-solid.webp"
  },
  {
    "id": "granat",
    "word": "ГРАНАТ",
    "image": "./images/granat.png",
    "bubble": "./bubbles/ruby-solid.webp"
  },
  {
    "id": "gradusnik",
    "word": "ГРАДУСНИК",
    "image": "./images/gradusnik.png",
    "bubble": "./bubbles/sapphire-solid.webp"
  },
  {
    "id": "gramota",
    "word": "ГРАМОТА",
    "image": "./images/gramota.png",
    "bubble": "./bubbles/emerald-solid.webp"
  },
  {
    "id": "grabli",
    "word": "ГРАБЛИ",
    "image": "./images/grabli.png",
    "bubble": "./bubbles/orange-solid.webp"
  },
  {
    "id": "morkov",
    "word": "МОРКОВЬ",
    "image": "./images/morkov.png",
    "bubble": "./bubbles/turquoise-solid.webp"
  },
  {
    "id": "krug",
    "word": "КРУГ",
    "image": "./images/krug.png",
    "bubble": "./bubbles/lemon-solid.webp"
  },
  {
    "id": "akrobatka",
    "word": "АКРОБАТКА",
    "image": "./images/akrobatka.png",
    "bubble": "./bubbles/ruby-solid.webp"
  },
  {
    "id": "krossovki",
    "word": "КРОССОВКИ",
    "image": "./images/krossovki.png",
    "bubble": "./bubbles/sapphire-solid.webp"
  },
  {
    "id": "krolik",
    "word": "КРОЛИК",
    "image": "./images/krolik.png",
    "bubble": "./bubbles/emerald-solid.webp"
  },
  {
    "id": "krapiva",
    "word": "КРАПИВА",
    "image": "./images/krapiva.png",
    "bubble": "./bubbles/orange-solid.webp"
  },
  {
    "id": "kraska",
    "word": "КРАСКА",
    "image": "./images/kraska.png",
    "bubble": "./bubbles/turquoise-solid.webp"
  },
  {
    "id": "krab",
    "word": "КРАБ",
    "image": "./images/krab.png",
    "bubble": "./bubbles/lemon-solid.webp"
  },
  {
    "id": "kran",
    "word": "КРАН",
    "image": "./images/kran.png",
    "bubble": "./bubbles/ruby-solid.webp"
  }
];
  const CLUSTER_GROUPS = {
    kg: { words: KG_WORDS, title: "Стечения с К–Г", short: "Р · К–Г", levels: [
      ["krot", "krysa", "krolik", "krapiva", "kraska", "krab"],
      ["krossovki", "kran", "krug", "akrobatka", "krot", "krysa"],
      ["vinograd", "tigr", "fotografiya", "granata", "granat", "gradusnik"],
      ["gramota", "grabli", "morkov", "vinograd", "tigr", "fotografiya"]] },
    t: { words: T_WORDS, title: "Стечения с Т", short: "Р · Т", levels: [["truba", "trava", "tramvay", "matras", "tetrad", "teatr"]] },
    d: { words: D_WORDS, title: "Стечения с Д", short: "Р · Д", levels: [["drova", "vedro", "drotik", "drozd", "drakon", "kvadrat"]] },
    pb: { words: PB_WORDS, title: "Стечения с П–Б", short: "Р · П–Б",
      levels: [["braslet", "kobra", "zebra", "brovi", "bobry", "brusnika"],
               ["brovi", "bobry", "brusnika", "produkty", "prud", "braslet"]] }
  };
  // Stable word lists keep the title-screen choices identical to the game.
  const positionLevels = words => {
    const levels = [];
    for (let i = 0; i < words.length; i += 6) {
      const level = words.slice(i, i + 6).map(word => word.id);
      for (const word of words) {
        if (level.length === 6) break;
        if (!level.includes(word.id)) level.push(word.id);
      }
      levels.push(level);
    }
    return levels;
  };
  const WORD_SETS = {
    initial: { words: INITIAL_WORDS, levels: positionLevels(INITIAL_WORDS), title: "Р в начале слова", short: "Р в начале" },
    middle: { words: MIDDLE_WORDS, levels: positionLevels(MIDDLE_WORDS), title: "Р в середине слова", short: "Р в середине" },
    final: { words: FINAL_WORDS, levels: positionLevels(FINAL_WORDS), title: "Р в конце слова", short: "Р в конце" }
  };
  const WORDS = [...INITIAL_WORDS, ...MIDDLE_WORDS, ...FINAL_WORDS, ...PB_WORDS, ...D_WORDS, ...T_WORDS, ...KG_WORDS];

  // Artwork is fitted by its *visible silhouette*, not by the square image
  // bounds. Long racquet handles and wide petals otherwise escape the rim.
  // Each size keeps every visible detail inside the bubble's clear center.
  const ART_SIZES = {
    krot: 43, krysa: 44, vinograd: 44, tigr: 44, fotografiya: 44, granata: 44, granat: 44, gradusnik: 43, gramota: 44, grabli: 46, morkov: 44, krug: 45, akrobatka: 43, krossovki: 44, krolik: 44, krapiva: 44, kraska: 44, krab: 44, kran: 44,
    truba: 47, trava: 44, tramvay: 44, matras: 46, tetrad: 45, teatr: 44,
    drova: 44, vedro: 45, drotik: 47, drozd: 44, drakon: 44, kvadrat: 45,
    braslet: 45, kobra: 44, zebra: 44, brovi: 49, bobry: 44, brusnika: 44, produkty: 44, prud: 44,
    rak: 45, raketa: 46.5, raketka: 35.4, rakovina: 46.5,
    raduga: 40, radio: 36.5, rama: 40.6, robot: 43.6,
    roga: 46.1, roza: 34, romb: 46.7, rot: 43.2,
    rubin: 46.7, ryba: 42.3, rybak: 39.5, rynok: 45.5, rys: 40.9
  };

  const $ = (id) => document.getElementById(id);
  const wordMap = new Map(WORDS.map(w => [w.id, w]));
  const rand = arr => arr[Math.floor(Math.random() * arr.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  class BubbleGame {
    constructor() {
      this.canvas = $("gameCanvas");
      this.ctx = this.canvas.getContext("2d");
      this.showAim = true;
      this.wordPosition = "initial";
      this.clusterGroup = "pb";
      this.clusterLevel = "all";
      this.positionLevel = "all";
      this.isPlaying = false;
      this.sceneId = "sky";
      this.soundOn = true;
      this.audio = null;
      this.aim = -Math.PI / 2;
      this.frame = 0;
      this.lastFrame = 0;
      this.mouseOver = false;
      this.particles = [];
      this.falling = [];
      this.ripples = [];
      this.recoil = 0;
      this.status = "ready";
      this.images = new Map();
      this.bubbleImages = new Map();
      for (const word of WORDS) {
        const picture = new Image();
        picture.decoding = "async";
        picture.src = word.image;
        this.images.set(word.id, picture);
        const glass = new Image();
        glass.decoding = "async";
        glass.src = word.bubble;
        this.bubbleImages.set(word.id, glass);
      }
      this.bind();
      this.reset();
      this.resize();
      window.requestAnimationFrame(t => this.loop(t));
    }

    renderClusterLevels() {
      this.renderLevelChoices(CLUSTER_GROUPS[this.clusterGroup], "clusterLevels", "clusterLevelsTitle", "clusterLevel");
    }

    renderPositionLevels() {
      const isCluster = this.wordPosition === "clusters";
      $("positionOptions").hidden = isCluster;
      if (!isCluster) this.renderLevelChoices(WORD_SETS[this.wordPosition], "positionLevels", "positionLevelsTitle", "positionLevel");
    }

    renderLevelChoices(group, containerId, titleId, selectionKey) {
      $(titleId).textContent = `${group.title} — выбери уровень`;
      const container = $(containerId);
      container.setAttribute("aria-label", `Уровни: ${group.title}`);
      container.replaceChildren();
      const choices = group.levels.map((ids, index) => ({ value: String(index + 1), title: `Уровень ${index + 1}`, note: ids.map(id => wordMap.get(id).word.toLocaleLowerCase("ru")).join(", ") }));
      if (choices.length > 1) choices.unshift({value:"all", title:"Все уровни", note:"Пройти все уровни раздела по очереди"});
      else this[selectionKey] = "1";
      for (const choice of choices) {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.level = choice.value;
        button.setAttribute("aria-pressed", String(choice.value === this[selectionKey]));
        const title = document.createElement("strong"); title.textContent = choice.title;
        const note = document.createElement("span"); note.textContent = choice.note;
        button.append(title, note);
        button.addEventListener("click", () => {
          this[selectionKey] = choice.value;
          container.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b === button)));
        });
        container.append(button);
      }
      container.classList.toggle("single-level", group.levels.length === 1);
    }

    bind() {
      document.querySelectorAll("[data-position]").forEach(button => {
        button.addEventListener("click", () => {
          this.wordPosition = button.dataset.position;
          $("clusterOptions").hidden = this.wordPosition !== "clusters";
          this.positionLevel = "all";
          this.renderPositionLevels();
          document.querySelectorAll("[data-position]").forEach(b => b.setAttribute("aria-pressed", String(b === button)));
        });
      });
      document.querySelectorAll("[data-cluster-group]").forEach(button => {
        button.addEventListener("click", () => {
          this.clusterGroup = button.dataset.clusterGroup;
          this.clusterLevel = "all";
          document.querySelectorAll("[data-cluster-group]").forEach(b => b.setAttribute("aria-pressed", String(b === button)));
          this.renderClusterLevels();
        });
      });
      this.renderClusterLevels();
      this.renderPositionLevels();
      $("startGameButton").addEventListener("click", () => {
        this.reset();
        this.isPlaying = true;
        $("homeScreen").hidden = true;
        $("playScreen").hidden = false;
        document.body.classList.add("is-playing");
        this.resize();
        this.canvas.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      });
      $("homeButton").addEventListener("click", () => {
        this.isPlaying = false;
        const card = document.querySelector(".game-card");
        if (card.classList.contains("focus-mode")) $("fullscreenButton").click();
        $("playScreen").hidden = true;
        $("homeScreen").hidden = false;
        document.body.classList.remove("is-playing");
        $("startGameButton").focus({ preventScroll: true });
        window.scrollTo(0, 0);
      });
      let sceneOffset = 0;
      const selectScene = scene => {
        this.sceneId = scene.id;
        document.documentElement.style.setProperty("--scene-image", `url("${scene.image}")`);
        $("sceneName").textContent = scene.name;
        $("sceneChoices").querySelectorAll("button").forEach(button => {
          button.setAttribute("aria-pressed", String(button.dataset.scene === scene.id));
        });
      };
      const renderScenes = () => {
        $("sceneChoices").replaceChildren();
        for (let i = 0; i < 3; i++) {
          const scene = SCENES[(sceneOffset + i) % SCENES.length];
          const button = document.createElement("button");
          button.type = "button";
          button.className = "scene-choice";
          button.dataset.scene = scene.id;
          button.setAttribute("aria-label", scene.name);
          button.setAttribute("aria-pressed", String(scene.id === this.sceneId));
          const thumbnail = document.createElement("img");
          thumbnail.src = scene.image;
          thumbnail.alt = "";
          const label = document.createElement("span");
          label.textContent = scene.name;
          button.append(thumbnail, label);
          button.addEventListener("click", () => selectScene(scene));
          $("sceneChoices").append(button);
        }
      };
      const browseScenes = direction => {
        sceneOffset = (sceneOffset + direction + SCENES.length) % SCENES.length;
        renderScenes();
      };
      $("previousScene").addEventListener("click", () => browseScenes(-1));
      $("nextScene").addEventListener("click", () => browseScenes(1));
      renderScenes();
      const target = this.canvas;
      target.addEventListener("pointermove", e => {
        const p = this.point(e);
        this.setAim(p.x, p.y);
        this.mouseOver = true;
      });
      target.addEventListener("pointerdown", e => {
        e.preventDefault();
        const p = this.point(e);
        this.setAim(p.x, p.y);
        this.mouseOver = true;
        this.fire();
      });
      target.addEventListener("pointerleave", () => { this.mouseOver = false; });
      target.addEventListener("keydown", e => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          this.aim = clamp(this.aim + (e.key === "ArrowLeft" ? -.07 : .07), -Math.PI + .17, -.17);
        }
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault(); this.fire();
        }
      });
      $("restartButton").addEventListener("click", () => this.reset());
      $("playAgainButton").addEventListener("click", () => {
        if (this.nextAction === "next") this.startLevel(this.levelIndex + 1, true);
        else if (this.nextAction === "retry") this.startLevel(this.levelIndex, true);
        else this.reset();
      });
      document.querySelectorAll("[data-dialog-open]").forEach(button => {
        button.addEventListener("click", () => $(button.dataset.dialogOpen).showModal());
      });
      document.querySelectorAll("[data-dialog-close]").forEach(button => {
        button.addEventListener("click", () => button.closest("dialog").close());
      });
      document.querySelectorAll("dialog.info-modal").forEach(dialog => {
        dialog.addEventListener("click", e => {
          if (e.target === dialog) dialog.close();
        });
      });
      $("aimToggle").addEventListener("change", e => { this.showAim = e.target.checked; });
      $("soundButton").addEventListener("click", () => {
        this.soundOn = !this.soundOn;
        $("soundButton").textContent = this.soundOn ? "♫" : "♩";
        $("soundButton").setAttribute("aria-label", this.soundOn ? "Выключить звук" : "Включить звук");
        $("soundButton").setAttribute("aria-pressed", String(this.soundOn));
        if (this.soundOn) this.playSound("ready");
      });
      $("applySettingsButton").addEventListener("click", () => {
        this.reset();
        $("settingsDialog").close();
      });
      $("fullscreenButton").addEventListener("click", () => {
        const card = document.querySelector(".game-card");
        const expanded = card.classList.toggle("focus-mode");
        document.body.classList.toggle("game-is-expanded", expanded);
        $("fullscreenButton").setAttribute("aria-label", expanded ? "Свернуть игру" : "Развернуть игру на весь экран");
        $("fullscreenButton").querySelector(".fullscreen-label").textContent = expanded ? "Свернуть" : "Экран";
      });
      document.addEventListener("keydown", e => {
        if (e.key === "Escape" && document.querySelector(".game-card").classList.contains("focus-mode")) {
          $("fullscreenButton").click();
        }
      });
      window.addEventListener("resize", () => this.resize());
    }

    renderWords() {
      $("wordGrid").innerHTML = this.levelWords.map(w =>
        '<div class="word-chip">' +
        '<img class="word-picture" src="' + w.image + '" alt="" loading="lazy">' +
        '<span>' + w.word + '</span></div>'
      ).join("");
    }

    point(e) {
      const box = this.canvas.getBoundingClientRect();
      return { x: (e.clientX - box.left) * W / box.width, y: (e.clientY - box.top) * H / box.height };
    }

    setAim(x, y) {
      let angle = Math.atan2(y - CANNON_Y, x - CANNON_X);
      if (angle >= 0) angle = x < CANNON_X ? -Math.PI + .17 : -.17;
      this.aim = clamp(angle, -Math.PI + .17, -.17);
    }

    resize() {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = W * pixelRatio;
      this.canvas.height = H * pixelRatio;
      this.ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    }

    reset() {
      this.activeWordSet = this.wordPosition === "clusters" ? CLUSTER_GROUPS[this.clusterGroup] : WORD_SETS[this.wordPosition];
      const pool = this.activeWordSet.words;
      const plans = this.activeWordSet.levels;
      const selectedLevel = (this.wordPosition === "clusters" ? this.clusterLevel : this.positionLevel) || "all";
      this.levelNumbers = selectedLevel === "all" ? plans.map((_, i) => i + 1) : [Number(selectedLevel)];
      this.clusterLevelNumbers = this.levelNumbers;
      this.levels = this.levelNumbers.map(number => plans[number - 1].map(id => wordMap.get(id)));
      $("materialTitle").textContent = this.activeWordSet.title;
      const selectedCount = new Set(this.levels.flat().map(word => word.id)).size;
      $("materialNote").textContent = `${this.activeWordSet.title}: ${pool.length} слов, уровней — ${this.activeWordSet.levels.length}. В выбранном режиме — ${this.levels.length} ур., ${selectedCount} разных слов. На каждом поле — 6 картинок.`;
      $("poolCount").textContent = `6 из ${selectedCount}`;
      this.startLevel(0, false);
    }

    // Exactly six picture types, each repeated 2–4 times as individual balls.
    // Spread the twenty balls across the width of three staggered rows.
    // Every lower ball touches an anchored ball above it, so none starts loose.
    makeLevelPattern() {
      const pattern = [
        Array(EVEN_COLUMNS).fill(null),
        Array(ODD_COLUMNS).fill(null),
        Array(EVEN_COLUMNS).fill(null)
      ];
      const counts = [2, 3, 3, 4, 4, 4];
      const shuffle = items => {
        for (let i = items.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [items[i], items[j]] = [items[j], items[i]];
        }
        return items;
      };
      shuffle(counts);
      const ids = shuffle([0, 1, 2, 3, 4, 5]);
      const upper = [...ids, ...ids.slice(3), ...ids.slice(0, 3)];
      const middle = ids.filter(id => counts[id] >= 3);
      const fourCopyIds = ids.filter(id => counts[id] === 4);
      middle.push(fourCopyIds[0]);
      shuffle(middle);
      const lower = shuffle(fourCopyIds.slice(1));
      const columns = [
        [0, 1, 3, 4, 6, 7, 9, 10, 12, 13, 14, 15],
        [0, 2, 5, 7, 10, 13],
        [2, 11]
      ];
      [upper, middle, lower].forEach((rowIds, row) => {
        rowIds.forEach((id, i) => { pattern[row][columns[row][i]] = id; });
      });
      return pattern;
    }

    startLevel(levelIndex, keepScore) {
      this.levelIndex = levelIndex;
      this.levelWords = this.levels[levelIndex];
      const pattern = this.makeLevelPattern();
      const mirror = Math.random() < .5;
      this.bubbles = pattern.flatMap((cells, row) => cells.flatMap((symbol, col) => {
        if (symbol === null) return [];
        return [{
          row,
          col: mirror ? this.cellColumns(row) - 1 - col : col,
          id: this.levelWords[symbol].id
        }];
      }));
      this.current = rand(this.levelWords).id;
      this.next = rand(this.levelWords).id;
      this.projectile = null;
      this.falling = [];
      this.particles = [];
      this.ripples = [];
      this.recoil = 0;
      this.status = "ready";
      if (!keepScore) { this.score = 0; this.popped = 0; this.shots = 0; }
      this.aim = -Math.PI / 2;
      this.nextAction = null;
      $("endScreen").hidden = true;
      $("levelLabel").textContent = `${this.activeWordSet.short} · Уровень ${this.levelNumbers[levelIndex]} из ${this.activeWordSet.levels.length}`;
      this.renderWords();
      this.updateUI();
    }

    updateUI() {
      $("score").textContent = String(this.score);
      $("popped").textContent = String(this.popped);
      $("shots").textContent = String(this.shots);
      const nextWord = wordMap.get(this.next) || WORDS[0];
      $("nextImage").src = nextWord.image;
      $("nextBubble").style.backgroundImage = `url("${nextWord.bubble}")`;
      // Preview size is relative to the glass skin, independently of the
      // enlarged game-world radius.
      $("nextBubble").style.setProperty("--preview-scale", ((ART_SIZES[nextWord.id] || 35) / 56).toFixed(3));
      $("nextWord").textContent = nextWord.word;
    }

    activeIds() {
      return [...new Set(this.bubbles.map(b => b.id))];
    }

    getCell(row, col) {
      return { x: LEFT + col * GAP_X + (row % 2) * R, y: TOP + row * GAP_Y };
    }

    cellColumns(row) { return row % 2 === 0 ? EVEN_COLUMNS : ODD_COLUMNS; }

    getAmmoPos() {
      return { x: CANNON_X + Math.cos(this.aim) * 66, y: CANNON_Y + Math.sin(this.aim) * 66 };
    }

    fire() {
      if (!this.isPlaying || this.status !== "ready") return;
      const pos = this.getAmmoPos();
      this.projectile = {
        x: pos.x, y: pos.y, vx: Math.cos(this.aim) * 950, vy: Math.sin(this.aim) * 950,
        id: this.current
      };
      this.shots++;
      this.recoil = 1;
      this.status = "flying";
      this.updateUI();
      this.playSound("shoot");
    }

    loop(time) {
      const dt = this.lastFrame ? Math.min((time - this.lastFrame) / 1000, .04) : .016;
      this.lastFrame = time;
      this.frame = time / 1000;
      if (this.isPlaying) {
        this.update(dt);
        this.draw();
      }
      window.requestAnimationFrame(t => this.loop(t));
    }

    update(dt) {
      this.recoil = Math.max(0, this.recoil - dt * 7.5);
      if (this.projectile) {
        const steps = Math.max(1, Math.ceil(dt / .008));
        for (let i = 0; i < steps && this.projectile; i++) this.moveProjectile(dt / steps);
      }
      this.ripples = this.ripples.filter(r => {
        r.age += dt;
        return r.age < r.duration;
      });
      this.particles = this.particles.filter(p => {
        p.life -= dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.vy += 330 * dt;
        return p.life > 0;
      });
      this.falling = this.falling.filter(p => {
        p.y += p.vy * dt; p.vy += 470 * dt;
        p.rotation += p.spin * dt;
        return p.y < H + 60;
      });
    }

    moveProjectile(dt) {
      const p = this.projectile;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.x < WALL_L) { p.x = 2 * WALL_L - p.x; p.vx = Math.abs(p.vx); this.playSound("wall"); }
      if (p.x > WALL_R) { p.x = 2 * WALL_R - p.x; p.vx = -Math.abs(p.vx); this.playSound("wall"); }
      const touching = this.bubbles.some(b => {
        const q = this.getCell(b.row, b.col);
        return Math.hypot(q.x - p.x, q.y - p.y) <= R * 2 - 1;
      });
      if (p.y <= TOP || touching) this.attach();
    }

    attach() {
      const shot = this.projectile;
      if (!shot) return;
      this.projectile = null;
      let best = null;
      let bestDist = Infinity;
      const occupied = new Set(this.bubbles.map(b => b.row + ":" + b.col));
      for (let row = 0; row < MAX_ROWS; row++) {
        for (let col = 0; col < this.cellColumns(row); col++) {
          if (occupied.has(row + ":" + col)) continue;
          const q = this.getCell(row, col);
          if (row > 0 && !this.bubbles.some(b => {
            const v = this.getCell(b.row, b.col);
            return (q.x - v.x) ** 2 + (q.y - v.y) ** 2 <= (R * 2 + 2) ** 2;
          })) continue;
          const d = (q.x - shot.x) ** 2 + (q.y - shot.y) ** 2;
          if (d < bestDist) { bestDist = d; best = { row, col, id: shot.id }; }
        }
      }
      if (!best) { this.finish(false); return; }
      this.bubbles.push(best);
      const point = this.getCell(best.row, best.col);
      this.ripples.push({ x:point.x, y:point.y, age:0, duration:.32, big:false });
      this.playSound("stick");
      const cluster = this.collect(best, b => b.id === best.id);
      if (cluster.length >= 5) {
        this.ripples.push({ x:point.x, y:point.y, age:0, duration:.55, big:true });
        this.removeBubbles(cluster, false);
        this.playSound("pop");
        const connected = new Set();
        const queue = this.bubbles.filter(b => b.row === 0);
        for (const b of queue) connected.add(b);
        for (let i = 0; i < queue.length; i++) {
          const b = queue[i];
          for (const n of this.neighbors(b)) {
            if (!connected.has(n)) { connected.add(n); queue.push(n); }
          }
        }
        const detached = this.bubbles.filter(b => !connected.has(b));
        if (detached.length) this.removeBubbles(detached, true);
      }
      this.score += 5;
      this.updateUI();
      if (!this.bubbles.length) { this.finish(true); return; }
      if (this.bubbles.some(b => this.getCell(b.row, b.col).y > DANGER_Y)) {
        this.finish(false); return;
      }
      const active = this.activeIds();
      this.current = active.includes(this.next) ? this.next : rand(active);
      this.next = rand(active);
      this.updateUI();
      this.status = "ready";
    }

    neighbors(bubble) {
      const q = this.getCell(bubble.row, bubble.col);
      return this.bubbles.filter(other => {
        if (other === bubble || Math.abs(other.row - bubble.row) > 1) return false;
        const p = this.getCell(other.row, other.col);
        return (p.x - q.x) ** 2 + (p.y - q.y) ** 2 <= (2 * R + 2) ** 2;
      });
    }

    collect(seed, predicate) {
      const found = new Set([seed]);
      const queue = [seed];
      for (let i = 0; i < queue.length; i++) {
        for (const n of this.neighbors(queue[i])) {
          if (!found.has(n) && predicate(n)) { found.add(n); queue.push(n); }
        }
      }
      return [...found];
    }

    removeBubbles(group, detached) {
      const gone = new Set(group);
      this.bubbles = this.bubbles.filter(b => !gone.has(b));
      this.popped += group.length;
      this.score += group.length * (detached ? 15 : 25);
      for (const b of group) {
        const p = this.getCell(b.row, b.col);
        if (detached) {
          this.falling.push({ ...p, id: b.id, vy: -100 - Math.random() * 120,
            rotation: 0, spin: (Math.random() - .5) * 4 });
        } else {
          const colors = ["#ffd0e6", "#dac8ff", "#f7d88b", "#a9e9e4", "#fff"];
          for (let i = 0; i < 7; i++) {
            const a = Math.random() * Math.PI * 2, speed = 60 + Math.random() * 180;
            this.particles.push({ x:p.x, y:p.y, vx:Math.cos(a) * speed,
              vy:Math.sin(a) * speed - 45, size:3 + Math.random() * 5,
              color:rand(colors), life:.65 + Math.random() * .45 });
          }
        }
      }
    }

    finish(won) {
      this.status = won ? "won" : "lost";
      const anotherLevel = won && this.levelIndex < this.levels.length - 1;
      this.nextAction = anotherLevel ? "next" : won ? "restart" : "retry";
      $("endIcon").textContent = won ? "🏆" : "💜";
      $("endTitle").textContent = anotherLevel ? `Раунд ${this.levelIndex + 1} пройден!`
        : won ? "Ура! Все раунды пройдены!" : "Попробуем ещё раз?";
      $("endText").textContent = anotherLevel ? "Впереди ещё шесть слов со звуком Р!"
        : won ? "Отличная работа со звуком Р!" : "Немного потренируемся — и всё получится!";
      $("playAgainButton").textContent = anotherLevel ? "Следующий раунд →"
        : won ? "Играть ещё раз ↗" : "Повторить раунд ↻";
      $("endPoints").textContent = String(this.score);
      $("endScreen").hidden = false;
      this.playSound(won ? "win" : "end");
    }

    playSound(type) {
      if (!this.soundOn) return;
      try {
        if (!this.audio) this.audio = new (window.AudioContext || window.webkitAudioContext)();
        if (this.audio.state === "suspended") this.audio.resume();
        const now = this.audio.currentTime;
        const notes = {
          shoot: [[390,.08],[530,.10]],
          wall: [[250,.035]],
          stick: [[330,.055]],
          pop: [[590,.08],[770,.12],[980,.12]],
          ready: [[650,.1]],
          win: [[523,.13],[659,.13],[784,.13],[1047,.3]],
          end: [[350,.16],[280,.18]]
        }[type] || [];
        let offset = 0;
        for (const [freq, duration] of notes) {
          const osc = this.audio.createOscillator();
          const gain = this.audio.createGain();
          osc.type = type === "pop" ? "sine" : "triangle";
          osc.frequency.setValueAtTime(freq, now + offset);
          gain.gain.setValueAtTime(0.0001, now + offset);
          gain.gain.exponentialRampToValueAtTime(type === "wall" ? .025 : .075, now + offset + .012);
          gain.gain.exponentialRampToValueAtTime(.0001, now + offset + duration);
          osc.connect(gain).connect(this.audio.destination);
          osc.start(now + offset); osc.stop(now + offset + duration + .02);
          offset += duration * .72;
        }
      } catch (_) { /* Audio is optional. */ }
    }

    roundedRect(ctx, x, y, w, h, radius) {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, radius);
    }

    drawBackground(ctx) {
      // Leave the canvas transparent so the widescreen background stays visible
      // through the stage without being cropped to the portrait play area.
      ctx.strokeStyle = "#b6a8df70"; ctx.setLineDash([4,10]); ctx.lineWidth=1.5;
      ctx.beginPath(); ctx.moveTo(28,DANGER_Y); ctx.lineTo(W-28,DANGER_Y); ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = "800 13px system-ui";
      ctx.textAlign = "right"; ctx.fillStyle = "#a99cbd99";
      ctx.fillText("граница поля",W-31,DANGER_Y-12);
    }

    drawBubble(ctx,x,y,id,scale=1,rotation=0,alpha=1) {
      const word = wordMap.get(id);
      if (!word) return;
      ctx.save(); ctx.translate(x,y); ctx.rotate(rotation); ctx.scale(scale,scale);
      ctx.globalAlpha=alpha;
      ctx.shadowColor="#564a9370";ctx.shadowBlur=9;ctx.shadowOffsetY=3;
      // Opaque center keeps semi-transparent skins from showing the scenery.
      ctx.beginPath();ctx.arc(0,0,R * 0.82,0,Math.PI*2);
      ctx.fillStyle="#fff";ctx.fill();
      ctx.shadowColor="transparent";ctx.shadowBlur=0;ctx.shadowOffsetY=0;
      const glass = this.bubbleImages.get(id);
      if (glass?.complete && glass.naturalWidth > 0) {
        // Individual glossy bubble artwork. Keep its full circular edge visible.
        const skinSize = R * 2.04;
        const ratio = skinSize / Math.max(glass.naturalWidth, glass.naturalHeight);
        const skinWidth = glass.naturalWidth * ratio;
        const skinHeight = glass.naturalHeight * ratio;
        ctx.drawImage(glass,-skinWidth/2,-skinHeight/2,skinWidth,skinHeight);
      } else {
        // Brief fallback while the glass sprite is loading.
        ctx.beginPath();ctx.arc(0,0,R-1,0,Math.PI*2);
        ctx.fillStyle="#fdfbff";ctx.fill();
        ctx.strokeStyle="#a9dfe8";ctx.lineWidth=4;ctx.stroke();
      }
      ctx.shadowColor="transparent";ctx.shadowBlur=0;ctx.shadowOffsetY=0;
      const picture = this.images.get(id);
      if (picture?.complete && picture.naturalWidth > 0) {
        // Do not clip: proportional, silhouette-aware sizing preserves the
        // entire object, even when it is long, diagonal, or irregular.
        const artSize = (ART_SIZES[id] || 35) * (R / 28);
        ctx.drawImage(picture,-artSize/2,-artSize/2,artSize,artSize);
      } else {
        ctx.fillStyle="#8979b9"; ctx.font="900 17px system-ui";
        ctx.textAlign="center"; ctx.textBaseline="middle";
        ctx.fillText("Р",0,1);
      }
      ctx.restore();
    }

    drawRipples(ctx) {
      for (const ripple of this.ripples) {
        const progress = ripple.age / ripple.duration;
        ctx.save();
        ctx.globalAlpha = (1 - progress) * (ripple.big ? .65 : .42);
        ctx.beginPath();
        ctx.arc(ripple.x,ripple.y,R + 4 + progress * (ripple.big ? 34 : 11),0,Math.PI*2);
        ctx.strokeStyle = ripple.big ? "#67c9d1" : "#a996e9";
        ctx.lineWidth = ripple.big ? 4 - progress * 2 : 2.5 - progress;
        ctx.stroke();
        ctx.restore();
      }
    }

    drawPreview(ctx) {
      if (!this.showAim || this.status !== "ready") return;
      const pos=this.getAmmoPos();
      let x=pos.x,y=pos.y,dx=Math.cos(this.aim),dy=Math.sin(this.aim);
      const dots=[];
      for (let i=0;i<650;i++) {
        x+=dx*5;y+=dy*5;
        if (x<WALL_L || x>WALL_R) { x=clamp(x,WALL_L,WALL_R);dx=-dx; }
        if (y<=TOP) break;
        let hit=false;
        for (const b of this.bubbles) {
          const p=this.getCell(b.row,b.col);
          if ((p.x-x)**2+(p.y-y)**2 < (R*2-1)**2) {hit=true;break;}
        }
        if (hit) break;
        if (i%5===0) dots.push({x,y});
      }
      ctx.save();
      dots.forEach((p,i) => {
        ctx.beginPath();ctx.arc(p.x,p.y,5.5-i*.028,0,Math.PI*2);
        ctx.fillStyle=i%2===0 ? "#ffffffcf" : "#a994e2bc";
        ctx.fill();
      });
      ctx.restore();
    }

    drawCannon(ctx) {
      ctx.save();
      ctx.translate(CANNON_X,CANNON_Y);
      ctx.scale(1.15,1.15);
      ctx.fillStyle="#6864a64a";
      ctx.beginPath();ctx.ellipse(0,35,74,18,0,0,Math.PI*2);ctx.fill();
      const platform=ctx.createLinearGradient(0,14,0,47);
      platform.addColorStop(0,"#c1b2fa");platform.addColorStop(.5,"#9a83e6");platform.addColorStop(1,"#7666bf");
      this.roundedRect(ctx,-60,19,120,30,15);ctx.fillStyle=platform;ctx.fill();
      ctx.strokeStyle="#f5edff";ctx.lineWidth=2.5;ctx.stroke();
      ctx.fillStyle="#79cdd2";
      ctx.beginPath();ctx.arc(-43,34,5,0,Math.PI*2);ctx.fill();
      ctx.beginPath();ctx.arc(43,34,5,0,Math.PI*2);ctx.fill();
      ctx.rotate(this.aim+Math.PI/2);
      ctx.translate(0,this.recoil * 8);
      ctx.shadowColor="#59489c55";ctx.shadowBlur=12;ctx.shadowOffsetY=5;
      const barrel=ctx.createLinearGradient(-33,0,33,0);
      barrel.addColorStop(0,"#796bd1");barrel.addColorStop(.25,"#a995ef");
      barrel.addColorStop(.52,"#e4d8ff");barrel.addColorStop(.8,"#aa94ed");barrel.addColorStop(1,"#826fca");
      ctx.fillStyle=barrel;
      this.roundedRect(ctx,-33,-65,66,90,22);ctx.fill();
      ctx.shadowBlur=0;ctx.shadowOffsetY=0;
      ctx.strokeStyle="#f9f3ff";ctx.lineWidth=2.5;ctx.stroke();
      ctx.fillStyle="#ffffff46";
      this.roundedRect(ctx,-23,-55,11,65,6);ctx.fill();
      const nozzle=ctx.createLinearGradient(-35,-75,35,-55);
      nozzle.addColorStop(0,"#6cbac9");nozzle.addColorStop(.52,"#b2f1ee");nozzle.addColorStop(1,"#5ba9bf");
      this.roundedRect(ctx,-36,-74,72,21,11);ctx.fillStyle=nozzle;ctx.fill();
      ctx.strokeStyle="#e7ffff";ctx.lineWidth=2;ctx.stroke();
      this.roundedRect(ctx,-27,-70,54,8,4);ctx.fillStyle="#7a80bf";ctx.fill();
      ctx.restore();
      const pos=this.getAmmoPos();
      if (this.status!=="flying" && this.status!=="won" && this.status!=="lost") {
        this.drawBubble(ctx,pos.x,pos.y,this.current,1.1);
      }
    }

    drawParticles(ctx) {
      for (const p of this.particles) {
        ctx.globalAlpha=clamp(p.life,0,1);
        ctx.fillStyle=p.color;ctx.beginPath();
        ctx.arc(p.x,p.y,p.size*clamp(p.life,0,1),0,Math.PI*2);ctx.fill();
      }
      ctx.globalAlpha=1;
      for (const p of this.falling) this.drawBubble(ctx,p.x,p.y,p.id,1,p.rotation);
    }

    draw() {
      const ctx=this.ctx;
      ctx.clearRect(0,0,W,H);
      this.drawBackground(ctx);
      this.drawPreview(ctx);
      this.drawRipples(ctx);
      for (const b of this.bubbles) {
        const p=this.getCell(b.row,b.col);
        this.drawBubble(ctx,p.x,p.y,b.id);
      }
      this.drawCannon(ctx);
      if (this.projectile) this.drawBubble(ctx,this.projectile.x,this.projectile.y,this.projectile.id);
      this.drawParticles(ctx);
    }
  }

  const game = new BubbleGame();
  window.LogobudniGame = game;
})();
