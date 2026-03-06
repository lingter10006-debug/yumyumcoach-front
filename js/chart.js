function drawChart(diets){

let carb=0;
let protein=0;
let fat=0;

diets.forEach(d=>{

carb+=d.carb;
protein+=d.protein;
fat+=d.fat;

});


const ctx=document.getElementById("dietChart");

new Chart(ctx,{

type:"pie",

data:{

labels:["탄수화물","단백질","지방"],

datasets:[{

data:[carb,protein,fat],

backgroundColor:["#36A2EB","#4BC0C0","#FF6384"]

}]

}

});

}