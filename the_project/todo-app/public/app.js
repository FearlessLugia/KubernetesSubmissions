const list = document.querySelector('#todo-list')

const loadTodos = async () => {
  const response = await fetch('/todos')
  if (!response.ok) {
    throw new Error(response.statusText)
  }

  const todos = await response.json()
  list.replaceChildren()

  for (const todo of todos) {
    const item = document.createElement('li')
    item.textContent = `${todo.title}\t`

    if (todo.done) {
      item.style.textDecoration = 'line-through'

      const done = document.createElement('strong')
      done.textContent = 'Done'
      item.appendChild(done)
    } else {
      const button = document.createElement('button')
      button.textContent = 'Mark done'
      button.onclick = () => markAsDone(todo.id)
      item.appendChild(button)
    }

    list.appendChild(item)
  }
}

loadTodos().catch(console.error)

const addTodo = async () => {
  const input = document.querySelector('#todo-input')
  const title = input.value.trim()
  if (!title) {
    return
  }

  const response = await fetch('/todos', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ title })
  })

  if (!response.ok) {
    throw new Error(response.statusText)
  }

  input.value = ''
  await loadTodos()
}

const breakApp = async () => {
  const response = await fetch('/break-app', {
    method: 'POST'
  })

  if (!response.ok) {
    throw new Error(response.statusText)
  }

  window.location.reload()
}

const markAsDone = async (id) => {
  const response = await fetch(`/todos/${id}`, {
    method: 'PUT',
  })

  if (!response.ok) {
    throw new Error(response.statusText)
  }

  await loadTodos()
}