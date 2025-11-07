let name = "Niha";
let age = 26;
let favoriteColor = "black";

function updateProfile() {
  document.getElementById("personName").textContent = `Name: ${name}`;
  document.getElementById("personAge").textContent = `Age: ${age}`;
  document.getElementById("personColor").textContent = `Favorite Color: ${favoriteColor}`;
}

updateProfile();

let items = ["Reading", "Traveling", "Coding"];

function addItem(){
    let item = document.getElementById("itemInput").value;
    if(item ==="")return;
    items.push(item);
    document.getElementById("itemInput").value = "";
    renderList();
}

function renderList(){
    let list = document.getElementById("itemList");
    list.innerHTML = "";
    for(let i=0; i<items.length; i++){
        let li = document.createElement("li");
        li.textContent = items[i];
        list.appendChild(li);
    }   
}

renderList();