function addUser(){

const name = document.getElementById("name").value;

fetch("/api/users",{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name:name
})

})
.then(res => res.json())
.then(data => {

alert(data.message);

});

}



function loadUsers(){

fetch("/api/users")
.then(res => res.json())
.then(data => {

const list = document.getElementById("list");

list.innerHTML="";

data.forEach(user => {

const li = document.createElement("li");

li.textContent = user.name;

list.appendChild(li);

});

});

}