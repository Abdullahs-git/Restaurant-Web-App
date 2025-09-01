import { db, ref, push, set, get } from "./firebaseConfig.js";

// Load categories from Firebase
async function loadCategories() {
    const categorySelect = document.getElementById("categorySelect");

    try {
        const snapshot = await get(ref(db, "categories"));
        if (snapshot.exists()) {
            categorySelect.innerHTML = '<option value="" disabled selected>Select Category</option>'; // Reset options
            const categories = snapshot.val();

            Object.entries(categories).forEach(([key, category]) => {
                const option = document.createElement("option");
                option.value = key;
                option.textContent = category.name;
                categorySelect.appendChild(option);
            });
        }
    } catch (error) {
        alert("Error loading categories: " + error.message);
    }
}

// Add a new food item to Firebase
async function addFoodItem(event) {
    event.preventDefault(); // Prevent form submission

    const categorySelect = document.getElementById("categorySelect");
    const foodName = document.getElementById("foodName").value.trim();
    const halfPrice = document.getElementById("halfPrice").value.trim();
    const fullPrice = document.getElementById("fullPrice").value.trim();
    const foodDescription = document.getElementById("foodDescription").value.trim();

    // Validation
    if (!foodName || !fullPrice) {
        alert("Please enter food name and price.");
        return;
    }

    if (isNaN(fullPrice) || fullPrice <= 0) {
        alert("Please enter a valid price.");
        return;
    }

    const categoryId = categorySelect.value;
    if (!categoryId) {
        alert("Please select a category.");
        return;
    }

    // Reference to Firebase
    const foodRef = ref(db, `foods/${categoryId}`);
    const newFoodRef = push(foodRef);

    // Get the unique ID for the food item
    const foodId = newFoodRef.key;

    try {
        await set(newFoodRef, { 
            id: foodId, // Store the unique ID
            name: foodName, 
            halfprice: parseFloat(halfPrice),
            fullprice: parseFloat(fullPrice), 
            description: foodDescription || "No description"
        });

        alert("Food item added successfully!");

        // Reset form fields
        document.getElementById("foodForm").reset();
    } catch (error) {
        alert("Error adding food item: " + error.message);
    }
}

// Event Listeners
window.addEventListener("load", loadCategories);
document.getElementById("foodForm").addEventListener("submit", addFoodItem);
