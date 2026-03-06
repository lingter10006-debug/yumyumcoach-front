let foodDB = [];

// CSV 로드
async function loadFoodDB(){

  const res = await fetch("data/음식DB.csv");
  const text = await res.text();

  const rows = text.split("\n").slice(1);

  rows.forEach(r => {

    const c = r.split(",");

    if(c.length < 8) return;

    foodDB.push({
      name: c[1],
      kcal: Number(c[4]),
      protein: Number(c[5]),
      fat: Number(c[6]),
      carb: Number(c[7])
    });

  });

}

loadFoodDB();

// 음식 검색
function searchFood(){

  const keyword =
    document.getElementById("foodSearch").value;

  const list =
    document.getElementById("foodResult");

  list.innerHTML="";

  const result =
    foodDB.filter(f => f.name.includes(keyword))
          .slice(0,10);

  result.forEach(food => {

    const li = document.createElement("li");
    li.className="list-group-item";

    li.innerHTML = `
      ${food.name} (${food.kcal} kcal)
      <button class="btn btn-sm btn-success float-end"
      onclick='selectFood(${JSON.stringify(food)})'>
      선택
      </button>
    `;

    list.appendChild(li);

  });

}

// 음식 선택
function selectFood(food){

  document.getElementById("foodName").value = food.name;
  document.getElementById("kcal").value = food.kcal;
  document.getElementById("protein").value = food.protein;
  document.getElementById("fat").value = food.fat;
  document.getElementById("carb").value = food.carb;
}

// 저장
function saveDiet(){

  const diets = getDiets();

  const diet = {
    id: Date.now(),
    userId: getCurrentUser()?.id,
    date: document.getElementById("date").value,
    foodName: document.getElementById("foodName").value,
    kcal: Number(document.getElementById("kcal").value),
    protein: Number(document.getElementById("protein").value),
    fat: Number(document.getElementById("fat").value),
    carb: Number(document.getElementById("carb").value)
  };

  diets.push(diet);
  saveDiets(diets);

  alert("저장 완료");

  location.href="main.html";
}

// 조회
function loadDietList(){

  const user = getCurrentUser();
  const diets = getDiets().filter(d=>d.userId===user?.id);

  const table = document.getElementById("dietTable");

  table.innerHTML="";

  diets.forEach(d => {

    table.innerHTML += `
    <tr>
      <td>${d.date}</td>
      <td>${d.foodName}</td>
      <td>${d.kcal}</td>

      <td>
      <a href="diet-edit.html?id=${d.id}"
      class="btn btn-warning btn-sm">수정</a>
      </td>

      <td>
      <button class="btn btn-danger btn-sm"
      onclick="deleteDiet(${d.id})">삭제</button>
      </td>
    </tr>
    `;

  });

}

// 삭제
function deleteDiet(id){

  let diets = getDiets();

  diets = diets.filter(d => d.id !== id);

  saveDiets(diets);

  loadDietList();
}

// 수정 로드
function loadEdit(){

  const params =
    new URLSearchParams(location.search);

  const id = Number(params.get("id"));

  const diet =
    getDiets().find(d => d.id === id);

  document.getElementById("foodName").value = diet.foodName;
  document.getElementById("kcal").value = diet.kcal;

  window.editId = id;
}

// 수정 저장
function updateDiet(){

  let diets = getDiets();

  diets = diets.map(d => {

    if(d.id === window.editId){

      d.foodName =
        document.getElementById("foodName").value;

      d.kcal =
        document.getElementById("kcal").value;
    }

    return d;

  });

  saveDiets(diets);

  alert("수정 완료");

  location.href="diet-list.html";
}