const foodData = [
    { name: "Egg",        img: "egg.png",         protein: 6,   carb: 0.6, fat: 5,   minerals: 1,   price: 12 },
    { name: "Chicken",    img: "chicken-leg.png",  protein: 25,  carb: 0,   fat: 3,   minerals: 2,   price: 80 },
    { name: "Lentils",    img: "lentil.png",       protein: 9,   carb: 20,  fat: 1,   minerals: 3,   price: 15 },
    { name: "Rice",       img: "rice-bowl.png",    protein: 2.5, carb: 28,  fat: 0.3, minerals: 1,   price: 10 },
    { name: "Bread",      img: "bread.png",        protein: 4,   carb: 25,  fat: 1,   minerals: 2,   price: 8 },
    { name: "Vegetables", img: "vegetable.png",    protein: 2,   carb: 3,   fat: 0.5, minerals: 4,   price: 10 },
    { name: "Oil",        img: "oil.png",          protein: 0,   carb: 0,   fat: 14,  minerals: 0,   price: 20 },
    { name: "Milk",       img: "milk-bottle.png",   protein: 3.2, carb: 4.8, fat: 3.3, minerals: 2.5, price: 15 }
];

function loadFoodList() {
    const foodGrid = document.getElementById("foodGrid");
    for (let i = 0; i < foodData.length; i++) {
        const item = foodData[i];
        const label = document.createElement("label");
        label.className = "food-option";
        label.innerHTML = `
            <input type="checkbox" value="${i}" class="foodCheck">
            <img src="${item.img}" width="24" height="24">
            ${item.name} - ${item.price} BDT
        `;
        foodGrid.appendChild(label);
    }
}

loadFoodList();

function getAgeCategory(age) {
    if (age >= 18 && age <= 25) return "High protein, high carbs";
    if (age >= 26 && age <= 35) return "Medium protein, low carbs";
    if (age >= 36) return "Medium protein, low fat";
    return "General balanced diet";
}

document.getElementById("calcBtn").addEventListener("click", function () {
    const errorBox = document.getElementById("errorBox");
    const resultsBox = document.getElementById("resultsBox");

    errorBox.innerHTML = "";
    resultsBox.innerHTML = "";

    const age = Number(document.getElementById("ageInput").value);
    const budget = Number(document.getElementById("budgetInput").value);

    if (!age || age < 10 || age > 80) {
        errorBox.innerHTML = "<p class='error-msg'>Age must be between 10 and 80 years.</p>";
        return;
    }

    if (!budget || budget < 150) {
        errorBox.innerHTML = "<p class='error-msg'>Budget must be at least 150 BDT.</p>";
        return;
    }

    const checkedBoxes = document.querySelectorAll(".foodCheck:checked");
    if (checkedBoxes.length === 0) {
        errorBox.innerHTML = "<p class='error-msg'>Please select at least one food item.</p>";
        return;
    }

    let totalPrice = 0;
    const selectedItems = [];
    for (let i = 0; i < checkedBoxes.length; i++) {
        const index = Number(checkedBoxes[i].value);
        const item = foodData[index];
        selectedItems.push(item);
        totalPrice += item.price;
    }

    if (totalPrice > budget) {
        errorBox.innerHTML = `<p class='error-msg'>Total cost is ${totalPrice} BDT, which is more than your budget.</p>`;
        return;
    }

    resultsBox.innerHTML = `
        <p><strong>Diet tip:</strong> ${getAgeCategory(age)}</p>
        <p><strong>Spent:</strong> ${totalPrice} BDT out of ${budget} BDT</p>
    `;

    for (let i = 0; i < selectedItems.length; i++) {
        const item = selectedItems[i];
        resultsBox.innerHTML += `
            <p>
                <img src="${item.img}" width="18" height="18">
                ${item.name} - Protein ${item.protein}g, Carb ${item.carb}g, Fat ${item.fat}g, Minerals ${item.minerals}g
            </p>
        `;
    }
});

document.getElementById("resetBtn").addEventListener("click", function () {
    document.getElementById("ageInput").value = "";
    document.getElementById("budgetInput").value = "";

    const checkboxes = document.querySelectorAll(".foodCheck");
    for (let i = 0; i < checkboxes.length; i++) {
        checkboxes[i].checked = false;
    }

    document.getElementById("errorBox").innerHTML = "";
    document.getElementById("resultsBox").innerHTML = "";
});