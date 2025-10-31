const apiUrl = "http://localhost:5500/api/contacts";

async function fetchContacts() {
    const res = await fetch(apiUrl);
    const data = await res.json();
    const tbody = document.querySelector("#contactTable tbody");
    tbody.innerHTML = "";

    data.forEach((c) => {
        const row = document.createElement("tr");
        row.innerHTML = `
      <td><input value="${c.name}" onchange="updateContact('${c._id}', this.value, 'name')"></td>
      <td><input value="${c.email}" onchange="updateContact('${c._id}', this.value, 'email')"></td>
      <td><input value="${c.phone}" onchange="updateContact('${c._id}', this.value, 'phone')"></td>
      <td>
        <button onclick="deleteContact('${c._id}')">🗑️</button>
      </td>
    `;
        tbody.appendChild(row);
    });
}

async function addContact() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    // Basic empty field check
    if (!name || !email || !phone) {
        alert("Please fill all fields");
        return;
    }

    // ✅ Phone number validation
    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit mobile number");
        return;
    }

    try {
        await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, phone }),
        });

        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("phone").value = "";

        fetchContacts();
    } catch (error) {
        console.error("Error adding contact:", error);
        alert("Failed to add contact");
    }
}

async function updateContact(id, newValue, field) {
    const contactRes = await fetch(`${apiUrl}`);
    const contacts = await contactRes.json();
    const contact = contacts.find((c) => c._id === id);
    contact[field] = newValue;

    await fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
    });
}

async function deleteContact(id) {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    fetchContacts();
}

fetchContacts();
