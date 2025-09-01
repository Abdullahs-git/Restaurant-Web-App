import { db, ref, get, remove, update } from "./firebaseConfig.js";

function loadCategories() {
    const categoryList = document.getElementById("categoryList");
    categoryList.innerHTML = "";

    get(ref(db, "categories"))
        .then(snapshot => {
            if (snapshot.exists()) {
                const categories = snapshot.val();
                Object.entries(categories).forEach(([key, category]) => {
                    const categoryCard = document.createElement("div");
                    categoryCard.classList.add("category-item");

                    categoryCard.innerHTML = `
                        <h4>${category.name}</h4>
                        <p>${category.description || "No Description"}</p>
                        <div class="category-buttons">
                            <button class="edit-btn" onclick="editCategory('${key}', '${category.name}', '${category.description || ""}')">Edit</button>
                            <button class="delete-btn" onclick="deleteCategory('${key}')">Delete</button>
                        </div>
                    `;
                    categoryList.appendChild(categoryCard);
                });
            } else {
                categoryList.innerHTML = "<p>No categories found.</p>";
            }
        })
        .catch(error => alert("Error loading categories: " + error.message));
}

function deleteCategory(categoryId) {
    if (confirm("Are you sure you want to delete this category?")) {
        remove(ref(db, `categories/${categoryId}`))
            .then(() => {
                alert("Category deleted successfully!");
                loadCategories();
            })
            .catch(error => alert("Error deleting category: " + error.message));
    }
}

function editCategory(categoryId, categoryName, categoryDescription) {
    const newName = prompt("Enter new category name:", categoryName);
    const newDescription = prompt("Enter new category description:", categoryDescription);

    if (newName) {
        update(ref(db, `categories/${categoryId}`), { 
            name: newName, 
            description: newDescription || "No description"
        })
        .then(() => {
            alert("Category updated successfully!");
            loadCategories();
        })
        .catch(error => alert("Error updating category: " + error.message));
    } else {
        alert("Category name is required.");
    }
}

document.addEventListener("DOMContentLoaded", loadCategories);
window.deleteCategory = deleteCategory;
window.editCategory = editCategory;
