let expenses = [];

function addExpense(){

const description = document.getElementById("description").value;
const amount = document.getElementById("amount").value;
const category = document.getElementById("category").value;

const expense = {
description,
amount: Number(amount),
category
};

expenses.push(expense);

displayExpenses();

saveToLocalStorage();

}

function displayExpenses(){

const list = document.getElementById("expenseList");

list.innerHTML = "";

expenses.forEach((expense,index)=>{

const li = document.createElement("li");

li.innerHTML = `
${expense.description} - $${expense.amount} (${expense.category})
<button onclick="deleteExpense(${index})">Delete</button>
`;

list.appendChild(li);

});

calculateTotal();

}

function deleteExpense(index){

expenses.splice(index,1);

displayExpenses();

saveToLocalStorage();

}

function calculateTotal(){

const total = expenses.reduce((sum,expense)=> sum + expense.amount,0);

document.getElementById("total").textContent = total;

}

function saveToLocalStorage(){

localStorage.setItem("expenses", JSON.stringify(expenses));

}

function loadExpenses(){

const data = localStorage.getItem("expenses");

if(data){

expenses = JSON.parse(data);

displayExpenses();

}

}

loadExpenses();