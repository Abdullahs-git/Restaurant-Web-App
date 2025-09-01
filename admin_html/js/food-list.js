import { db, ref, get, remove, update } from "./firebaseConfig.js";

function loadCategories() {
    const categorySelect = document.getElementById("categorySelect");
    categorySelect.innerHTML = "";

    get(ref(db, "categories"))
        .then(snapshot => {
            if (snapshot.exists()) {
                const categories = snapshot.val();
                Object.entries(categories).forEach(([key, category]) => {
                    const option = document.createElement("option");
                    option.value = key;
                    option.textContent = category.name;
                    categorySelect.appendChild(option);
                });
                loadFoodItems();
            }
        })
        .catch(error => alert("Error loading categories: " + error.message));
}

function loadFoodItems() {
    const foodList = document.getElementById("foodList");
    foodList.innerHTML = "";

    const categoryId = document.getElementById("categorySelect").value;
    if (!categoryId) return;

    get(ref(db, `foods/${categoryId}`))
        .then(snapshot => {
            if (snapshot.exists()) {
                const foods = snapshot.val();
                Object.entries(foods).forEach(([key, food]) => {
                    const foodCard = document.createElement("div");
                    foodCard.classList.add("food-item");
                    foodCard.innerHTML = `
                        <h4>${food.name}</h4>
                        <p>Rs. ${food.halfprice}</p>
                        <p>Rs. ${food.fullprice}</p>
                        <p>${food.description || "No Description"}</p>
                        <div class="food-buttons">
                            <button class="edit-btn" onclick="editFoodItem('${categoryId}', '${key}', '${food.name}', '${food.halfprice}', '${food.fullprice}', '${food.description || ""}')">Edit</button>
                            <button class="delete-btn" onclick="deleteFoodItem('${categoryId}', '${key}')">Delete</button>
                        </div>
                    `;
                    foodList.appendChild(foodCard);
                });
            } else {
                foodList.innerHTML = "<p>No food items found.</p>";
            }
        })
        .catch(error => alert("Error loading food items: " + error.message));
}

function deleteFoodItem(categoryId, foodId) {
    if (confirm("Are you sure you want to delete this food item?")) {
        remove(ref(db, `foods/${categoryId}/${foodId}`))
            .then(() => {
                alert("Food item deleted successfully!");
                loadFoodItems();
            })
            .catch(error => alert("Error deleting food item: " + error.message));
    }
}

function editFoodItem(categoryId, foodId, name, halfprice, fullprice,  description) {
    const newName = prompt("Enter new food name:", name);
    const newHalfprice = prompt("Enter new half price:", halfprice);
    const newFullprice = prompt("Enter new full price:", fullprice);
    const newDescription = prompt("Enter new description:", description);

    if (newName && newHalfprice && newFullprice) {
        update(ref(db, `foods/${categoryId}/${foodId}`), {
            name: newName,
            halfprice: parseFloat(newHalfprice),
            fullprice: parseFloat(newFullprice),
            description: newDescription || "No description"
        })
        .then(() => {
            alert("Food item updated successfully!");
            loadFoodItems();
        })
        .catch(error => alert("Error updating food item: " + error.message));
    } else {
        alert("Food name and price are required.");
    }
}

document.getElementById("categorySelect").addEventListener("change", loadFoodItems);
window.addEventListener("load", loadCategories);
window.deleteFoodItem = deleteFoodItem;
window.editFoodItem = editFoodItem;
