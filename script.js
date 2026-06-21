let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const addBtn = document.getElementById("addBtn");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const transactionList = document.getElementById("transactionList");

const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");
const emptyMessage = document.getElementById("emptyMessage");
const currentDate = document.getElementById("currentDate");

const clearAllBtn = document.getElementById("clearAllBtn");
const exportBtn = document.getElementById("exportBtn");

setInterval(() => {
    currentDate.innerText =
    new Date().toLocaleString();
}, 1000);

addBtn.addEventListener("click", addTransaction);

searchInput.addEventListener("input", updateUI);
filterType.addEventListener("change", updateUI);

clearAllBtn.addEventListener(
    "click",
    clearAllTransactions
);

exportBtn.addEventListener(
    "click",
    exportCSV
);

function addTransaction(){

    if(
        description.value.trim() === "" ||
        amount.value === ""
    ){
        alert("Please fill all fields");
        return;
    }

    const transaction = {

        id: Date.now(),

        description:
        description.value,

        amount:
        Number(amount.value),

        type:
        type.value,

        category:
        category.value,

        date:
        new Date().toLocaleString()

    };

    transactions.push(transaction);

    saveData();

    description.value = "";
    amount.value = "";

    updateUI();
}

function updateUI(){

    transactionList.innerHTML = "";

    let totalIncome = 0;
    let totalExpense = 0;

    const searchValue =
    searchInput.value.toLowerCase();

    const filterValue =
    filterType.value;

    let visibleTransactions = 0;

    transactions.forEach(transaction => {

        if(
            !transaction.description
            .toLowerCase()
            .includes(searchValue)
        ){
            return;
        }

        if(
            filterValue !== "all" &&
            transaction.type !== filterValue
        ){
            return;
        }

        visibleTransactions++;

        const li =
        document.createElement("li");

        li.innerHTML = `

        <div>

            <strong>
            ${transaction.description}
            </strong>

            <br>

            📂 ${transaction.category}

            <br>

            ${transaction.type === "income"
            ? "🟢 Income"
            : "🔴 Expense"}

            <br>

            <small>
            🕒 ${transaction.date}
            </small>

        </div>

        <div>

            ₹${transaction.amount}

            <br><br>

            <button
            onclick="deleteTransaction(${transaction.id})">
            Delete
            </button>

        </div>

        `;

        transactionList.appendChild(li);

    });

    if(visibleTransactions === 0){

        emptyMessage.style.display = "block";

    }
    else{

        emptyMessage.style.display = "none";

    }

    transactions.forEach(transaction => {

        if(transaction.type === "income"){

            totalIncome +=
            transaction.amount;

        }
        else{

            totalExpense +=
            transaction.amount;

        }

    });

    income.textContent =
    `₹${totalIncome}`;

    expense.textContent =
    `₹${totalExpense}`;

    balance.textContent =
    `₹${totalIncome - totalExpense}`;
}

function deleteTransaction(id){

    transactions =
    transactions.filter(
        transaction =>
        transaction.id !== id
    );

    saveData();

    updateUI();
}

function clearAllTransactions(){

    if(confirm(
        "Delete all transactions?"
    )){

        transactions = [];

        localStorage.removeItem(
            "transactions"
        );

        updateUI();
    }
}

function exportCSV(){

    let csv =
    "Description,Amount,Type,Category,Date\n";

    transactions.forEach(transaction => {

        csv +=
`${transaction.description},${transaction.amount},${transaction.type},${transaction.category},${transaction.date}\n`;

    });

    const blob =
    new Blob(
        [csv],
        {
            type:"text/csv"
        }
    );

    const url =
    URL.createObjectURL(blob);

    const a =
    document.createElement("a");

    a.href = url;

    a.download =
    "transactions.csv";

    document.body.appendChild(a);

    a.click();

    document.body.removeChild(a);

    URL.revokeObjectURL(url);
}

function saveData(){

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}

updateUI();