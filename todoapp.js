let tasks = JSON.parse(localStorage.getItem("tasks")) || []

const taskList = document.getElementById("taskList")
const counter = document.getElementById("taskCounter")

function renderTasks(){

    taskList.innerHTML = ""

    tasks.forEach((task,index)=>{

        let li = document.createElement("li")

        if(task.completed){
            li.classList.add("completed")
        }

        li.innerText = task.text

        li.onclick = function(){
            tasks[index].completed = !tasks[index].completed
            saveTasks()
        }

        let deleteBtn = document.createElement("button")
        deleteBtn.innerText = "Delete"
        deleteBtn.className = "delete"

        deleteBtn.onclick = function(e){
            e.stopPropagation()
            tasks.splice(index,1)
            saveTasks()
        }

        let editBtn = document.createElement("button")
        editBtn.innerText = "Edit"
        editBtn.className = "edit"

        editBtn.onclick = function(e){
            e.stopPropagation()
            let newText = prompt("Edit task:",task.text)
            if(newText){
                tasks[index].text = newText
                saveTasks()
            }
        }

        li.appendChild(editBtn)
        li.appendChild(deleteBtn)

        taskList.appendChild(li)

    })

    counter.innerText = "Total Tasks: " + tasks.length
}

function addTask(){

    let input = document.getElementById("taskInput")

    if(input.value === ""){
        alert("Enter a task")
        return
    }

    tasks.push({
        text: input.value,
        completed:false
    })

    input.value = ""

    saveTasks()
}

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks))

    renderTasks()
}

renderTasks()

/* Dark Mode */

const toggleBtn = document.getElementById("themeToggle")

toggleBtn.onclick = function(){

    document.body.classList.toggle("dark")

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark")
    }else{
        localStorage.setItem("theme","light")
    }
}

const savedTheme = localStorage.getItem("theme")

if(savedTheme === "dark"){
    document.body.classList.add("dark")
}