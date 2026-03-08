function openModal(name, price) {
    document.getElementById("productModal").style.display = "block";

    document.getElementById("modalTitle").innerText = name;
    document.getElementById("modalPrice").innerText = "Price: Ksh " + price;

    let message = "Hello, I would like to order the " + name + " costing Ksh " + price;

    let whatsappLink = "https://wa.me/254703872435?text=" + encodeURIComponent(message);

    document.getElementById("orderBtn").onclick = function() {
        window.open(whatsappLink, "_blank");
    };
}

function closeModal() {
    document.getElementById("productModal").style.display = "none";
}