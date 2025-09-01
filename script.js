
const radioButton = document.getElementById('n');
const button = document.getElementById('myButton');

radioButton.addEventListener('change', () => {
    if (radioButton.checked) {
        button.disabled = false;
        button.classList.add('enabled');
    } else {
        button.disabled = true;
        button.classList.remove('enabled');
    }
});
var swiper = new Swiper(".mySwiper", {
    scrollbar: {
        el: ".swiper-scrollbar",
        hide: true,
    },
});



const hamburger = document.querySelector('#hamburger');
const openIcon = document.querySelector('#menu-open');
const closeIcon = document.querySelector('#menu-close');
let flag = false;

function toggle() {
hamburger.style.right = flag ? '-100%' : '0';
flag = !flag;


openIcon.style.display = flag ? 'none' : 'block';
closeIcon.style.display = flag ? 'block' : 'none';
}

var swiper = new Swiper(".mySwiper", {
    scrollbar: {
      el: ".swiper-scrollbar",
      hide: true,
    },
  });
  function calc() {
    let amount = +a2.value, term = +b2.value, rate = +c2.value / 100 / 12;
    let monthly = rate ? (amount * rate) / (1 - (1 + rate) ** -term) : amount / term;
    
    a1.textContent = amount;
    b1.textContent = term;
    c1.textContent = c2.value;
    
    d1.textContent = monthly.toFixed(2);
    d2.textContent = (monthly * term).toFixed(2);
}

calc();





const rates = {
    "USD": { "AZN": 1.7, "EUR": 0.92, "RUB": 92 },
    "EUR": { "AZN": 1.85, "USD": 1.09, "RUB": 100 },
    "RUB": { "AZN": 0.019, "USD": 0.011, "EUR": 0.0099 },
    "AZN": { "USD": 1/1.7, "EUR": 1/1.85, "RUB": 1/0.019 }
};

function update(fromFirst) {
    let amount1 = document.getElementById("amount1");
    let amount2 = document.getElementById("amount2");
    let currency1 = document.getElementById("currency1");
    let currency2 = document.getElementById("currency2");

    let rate = rates[currency1.value]?.[currency2.value] || 1;

    if (fromFirst) {
        amount2.value = amount1.value ? (amount1.value * rate).toFixed(2) : "";
    } else {
        amount1.value = amount2.value ? (amount2.value / rate).toFixed(2) : "";
    }
}
