
class BankAccount {
    constructor(owner, balance) {
        this.owner = owner;
        this.balance = balance;
        this.id = Date.now();

    }
    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
        } else {
            alert("bfgekg");
        }
    }

    withdraw(ammount) {
        if (ammount <= this.balance) {
            this.balance -= ammount
        }
        else {
            alert("inhfeugfewd");
        }

    }
}

class Bank {
    constructor() {
        this.accounts = [];
        this.load();
    }
    save() {
        localStorage.setItem("accounts", JSON.stringify(this.accounts));
    }

    load() {
        const data = localStorage.getItem("accounts");
        if (data) {
            const parsed = JSON.parse(data);
            this.accounts = parsed.map(obj => {
                let acc = new BankAccount(obj.owner, obj.balance);
                acc.id = obj.id; // preserve original ID
                return acc;
            });
        }
        this.showAcc();
    }
    addAcc(account) {
        this.accounts.push(account)
        this.save();
        this.showAcc();
    }
    findAcc(id) {
        return this.accounts.find(account => account.id == id);
    }
    showAcc() {
        const accountsList = document.querySelector("#accountsList");
        accountsList.innerText = "";
        this.accounts.forEach((acc) => {
            accountsList.innerHTML += `
            <div class="account">
            <strong> Owner Name : ${acc.owner} <br> Id : ${acc.id} <br>
            Balance : ${acc.balance}</strong>
            </div>
            `

        });

    }
}
const bank = new Bank();


const createForm = document.querySelector("#createForm");
createForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const ownerInputValue = document.querySelector("#ownerInput").value;
    const balanceInput = +(document.querySelector("#balanceInput").value);
    const account = new BankAccount(ownerInputValue, balanceInput);

    bank.addAcc(account);
    e.target.reset()

});

const depositForm = document.querySelector("#depositForm");
depositForm.addEventListener("submit", (ele) => {
    ele.preventDefault();
    const depositId = document.querySelector("#depositId").value;
    const depositAmount = +(document.querySelector("#depositAmount").value);
    const acc = bank.findAcc(depositId);
        acc.deposit(depositAmount);
        bank.save();
        bank.showAcc();
    ele.target.reset()
});

const withdrawForm = document.querySelector("#withdrawForm");
withdrawForm.addEventListener("submit", (el) => {
    el.preventDefault();
    const withdrawId = document.querySelector("#withdrawId").value;
    const withdrawAmount = +(document.querySelector("#withdrawAmount").value);
    const acc1 = bank.findAcc(withdrawId);
        acc1.withdraw(withdrawAmount);
        bank.save();
        bank.showAcc();
    el.target.reset()
});

const clearBtn = document.querySelector("#clearBtn");
clearBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to delete all accounts?")) {
        localStorage.clear();
        bank.accounts = [];
        bank.showAcc();
    }
});
