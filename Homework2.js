const products = [
    {
        name: "Laptop",
        price: 2500,
        stock: 10
    },
    {
        name: "Mouse",
        price: 50,
        stock: 30
    },
    {
        name: "Keyboard",
        price: 120,
        stock: 20
    },
    {
        name: "Monitor",
        price: 600,
        stock: 8
    }
];



const table = document.createElement("table");
table.border = "1";

const thead = document.createElement("thead");
const trHead = document.createElement("tr");

const thName = document.createElement("th");
thName.textContent = "Name";

const thPrice = document.createElement("th");
thPrice.textContent = "Price";

const thStock = document.createElement("th");
thStock.textContent = "Stock";

trHead.appendChild(thName);
trHead.appendChild(thPrice);
trHead.appendChild(thStock);

thead.appendChild(trHead);
table.appendChild(thead);

const tbody = document.createElement("tbody");

products.forEach(product => {

    const tr = document.createElement("tr");

    const tdName = document.createElement("td");
    tdName.textContent = product.name;

    const tdPrice = document.createElement("td");
    tdPrice.textContent = product.price;

    const tdStock = document.createElement("td");
    tdStock.textContent = product.stock;

    tr.appendChild(tdName);
    tr.appendChild(tdPrice);
    tr.appendChild(tdStock);

    tbody.appendChild(tr);

});

table.appendChild(tbody);

container.appendChild(table);