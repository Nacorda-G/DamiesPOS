
// TEMPORARY PRODUCT MENU
// We will replace these sample prices with your actual menu prices.


// PRODUCT MENU

const products = [

    // ==================================
    // PORK DUMPLINGS
    // ==================================

    { id: 1, name: "Pork Dumplings - 3 pcs", price: 50, category: "Pork Dumplings", image: "images/3pcsdumpling.png" },
    { id: 2, name: "Pork Dumplings - 6 pcs", price: 100, category: "Pork Dumplings" },
    { id: 3, name: "Pork Dumplings - 10 pcs", price: 150, category: "Pork Dumplings"}

];

let nextId = 4;

// ==================================
// CLASSIC CHAOFAN
// ==================================

products.push({
    id: nextId++,
    name: "Classic Chaofan",
    price: 75,
    category: "Chaofan",
    image: "images/chaofan.png"
});

// ==================================
// TOPPINGS SOLD SEPARATELY
// ==================================

products.push(
    { id: nextId++, name: "Lumpia - 3 pcs", price: 30, category: "Separate Toppings" },
    { id: nextId++, name: "Longganisa - 3 pcs", price: 45, category: "Separate Toppings" },
    { id: nextId++, name: "Fried Siomai - 3 pcs", price: 35, category: "Separate Toppings" }
);

// ==================================
// STEAMED SIOMAI
// ==================================

products.push(
    { id: nextId++, name: "Pork Siomai - 3 pcs", price: 35, category: "Steamed Siomai" },
    { id: nextId++, name: "Japanese Siomai - 3 pcs", price: 40, category: "Steamed Siomai" }
);

// ==================================
// RAMEN
// ==================================

products.push(
    { id: nextId++, name: "Jin Ramen (Mild)", price: 89, category: "Ramen" },
    { id: nextId++, name: "Classic Shin Ramen (Spicy)", price: 89, category: "Ramen", image: "images/shinramen.png" },
);

// ==================================
// RAMEN ADD-ONS
// ==================================

products.push(
    { id: nextId++, name: "Egg Add-on", price: 20, category: "Ramen Add-ons" },
    { id: nextId++, name: "Cheese Add-on", price: 20, category: "Ramen Add-ons" },
    { id: nextId++, name: "Dumpling Add-on", price: 30, category: "Ramen Add-ons" },
    { id: nextId++, name: "Fish Tofu Add-on", price: 30, category: "Ramen Add-ons" },
    { id: nextId++, name: "Crab Stick Add-on", price: 35, category: "Ramen Add-ons" },
    { id: nextId++, name: "Seaweeds Add-on", price: 25, category: "Ramen Add-ons" },
    { id: nextId++, name: "Kimchi Add-on", price: 25, category: "Ramen Add-ons" }
);

// ==================================
// DRINKS
// ==================================

products.push(
    { id: nextId++, name: "Coke 290ml", price: 25, category: "Drinks" },
    { id: nextId++, name: "Coke 1 Liter", price: 60, category: "Drinks" },
    { id: nextId++, name: "Sprite 290ml", price: 25, category: "Drinks" },
    { id: nextId++, name: "Royal 290ml", price: 25, category: "Drinks" },
    { id: nextId++, name: "Calamansi Juice", price: 25, category: "Drinks" },
    { id: nextId++, name: "Yakult", price: 15, category: "Drinks" },
    { id: nextId++, name: "C2", price: 20, category: "Drinks" },
    { id: nextId++, name: "Dutchmill", price: 20, category: "Drinks" }
);

console.log("Total products loaded:", products.length);


// SHOPPING CART
let cart = [];


// ==================================
// OFFLINE SALES DATABASE
// ==================================

let salesDBPromise = null;


