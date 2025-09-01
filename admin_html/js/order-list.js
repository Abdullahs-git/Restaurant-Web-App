// Import Firebase instances and functions from firebaseConfig.js
import { db, ref, get, remove } from './firebaseConfig.js';

// Function to fetch and display orders
async function fetchOrders() {
    const ordersRef = ref(db, 'orders'); // Reference to the 'orders' node in the database
    const snapshot = await get(ordersRef);

    const tbody = document.getElementById('orders-table-body');
    tbody.innerHTML = ''; // Clear existing rows

    if (snapshot.exists()) {
        const orders = snapshot.val();

        // Loop through each order and add it to the table
        Object.keys(orders).forEach((key) => {
            const order = orders[key];
            const row = document.createElement('tr');

            // Add Order ID column
            const orderIdCell = document.createElement('td');
            orderIdCell.textContent = key; // Use the unique key as the Order ID
            row.appendChild(orderIdCell);

            // Add User Name column
            const userNameCell = document.createElement('td');
            userNameCell.textContent = order.customer_name || 'N/A';
            row.appendChild(userNameCell);

            // Add Food Name column
            const foodNameCell = document.createElement('td');
            foodNameCell.textContent = order.food_item || 'N/A';
            row.appendChild(foodNameCell);

            // Add Quantity column
            const quantityCell = document.createElement('td');
            quantityCell.textContent = order.quantity || 'N/A';
            row.appendChild(quantityCell);

            // Add Total Price column
            const totalPriceCell = document.createElement('td');
            totalPriceCell.textContent = `$${order.total_price || 'N/A'}`;
            row.appendChild(totalPriceCell);

            // Add Action column with a delete button
            const actionCell = document.createElement('td');
            const deleteButton = document.createElement('span');
            deleteButton.textContent = 'Delete';
            deleteButton.classList.add('btn', 'red');
            deleteButton.style.cursor = 'pointer';
            deleteButton.addEventListener('click', () => deleteOrder(key)); // Attach delete event
            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            // Append the row to the table body
            tbody.appendChild(row);
        });
    } else {
        console.log('No orders found.');
        const noDataRow = document.createElement('tr');
        const noDataCell = document.createElement('td');
        noDataCell.colSpan = 6;
        noDataCell.textContent = 'No orders available.';
        noDataCell.style.textAlign = 'center';
        noDataRow.appendChild(noDataCell);
        tbody.appendChild(noDataRow);
    }
}

// Function to delete an order
async function deleteOrder(key) {
    if (confirm('Are you sure you want to delete this order?')) {
        try {
            const orderRef = ref(db, `orders/${key}`);
            await remove(orderRef); // Remove the order from the database
            alert('Order deleted successfully!');
            fetchOrders(); // Refresh the table after deletion
        } catch (error) {
            console.error('Error deleting order:', error);
            alert('An error occurred while deleting the order.');
        }
    }
}

// Fetch orders when the page loads
document.addEventListener('DOMContentLoaded', fetchOrders);