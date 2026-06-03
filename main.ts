interface Category {
  id: number;
  name: string;
  shortname: string;
  notes: string;
}

interface Product {
  id: number;
  name: string;
  shortname: string;
  description: string;
  price: number;
}

interface CategoryData {
  categoryName: string;
  items: Product[];
}

async function fetchJSON<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

function renderCategoryLinks(categories: Category[]): void {
  const nav = document.getElementById("category-nav") as HTMLElement;
  nav.innerHTML = "";

  categories.forEach((cat: Category) => {
    const a = document.createElement("a");
    a.href = "#";
    a.className = "category-link";
    a.textContent = cat.name;
    a.dataset["shortname"] = cat.shortname;
    a.addEventListener("click", (e: MouseEvent) => {
      e.preventDefault();
      loadCategory(cat.shortname);
    });
    nav.appendChild(a);
  });

  const specials = document.createElement("a");
  specials.href = "#";
  specials.className = "category-link specials";
  specials.textContent = "⭐ Specials";
  specials.addEventListener("click", (e: MouseEvent) => {
    e.preventDefault();
    const randomIndex: number = Math.floor(Math.random() * categories.length);
    const randomCat: Category = categories[randomIndex];
    loadCategory(randomCat.shortname);
  });
  nav.appendChild(specials);
}

function renderProducts(data: CategoryData): void {
  const content = document.getElementById("content") as HTMLElement;

  const heading = document.createElement("h2");
  heading.className = "category-title";
  heading.textContent = data.categoryName;

  const grid = document.createElement("div");
  grid.className = "product-grid";

  data.items.forEach((product: Product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    const imgSeed: string = product.shortname;
    const imgUrl: string = `https://placehold.co/200x200/e8f4f8/336699?text=${encodeURIComponent(product.name.substring(0, 12))}`;

    card.innerHTML = `
      <img src="${imgUrl}" alt="${product.name}" class="product-img" loading="lazy">
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <span class="product-price">${product.price.toLocaleString("uk-UA")} ₴</span>
      </div>
    `;

    grid.appendChild(card);
  });

  content.innerHTML = "";
  content.appendChild(heading);
  content.appendChild(grid);
}

function renderHome(): void {
  const content = document.getElementById("content") as HTMLElement;
  content.innerHTML = `
    <div class="home-screen">
      <h2>Ласкаво просимо до <span>ShopCatalog</span></h2>
      <p>Оберіть категорію у меню зліва або натисніть <strong>Каталог</strong>, щоб побачити всі категорії.</p>
      <div class="home-illustration">🛒</div>
    </div>
  `;
}

async function loadCatalog(): Promise<void> {
  const content = document.getElementById("content") as HTMLElement;
  content.innerHTML = `<p class="loading">Завантаження...</p>`;
  try {
    const categories = await fetchJSON<Category[]>("data/categories.json");
    renderCategoryLinks(categories);
    content.innerHTML = `<p class="info-msg">Оберіть категорію зі списку.</p>`;
  } catch (err) {
    content.innerHTML = `<p class="error">Помилка завантаження каталогу.</p>`;
    console.error(err);
  }
}

async function loadCategory(shortname: string): Promise<void> {
  const content = document.getElementById("content") as HTMLElement;
  content.innerHTML = `<p class="loading">Завантаження товарів...</p>`;
  try {
    const data = await fetchJSON<CategoryData>(`data/${shortname}.json`);
    renderProducts(data);
    document.querySelectorAll(".category-link").forEach((el: Element) => {
      el.classList.toggle(
        "active",
        (el as HTMLElement).dataset["shortname"] === shortname,
      );
    });
  } catch (err) {
    content.innerHTML = `<p class="error">Помилка завантаження категорії "${shortname}".</p>`;
    console.error(err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const homeBtn = document.getElementById("btn-home") as HTMLAnchorElement;
  const catalogBtn = document.getElementById(
    "btn-catalog",
  ) as HTMLAnchorElement;

  homeBtn.addEventListener("click", (e: MouseEvent) => {
    e.preventDefault();
    window.location.reload();
  });

  catalogBtn.addEventListener("click", (e: MouseEvent) => {
    e.preventDefault();
    loadCatalog();
  });

  loadCatalog().then(() => renderHome());
});
