loadProjects();

function loadProjects(){

fetch("http://localhost:5000/api/projects")

.then(res=>res.json())

.then(projects=>{

let html="";

projects.forEach(project=>{

html+=`

<div class="card">

<h3>${project.title}</h3>

<p>${project.description}</p>

<a href="board.html">

Open Board

</a>

</div>

`;

});

document.getElementById("projects").innerHTML=html;

});

}

function createProject(){

fetch("http://localhost:5000/api/projects",{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

title:title.value,

description:description.value

})

})

.then(res=>res.json())

.then(()=>{

location.reload();

});

}

function createTask(){

fetch("http://localhost:5000/api/tasks",{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

title:taskTitle.value,

description:taskDescription.value

})

})

.then(res=>res.json())

.then(()=>{

alert("Task Created");

});

}
// Load Tasks

function loadTasks(){

fetch("http://localhost:5000/api/tasks")

.then(res=>res.json())

.then(tasks=>{

let html="";

tasks.forEach(task=>{

html+=`

<div class="card">

<h3>${task.title}</h3>

<p>${task.description}</p>

<p>Status : ${task.status}</p>

<button onclick="changeStatus('${task._id}','In Progress')">

In Progress

</button>

<button onclick="changeStatus('${task._id}','Done')">

Done

</button>

<br><br>

<input id="comment${task._id}" placeholder="Comment">

<button onclick="addComment('${task._id}')">

Comment

</button>

<hr>

</div>

`;

});

if(document.getElementById("tasks"))

document.getElementById("tasks").innerHTML=html;

});

}

// Change Status

function changeStatus(id,status){

fetch("http://localhost:5000/api/tasks/"+id,{

method:"PUT",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

status:status

})

})

.then(()=>loadTasks());

}

// Add Comment

function addComment(id){

const comment=document.getElementById("comment"+id).value;

fetch("http://localhost:5000/api/tasks/"+id+"/comment",{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

comment:comment

})

})

.then(()=>alert("Comment Added"));

}

loadTasks();