let inventoryProducts = [
    // Dumplings and other food
    { id: "pork-dumplings", name: "Pork Dumplings", unit: "pcs" },
    { id: "lumpia", name: "Lumpia", unit: "pcs" },
    { id: "longganisa", name: "Longganisa", unit: "pcs" },
    { id: "fried-siomai", name: "Fried Siomai", unit: "pcs" },
    { id: "pork-siomai", name: "Pork Siomai", unit: "pcs" },
    { id: "japanese-siomai", name: "Japanese Siomai", unit: "pcs" },
    { id: "pork-belly", name: "Pork Belly", unit: "pcs" },

    // Chaofan
    { id: "classic-chaofan", name: "Classic Chaofan", unit: "servings" },

    // Ramen noodles
    { id: "jin-ramen", name: "Jin Ramen (Mild)", unit: "packs" },
    { id: "shin-ramen", name: "Shin Ramen (Spicy)", unit: "packs" },

    // Ramen add-ons
    { id: "egg", name: "Egg", unit: "pcs" },
    { id: "cheese", name: "Cheese", unit: "pcs" },
    { id: "ramen-dumplings", name: "Ramen Dumplings", unit: "pcs" },
    { id: "fish-tofu", name: "Fish Tofu", unit: "pcs" },
    { id: "crab-stick", name: "Crab Stick", unit: "pcs" },
    { id: "seaweeds", name: "Seaweeds", unit: "servings" },
    { id: "kimchi", name: "Kimchi", unit: "servings" },

    // Drinks
    { id: "coke-290ml", name: "Coke 290ml", unit: "bottles" },
    { id: "coke-1-liter", name: "Coke 1 Liter", unit: "bottles" },
    { id: "sprite-290ml", name: "Sprite 290ml", unit: "bottles" },
    { id: "royal-290ml", name: "Royal 290ml", unit: "bottles" },
    { id: "calamansi-juice", name: "Calamansi Juice", unit: "cups" },
    { id: "yakult", name: "Yakult", unit: "bottles" },
    { id: "c2", name: "C2", unit: "bottles" },
    { id: "dutchmill", name: "Dutchmill", unit: "bottles" }
];


function openSalesDB() {

    if (salesDBPromise) {
        return salesDBPromise;
    }

    salesDBPromise = new Promise((resolve, reject) => {

        const request = indexedDB.open("DumplingPOSDB", 2);

        request.onupgradeneeded = function () {
            const db = request.result;

            // SALES STORAGE
            if (!db.objectStoreNames.contains("sales")) {
                db.createObjectStore("sales", {
                    keyPath: "id",
                    autoIncrement: true
                });
            }

            // INVENTORY STORAGE
            if (!db.objectStoreNames.contains("inventory")) {
                db.createObjectStore("inventory", {
                    keyPath: "id"
                });
            }
        };

        request.onsuccess = function () {
            resolve(request.result);
        };

        request.onerror = function () {
            salesDBPromise = null;
            reject(request.error);
        };

    });

    return salesDBPromise;
}



async function saveSale(sale) {

    const db = await openSalesDB();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction("sales", "readwrite");

        const store = transaction.objectStore("sales");

        const request = store.add(sale);

        let saleId;

        request.onsuccess = function () {
            saleId = request.result;
        };

        transaction.oncomplete = function () {
            resolve(saleId);
        };

        transaction.onerror = function () {
            reject(transaction.error);
        };

        transaction.onabort = function () {
            reject(transaction.error);
        };

    });
}

// SAVE & DEDUCT COMPLETED SALE
async function saveSaleAndDeductInventory(sale) {
    const db = await openSalesDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            ["sales", "inventory"],
            "readwrite"
        );

        const salesStore = transaction.objectStore("sales");
        const inventoryStore = transaction.objectStore("inventory");

        const inventoryRequest = inventoryStore.getAll();

        let saleId;
        let validationError = null;

        inventoryRequest.onsuccess = function () {
            const inventoryItems = inventoryRequest.result;

            const inventoryMap = new Map(
                inventoryItems.map(item => [item.id, item])
            );

            const requiredStock = new Map();

            // Calculate the total stock needed for this sale
            sale.items.forEach(item => {
                (item.stockRequirements || []).forEach(requirement => {
                    const currentRequired =
                        requiredStock.get(requirement.id) || 0;

                    requiredStock.set(
                        requirement.id,
                        currentRequired +
                        requirement.quantity * item.quantity
                    );
                });
            });

            // Check if enough stock is available
            for (const [id, quantity] of requiredStock) {
                const record = inventoryMap.get(id);
                const available = record
                    ? Number(record.quantity) || 0
                    : 0;

                if (available < quantity) {
                    validationError = new Error(
                        `Not enough stock for ${record ? record.name : id}. ` +
                        `Required: ${quantity}, Available: ${available}.`
                    );

                    transaction.abort();
                    return;
                }
            }

            // Deduct the required stock
            for (const [id, quantity] of requiredStock) {
                const record = inventoryMap.get(id);

                inventoryStore.put({
                    ...record,
                    quantity: Number(record.quantity) - quantity
                });
            }

            // Save the sale
            const saleRequest = salesStore.add(sale);

            saleRequest.onsuccess = function () {
                saleId = saleRequest.result;
            };
        };

        inventoryRequest.onerror = function () {
            validationError = inventoryRequest.error;
            transaction.abort();
        };

        transaction.oncomplete = function () {
            resolve(saleId);
        };

        transaction.onabort = function () {
            reject(
                validationError ||
                transaction.error ||
                new Error("Unable to complete the sale.")
            );
        };
    });
}

