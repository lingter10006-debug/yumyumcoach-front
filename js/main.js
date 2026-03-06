let selectedFood = null;

window.onload = function(){

loadFoodList();
loadDiet();

}


function loadFoodList(){

const list = document.getElementById("foodList");

list.innerHTML="";

foods.forEach(food=>{

const li=document.createElement("li");

li.className="list-group-item";

li.innerText=food.name;

li.onclick=()=>showFood(food);

list.appendChild(li);

});

}


function showFood(food){

selectedFood = food;

document.getElementById("foodDetail").innerHTML=`

<h5>${food.name}</h5>

<p>칼로리 : ${food.cal}</p>
<p>탄수화물 : ${food.carb}</p>
<p>단백질 : ${food.protein}</p>
<p>지방 : ${food.fat}</p>

`;

}


function addDiet(){

if(!selectedFood){

alert("음식을 선택하세요");
return;

}

let diets = JSON.parse(localStorage.getItem("diets")) || [];

diets.push(selectedFood);

localStorage.setItem("diets", JSON.stringify(diets));

loadDiet();

}


function loadDiet(){

let diets = JSON.parse(localStorage.getItem("diets")) || [];

const table=document.getElementById("dietTable");

table.innerHTML="";

diets.forEach((d,i)=>{

table.innerHTML+=`

<tr>

<td>${i+1}</td>
<td>${d.name}</td>
<td>${d.cal}</td>

<td>

<button class="btn btn-warning btn-sm" onclick="editDiet(${i})">수정</button>

<button class="btn btn-danger btn-sm" onclick="deleteDiet(${i})">삭제</button>

</td>

</tr>

`;

});

drawChart(diets);

}


function deleteDiet(index){

let diets = JSON.parse(localStorage.getItem("diets"));

diets.splice(index,1);

localStorage.setItem("diets",JSON.stringify(diets));

loadDiet();

}


function editDiet(index){

alert("수정할 음식 다시 선택 후 추가하세요");

deleteDiet(index);

}


function searchFood(){

const keyword=document.getElementById("searchInput").value;

const filtered = foods.filter(f=>f.name.includes(keyword));

const list=document.getElementById("foodList");

list.innerHTML="";

filtered.forEach(food=>{

const li=document.createElement("li");

li.className="list-group-item";

li.innerText=food.name;

li.onclick=()=>showFood(food);

list.appendChild(li);

});

}