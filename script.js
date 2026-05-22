const places = [
  {
    name: "Jabi Lake Mall",
    category: "shopping",
    area: "Jabi",
    price: 25000,
    rating: "4.6",
    safety: "High",
    crowd: "Busy",
    position: [34, 62],
    image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=700&q=80",
    summary: "Easy all-in-one stop for shopping, lakeside dining, movies, and relaxed evening walks.",
  },
  {
    name: "Millennium Park",
    category: "sightseeing",
    area: "Maitama",
    price: 12000,
    rating: "4.5",
    safety: "Good",
    crowd: "Calm",
    position: [48, 34],
    image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=700&q=80",
    summary: "Open green space for photos, picnics, soft sightseeing, and low-budget weekend plans.",
  },
  {
    name: "Wuse Food Trail",
    category: "food",
    area: "Wuse 2",
    price: 35000,
    rating: "4.8",
    safety: "High",
    crowd: "Lively",
    position: [59, 49],
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=80",
    summary: "A curated cluster of restaurants for local grills, continental meals, desserts, and mocktails.",
  },
  {
    name: "Maitama Social Club",
    category: "nightlife",
    area: "Maitama",
    price: 60000,
    rating: "4.7",
    safety: "High",
    crowd: "Peak late",
    position: [66, 30],
    image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=700&q=80",
    summary: "Premium nightlife pick for music, lounge seating, group hangouts, and late dinners.",
  },
  {
    name: "Usuma Dam Escape",
    category: "vacation",
    area: "Bwari axis",
    price: 45000,
    rating: "4.4",
    safety: "Guided",
    crowd: "Quiet",
    position: [28, 26],
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80",
    summary: "Scenic day-trip idea for nature photos, fresh air, guided visits, and peaceful downtime.",
  },
  {
    name: "Arts & Crafts Village",
    category: "sightseeing",
    area: "Central Area",
    price: 18000,
    rating: "4.3",
    safety: "Good",
    crowd: "Moderate",
    position: [53, 60],
    image: "https://images.unsplash.com/photo-1459908676235-d5f02a50184b?auto=format&fit=crop&w=700&q=80",
    summary: "Culture-friendly stop for handmade pieces, gifts, fashion finds, and local discovery.",
  },
];

const itineraries = {
  weekend: [
    ["10:00", "Millennium Park", "Start with a calm walk and photos. Estimated spend: ₦8k."],
    ["13:00", "Wuse Food Trail", "Lunch and dessert in Wuse 2. Estimated spend: ₦22k."],
    ["16:30", "Jabi Lake Mall", "Shop, relax by the lake, or see a movie. Estimated spend: ₦15k."],
    ["20:00", "Maitama Social Club", "Optional nightlife stop if the budget can stretch."],
  ],
  date: [
    ["16:00", "Arts & Crafts Village", "Pick a small gift and take a slow culture walk."],
    ["18:30", "Wuse Food Trail", "Dinner reservation with a mid-range menu."],
    ["21:00", "Jabi Lake Mall", "Lakeside drinks, dessert, and an easy ride home."],
  ],
  family: [
    ["09:30", "Millennium Park", "Outdoor photos, picnic snacks, and open space for kids."],
    ["12:30", "Jabi Lake Mall", "Lunch, shopping, and movie options in one safe location."],
    ["16:00", "Arts & Crafts Village", "Short cultural stop for souvenirs."],
  ],
  culture: [
    ["10:00", "Arts & Crafts Village", "Browse local craft, fabrics, and handmade gifts."],
    ["12:30", "Wuse Food Trail", "Try a Nigerian lunch spot with strong reviews."],
    ["15:30", "Millennium Park", "Wind down with landmarks, photos, and a calm route home."],
  ],
};

const placeList = document.querySelector("#place-list");
const mapCanvas = document.querySelector("#map-canvas");
const resultCount = document.querySelector("#result-count");
const priceRange = document.querySelector("#price-range");
const rangeValue = document.querySelector("#range-value");
const categoryButtons = document.querySelectorAll(".category");
const itineraryList = document.querySelector("#itinerary-list");
const planTitle = document.querySelector("#plan-title");
const tripForm = document.querySelector("#trip-form");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

let activeCategory = "all";

function currency(value) {
  return `₦${Number(value).toLocaleString("en-NG")}`;
}

function getFilteredPlaces() {
  const maxPrice = Number(priceRange.value);
  return places.filter((place) => {
    const matchesCategory = activeCategory === "all" || place.category === activeCategory;
    return matchesCategory && place.price <= maxPrice;
  });
}

function renderPlaces() {
  const filtered = getFilteredPlaces();
  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? "place" : "places"}`;
  rangeValue.textContent = currency(priceRange.value).replace(",000", "k");

  placeList.innerHTML = filtered
    .map(
      (place) => `
        <article class="place-card">
          <img src="${place.image}" alt="${place.name}" loading="lazy">
          <div>
            <div class="place-meta">
              <h3>${place.name}</h3>
              <span class="rating">${place.rating}</span>
            </div>
            <p>${place.summary}</p>
            <div class="tag-row">
              <span class="tag">${place.area}</span>
              <span class="tag">${currency(place.price)}</span>
              <span class="tag">Safety: ${place.safety}</span>
              <span class="tag">${place.crowd}</span>
            </div>
            <div class="place-foot">
              <span class="tag">${place.category}</span>
              <button class="place-action" type="button" data-place="${place.name}">Add to plan</button>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  mapCanvas.querySelectorAll(".pin").forEach((pin) => pin.remove());
  filtered.forEach((place) => {
    const pin = document.createElement("button");
    pin.className = "pin";
    pin.type = "button";
    pin.style.left = `${place.position[0]}%`;
    pin.style.top = `${place.position[1]}%`;
    pin.innerHTML = `<strong>${place.name}</strong><span>${place.area} · ${place.rating}</span>`;
    pin.addEventListener("click", () => highlightPlace(place.name));
    mapCanvas.appendChild(pin);
  });
}

function renderItinerary(vibe = "weekend", city = "Abuja", budget = "50000") {
  const label = document.querySelector(`#vibe option[value="${vibe}"]`).textContent;
  planTitle.textContent = `${label} in ${city} · ${currency(budget)}`;
  itineraryList.innerHTML = itineraries[vibe]
    .map(
      ([time, place, note]) => `
        <li>
          <strong>${time} · ${place}</strong>
          <span>${note}</span>
        </li>
      `
    )
    .join("");
}

function highlightPlace(placeName) {
  const cards = [...document.querySelectorAll(".place-card")];
  cards.forEach((card) => {
    const isMatch = card.textContent.includes(placeName);
    card.style.borderColor = isMatch ? "var(--coral)" : "var(--line)";
    card.style.boxShadow = isMatch ? "0 14px 34px rgba(221, 111, 85, 0.18)" : "none";
  });
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderPlaces();
  });
});

priceRange.addEventListener("input", renderPlaces);

tripForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = document.querySelector("#city").value;
  const budget = document.querySelector("#budget").value;
  const vibe = document.querySelector("#vibe").value;
  renderItinerary(vibe, city, budget);
  document.querySelector("#planner").scrollIntoView({ behavior: "smooth", block: "start" });
});

placeList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-place]");
  if (button) {
    highlightPlace(button.dataset.place);
    document.querySelector("#discover").scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
});

renderPlaces();
renderItinerary();
