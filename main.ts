interface Todo {
    id: number
    text: string
    hotovo: boolean
}

let todos: Todo[] = []

function ulozDoStorage() {
    localStorage.setItem('todos', JSON.stringify(todos))
}

function nacitajZoStorage() {
    const data = localStorage.getItem('todos')
    if (data) todos = JSON.parse(data)
}

function zobrazZoznam() {
    const zoznam = document.getElementById('zoznam')!
    zoznam.innerHTML = ''

    todos.forEach((todo, index) => {
        const div = document.createElement('div')
        div.className = 'todo-item' + (todo.hotovo ? ' hotovo' : '')
        div.draggable = true
        div.dataset.index = String(index)

        div.innerHTML = `
            <span>${todo.text}</span>
            <div>
                <button class="hotovobtn">✓</button>
                <button class="vymazatbtn">✕</button>
            </div>
        `

        div.querySelector('.hotovobtn')!.addEventListener('click', () => {
            todos[index].hotovo = !todos[index].hotovo
            ulozDoStorage()
            zobrazZoznam()
        })

        div.querySelector('.vymazatbtn')!.addEventListener('click', () => {
            todos.splice(index, 1)
            ulozDoStorage()
            zobrazZoznam()
        })

        zoznam.appendChild(div)
    })
}

document.getElementById('pridatBtn')!.addEventListener('click', () => {
    const vstup = document.getElementById('vstup') as HTMLInputElement
    if (!vstup.value) return
    todos.push({ id: Date.now(), text: vstup.value, hotovo: false })
    vstup.value = ''
    ulozDoStorage()
    zobrazZoznam()
})

function pridajDragAndDrop() {
    const items = document.querySelectorAll('.todo-item')
    let dragnuty: Element | null = null

    items.forEach(item => {
        item.addEventListener('dragstart', () => {
            dragnuty = item
            item.classList.add('dragging')
        })

        item.addEventListener('dragend', () => {
            item.classList.remove('dragging')
            dragnuty = null
        })

        item.addEventListener('dragover', (e) => {
            e.preventDefault()
            if (!dragnuty || dragnuty === item) return

            const indexA = Number(dragnuty.getAttribute('data-index'))
            const indexB = Number(item.getAttribute('data-index'))

            const temp = todos[indexA]
            todos[indexA] = todos[indexB]
            todos[indexB] = temp

            ulozDoStorage()
            zobrazZoznam()
            pridajDragAndDrop()
        })
    })
}

nacitajZoStorage()
zobrazZoznam()
pridajDragAndDrop()