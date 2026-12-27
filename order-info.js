 // Info about valurs of orders
// const price = 180;
// const allValues = "Here below all values in order-info.js";
// let quantity = 2;

 // Enable logs - step I
// console.log(price, quantity);

 // Enable logs - step II, and changing values
// quantity = 7;
// console.log(quantity);

 // Enable logs - step III, all types of values
// console.log(allValues);

 // View each types of everything in order-info.js
// console.log(typeof service);
// console.log(typeof price);
// console.log(typeof true);
// console.log(typeof "100");
// console.log(typeof 100);

// const total = price * quantity;
// console.log(total);

// console.log(`${service}: ${quantity} x ${price} = ${total}`); 

// let i = 0;
//  while (i < 3) {
//  alert (i);
//  i++;
// }

// const orderSum = 250;
// const place = "Haifa";
// 
// if (orderSum >= 200 && place === "Haifa") {
//   console.log("Delivery is 9.99$");
// } else if (orderSum >= 200 && place === "Tel-Aviv") {
//   console.log("Delivery is 19.99$");
// } else {
//   console.log("This is doesn't cost money, so just take it.")
// }

// for (let order = 1; order <= 5; order++) {
//   console.log("Order: " ,order);
// }

// function displayLog() {
//  console.log("Log!");
//}
//
// displayLog();
// displayLog();

// function showSpeed(speed) {
//  console.log("Speed:", speed, "km/h");
// } 

// let speed = 100;

// showSpeed(speed);

// speed = 120;

// showSpeed(speed);

// function имя(параметр1, параметр2) {
//  return результат;
// }

// const переменная = имя(значение1, значение2);

// Proportion

// function dataItems(price, count) {
//   return (price * count); 
// }

// console.log("Total:", dataItems(20, 7)); 

// const dataItems = (price, count) => {
//  return (price * count);
// };

// console.log(dataItems(20, 7));

function getDiscountPrice(price, discount) {
  const downProportion = 100;
  const total = (price - ((price * discount) / downProportion))
  return total;
}

console.log(getDiscountPrice(200, 10));
