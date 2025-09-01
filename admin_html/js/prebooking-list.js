// js/prebooking-list.js
import { db, ref, get } from "./firebaseConfig.js";

const bookingTableBody = document.getElementById("bookingTableBody");

const loadBookings = async () => {
    try {
        const snapshot = await get(ref(db, "reservations"));
        if (snapshot.exists()) {
            const data = snapshot.val();
            Object.entries(data).forEach(([key, value]) => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
          <td>${value.customer_name}</td>
          <td>${value.phone_number}</td>
          <td>${value.reservation_date}</td>
          <td>${value.reservation_time}</td>
          <td>${value.guests_count}</td>
          <td>${value.special_request || "None"}</td>
        `;
                bookingTableBody.appendChild(tr);
            });
        } else {
            bookingTableBody.innerHTML = "<tr><td colspan='6'>No bookings found.</td></tr>";
        }
    } catch (error) {
        console.error("Error loading bookings:", error);
    }
};

loadBookings();
