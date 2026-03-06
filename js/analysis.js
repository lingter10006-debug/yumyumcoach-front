function drawChart(){

  const user = getCurrentUser();
  const diets = getDiets()
        .filter(d => d.userId === user?.id);

  let kcal = 0;
  let protein = 0;
  let fat = 0;
  let carb = 0;

  diets.forEach(d => {

    kcal += d.kcal;
    protein += d.protein;
    fat += d.fat;
    carb += d.carb;

  });

  new Chart(
    document.getElementById("chart"),
    {
      type: "pie",
      data: {
        labels: ["탄수화물","단백질","지방"],
        datasets: [{
          data: [carb, protein, fat]
        }]
      }
    }
  );
}