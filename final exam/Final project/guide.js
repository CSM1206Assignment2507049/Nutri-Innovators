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

const foodTable = document.getElementById("foodTable");
for (let i = 0; i < foodData.length; i++) {
    const item = foodData[i];
    const row = document.createElement("tr");
    row.innerHTML =
        "<td><img src='" + item.img + "' width='18' height='18' alt='icon'> " + item.name + "</td>" +
        "<td>" + item.protein + "</td>" +
        "<td>" + item.carb + "</td>" +
        "<td>" + item.fat + "</td>" +
        "<td>" + item.minerals + "</td>" +
        "<td>" + item.price + "</td>";
    foodTable.appendChild(row);
}