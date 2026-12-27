

var foods = [];

function chooseFood(food) {

    if (!foods.includes(food)) {
        foods.push(food);
    }

    document.getElementById("foodName").value =
        foods.join(", ");
}

function placeOrder() {

    var name = document.getElementById("customerName").value;
    var food = document.getElementById("foodName").value;
    var meal = document.getElementById("mealType").value;
    var quantity = document.getElementById("quantity").value;
  var packaging =
document.getElementById("packaging").value;

    if (name == "" || food == "" || meal == "" || quantity == ""|| packaging == "") {
  
        document.getElementById("result").textContent =
            "Please fill in all the information!";

    } else if (Number(quantity) < 1) {

        document.getElementById("result").textContent =
            "Please enter a valid quantity!";

    } else {

        document.getElementById("result").textContent =
            "Thank you " + name +
            "! Your order for " + quantity +
            " " + food + " with " + packaging +" is confirmed for " +
            meal + "! Enjoy your food! 🍔";
    }
}