// GET ALL SAVED SALES
async function getSales() {

    const db = await openSalesDB();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction("sales", "readonly");

        const request = transaction.objectStore("sales").getAll();

        request.onsuccess = function () {
            resolve(request.result);
        };

        request.onerror = function () {
            reject(request.error);
        };

    });
}

function getInventory() {
    return openSalesDB().then(db => {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(["inventory"], "readonly");
            const store = transaction.objectStore("inventory");
            const request = store.getAll();

            request.onsuccess = function () {
                resolve(request.result);
            };

            request.onerror = function () {
                reject(request.error);
            };
        });
    });
}

function displayInventory() {
    const inventoryList = document.getElementById("inventory-list");

    getInventory()
        .then(inventory => {
            inventoryList.innerHTML = "";

            if (inventory.length === 0) {
                inventoryList.innerHTML = "<p>No inventory added yet.</p>";
                return;
            }

            inventory.forEach(item => {
                const row = document.createElement("div");
                row.className = "inventory-item";

                row.innerHTML = `
                    <strong>${item.name}</strong>
                    <span>${item.quantity} ${item.unit}</span>
                `;

                inventoryList.appendChild(row);
            });
        })
        .catch(error => {
            console.error("Error displaying inventory:", error);
            inventoryList.innerHTML = "<p>Unable to load inventory.</p>";
        });
}

function loadInventoryProducts() {
    const productSelect = document.getElementById("inventory-product");

    productSelect.innerHTML = '<option value="">Select a product</option>';

    inventoryProducts.forEach(product => {
        const option = document.createElement("option");

        option.value = product.id;
        option.textContent = product.name;

        productSelect.appendChild(option);
    });
}

function addInventoryStock() {
    const productId = document.getElementById("inventory-product").value;
    const quantity = Number(document.getElementById("stock-quantity").value);

    if (!productId) {
        alert("Please select a product.");
        return;
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
        alert("Please enter a valid quantity.");
        return;
    }

    const product = inventoryProducts.find(item => item.id === productId);

    openSalesDB().then(db => {
        const transaction = db.transaction(["inventory"], "readwrite");
        const store = transaction.objectStore("inventory");

        const request = store.get(productId);

        request.onsuccess = function () {
            const existingItem = request.result;

            const updatedItem = {
                id: product.id,
                name: product.name,
                unit: product.unit,
                quantity: (existingItem ? existingItem.quantity : 0) + quantity
            };

            store.put(updatedItem);
        };

        transaction.oncomplete = function () {
            alert("Stock added successfully!");

            document.getElementById("inventory-product").value = "";
            document.getElementById("stock-quantity").value = "";

            displayInventory();
        };

        transaction.onerror = function () {
            alert("Unable to add stock. Please try again.");
            console.error("Inventory error:", transaction.error);
        };
    }).catch(error => {
        console.error("Database error:", error);
        alert("Unable to access the inventory database.");
    });
}

document.getElementById("add-stock").addEventListener("click", addInventoryStock);


// ==================================
// DISPLAY SALES HISTORY
// ==================================

