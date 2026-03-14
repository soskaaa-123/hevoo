// Global data (temporary, in-memory)
let orders = [];
let wallet = 0;

// Login function
function login(){
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if(user === "admin" && pass === "1234"){
    window.location = "dashboard.html";
  } else {
    alert("Wrong login");
  }
}

// Sidebar navigation
function showSection(section){
  document.getElementById("dashboard-section").style.display = 'none';
  document.getElementById("orders-section").style.display = 'none';
  document.getElementById("wallet-section").style.display = 'none';

  if(section === 'dashboard') document.getElementById("dashboard-section").style.display = 'block';
  if(section === 'orders') document.getElementById("orders-section").style.display = 'block';
  if(section === 'wallet') document.getElementById("wallet-section").style.display = 'block';
}

// Update dashboard stats
function updateStats(){
  document.getElementById("total-orders").innerText = orders.length;
  document.getElementById("balance").innerText = wallet;
  document.getElementById("wallet-balance").innerText = wallet;
}

// Create order
function createOrder(){
  const service = document.getElementById("service").value;
  const link = document.getElementById("link").value;
  const quantity = document.getElementById("quantity").value;

  if(!service || !link || !quantity) return alert("Fill all fields");

  orders.push({service, link, quantity, status:"Pending"});

  renderOrders();
  updateStats();
}

// Render orders list
function renderOrders(){
  const list = document.getElementById("orders");
  list.innerHTML = "";
  orders.forEach(o=>{
    const li = document.createElement("li");
    li.innerText = `${o.service} | ${o.quantity} | ${o.status}`;
    list.appendChild(li);
  });
}

// Wallet functions
function addBalance(){
  const amt = Number(document.getElementById("add-amount").value);
  if(amt <= 0) return alert("Enter a valid amount");
  wallet += amt;
  document.getElementById("add-amount").value = "";
  updateStats();
}

// Initialize dashboard
updateStats();
renderOrders();
