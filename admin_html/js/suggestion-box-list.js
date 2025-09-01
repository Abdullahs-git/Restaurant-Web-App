// js/suggestion-box-list.js
import { db } from "./firebaseConfig.js";
import { ref, get } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-database.js";

const suggestionTableBody = document.getElementById("suggestionTableBody");

async function loadSuggestions() {
  try {
    const snapshot = await get(ref(db, "suggestions"));

    if (snapshot.exists()) {
      const data = snapshot.val();
      Object.entries(data).forEach(([_, value]) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${value.name || "Anonymous"}</td>
          <td>${value.phone || "-"}</td>
          <td>${value.message}</td>
          <td>${new Date(value.timestamp).toLocaleString()}</td>
        `;
        suggestionTableBody.appendChild(tr);
      });
    } else {
      suggestionTableBody.innerHTML = "<tr><td colspan='4'>No suggestions found.</td></tr>";
    }
  } catch (error) {
    console.error("Error fetching suggestions:", error);
    suggestionTableBody.innerHTML = "<tr><td colspan='4'>Error loading suggestions.</td></tr>";
  }
}

loadSuggestions();
