const revenue = document.getElementById("revenue");
const orderValue = document.getElementById("order-value");
const leadRate = document.getElementById("lead-rate");
const prospectRate = document.getElementById("prospect-rate");

function calculate() {
    const total = Number(revenue.value);
    const average = Number(orderValue.value);
    const leadPercent = Number(leadRate.value);
    const prospectPercent = Number(prospectRate.value);

    document.getElementById("lead-rate-value").textContent =
        leadPercent.toFixed(2) + "%";

    document.getElementById("prospect-rate-value").textContent =
        prospectPercent.toFixed(2) + "%";

    if (revenue.value === "" || total < 0 ||
        orderValue.value === "" || average <= 0) {

        updateCard("customers", "—", 0);
        updateCard("leads", "—", 0);
        updateCard("prospects", "—", 0);

        return;
    }

    const customers = Math.ceil(total / average);
    const leads = Math.ceil(customers * 100 / leadPercent);
    const prospects = Math.ceil(leads * 100 / prospectPercent);

    const leadsPercentage = prospects > 0
        ? leads / prospects * 100 : 0;

    const customersPercentage = prospects > 0
        ? customers / prospects * 100 : 0;

    updateCard("prospects", prospects, prospects > 0 ? 100 : 0);
    updateCard("leads", leads, leadsPercentage);
    updateCard("customers", customers, customersPercentage);
}

function updateCard(name, amount, percentage) {
    document.getElementById(name + "-result").textContent = amount;

    document.getElementById(name + "-percentage").textContent =
        Math.round(percentage) + "%";

    document.getElementById(name + "-progress").value = percentage;
}

revenue.addEventListener("input", calculate);
orderValue.addEventListener("input", calculate);
leadRate.addEventListener("input", calculate);
prospectRate.addEventListener("input", calculate);

calculate();