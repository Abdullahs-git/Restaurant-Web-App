import { db, ref, get } from "./firebaseConfig.js";

document.addEventListener("DOMContentLoaded", async () => {
    const submissionsTableBody = document.querySelector("#submissionsTable tbody");

    try {
        // Reference to the "contacts" node in Firebase
        const contactsRef = ref(db, "contacts");

        // Fetch all contact submissions
        const snapshot = await get(contactsRef);

        if (snapshot.exists()) {
            const contacts = snapshot.val();

            // Clear existing rows
            submissionsTableBody.innerHTML = "";

            // Loop through each contact submission and add it to the table
            Object.keys(contacts).forEach((key) => {
                const contact = contacts[key];
                const row = `
          <tr>
            <td>${contact.name}</td>
            <td>${contact.email}</td>
            <td>${contact.subject}</td>
            <td>${contact.message}</td>
            <td>${new Date(contact.timestamp).toLocaleString()}</td>
          </tr>
        `;
                submissionsTableBody.insertAdjacentHTML("beforeend", row);
            });
        } else {
            submissionsTableBody.innerHTML = "<tr><td colspan='5'>No submissions found.</td></tr>";
        }
    } catch (error) {
        console.error("Error fetching data: ", error);
        submissionsTableBody.innerHTML = "<tr><td colspan='5'>Error loading submissions.</td></tr>";
    }
});