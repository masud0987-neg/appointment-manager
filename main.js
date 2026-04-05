const db = firebase.firestore();  // ήδη γνωρίζει το Firebase app από το HTML

const customerForm = document.getElementById("customerForm");
const customerList = document.getElementById("customerList");

// Add Customer
customerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;

    if (name && phone) {
        db.collection("customers").add({ name, phone })
            .then(() => {
                customerForm.reset();
                loadCustomers();
            });
    }
});

// Load Customers
function loadCustomers() {
    customerList.innerHTML = "";
    db.collection("customers").get().then(snapshot => {
        snapshot.forEach(doc => {
            const data = doc.data();
            const li = document.createElement("li");
            li.textContent = `${data.name} - ${data.phone}`;
            customerList.appendChild(li);
        });
    });
}

// Initial load
loadCustomers();