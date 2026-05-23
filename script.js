let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

const taskInput =
document.getElementById(
"taskInput"
);

const taskList =
document.getElementById(
"taskList"
);

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

function renderTasks(
filter="all"
){

taskList.innerHTML="";

let filtered=tasks;

if(filter==="active"){

filtered=
tasks.filter(
t=>!t.completed
);

}

if(
filter==="completed"
){

filtered=
tasks.filter(
t=>t.completed
);

}

filtered.forEach(
(task,index)=>{

let li=
document.createElement(
"li"
);

li.innerHTML=`

<span class="${
task.completed?
"completed":""
}">

${task.text}

</span>

<div>

<button onclick=
"toggleTask(${index})">

✓

</button>

<button onclick=
"editTask(${index})">

Edit

</button>

<button onclick=
"deleteTask(${index})">

Delete

</button>

</div>

`;

taskList.appendChild(li);

});

saveTasks();

}

document
.getElementById(
"addBtn"
)

.addEventListener(
"click",

()=>{

if(
taskInput.value===""
) return;

tasks.push({

text:
taskInput.value,

completed:false

});

taskInput.value="";

renderTasks();

}

);

function toggleTask(i){

tasks[i].completed=
!tasks[i].completed;

renderTasks();

}

function editTask(i){

let newTask=
prompt(
"Edit task",
tasks[i].text
);

if(newTask){

tasks[i].text=
newTask;

renderTasks();

}

}

function deleteTask(i){

tasks.splice(i,1);

renderTasks();

}

function filterTasks(type){

renderTasks(type);

}

renderTasks();