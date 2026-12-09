const list = document.querySelector('#todo-list')

const loadTodos = async () => {
  const response = await fetch('/todos')
  if (!response.ok) {
    throw new Error(response.statusText)
  }

  const todos = await response.json()

  for (const todo of todos) {
    const item = document.createElement('li')
    item.textContent = todo
    list.appendChild(item)
  }
}

loadTodos().catch(console.error)
