const heading = document.querySelector("h1");
console.log(heading);

 // Изменить текст элемента
 // heading.textContent = "Новый заголовок";

 // const list = document.querySelector("p");
 // list.classList.add("class-name");

const list = document.querySelector("ul");

heading.textContent = "Еще более новый Заголовок";


const services = [ "Услуга 1", "Услуга 2", "Услуга 3"];

for (const service of services) {
  console.log(service);
  const newTeg = document.createElement("li");
  newTeg.textContent = service;
  list.append(newTeg);
}
