(function () {
  const frame = document.querySelector(".frame");
  const stage = document.querySelector(".stage");

  function fit() {
    if (!frame || !stage) return;
    var base = 1440;
    var heroDesign = 1003;
    var cap = 2560;
    var viewportW = document.documentElement.clientWidth;
    var viewportH = window.innerHeight;
    var scale = Math.min(viewportW, cap) / base;
    frame.style.transformOrigin = "top center";

    var hero = document.querySelector(".hero");
    var heroFit = document.querySelector(".hero-fit");
    if (hero && heroFit) {
      var inner = 1;
      var heroCss = heroDesign;
      if (viewportW > base && heroDesign * scale > viewportH + 1) {
        heroCss = viewportH / scale;
        inner = heroCss / heroDesign;
      }
      hero.style.height = heroCss + "px";
      heroFit.style.top = Math.max(0, (heroCss - heroDesign * inner) / 2) + "px";
      heroFit.style.transform = Math.abs(inner - 1) < 0.004 ? "none" : "scale(" + inner + ")";
      var pills = hero.querySelector(".pills");
      var hint = hero.querySelector(".hint");
      var copy = hero.querySelector(".hero-copy");
      if (pills) pills.style.left = "";
      if (hint) hint.style.left = "";
      if (copy) copy.style.left = "";
    }

    if (Math.abs(scale - 1) < 0.004) {
      frame.style.transform = "none";
      stage.style.height = "";
      return;
    }
    frame.style.transform = "scale(" + scale + ")";
    stage.style.height = Math.round(frame.offsetHeight * scale) + "px";
    if (viewportW > base) alignToColumn();
  }

  // The right column below (the lead in «Кто мы?» and the services list)
  // shares one vertical line. The text and button beside the ring start
  // on that line, and the categories sit the same distance from the ring.
  function alignToColumn() {
    var hero = document.querySelector(".hero");
    var heroFit = document.querySelector(".hero-fit");
    var lead = document.querySelector(".about-lead");
    if (!hero || !heroFit || !lead) return;
    var fitRect = heroFit.getBoundingClientRect();
    if (fitRect.width < 10) return;
    var unit = fitRect.width / 1440;
    var line = lead.getBoundingClientRect().left;
    var list = document.querySelector(".services-list");
    if (list) line = Math.min(line, list.getBoundingClientRect().left);
    var copy = hero.querySelector(".hero-copy");
    var pills = hero.querySelector(".pills");
    var hint = hero.querySelector(".hint");
    var ringImg = hero.querySelector(".ring img");
    if (!copy || !pills || !ringImg) return;
    copy.style.left = ((line - fitRect.left) / unit) + "px";
    var ringBox = ringImg.getBoundingClientRect();
    var copyBox = copy.getBoundingClientRect();
    var gap = Math.max(24, copyBox.left - ringBox.right);
    var pillsBox = pills.getBoundingClientRect();
    var targetLeft = ringBox.left - gap - pillsBox.width;
    var pillsLocal = (targetLeft - fitRect.left) / unit;
    var shift = pillsLocal - 110;
    pills.style.left = pillsLocal + "px";
    if (hint) hint.style.left = (195 + shift) + "px";
  }
  window.addEventListener("resize", fit);
  window.addEventListener("load", fit);
  fit();

  const menu = document.getElementById("menu");
  const menuBtn = document.querySelector(".menu-btn");
  if (menu && menuBtn) {
    menu.hidden = true;
    menuBtn.addEventListener("click", function () {
      menu.hidden = false;
      menu.classList.add("is-on");
    });
    menu.querySelector(".menu-close").addEventListener("click", closeMenu);
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove("is-on");
    menu.hidden = true;
  }

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-lang]").forEach(function (item) {
        item.classList.toggle("is-dim", item !== btn);
      });
      document.documentElement.lang = btn.getAttribute("data-lang");
    });
  });

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const note = document.getElementById("form-note");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      note.classList.add("is-on");
      form.reset();
    });
  }

  const PRODUCTS = [
    { name: "Точка света", cat: "necklaces", label: "КОЛЬЕ", price: 2900, material: "pearl", image: "assets/img/necklace.png", size: "lg", badge: "Акцент вашего образа" },
    { name: "Серёжка пьяный", cat: "earrings", label: "СЕРЬГИ", price: 3200, material: "pearl", image: "assets/img/earrings.png", size: "sm" },
    { name: "Линия серебра", cat: "bracelets", label: "БРАСЛЕТ", price: 2700, material: "silver", image: "assets/img/bracelet.png", size: "sm" },
    { name: "Тихое сияние", cat: "rings", label: "КОЛЬЦО", price: 3900, material: "crystal", image: "assets/img/ring.png", size: "sm", contain: true },
    { name: "Жемчужный свет", cat: "necklaces", label: "КОЛЬЕ", price: 2900, material: "pearl", image: "assets/img/necklace.png", size: "sm" },
    { name: "Мягкий изгиб", cat: "bracelets", label: "БРАСЛЕТ", price: 2700, material: "silver", image: "assets/img/bracelet.png", size: "sm" },
    { name: "Капля", cat: "earrings", label: "СЕРЬГИ", price: 3200, material: "pearl", image: "assets/img/earrings.png", size: "sm" },
    { name: "Отражение", cat: "rings", label: "КОЛЬЦО", price: 3900, material: "crystal", image: "assets/img/ring.png", size: "sm", contain: true },
    { name: "Нить света", cat: "necklaces", label: "КОЛЬЕ", price: 2600, material: "pearl", image: "assets/img/necklace.png", size: "sm" },
    { name: "Движение", cat: "earrings", label: "СЕРЬГИ", price: 3200, material: "pearl", image: "assets/img/earrings.png", size: "sm" },
    { name: "Серебряная линия", cat: "bracelets", label: "БРАСЛЕТ", price: 2700, material: "silver", image: "assets/img/bracelet.png", size: "sm" },
    { name: "Жемчужная точка", cat: "necklaces", label: "КОЛЬЕ", price: 2900, material: "pearl", image: "assets/img/necklace.png", size: "sm" },
    { name: "Плавность", cat: "bracelets", label: "БРАСЛЕТ", price: 2700, material: "silver", image: "assets/img/bracelet.png", size: "sm" },
    { name: "Свет внутри", cat: "rings", label: "КОЛЬЦО", price: 3900, material: "crystal", image: "assets/img/ring.png", size: "lg", contain: true, badge: "Акцент вашего образа" }
  ];

  const grid = document.getElementById("grid");
  if (!grid) {
    fit();
    return;
  }

  const state = { cat: "all", material: "all", price: "all", query: "", sort: "popular", stock: true };
  let cart = 0;
  const cartCount = document.getElementById("cart-count");
  const toast = document.getElementById("toast");

  function pieces(n) {
    const n10 = n % 10;
    const n100 = n % 100;
    let word = "украшений";
    if (n10 === 1 && n100 !== 11) word = "украшение";
    else if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) word = "украшения";
    return n + " " + word;
  }

  function money(value) {
    return value.toLocaleString("ru-RU") + " ₽";
  }

  let usedIds = new Set();

  function card(item) {
    const article = document.createElement("article");
    article.className = "card card-" + item.size;
    article.dataset.cat = item.cat;
    if (!usedIds.has(item.cat)) {
      article.id = item.cat;
      usedIds.add(item.cat);
    }
    const photo = document.createElement("div");
    photo.className = "card-photo" + (item.contain ? " contain" : "");
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    photo.appendChild(img);
    if (item.badge) {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = item.badge;
      photo.appendChild(badge);
    }
    const cat = document.createElement("p");
    cat.className = "card-cat";
    cat.textContent = item.label;
    const title = document.createElement("h3");
    title.className = "serif";
    title.textContent = item.name;
    const row = document.createElement("div");
    row.className = "buy-row";
    const price = document.createElement("span");
    price.textContent = money(item.price);
    const add = document.createElement("button");
    add.type = "button";
    add.className = "add";
    add.textContent = "В корзину +";
    add.addEventListener("click", function () {
      cart += 1;
      cartCount.textContent = String(cart);
      add.textContent = "В корзине";
      add.classList.add("is-in");
      showToast(item.name + " добавлено в корзину");
    });
    row.append(price, add);
    article.append(photo, cat, title, row);
    return article;
  }

  function visible() {
    return PRODUCTS.filter(function (item) {
      if (state.cat !== "all" && item.cat !== state.cat) return false;
      if (state.material !== "all" && item.material !== state.material) return false;
      if (state.price !== "all" && item.price > Number(state.price)) return false;
      if (state.query && item.name.toLowerCase().indexOf(state.query) === -1) return false;
      return true;
    }).slice().sort(function (a, b) {
      if (state.sort === "price-asc") return a.price - b.price;
      if (state.sort === "price-desc") return b.price - a.price;
      if (state.sort === "name") return a.name.localeCompare(b.name, "ru");
      return 0;
    });
  }

  function render() {
    usedIds = new Set();
    const items = visible();
    grid.innerHTML = "";
    const filtered = state.cat !== "all" || state.material !== "all" || state.price !== "all" || state.query || state.sort !== "popular";
    document.getElementById("count-label").textContent = pieces(items.length);
    document.getElementById("shown").textContent = "Показано " + items.length + " из 14";
    document.getElementById("empty").classList.toggle("is-on", items.length === 0);
    if (!items.length) {
      fit();
      return;
    }
    if (filtered) {
      const mosaic = document.createElement("div");
      mosaic.className = "quad";
      mosaic.style.gridTemplateColumns = "repeat(4, 310px)";
      items.forEach(function (item) {
        const copy = Object.assign({}, item, { size: "sm", badge: "" });
        mosaic.appendChild(card(copy));
      });
      grid.appendChild(mosaic);
      fit();
      return;
    }
    const a = document.createElement("div");
    a.className = "mosaic mosaic-a";
    a.appendChild(card(items[0]));
    const quadA = document.createElement("div");
    quadA.className = "quad";
    items.slice(1, 5).forEach(function (item) { quadA.appendChild(card(item)); });
    a.appendChild(quadA);

    const row = document.createElement("div");
    row.className = "quad";
    row.style.gridTemplateColumns = "repeat(4, 310px)";
    items.slice(5, 9).forEach(function (item) { row.appendChild(card(item)); });

    const b = document.createElement("div");
    b.className = "mosaic mosaic-b";
    const quadB = document.createElement("div");
    quadB.className = "quad";
    items.slice(9, 13).forEach(function (item) { quadB.appendChild(card(item)); });
    b.appendChild(quadB);
    b.appendChild(card(items[13]));

    grid.append(a, row, b);
    fit();
  }

  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("is-on");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(function () { toast.classList.remove("is-on"); }, 1800);
  }

  document.getElementById("cats").addEventListener("click", function (event) {
    const btn = event.target.closest("[data-cat]");
    if (!btn) return;
    state.cat = btn.getAttribute("data-cat");
    document.querySelectorAll(".cat-btn").forEach(function (item) {
      item.classList.toggle("is-on", item === btn);
    });
    render();
  });

  document.getElementById("reset").addEventListener("click", function () {
    state.cat = "all";
    state.material = "all";
    state.price = "all";
    state.query = "";
    state.sort = "popular";
    document.getElementById("search-input").value = "";
    document.querySelectorAll(".cat-btn").forEach(function (item) {
      item.classList.toggle("is-on", item.getAttribute("data-cat") === "all");
    });
    document.getElementById("sort").textContent = "Сортировать: по популярности  ↓";
    render();
  });

  document.querySelectorAll("[data-drop]").forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      event.stopPropagation();
      const id = "drop-" + btn.getAttribute("data-drop");
      document.querySelectorAll(".drop").forEach(function (drop) {
        drop.classList.toggle("is-on", drop.id === id && !drop.classList.contains("is-on"));
      });
    });
  });
  document.addEventListener("click", function () {
    document.querySelectorAll(".drop").forEach(function (drop) { drop.classList.remove("is-on"); });
  });
  document.querySelectorAll("[data-type]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.cat = btn.getAttribute("data-type");
      document.querySelectorAll(".cat-btn").forEach(function (item) {
        item.classList.toggle("is-on", item.getAttribute("data-cat") === state.cat);
      });
      render();
    });
  });
  document.querySelectorAll("[data-material]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.material = btn.getAttribute("data-material");
      render();
    });
  });
  document.querySelectorAll("[data-price]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.price = btn.getAttribute("data-price");
      render();
    });
  });

  const sorts = [
    { id: "popular", label: "Сортировать: по популярности  ↓" },
    { id: "price-asc", label: "Сортировать: сначала дешевле  ↓" },
    { id: "price-desc", label: "Сортировать: сначала дороже  ↓" },
    { id: "name", label: "Сортировать: по названию  ↓" }
  ];
  document.getElementById("sort").addEventListener("click", function () {
    const index = sorts.findIndex(function (item) { return item.id === state.sort; });
    const next = sorts[(index + 1) % sorts.length];
    state.sort = next.id;
    this.textContent = next.label;
    render();
  });

  document.getElementById("stock").addEventListener("click", function () {
    state.stock = !state.stock;
    this.style.opacity = state.stock ? "1" : "0.45";
    showToast(state.stock ? "Показаны украшения в наличии" : "Показаны все украшения");
  });

  const searchPop = document.getElementById("search-pop");
  document.getElementById("search-open").addEventListener("click", function () {
    searchPop.classList.toggle("is-on");
    if (searchPop.classList.contains("is-on")) document.getElementById("search-input").focus();
  });
  document.getElementById("search-input").addEventListener("input", function () {
    state.query = this.value.trim().toLowerCase();
    render();
  });

  document.getElementById("fav-btn").addEventListener("click", function () {
    this.classList.toggle("is-in");
    showToast(this.classList.contains("is-in") ? "Подборка сохранена" : "Подборка очищена");
  });
  document.getElementById("cart-btn").addEventListener("click", function () {
    showToast(cart ? "В корзине " + cart + " шт." : "Корзина пуста");
  });

  document.getElementById("more").addEventListener("click", function () {
    showToast("На странице уже все 14 украшений");
  });
  document.getElementById("pages").addEventListener("click", function (event) {
    const btn = event.target.closest("button");
    if (!btn) return;
    document.querySelectorAll("#pages button").forEach(function (item) {
      item.classList.toggle("is-on", item === btn);
    });
  });

  const hash = location.hash.replace("#", "");
  if (hash && ["rings", "necklaces", "earrings", "bracelets"].indexOf(hash) !== -1) {
    state.cat = hash;
    document.querySelectorAll(".cat-btn").forEach(function (item) {
      item.classList.toggle("is-on", item.getAttribute("data-cat") === hash);
    });
  }
  render();
})();
