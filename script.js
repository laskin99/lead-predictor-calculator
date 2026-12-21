const revenue = document.getElementById("revenue");
const orderValue = document.getElementById("order-value");
const leadRate = document.getElementById("lead-rate");
const prospectRate = document.getElementById("prospect-rate");
const startDate = document.getElementById("start-date");
const endDate = document.getElementById("end-date");
const chart = document.getElementById("chart");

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

        chart.textContent = "Please enter valid values.";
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

    drawChart(prospects, leads, customers);
}

function updateCard(name, amount, percentage) {
    document.getElementById(name + "-result").textContent = amount;

    document.getElementById(name + "-percentage").textContent =
        Math.round(percentage) + "%";

    document.getElementById(name + "-progress").value = percentage;
}

function drawChart(prospects, leads, customers) {
    const start = new Date(startDate.value);
    const end = new Date(endDate.value);

    chart.innerHTML = "";

    if (!startDate.value || !endDate.value || end < start) {
        chart.textContent = "Please select valid campaign dates.";
        return;
    }

    const days = (end - start) / (1000 * 60 * 60 * 24);
    const months = Math.max(1, Math.ceil(days / 30));

    if (months > 60) {
        chart.textContent = "Please select a campaign of up to 60 months.";
        return;
    }

    const maxValue = Math.max(5, Math.ceil(prospects / 5) * 5);

    for (let month = 1; month <= months; month++) {
        const p = Math.ceil(prospects * month / months);
        const l = Math.ceil(leads * month / months);
        const c = Math.ceil(customers * month / months);

        chart.innerHTML += `
            <div class="chart-row"
                title="Month ${month} | Prospects: ${p} | Leads: ${l} | Customers: ${c}">

                <span class="month-label">Month ${month}</span>

                <div class="chart-track">
                    <div class="chart-bar prospects-bar"
                        style="width: ${p / maxValue * 100}%"></div>

                    <div class="chart-bar leads-bar"
                        style="width: ${l / maxValue * 100}%"></div>

                    <div class="chart-bar customers-bar"
                        style="width: ${c / maxValue * 100}%"></div>
                </div>

            </div>
        `;
    }

    let axis = '<div class="chart-axis">';

    for (let i = 0; i <= 5; i++) {
        axis += `<span>${Math.round(maxValue * i / 5)}</span>`;
    }

    chart.innerHTML += axis + "</div>";

    chart.innerHTML += `
        <div class="chart-legend">
            <span><i class="prospects-bar"></i> Prospects</span>
            <span><i class="leads-bar"></i> Leads</span>
            <span><i class="customers-bar"></i> Customers</span>
        </div>
    `;
}

revenue.addEventListener("input", calculate);
orderValue.addEventListener("input", calculate);
leadRate.addEventListener("input", calculate);
prospectRate.addEventListener("input", calculate);
startDate.addEventListener("change", calculate);
endDate.addEventListener("change", calculate);

calculate();