function getUsers(){
  return JSON.parse(localStorage.getItem("users") || "[]");
}

function saveUsers(users){
  localStorage.setItem("users", JSON.stringify(users));
}

function getDiets(){
  return JSON.parse(localStorage.getItem("diets") || "[]");
}

function saveDiets(diets){
  localStorage.setItem("diets", JSON.stringify(diets));
}

function getCurrentUser(){
  return JSON.parse(localStorage.getItem("currentUser"));
}

function setCurrentUser(user){
  localStorage.setItem("currentUser", JSON.stringify(user));
}