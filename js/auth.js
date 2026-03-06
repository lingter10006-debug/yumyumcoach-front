function register(){

  let users = getUsers();

  const user = {
    id: Date.now(),
    username: document.getElementById("username").value,
    password: document.getElementById("password").value,
    age: document.getElementById("age").value,
    gender: document.getElementById("gender").value,
    height: document.getElementById("height").value,
    weight: document.getElementById("weight").value,
    active: true
  };

  users.push(user);
  saveUsers(users);

  alert("회원가입 완료");
  location.href = "login.html";
}

function login(){

  const users = getUsers();

  const id = document.getElementById("username").value;
  const pw = document.getElementById("password").value;

  const user = users.find(u =>
    u.username === id &&
    u.password === pw &&
    u.active === true
  );

  if(user){
    setCurrentUser(user);
    location.href="main.html";
  }
  else{
    alert("로그인 실패");
  }
}

function logout(){
  localStorage.removeItem("currentUser");
  location.href="login.html";
}

function loadProfile(){

  const user = getCurrentUser();
  if(!user) return;

  document.getElementById("age").value = user.age;
  document.getElementById("height").value = user.height;
  document.getElementById("weight").value = user.weight;
}

function updateProfile(){

  let users = getUsers();
  let user = getCurrentUser();

  user.age = document.getElementById("age").value;
  user.height = document.getElementById("height").value;
  user.weight = document.getElementById("weight").value;

  users = users.map(u => u.id === user.id ? user : u);

  saveUsers(users);
  setCurrentUser(user);

  alert("수정 완료");
}

function deleteUser(){

  let users = getUsers();
  let user = getCurrentUser();

  users = users.map(u => {
    if(u.id === user.id){
      u.active = false;
    }
    return u;
  });

  saveUsers(users);

  localStorage.removeItem("currentUser");

  alert("탈퇴 완료");

  location.href="login.html";
}