async function loadSalesHistory() {

    const salesList = document.getElementById("sales-list");
    const salesCount = document.getElementById("sales-count");
    const salesTotal = document.getElementById("sales-total");

    try {

        const sales = await getSales();

        salesList.innerHTML = "";

        salesCount.textContent = sales.length;

        const totalSales = sales.reduce(
            (sum, sale) => sum + sale.total,
            0
        );

        salesTotal.textContent = "₱" + totalSales.toFixed(2);

        if (sales.length === 0) {
            salesList.textContent = "No sales recorded yet.";
            return;
        }

        // Show newest transactions first
        sales.reverse().forEach(sale => {

            const record = document.createElement("div");
            record.className = "sale-record";

            const date = new Date(sale.date);

            const heading = document.createElement("h3");
            heading.textContent = "Sale #" + sale.id;

            const dateText = document.createElement("p");
            dateText.textContent = date.toLocaleString();

            const itemsText = document.createElement("p");

            itemsText.textContent = "Products: " +
                sale.items.map(item =>
                    item.name + " x" + item.quantity
                ).join(", ");

            const totalText = document.createElement("p");
            totalText.textContent = "Total: ₱" + sale.total.toFixed(2);

            const paidText = document.createElement("p");
            paidText.textContent = "Amount Paid: ₱" +
                sale.amountPaid.toFixed(2);

            const changeText = document.createElement("p");
            changeText.textContent = "Change: ₱" +
                sale.change.toFixed(2);

            record.appendChild(heading);
            record.appendChild(dateText);
            record.appendChild(itemsText);
            record.appendChild(totalText);
            record.appendChild(paidText);
            record.appendChild(changeText);

            salesList.appendChild(record);

        });

    } catch (error) {

        console.error("Unable to load sales history:", error);

        salesList.textContent = "Unable to load sales history.";

    }
}


// REFRESH SALES HISTORY
document.getElementById("refresh-sales").addEventListener(
    "click",
    loadSalesHistory
);


// DISPLAY PRODUCTS


function displayProducts() {
    const productMenu = document.getElementById("product-menu");

    productMenu.innerHTML = "";

    const categories = [...new Set(products.map(product => product.category))];

    categories.forEach(category => {
        const title = document.createElement("h3");
        title.className = "category-title";
        title.textContent = category;

        productMenu.appendChild(title);

        const categoryProducts = products.filter(
            product => product.category === category
        );

        categoryProducts.forEach(product => {
            const button = document.createElement("button");
            button.className = "product-button";

            const img = document.createElement("img");
            img.src = product.image || "images/no-image.png";
            img.alt = product.name;
            img.className = "product-image";

            const name = document.createElement("span");
            name.textContent = product.name;

            const price = document.createElement("strong");
            price.textContent = "₱" + product.price;

            button.appendChild(img);
            button.appendChild(name);
            button.appendChild(price);

            button.addEventListener("click", () => {
                if (product.name === "Classic Chaofan") {
                    openChaofanModal();
                } else if (product.id === 10 || product.id === 11) {
                    openRamenModal();
                } else {
                    addToCart(product.id);
                }
            });

            productMenu.appendChild(button);
        });
    });
}

function getProductStockRequirements(productId) {
    switch (productId) {

        // Pork Dumplings
        case 1:
            return [{ id: "pork-dumplings", quantity: 3 }];
        case 2:
            return [{ id: "pork-dumplings", quantity: 6 }];
        case 3:
            return [{ id: "pork-dumplings", quantity: 10 }];

        // Separate toppings
        case 5:
            return [{ id: "lumpia", quantity: 3 }];
        case 6:
            return [{ id: "longganisa", quantity: 3 }];
        case 7:
            return [{ id: "fried-siomai", quantity: 3 }];

        // Steamed Siomai
        case 8:
            return [{ id: "pork-siomai", quantity: 3 }];
        case 9:
            return [{ id: "japanese-siomai", quantity: 3 }];

        // Basic Ramen
        case 10:
            return [{ id: "jin-ramen", quantity: 1 }];
        case 11:
            return [{ id: "shin-ramen", quantity: 1 }];

        // Ramen Add-ons
        case 17:
            return [{ id: "egg", quantity: 1 }];
        case 18:
            return [{ id: "cheese", quantity: 1 }];
        case 19:
            return [{ id: "ramen-dumplings", quantity: 1 }];
        case 20:
            return [{ id: "fish-tofu", quantity: 1 }];
        case 21:
            return [{ id: "crab-stick", quantity: 1 }];
        case 22:
            return [{ id: "seaweeds", quantity: 1 }];
        case 23:
            return [{ id: "kimchi", quantity: 1 }];

        // Drinks
        case 24:
            return [{ id: "coke-290ml", quantity: 1 }];
        case 25:
            return [{ id: "coke-1-liter", quantity: 1 }];
        case 26:
            return [{ id: "sprite-290ml", quantity: 1 }];
        case 27:
            return [{ id: "royal-290ml", quantity: 1 }];
        case 28:
            return [{ id: "calamansi-juice", quantity: 1 }];
        case 29:
            return [{ id: "yakult", quantity: 1 }];
        case 30:
            return [{ id: "c2", quantity: 1 }];
        case 31:
            return [{ id: "dutchmill", quantity: 1 }];

        default:
            return [];
    }
}

