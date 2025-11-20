let notes = [];

const savedNotes = localStorage.getItem('notes')

if(savedNotes){
    notes = JSON.parse(savedNotes)
}else{
    notes=[{nota: 'Mi primera nota', completed: false}]
}

const text = document.getElementById('text')
const add = document.getElementById('add')
const list = document.getElementById('list')

function saveNotes(){
    localStorage.setItem('notes', JSON.stringify(notes))
}


function render(){
    list.innerHTML = ''
    
    notes.forEach((nota,index) => {
        const li = document.createElement('li')
        
        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.checked = nota.completed
        checkbox.addEventListener('change', () => {
            nota.completed = !nota.completed
            saveNotes()
            render()
        })

        const span = document.createElement('span')
        span.textContent = nota.nota

        if(nota.completed) span.style.textDecoration = 'line-through'

        li.appendChild(checkbox)
        li.appendChild(span)

        list.appendChild(li)
    })
}

add.addEventListener('click', () =>  {
    const transform = text.value.trim()
    if(!transform){
        alert("No puedes agregar una nota vacía")
    }

    notes.push({nota: transform, completed: false})

    text.value = ""

    saveNotes()

    console.log(notes)

    render()
})


render()

