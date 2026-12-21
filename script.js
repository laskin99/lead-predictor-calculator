
const revenue = document.getElementById("revenue");
const orderValue = document.getElementById("order-value");
const leadRate = document.getElementById("lead-rate");
const prospectRate = document.getElementById("prospect-rate");
const startDate = document.getElementById("start-date");
const endDate = document.getElementById("end-date");
const chart = document.getElementById("chart");
const language = document.getElementById("language");
const currency = document.getElementById("currency");

const translations = {
    en: {
        language: "Language",
        currency: "Currency",
        start: "Campaign Start",
        end: "Campaign End",
        revenue: "Total Revenue",
        order: "Avg. Order Value",
        forecast: "Campaign Forecast",
        prospects: "Prospects",
        leads: "Leads",
        customers: "Customers",
        leadRate: "Lead Response Rate",
        prospectRate: "Prospect Response Rate",
        month: "Month",
        invalid: "Please enter valid values.",
        dateError: "Please select valid campaign dates.",
        limit: "Please select a campaign of up to 60 months.",
        usd: "US Dollar ($)",
        eur: "Euro (€)",
        gbp: "British Pound (£)"
    },
    bg: {
        language: "Език",
        currency: "Валута",
        start: "Начало на кампанията",
        end: "Край на кампанията",
        revenue: "Общ оборот",
        order: "Средна стойност на поръчката",
        forecast: "Прогноза на кампанията",
        prospects: "Контакти",
        leads: "Потенциални клиенти",
        customers: "Клиенти",
        leadRate: "Процент на отговорите от потенциални клиенти",
        prospectRate: "Процент на отговорите от контакти",
        month: "Месец",
        invalid: "Моля, въведете валидни стойности.",
        dateError: "Моля, изберете валидни дати.",
        limit: "Изберете кампания до 60 месеца.",
        usd: "Щатски долар ($)",
        eur: "Евро (€)",
        gbp: "Британска лира (£)"
    }
};

function getText() {
    return translations[language.value];
}

function setLabel(id, text) {
    document.querySelector(`label[for="${id}"]`).textContent = text;
}

function updateLanguage() {
    const t = getText();

    document.documentElement.lang = language.value;

    setLabel("language", t.language);
    setLabel("currency", t.currency);
    setLabel("start-date", t.start);
    setLabel("end-date", t.end);
    setLabel("lead-rate", t.leadRate);
    setLabel("prospect-rate", t.prospectRate);

    document.querySelector(".chart-container h2").textContent = t.forecast;
    document.querySelector(".prospects h2").textContent = t.prospects;
    document.querySelector(".leads h2").textContent = t.leads;
    document.querySelector(".customers h2").textContent = t.customers;

    currency.options[0].textContent = t.usd;
    currency.options[1].textContent = t.eur;
    currency.options[2].textContent = t.gbp;

    updateCurrency();
    calculate();
}

function updateCurrency() {
    const symbols = {
        USD: "$",
        EUR: "€",
        GBP: "£"
    };

    const symbol = symbols[currency.value];
    const t = getText();

    setLabel("revenue", t.revenue + " (" + symbol + ")");
    setLabel("order-value", t.order + " (" + symbol + ")");
}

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

        chart.textContent = getText().invalid;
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
    const t = getText();

    chart.innerHTML = "";

    if (!startDate.value || !endDate.value || end < start) {
        chart.textContent = t.dateError;
        return;
    }

    const days = (end - start) / (1000 * 60 * 60 * 24);
    const months = Math.max(1, Math.ceil(days / 30));

    if (months > 60) {
        chart.textContent = t.limit;
        return;
    }

    const maxValue = Math.max(5, Math.ceil(prospects / 5) * 5);

    for (let month = 1; month <= months; month++) {
        const p = Math.ceil(prospects * month / months);
        const l = Math.ceil(leads * month / months);
        const c = Math.ceil(customers * month / months);

        chart.innerHTML += `
            <div class="chart-row"
                title="${t.month} ${month} | ${t.prospects}: ${p} | ${t.leads}: ${l} | ${t.customers}: ${c}">

                <span class="month-label">${t.month} ${month}</span>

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
            <span><i class="prospects-bar"></i> ${t.prospects}</span>
            <span><i class="leads-bar"></i> ${t.leads}</span>
            <span><i class="customers-bar"></i> ${t.customers}</span>
        </div>
    `;
}

revenue.addEventListener("input", calculate);
orderValue.addEventListener("input", calculate);
leadRate.addEventListener("input", calculate);
prospectRate.addEventListener("input", calculate);
startDate.addEventListener("change", calculate);
endDate.addEventListener("change", calculate);
language.addEventListener("change", updateLanguage);
currency.addEventListener("change", updateCurrency);

updateLanguage();