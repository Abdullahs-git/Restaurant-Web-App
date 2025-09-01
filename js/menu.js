import { db, ref, get } from "./firebaseConfig.js";

document.addEventListener("DOMContentLoaded", loadMenu);

async function loadMenu() {
    const navContainer = document.getElementById("categoryNav");
    const contentContainer = document.getElementById("categoryContent");

    if (!navContainer || !contentContainer) {
        console.error("Required containers not found.");
        return;
    }

    navContainer.innerHTML = "";
    contentContainer.innerHTML = "";

    try {
        const catSnapshot = await get(ref(db, "categories"));
        if (catSnapshot.exists()) {
            const categories = catSnapshot.val();
            let isFirst = true;

            for (const [catKey, category] of Object.entries(categories)) {
                const icon = category.icon || "🍽️";
                const title = category.title || category.name;
                const catDescription = category.description || "Delicious meals available!"; // Category description

                // Create nav item (Removed smallText)
                const li = document.createElement("li");
                li.className = "nav-item";
                const a = document.createElement("a");
                a.className = "d-flex align-items-center text-start mx-3 pb-3" + (isFirst ? " active" : "");
                a.setAttribute("data-bs-toggle", "pill");
                a.href = "#tab-" + catKey;
                a.innerHTML = `<span style="font-size: 24px;">${icon}</span>
                               <div class="ps-3">
                                   <h6 class="mt-n1 mb-0">${title}</h6>
                                   <p class="text-muted small">${catDescription}</p> <!-- Category description added -->
                               </div>`;
                li.appendChild(a);
                navContainer.appendChild(li);

                // Create content pane
                const tabDiv = document.createElement("div");
                tabDiv.className = "tab-pane fade show p-0" + (isFirst ? " active" : "");
                tabDiv.id = "tab-" + catKey;
                const rowDiv = document.createElement("div");
                rowDiv.className = "row g-4";

                // Fetch food items
                const foodSnapshot = await get(ref(db, `foods/${catKey}`));
                if (foodSnapshot.exists()) {
                    const foods = foodSnapshot.val();
                    for (const food of Object.values(foods)) {
                        const foodDescription = food.description || "A tasty treat for you!"; // Food description

                        const foodHTML = `<div class="col-lg-6">
                                            <div class="w-100 d-flex flex-column text-start">
                                                <h5 class="d-flex justify-content-between border-bottom pb-2">
                                                    <span>${food.name}</span>
                                                    <span class="text-primary">(Half) Rs${food.fullprice}</span>
                                                    <span class="text-primary">(Full) Rs${food.halfprice}</span>
                                                </h5>
                                                <small class="fst-italic">${foodDescription}</small> <!-- Food description -->
                                            </div>
                                          </div>`;
                        rowDiv.innerHTML += foodHTML;
                    }
                }
                tabDiv.appendChild(rowDiv);
                contentContainer.appendChild(tabDiv);

                isFirst = false;
            }
        }
    } catch (error) {
        console.error("Error loading menu:", error);
    }
}
