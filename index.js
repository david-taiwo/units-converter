// Conversion rates as constants
const CONVERSION_RATES = {
    meterToFeet: 3.281,
    literToGallon: 0.264,
    kilogramToPound: 2.204
};

// DOM elements
const inputEl = document.getElementById("input-el");
const btnEl = document.getElementById("btn-el");
const lengthEl = document.getElementById("length-el");
const volumeEl = document.getElementById("volume-el");
const massEl = document.getElementById("mass-el");

// Utility function for rounding
const roundTo = (num, decimals = 3) => Number(num).toFixed(decimals);

// Validate and convert on button click
btnEl.addEventListener("click", () => {
    const value = parseFloat(inputEl.value);

    if (isNaN(value) || value < 0) {
        alert("Please enter a valid non-negative number");
        return;
    }

    updateLength(value);
    updateVolume(value);
    updateMass(value);
});

// Conversion functions
function updateLength(value) {
    const feet = roundTo(value * CONVERSION_RATES.meterToFeet);
    const meters = roundTo(value / CONVERSION_RATES.meterToFeet);
    lengthEl.textContent = `${value} meters = ${feet} feet | ${value} feet = ${meters} meters`;
}

function updateVolume(value) {
    const gallons = roundTo(value * CONVERSION_RATES.literToGallon);
    const liters = roundTo(value / CONVERSION_RATES.literToGallon);
    volumeEl.textContent = `${value} liters = ${gallons} gallons | ${value} gallons = ${liters} liters`;
}

function updateMass(value) {
    const pounds = roundTo(value * CONVERSION_RATES.kilogramToPound);
    const kilograms = roundTo(value / CONVERSION_RATES.kilogramToPound);
    massEl.textContent = `${value} kilograms = ${pounds} pounds | ${value} pounds = ${kilograms} kilograms`;
}
