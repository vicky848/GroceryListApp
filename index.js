let bgContainerEle = document.createElement("div");
bgContainerEle.classList.add("bg-container");
document.body.appendChild(bgContainerEle); 

let headingEle = document.createElement("h1");
headingEle.classList.add("heading");
headingEle.textContent = "GroceryList";
bgContainerEle.appendChild(headingEle);


let unorderListEle = document.createElement("ul");
unorderListEle.classList.add("unorder-list");
bgContainerEle.appendChild(unorderListEle)

let groceryList = ["Milk",  "Egg", "Bread", "Choco Chips", "Butter", "Sugar" ,"Ghee"];


for (let eachGroceryList  of groceryList){

    let listItemEle = document.createElement("li");
listItemEle.classList.add("list-item");
listItemEle.textContent = eachGroceryList
unorderListEle.appendChild(listItemEle);



}

let labelInputContainer = document.createElement("div");
bgContainerEle.appendChild(labelInputContainer)


let inputEle = document.createElement("input");
inputEle.type ="checkbox";
inputEle.id = "checkboxMode";
labelInputContainer.appendChild(inputEle);


let labelEle = document.createElement("label");
labelEle.classList.add("label");
labelEle.setAttribute("for", "checkboxMode")
labelEle.textContent = "Need Home Delivery"
labelInputContainer.appendChild(labelEle);



let breakEle = document.createElement("br")
bgContainerEle.appendChild(breakEle)



let buttonEle = document.createElement("button");
buttonEle.classList.add("button");
buttonEle.textContent = "Proceed To Pay"
bgContainerEle.appendChild(buttonEle);