// ADD PRODUCT TO CART
function addToCart(productId) {

    const product = products.find(p => p.id === productId);

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            stockRequirements: getProductStockRequirements(product.id)
        });
    }

    displayCart();
}

// ==================================
// CHAOFAN CUSTOMIZATION
// ==================================

const chaofanBasePrice = 75;

const chaofanToppingPrices = {
    none: 0,
    dumplings: 45,
    lumpia: 30,
    longganisa: 45,
    porkbelly: 74,
    siomai: 35
};

let nextChaofanCartId = 1;

// Open customization popup
function openChaofanModal() {

    // Reset protein
    document.getElementById("chaofan-protein").value = "Pork";

    // Reset flavor
    document.getElementById("chaofan-flavor").value = "Plain";

    // Reset topping
    document.getElementById("chaofan-topping").value = "none";

    // Reset drink
    document.getElementById("chaofan-drink").value = "none";

    // Recalculate price
    updateChaofanPrice();

    // Show popup
    document.getElementById("chaofan-modal").style.display = "block";
}
// Open ramen customization popup
function openRamenModal() {

    // Reset ramen base
    document.getElementById("ramen-base").value = "jin-ramen";

    // Uncheck all add-ons
    document.querySelectorAll('input[name="ramen-addon"]').forEach(addon => {
        addon.checked = false;
    });

    // Update price
    updateRamenPrice();

    // Show popup
    document.getElementById("ramen-modal").style.display = "block";
}

// Ramen base price
const ramenBasePrice = 89;

// Add-on prices
const ramenAddonPrices = {
    egg: 20,
    cheese: 20,
    "ramen-dumplings": 30,
    "fish-tofu": 30,
    "crab-stick": 35,
    seaweeds: 25,
    kimchi: 25
};

// Calculate ramen price
function updateRamenPrice() {
    let total = ramenBasePrice;

    const selectedAddons = document.querySelectorAll(
        'input[name="ramen-addon"]:checked'
    );

    selectedAddons.forEach(addon => {
        total += ramenAddonPrices[addon.value] || 0;
    });

    document.getElementById("ramen-price").textContent =
        total.toFixed(2);
}
// Update price whenever a ramen add-on is selected or removed
document.querySelectorAll('input[name="ramen-addon"]').forEach(addon => {
    addon.addEventListener("change", updateRamenPrice);
});
// Close ramen customization popup
document.getElementById("cancel-ramen").addEventListener("click", () => {
    document.getElementById("ramen-modal").style.display = "none";
});

// Add customized ramen to cart
document.getElementById("add-ramen").addEventListener("click", () => {

    const base = document.getElementById("ramen-base").value;

    const baseName = base === "jin-ramen"
        ? "Jin Ramen (Mild)"
        : "Shin Ramen (Spicy)";

    let total = ramenBasePrice;
    let itemName = baseName;

    const stockRequirements = [
        { id: base, quantity: 1 }
    ];

    const selectedAddons = document.querySelectorAll(
        'input[name="ramen-addon"]:checked'
    );

    selectedAddons.forEach(addon => {
        const addonName = addon.parentElement.textContent
            .split("-")[0].trim();

        itemName += " + " + addonName;
        total += ramenAddonPrices[addon.value];

        stockRequirements.push({
            id: addon.value,
            quantity: 1
        });
    });

    cart.push({
        id: "ramen-" + Date.now(),
        name: itemName,
        price: total,
        quantity: 1,
        stockRequirements: stockRequirements
    });

    displayCart();

    document.getElementById("ramen-modal").style.display = "none";

    // Reset the customization options
    document.getElementById("ramen-base").value = "jin-ramen";

    document.querySelectorAll('input[name="ramen-addon"]').forEach(addon => {
        addon.checked = false;
    });

    updateRamenPrice();
});

