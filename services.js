// const cities = ["Haifa", "Eilat", "Akko"];

// console.log(cities);     // весь список
// console.log(cities[1]);  // Haifa, счёт идёт с нуля

// const colors = ["red", "blue"];

// colors.push("green");
// console.log(colors.length);  

// const car = {
//  color: "red",
//   speed: 120
// };

// console.log(car.color);  // red

// const cars = [
//  { color: "red", speed: 120 },
//  { color: "blue", speed: 90 }
// ];

// console.log(cars[1].color);  // blue

// for (const car of cars) {
//  console.log(car.color);
// }

// const services = [ "Development", "Web design", "Server maintenance", "AI agent maintenance", "Debugging", "Searching bugs", "Advanced prompting for AI agents, using JS scripts" ];
// 
// const secondService = {
//        name: "Web Design",
//         price: 5,
//          currency: "$"
// };
// 
// console.log("First service: ", services[0]);
// console.log("Last service: ", services[6]);
// 
// services.push("Creating DB with PostgreSQL")
// console.log(services.length)
// 
// console.log("Last service: ", services[7]);
// 
// console.log(secondService.name, " ", secondService.price, secondService.currency);

// const distances = [10, 25, 5];
// let allKm = 0;

// for (const distance of distances) {
//   allKm = allKm + distance;
// }

// console.log(allKm);  // 40

const priceList = [
       { service: "Development", price: 20 },
       { service: "WebDesign", price: 5 },
       { service: "ServerMaintenance", price: 15}
      ];

let totalPrices = 0;

for (const eachServicePrice of priceList) {
  totalPrices = totalPrices + eachServicePrice.price;
}

console.log(totalPrices);

// for (const infoService of priceList) {
//  console.log(infoService.service, infoService.price);
// }

// console.log(priceList[2].service, priceList[2].price);
