// Import Firebase instances and functions from firebaseConfig.js
import { db, ref, push, set } from './firebaseConfig.js';

// Add event listener for form submission
document.getElementById('orderform').addEventListener('submit', async function (e) {
    e.preventDefault(); // Prevent default form submission behavior

    // Get form values
    const customerName = document.getElementById('customer_name').value.trim();
    const phoneNumber = document.getElementById('phone_number').value.trim();
    const foodItem = document.getElementById('food_item').value;
    const quantity = parseInt(document.getElementById('quantity').value.trim(), 10);
    const totalPrice = parseFloat(document.getElementById('total_price').value.trim());

    // Validate form fields
    if (!customerName || !phoneNumber || !foodItem || isNaN(quantity) || isNaN(totalPrice)) {
        alert('Please fill out all fields with valid data.');
        return;
    }

    try {
        // Reference to the 'orders' node in the database
        const ordersRef = ref(db, 'orders');
        const newOrderRef = push(ordersRef); // Generate a unique key for the new order

        // Save the order to the database
        await set(newOrderRef, {
            customer_name: customerName,
            phone_number: phoneNumber,
            food_item: foodItem,
            quantity: quantity,
            total_price: totalPrice,
            timestamp: Date.now() // Optional: Add a timestamp for when the order was added
        });

        // Success message
        alert('Order added successfully!');
        window.location.href = 'order-list.html'; // Redirect to the order list page
    } catch (error) {
        console.error('Error adding order:', error);

        // Display user-friendly error message
        let errorMessage = 'An error occurred. Please try again.';
        if (error.code === 'permission-denied') {
            errorMessage = 'You do not have permission to add orders.';
        } else if (error.message.includes('network')) {
            errorMessage = 'Network error. Please check your internet connection.';
        }

        alert(`Error: ${errorMessage}`);
    }
});