import { db, ref, push, set } from "./firebaseConfig.js";

function addCategory() {
    const categoryName = document.getElementById("categoryName").value;
    const categoryDescription = document.getElementById("categoryDescription").value;

    if (!categoryName) return alert("Please enter a category name");

    const categoryRef = ref(db, "categories");
    const newCategoryRef = push(categoryRef);

    set(newCategoryRef, { name: categoryName, description: categoryDescription })
        .then(() => {
            alert("Category added successfully");
            document.getElementById("categoryName").value = "";
            document.getElementById("categoryDescription").value = "";
        })
        .catch(error => alert("Error: " + error.message));
}

document.getElementById("categoryForm").addEventListener("submit", function (event) {
    event.preventDefault();
    addCategory();
});