// Calculate customized price
function updateChaofanPrice() {
    const topping = document.getElementById("chaofan-topping").value;
    const drink = document.getElementById("chaofan-drink").value;

    let total = chaofanBasePrice;

    total += chaofanToppingPrices[topping] || 0;

    if (drink !== "none") {
        total += 25;
    }

    document.getElementById("chaofan-price").textContent =
        "₱" + total.toFixed(2);
}

// Update price whenever a selection changes
document.getElementById("chaofan-protein").addEventListener("change", updateChaofanPrice);
document.getElementById("chaofan-flavor").addEventListener("change", updateChaofanPrice);
document.getElementById("chaofan-topping").addEventListener("change", updateChaofanPrice);
document.getElementById("chaofan-drink").addEventListener("change", updateChaofanPrice);

// Close popup
document.getElementById("cancel-chaofan").addEventListener("click", () => {
    document.getElementById("chaofan-modal").style.display = "none";
});

// Add customized Chaofan to cart
document.getElementById("add-chaofan").addEventListener("click", () => {

    const protein = document.getElementById("chaofan-protein").value;
    const flavor = document.getElementById("chaofan-flavor").value;
    const topping = document.getElementById("chaofan-topping").value;
    const drink = document.getElementById("chaofan-drink").value;

    const toppingNames = {
        none: "No Topping",
        dumplings: "Dumplings 3 pcs",
        lumpia: "Lumpia 3 pcs",
        longganisa: "Longganisa 3 pcs",
        porkbelly: "Pork Belly 1 pc",
        siomai: "Fried Siomai 3 pcs"
    };

    let total = chaofanBasePrice;

    total += chaofanToppingPrices[topping] || 0;

    if (drink !== "none") {
        total += 25;
    }

    const itemName =
        `Classic Chaofan (${protein}, ${flavor}, ${toppingNames[topping]}, ${drink === "none" ? "No Drink" : drink})`;

    const stockRequirements = [
    { id: "classic-chaofan", quantity: 1 }
    ];

    // Deduct topping stock when selected
    if (topping === "dumplings") {
        stockRequirements.push({ id: "pork-dumplings", quantity: 3 });
    }

    if (topping === "lumpia") {
        stockRequirements.push({ id: "lumpia", quantity: 3 });
    }

    if (topping === "longganisa") {
        stockRequirements.push({ id: "longganisa", quantity: 3 });
    }

    if (topping === "siomai") {
        stockRequirements.push({ id: "fried-siomai", quantity: 3 });
    }
    if (topping === "porkbelly") {
    stockRequirements.push({ id: "pork-belly", quantity: 1 });
    }
    // Deduct the selected Chaofan drink
    if (drink === "Coke 290ml") {
        stockRequirements.push({ id: "coke-290ml", quantity: 1 });
    }

    if (drink === "Sprite 290ml") {
        stockRequirements.push({ id: "sprite-290ml", quantity: 1 });
    }

    if (drink === "Royal 290ml") {
        stockRequirements.push({ id: "royal-290ml", quantity: 1 });
    }

    cart.push({
        id: "chaofan-" + nextChaofanCartId++,
        name: itemName,
        price: total,
        quantity: 1,
        stockRequirements: stockRequirements
    });

    displayCart();

    document.getElementById("chaofan-modal").style.display = "none";
});

// DISPLAY CART
function displayCart() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-message">No products added yet.</p>';

    }

    let total = 0;

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        itemElement.innerHTML = `
            <div class="cart-item-top">
                <span class="cart-item-name">${item.name}</span>
                <span>₱${itemTotal.toFixed(2)}</span>
            </div>

            <div class="cart-item-controls">

                <button class="quantity-button decrease">
                    -
                </button>

                <span>${item.quantity}</span>

                <button class="quantity-button increase">
                    +
                </button>

                <button class="remove-button">
                    Remove
                </button>

            </div>
        `;

        itemElement.querySelector(".decrease").addEventListener("click", () => {
            changeQuantity(item.id, -1);
        });

        itemElement.querySelector(".increase").addEventListener("click", () => {
            changeQuantity(item.id, 1);
        });

        itemElement.querySelector(".remove-button").addEventListener("click", () => {
            removeFromCart(item.id);
        });

        cartItems.appendChild(itemElement);

    });

    cartTotal.textContent = `₱${total.toFixed(2)}`;

    document.getElementById("checkout-total").textContent =
        `₱${total.toFixed(2)}`;

    updateChange();
}

