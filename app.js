const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');

const modal = document.querySelector('.modal')
const titleInputEl = document.getElementById('user-task-title')
const descriptionInputEl = document.getElementById('user-task-description')
const allTaskColumn = document.querySelectorAll('.task-column')

let data = JSON.parse(localStorage.getItem('data')) || [
  {
    id: crypto.randomUUID(),
    status: "start",
    title: "Design Login UI",
    description: "Create a responsive login page with email and password fields using HTML & CSS."
  },
  {
    id: crypto.randomUUID(),
    status: "progress",
    title: "Build REST API",
    description: "Develop basic CRUD endpoints using Node.js and Express for task management."
  },
  {
    id: crypto.randomUUID(),
    status: "start",
    title: "Connect MongoDB",
    description: "Setup MongoDB Atlas and connect it with the backend using Mongoose."
  },
  {
    id: crypto.randomUUID(),
    status: "done",
    title: "Setup Project Structure",
    description: "Organize folders for frontend, backend, routes, and controllers."
  }
]

function render(list, status, el) {

  const allTasks = list?.filter((item) => item.status == status)?.map((item) => (
    `
      <div class="task" draggable='true' id='${item.id}'>
            <div class="top">
              <h3>${item.title}</h3>
              <p>${item.description}</p>
            </div>
          <button onclick='removeTask("${item.id}")'>
            delete
          </button>
      </div>
    `
  ))

  el.lastElementChild.innerHTML = allTasks.join("")

  el.firstElementChild.lastElementChild.innerHTML = allTasks.length

}

function renderAll(data) {
  render(data, 'start', todo)
  render(data, 'progress', progress)
  render(data, 'done', done)

  attachDragEvents()

}
renderAll(data)


function openAddTaskModal() {
  modal.style.display = 'flex'
  titleInputEl.focus()
}

function closeModal() {
  modal.style.display = 'none'
}

function addTask() {

  const title = titleInputEl.value || "NO Title"
  const description = descriptionInputEl.value || "No Description"


  const newTask = {
    id: crypto.randomUUID(),
    status: "start",
    title: title[0].toUpperCase() + title.slice(1),
    description
  }

  data.push(newTask)
  localStorage.setItem('data', JSON.stringify(data))
  clearInputs()
  closeModal()
  renderAll(data)

}

function clearInputs() {
  titleInputEl.value = ""
  descriptionInputEl.value = ""
}

function removeTask(id) {
  data = data.filter((item) => item.id != id)
  localStorage.setItem('data', JSON.stringify(data))
  renderAll(data)

}

let dragElementId = null;

function attachDragEvents() {
  const tasks = document.querySelectorAll('.task')

  tasks.forEach((task) => {
    task.addEventListener('dragstart', (e) => {
      dragElementId = e.target.id
    })
  })
}


function addDragEventOnColumn(column) {
  column.addEventListener('dragenter', (e) => {
    e.preventDefault()
    column.classList.add('hover-over')
  })

  column.addEventListener('dragleave', (e) => {
    e.preventDefault()
    column.classList.remove('hover-over')
  })

  column.addEventListener('dragover', (e) => {
    e.preventDefault()
  })

  column.addEventListener('drop', (e) => {

    const columnId = column.id

    const update = data?.map((item) => {
      if (columnId == 'todo') {
        return item.id == dragElementId ? { ...item, status: "start" } : item
      }
      else if (columnId == 'progress') {
        return item.id == dragElementId ? { ...item, status: "progress" } : item
      }
      else if (columnId == 'done') {
        return item.id == dragElementId ? { ...item, status: "done" } : item
      }
    })

    data = update
    localStorage.setItem('data', JSON.stringify(data))
    renderAll(data)

    dragElementId = null
    column.classList.remove('hover-over')
  })

}

addDragEventOnColumn(todo)
addDragEventOnColumn(progress)
addDragEventOnColumn(done)

