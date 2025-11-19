const categoryContainer = document.getElementById("catagoryContainer");
const PlantsByCategory = document.getElementById("all-plants");
const cartList = document.getElementById("cartList");
const totalPriceEl = document.getElementById("totalPrice");
const spinner = document.getElementById("spinner");

let cart = [];
let totalPrice = 0;

// Spinner functions
const showSpinner = () => spinner.classList.remove("hidden");
const hideSpinner = () => spinner.classList.add("hidden");

// Modal Elements
const plantModal = document.getElementById("plantModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalImage = document.getElementById("modalImage");
const modalCategory = document.getElementById("modalCategory");
const modalPrice = document.getElementById("modalPrice");
const closeModal = document.getElementById("closeModal");

// Close modal
closeModal.addEventListener("click", () => {
  plantModal.classList.add("hidden");
});

// Function to fetch plant details from API and show modal
const openPlantModal = (plantId) => {
  showSpinner();
  const api = `https://openapi.programming-hero.com/api/plant/${plantId}`;
  fetch(api)
    .then((res) => res.json())
    .then((data) => {
      hideSpinner();
      const plant = data.plants;
      console.log(plant);
      modalTitle.textContent = plant.name;
      modalDescription.textContent =
        plant.description || "No description available";
      modalImage.src = plant.image || "";
      modalCategory.textContent = plant.category || "N/A";
      modalPrice.textContent = plant.price || "0";
      plantModal.classList.remove("hidden");
    })
    .catch((err) => {
      hideSpinner();
      console.error("Error fetching plant details:", err);
      alert("Failed to load plant details");
    });
};

// Load categories
const loadCategory = () => {
  showSpinner();
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => {
      showCategory(data.categories);
      hideSpinner();
    })
    .catch(() => hideSpinner());
};

// Show categories
const showCategory = (categories) => {
  categoryContainer.innerHTML = "";
  categories.forEach((cat) => {
    categoryContainer.innerHTML += `
      <li id="${cat.id}" class="hover:bg-green-300 hover:text-white rounded-lg whitespace-nowrap cursor-pointer transition-all p-2">
        ${cat.category_name}
      </li>
    `;
  });
};

// Category click
categoryContainer.addEventListener("click", (e) => {
  const allLi = document.querySelectorAll("#catagoryContainer li");
  allLi.forEach((li) => li.classList.remove("bg-green-500"));

  if (e.target.localName === "li") {
    e.target.classList.add("bg-green-500");
    loadPlantsByCategory(e.target.id);
  }
});

// Load plants by category
const loadPlantsByCategory = (id) => {
  showSpinner();
  fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    .then((res) => res.json())
    .then((data) => {
      showPlants(data.plants);
      hideSpinner();
    })
    .catch(() => hideSpinner());
};

// Show plants
const showPlants = (plants) => {
  PlantsByCategory.innerHTML = "";
  plants.forEach((plant) => {
    const card = document.createElement("div");
    card.className =
      "card bg-base-100 w-full shadow-lg pb-5 h-full flex flex-col justify-between";
    card.innerHTML = `
      <figure>
        <img src="${plant.image}" alt="${plant.name}" class="h-48 w-full object-cover" />
      </figure>
      <div class="card-body text-left">
        <h2 class="card-title cursor-pointer text-blue-600">${plant.name}</h2>
        <p>${plant.description}</p>
        <div class="card-actions justify-between pt-5">
          <div class="badge border-2 border-green-300 text-green-300 font-bold">${plant.category}</div>
          <div>
            <i class="fa-solid fa-bangladeshi-taka-sign text-gray-400"></i>
            <span class="text-green-600 font-bold">${plant.price}</span>
          </div>
        </div>
      </div>
      <div>
        <button class="btn add-to-cart bg-green-400 text-[#15803D] rounded-3xl px-8 py-1 w-[90%] hover:bg-green-700 hover:text-white">
          Add To Cart
        </button>
      </div>
    `;
    PlantsByCategory.appendChild(card);

    // Modal click - API fetch
    card.querySelector(".card-title").addEventListener("click", () => {
      openPlantModal(plant.id);
    });

    // Add to cart
    card.querySelector(".add-to-cart").addEventListener("click", () => {
      addToCart(plant);
      alert("adding plants in add to card");
    });
  });
};

// Add to cart
const addToCart = (plant) => {
  cart.push(plant);

  const li = document.createElement("li");
  li.className = "flex justify-between items-center mb-2";
  li.innerHTML = `
    <span class="font-bold">${plant.name}</span>
    <span class="flex items-center gap-3">
      <span>৳${plant.price}</span>
      <button class="remove-btn text-red-500 font-bold">❌</button>
    </span>
  `;
  cartList.appendChild(li);

  totalPrice += parseFloat(plant.price);
  totalPriceEl.textContent = totalPrice;

  li.querySelector(".remove-btn").addEventListener("click", () => {
    cart = cart.filter((p) => p !== plant);
    totalPrice -= parseFloat(plant.price);
    totalPriceEl.textContent = totalPrice;
    li.remove();
  });
};

// Load all plants
const loadAllPlants = () => {
  showSpinner();
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => {
      showPlants(data.plants);
      hideSpinner();
    })
    .catch(() => hideSpinner());
};

loadCategory();
loadAllPlants();