// CHANGE QUANTITY
function changeQuantity(productId, amount) {

    const item = cart.find(item => item.id === productId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    displayCart();
}

// REMOVE PRODUCT
function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    displayCart();
}

// CLEAR CART
document.getElementById("clear-cart").addEventListener("click", () => {

    if (cart.length === 0) return;

    const confirmClear = confirm("Are you sure you want to clear this order?");

    if (confirmClear) {
        cart = [];

        document.getElementById("amount-paid").value = "";

        displayCart();
    }

});


// ==================================
// CHECKOUT AND PAYMENT
// ==================================

function updateChange() {

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const amountPaid = Number(
        document.getElementById("amount-paid").value
    ) || 0;

    const change = Math.max(0, amountPaid - total);

    document.getElementById("change-amount").textContent =
        "₱" + change.toFixed(2);
}


// Update change while typing payment
document.getElementById("amount-paid").addEventListener(
    "input",
    updateChange
);

// COMPLETE SALE
async function completeSale() {

    if (cart.length === 0) {
        alert("Your order is empty!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const amountPaid = Number(
        document.getElementById("amount-paid").value
    );

    if (!Number.isFinite(amountPaid) || amountPaid < total) {
        alert("The amount received is not enough!");
        return;
    }

    const change = amountPaid - total;
    
    const confirmSale = confirm(
        "Confirm this sale?\n\n" +
        "Total: ₱" + total.toFixed(2) +
        "\nAmount Received: ₱" + amountPaid.toFixed(2) +
        "\nChange: ₱" + change.toFixed(2)
    );

    if (!confirmSale) {
        return;
    }

    const sale = {
        date: new Date().toISOString(),

        items: cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        stockRequirements: item.stockRequirements || []
    })),

        total: total,
        amountPaid: amountPaid,
        change: change
    };

    const button = document.getElementById("complete-sale");

    button.disabled = true;

    try {

        const saleId = await saveSaleAndDeductInventory(sale);
        await loadSalesHistory();
        await displayInventory();

        alert(
            "Sale completed successfully!\n" +
            "Sale ID: " + saleId +
            "\nChange: ₱" + change.toFixed(2)
        );

        cart = [];

        const amountPaidInput = document.getElementById("amount-paid");
        amountPaidInput.value = "";

        displayCart();

        // Ready for the next customer
        amountPaidInput.focus();

    } catch (error) {

        console.error("Sale saving error:", error);

        alert(error.message || "Unable to save sale. Your current order has not been cleared.");

    } finally {

        button.disabled = false;

    }
}
// ==================================
// EXPORT SALES TO EXCEL
// ==================================

async function exportSalesToExcel() {

    try {

        // Check if Excel library is loaded
        if (typeof XLSX === "undefined") {
            alert("Excel library is not loaded.");
            return;
        }

        // Get saved sales from IndexedDB
        const sales = await getSales();

        if (sales.length === 0) {
            alert("There are no sales records to export yet.");
            return;
        }

        // SHEET 1: SALES SUMMARY
        const salesSummary = [
            ["Sale ID", "Date", "Total", "Amount Paid", "Change"]
        ];

        // SHEET 2: PRODUCT DETAILS
        const productDetails = [
            ["Sale ID", "Date", "Product", "Unit Price", "Quantity", "Subtotal"]
        ];

        sales.forEach(sale => {

            salesSummary.push([
                sale.id,
                new Date(sale.date).toLocaleString(),
                sale.total,
                sale.amountPaid,
                sale.change
            ]);

            sale.items.forEach(item => {

                const quantity = Number(item.quantity) || 0;
                const price = Number(item.price) || 0;
                const subtotal = price * quantity;

                productDetails.push([
                    sale.id,
                    new Date(sale.date).toLocaleString(),
                    item.name,
                    price,
                    quantity,
                    subtotal
                ]);

            });

        });

        // CREATE EXCEL WORKBOOK
        const workbook = XLSX.utils.book_new();

        const summarySheet = XLSX.utils.aoa_to_sheet(salesSummary);
        const detailsSheet = XLSX.utils.aoa_to_sheet(productDetails);

        XLSX.utils.book_append_sheet(
            workbook,
            summarySheet,
            "Sales Summary"
        );

        XLSX.utils.book_append_sheet(
            workbook,
            detailsSheet,
            "Product Details"
        );

        // CREATE FILE NAME
        const today = new Date();
        const dateName =
            today.getFullYear() + "-" +
            String(today.getMonth() + 1).padStart(2, "0") + "-" +
            String(today.getDate()).padStart(2, "0");

        // DOWNLOAD EXCEL FILE
        XLSX.writeFile(
            workbook,
            "DumplingPOS_Sales_" + dateName + ".xlsx"
        );

        alert("Sales successfully exported to Excel!");

    } catch (error) {

        console.error("Excel export error:", error);
        alert("Unable to export sales. Check the browser console.");

    }

}

