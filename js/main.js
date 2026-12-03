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

    var inner = 1;
    if (viewportW > base && heroDesign * scale > viewportH + 1) {
      inner = (viewportH / scale) / heroDesign;
    }
    var hero = document.querySelector(".hero");
    var heroFit = document.querySelector(".hero-fit");
    if (hero && heroFit) {
      var heroCss = Math.abs(inner - 1) < 0.004 ? heroDesign : viewportH / scale;
      hero.style.height = heroCss + "px";
      heroFit.style.top = Math.max(0, (heroCss - heroDesign * inner) / 2) + "px";
      heroFit.style.transform = Math.abs(inner - 1) < 0.004 ? "none" : "scale(" + inner + ")";
      var layerScale = Math.abs(inner - 1) < 0.004 ? "none" : "scale(" + inner + ")";
      ["glow", "shadow", "ring"].forEach(function (name) {
        var layer = hero.querySelector("." + name);
        if (layer) layer.style.transform = layerScale;
      });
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
      alignNav();
      return;
    }
    frame.style.transform = "scale(" + scale + ")";
    stage.style.height = Math.round(frame.offsetHeight * scale) + "px";
    if (viewportW > base) alignToColumn();
    alignNav();
  }

  // The right-hand nav starts on the right-column line (the lead under
  // the hero) and keeps a margin before the page edge.
  function alignNav() {
    var side = document.querySelector(".hero .nav-side");
    var lead = document.querySelector(".about-lead");
    if (!side || !lead || !frame) return;
    var frameRect = frame.getBoundingClientRect();
    var scale = frameRect.width / 1440;
    if (scale < 0.01) return;
    var line = lead.getBoundingClientRect().left;
    var list = document.querySelector(".services-list");
    if (list) line = Math.min(line, list.getBoundingClientRect().left);
    var left = (line - frameRect.left) / scale;
    var rightInset = 64;
    var width = side.offsetWidth;
    var maxLeft = 1440 - rightInset - width;
    if (left > maxLeft) left = Math.max(0, maxLeft);
    side.style.left = left + "px";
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

  const CART_KEY = "jewerly-cart";
  const COOKIE_KEY = "jewerly-cookies";

  function money(value) {
    return value.toLocaleString("ru-RU") + " ₽";
  }

  function readCart() {
    try {
      const data = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (error) {
      return [];
    }
  }

  function writeCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    paintCart();
  }

  function cartQty() {
    return readCart().reduce(function (sum, item) { return sum + item.qty; }, 0);
  }

  function cartSum(items) {
    return items.reduce(function (sum, item) { return sum + item.price * item.qty; }, 0);
  }

  function addToCart(item) {
    const items = readCart();
    const found = items.find(function (entry) { return entry.id === item.name; });
    if (found) found.qty += 1;
    else items.push({ id: item.name, name: item.name, price: item.price, image: item.image, label: item.label, qty: 1 });
    writeCart(items);
  }

  function paintCart() {
    const items = readCart();
    const count = document.getElementById("cart-count");
    if (count) count.textContent = String(cartQty());
    document.querySelectorAll(".add").forEach(function (button) {
      const id = button.getAttribute("data-id");
      const inside = items.some(function (item) { return item.id === id; });
      button.textContent = inside ? "В корзине" : "В корзину +";
      button.classList.toggle("is-in", inside);
    });
    const list = document.getElementById("cart-list");
    if (!list) return;
    const total = document.getElementById("cart-total");
    const checkout = document.getElementById("cart-checkout");
    if (!items.length) {
      list.innerHTML = '<p class="cart-empty">Корзина пуста. Выберите украшение в каталоге.</p>';
      if (total) total.textContent = money(0);
      if (checkout) checkout.classList.add("is-off");
      return;
    }
    if (checkout) checkout.classList.remove("is-off");
    if (total) total.textContent = money(cartSum(items));
    list.innerHTML = "";
    items.forEach(function (item) {
      const row = document.createElement("article");
      row.className = "cart-item";
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = "";
      const body = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = item.name;
      const meta = document.createElement("p");
      meta.textContent = item.label + " · " + money(item.price);
      const qty = document.createElement("div");
      qty.className = "cart-qty";
      const minus = document.createElement("button");
      minus.type = "button";
      minus.textContent = "−";
      minus.addEventListener("click", function () { changeQty(item.id, -1); });
      const num = document.createElement("span");
      num.textContent = String(item.qty);
      const plus = document.createElement("button");
      plus.type = "button";
      plus.textContent = "+";
      plus.addEventListener("click", function () { changeQty(item.id, 1); });
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "cart-remove";
      remove.textContent = "Удалить";
      remove.addEventListener("click", function () { changeQty(item.id, -item.qty); });
      qty.append(minus, num, plus, remove);
      body.append(title, meta, qty);
      row.append(img, body);
      list.appendChild(row);
    });
  }

  function changeQty(id, delta) {
    const items = readCart().map(function (item) {
      if (item.id !== id) return item;
      return Object.assign({}, item, { qty: item.qty + delta });
    }).filter(function (item) { return item.qty > 0; });
    writeCart(items);
  }

  function openCart() {
    const layer = document.getElementById("cart-layer");
    if (!layer) return;
    paintCart();
    layer.classList.add("is-on");
  }

  function closeCart() {
    const layer = document.getElementById("cart-layer");
    if (layer) layer.classList.remove("is-on");
  }

  function mountShop() {
    if (!document.getElementById("cart-layer")) {
      const layer = document.createElement("div");
      layer.className = "cart-layer";
      layer.id = "cart-layer";
      layer.innerHTML = '<button class="cart-backdrop" type="button" aria-label="Закрыть корзину"></button><aside class="cart-panel" role="dialog" aria-labelledby="cart-title"><div class="cart-head"><h2 id="cart-title">Корзина</h2><button class="cart-close" type="button">Закрыть</button></div><div class="cart-list" id="cart-list"></div><div class="cart-foot"><p class="cart-sum">Итого <span id="cart-total">0 ₽</span></p><a class="cart-checkout" id="cart-checkout" href="checkout.html">Оформить и оплатить</a></div></aside>';
      document.body.appendChild(layer);
      layer.querySelector(".cart-backdrop").addEventListener("click", closeCart);
      layer.querySelector(".cart-close").addEventListener("click", closeCart);
    }
    const cartBtn = document.getElementById("cart-btn");
    if (cartBtn && !cartBtn.dataset.bound) {
      cartBtn.dataset.bound = "1";
      cartBtn.addEventListener("click", function () {
        closeMenu();
        openCart();
      });
    }
    if (!document.getElementById("cookie")) {
      const bar = document.createElement("div");
      bar.className = "cookie";
      bar.id = "cookie";
      bar.innerHTML = '<p>Мы используем cookie и локальное хранилище, чтобы помнить корзину и ваш выбор. Платёжные данные карты на устройстве не сохраняются.</p><div class="cookie-actions"><button class="cookie-decline" type="button" id="cookie-decline">Только необходимые</button><button class="cookie-accept" type="button" id="cookie-accept">Принять</button></div>';
      document.body.appendChild(bar);
      bar.querySelector("#cookie-accept").addEventListener("click", function () { rememberCookies("all"); });
      bar.querySelector("#cookie-decline").addEventListener("click", function () { rememberCookies("necessary"); });
    }
    if (!localStorage.getItem(COOKIE_KEY)) document.getElementById("cookie").classList.add("is-on");
    paintCart();
    mountCheckout();
  }

  function rememberCookies(value) {
    localStorage.setItem(COOKIE_KEY, value);
    document.getElementById("cookie").classList.remove("is-on");
  }

  function luhn(number) {
    let sum = 0;
    let alt = false;
    for (let i = number.length - 1; i >= 0; i -= 1) {
      let digit = Number(number[i]);
      if (alt) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      alt = !alt;
    }
    return sum % 10 === 0;
  }

  function mountCheckout() {
    const form = document.getElementById("pay-form");
    if (!form || form.dataset.bound) return;
    form.dataset.bound = "1";
    const box = document.getElementById("order-lines");
    const items = readCart();
    if (!items.length) {
      box.innerHTML = '<p class="cart-empty">В корзине ничего нет.</p>';
      form.hidden = true;
      return;
    }
    items.forEach(function (item) {
      const line = document.createElement("p");
      line.className = "order-line";
      line.innerHTML = "<span>" + item.name + " × " + item.qty + "</span><span>" + money(item.price * item.qty) + "</span>";
      box.appendChild(line);
    });
    const total = document.createElement("p");
    total.className = "order-total";
    total.textContent = "К оплате " + money(cartSum(items));
    box.appendChild(total);

    const number = document.getElementById("card-number");
    number.addEventListener("input", function () {
      const digits = number.value.replace(/\D/g, "").slice(0, 16);
      number.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
    });
    const expiry = document.getElementById("card-expiry");
    expiry.addEventListener("input", function () {
      const digits = expiry.value.replace(/\D/g, "").slice(0, 4);
      expiry.value = digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const digits = number.value.replace(/\D/g, "");
      const exp = expiry.value.split("/");
      const month = Number(exp[0]);
      const year = Number("20" + exp[1]);
      const now = new Date();
      const expired = year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1);
      if (digits.length !== 16 || !luhn(digits) || month < 1 || month > 12 || expired) {
        number.setCustomValidity("Проверьте номер карты и срок действия");
        number.reportValidity();
        number.setCustomValidity("");
        return;
      }
      const cvc = document.getElementById("card-cvc").value;
      if (!/^\d{3}$/.test(cvc)) {
        document.getElementById("card-cvc").setCustomValidity("Введите 3 цифры");
        document.getElementById("card-cvc").reportValidity();
        document.getElementById("card-cvc").setCustomValidity("");
        return;
      }
      const orderNo = "JE-" + String(Date.now()).slice(-6);
      const paid = cartSum(items);
      const orders = JSON.parse(localStorage.getItem("jewerly-orders") || "[]");
      orders.push({
        id: orderNo,
        items: items,
        total: paid,
        name: document.getElementById("buyer-name").value,
        phone: document.getElementById("buyer-phone").value,
        email: document.getElementById("buyer-email").value,
        address: document.getElementById("buyer-address").value,
        paid: true
      });
      localStorage.setItem("jewerly-orders", JSON.stringify(orders));
      writeCart([]);
      showPaid(orderNo, paid);
    });
  }

  function showPaid(orderNo, paid) {
    let layer = document.getElementById("pay-modal");
    if (!layer) {
      layer = document.createElement("div");
      layer.id = "pay-modal";
      layer.className = "pay-modal";
      layer.setAttribute("role", "dialog");
      layer.setAttribute("aria-modal", "true");
      layer.setAttribute("aria-labelledby", "pay-modal-title");
      layer.innerHTML = '<div class="pay-modal-backdrop"></div><div class="pay-modal-card"><h2 id="pay-modal-title">Оплата прошла</h2><p>Заказ <span id="order-no"></span> на сумму <span id="order-paid"></span> принят. Мы напишем, когда украшение будет передано в доставку.</p><a class="cart-checkout" href="catalog.html">Вернуться в каталог</a></div>';
      document.body.appendChild(layer);
    }
    document.getElementById("order-no").textContent = orderNo;
    document.getElementById("order-paid").textContent = money(paid);
    layer.classList.add("is-on");
  }

  const grid = document.getElementById("grid");
  mountShop();
  if (!grid) return;

  const state = { cat: "all", material: "all", price: "all", query: "", sort: "popular", stock: true };
  const toast = document.getElementById("toast");

  function pieces(n) {
    const n10 = n % 10;
    const n100 = n % 100;
    let word = "украшений";
    if (n10 === 1 && n100 !== 11) word = "украшение";
    else if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) word = "украшения";
    return n + " " + word;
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
    add.setAttribute("data-id", item.name);
    add.addEventListener("click", function () {
      addToCart(item);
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
      paintCart();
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
      paintCart();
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
    paintCart();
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
    closeMenu();
    searchPop.classList.toggle("is-on");
    if (searchPop.classList.contains("is-on")) document.getElementById("search-input").focus();
  });
  document.getElementById("search-input").addEventListener("input", function () {
    state.query = this.value.trim().toLowerCase();
    render();
  });

  document.getElementById("fav-btn").addEventListener("click", function () {
    this.classList.toggle("is-in");
    closeMenu();
    showToast(this.classList.contains("is-in") ? "Подборка сохранена" : "Подборка очищена");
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
