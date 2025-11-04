// Linked List Node class
class Node {
  constructor(accountNumber, name, balance) {
    this.accountNumber = accountNumber;
    this.name = name;
    this.balance = Number(balance);
    this.next = null;
  }
}

// Linked List Banking logic
class LinkedListBank {
  constructor() {
    this.head = null;
  }

  add(accountNumber, name, balance) {
    const node = new Node(accountNumber, name, balance);
    if (!this.head) {
      this.head = node;
      return true;
    }

    let cur = this.head;
    while (cur.next) {
      if (cur.accountNumber === accountNumber) return false; // duplicate
      cur = cur.next;
    }
    if (cur.accountNumber === accountNumber) return false;
    cur.next = node;
    return true;
  }

  delete(accountNumber) {
    if (!this.head) return false;
    if (this.head.accountNumber === accountNumber) {
      this.head = this.head.next;
      return true;
    }
    let prev = this.head;
    let cur = this.head.next;
    while (cur) {
      if (cur.accountNumber === accountNumber) {
        prev.next = cur.next;
        return true;
      }
      prev = cur;
      cur = cur.next;
    }
    return false;
  }

  findAll() {
    const arr = [];
    let cur = this.head;
    while (cur) {
      arr.push({ accountNumber: cur.accountNumber, name: cur.name, balance: cur.balance });
      cur = cur.next;
    }
    return arr;
  }

  deposit(accountNumber, amount) {
    let cur = this.head;
    while (cur) {
      if (cur.accountNumber === accountNumber) {
        cur.balance += Number(amount);
        return true;
      }
      cur = cur.next;
    }
    return false;
  }

  withdraw(accountNumber, amount) {
    let cur = this.head;
    while (cur) {
      if (cur.accountNumber === accountNumber) {
        if (cur.balance >= amount) {
          cur.balance -= Number(amount);
          return true;
        } else return "insufficient";
      }
      cur = cur.next;
    }
    return false;
  }
}

const bank = new LinkedListBank();

// UI controls
const tableBody = document.getElementById("tableBody");

function render() {
  const rows = bank.findAll();
  tableBody.innerHTML = rows
    .map(
      (r) => `
    <tr>
      <td>${r.accountNumber}</td>
      <td>${r.name}</td>
      <td>₹${r.balance.toFixed(2)}</td>
      <td>
        <button class="action" data-act="deposit" data-acc="${r.accountNumber}">Deposit</button>
        <button class="action" data-act="withdraw" data-acc="${r.accountNumber}">Withdraw</button>
      </td>
    </tr>`
    )
    .join("");
}

// Add account
document.getElementById("addBtn").addEventListener("click", () => {
  const name = document.getElementById("accName").value.trim();
  const acc = document.getElementById("accNumber").value.trim();
  const bal = document.getElementById("accBalance").value;
  if (!name || !acc || bal === "") return alert("Fill all fields");
  const ok = bank.add(acc, name, Number(bal));
  if (!ok) return alert("Account number already exists");
  render();
  document.getElementById("accName").value = "";
  document.getElementById("accNumber").value = "";
  document.getElementById("accBalance").value = "";
});

// Delete account
document.getElementById("delBtn").addEventListener("click", () => {
  const acc = document.getElementById("delNumber").value.trim();
  if (!acc) return;
  const ok = bank.delete(acc);
  alert(ok ? "Deleted" : "Account not found");
  render();
  document.getElementById("delNumber").value = "";
});

// Show all
document.getElementById("traverseBtn").addEventListener("click", () => {
  render();
  alert("Traversed and updated table.");
});

// Deposit / Withdraw buttons
tableBody.addEventListener("click", (e) => {
  const btn = e.target.closest(".action");
  if (!btn) return;
  const acc = btn.dataset.acc;
  const act = btn.dataset.act;

  if (act === "deposit") {
    const amt = prompt("Enter deposit amount:");
    if (!amt) return;
    bank.deposit(acc, Number(amt));
    render();
  } else if (act === "withdraw") {
    const amt = prompt("Enter withdrawal amount:");
    if (!amt) return;
    const res = bank.withdraw(acc, Number(amt));
    if (res === "insufficient") alert("Insufficient balance");
    else if (!res) alert("Account not found");
    render();
  }
});

// Initial data
bank.add("1001", "Alice", 5000);
bank.add("1002", "Bob", 2500);
render();