// EXPORT BUTTON
document.getElementById("export-excel").addEventListener(
    "click",
    exportSalesToExcel
);


// COMPLETE SALE BUTTON
document.getElementById("complete-sale").addEventListener(
    "click",
    completeSale
);
// ==================================
// DAILY SALES REPORT
// ==================================

async function loadDailyReport() {

    const dateInput = document.getElementById("report-date");

    const dailyTotal = document.getElementById("daily-total");
    const dailyTransactions = document.getElementById("daily-transactions");
    const dailyItems = document.getElementById("daily-items");
    const bestSelling = document.getElementById("best-selling-products");

    try {

        const sales = await getSales();

        // Get selected date
        const selectedDate = dateInput.value;

        // Filter sales for selected date
        const dailySales = sales.filter(sale => {

            const saleDate = new Date(sale.date);

            const localDate =
                saleDate.getFullYear() + "-" +
                String(saleDate.getMonth() + 1).padStart(2, "0") + "-" +
                String(saleDate.getDate()).padStart(2, "0");

            return localDate === selectedDate;

        });

        // Calculate total sales
        const total = dailySales.reduce(
            (sum, sale) => sum + Number(sale.total || 0),
            0
        );

        // Calculate total items sold
        let itemCount = 0;

        // Track product sales
        const productSales = {};

        dailySales.forEach(sale => {

            sale.items.forEach(item => {

                const quantity = Number(item.quantity) || 0;

                itemCount += quantity;

                if (!productSales[item.name]) {
                    productSales[item.name] = 0;
                }

                productSales[item.name] += quantity;

            });

        });

        // Update summary
        dailyTotal.textContent = "₱" + total.toFixed(2);

        dailyTransactions.textContent = dailySales.length;

        dailyItems.textContent = itemCount;

        // Display best-selling products
        bestSelling.innerHTML = "";

        const sortedProducts = Object.entries(productSales)
            .sort((a, b) => b[1] - a[1]);

        if (sortedProducts.length === 0) {

            bestSelling.textContent = "No sales recorded for this date.";

            return;
        }

        sortedProducts.forEach(([name, quantity]) => {

            const row = document.createElement("div");

            row.className = "best-selling-item";

            const productName = document.createElement("span");
            productName.textContent = name;

            const productQuantity = document.createElement("strong");
            productQuantity.textContent = quantity + " sold";

            row.appendChild(productName);
            row.appendChild(productQuantity);

            bestSelling.appendChild(row);

        });

    } catch (error) {

        console.error("Daily report error:", error);

        bestSelling.textContent = "Unable to load daily report.";

    }

}


// Set today's date by default
function setReportDate() {

    const dateInput = document.getElementById("report-date");

    const today = new Date();

    const localDate =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    dateInput.value = localDate;

}


// Update report when date changes
document.getElementById("report-date").addEventListener(
    "change",
    loadDailyReport
);


// Initialize Daily Report
setReportDate();
loadDailyReport();


displayProducts();
displayCart();
loadSalesHistory();

// INVENTORY
loadInventoryProducts();
displayInventory();

console.log("DumplingPOS product menu is ready!");
