function hello () {
    console.log("%c #SHOPPING LIST", "color: green");
}
hello()
//////////////////////

const list = document.querySelector('ul')
const input = document.querySelector('input')
const btn = document.querySelector('div > button')


btn.addEventListener('click', function() {
    let newItem = input.value
    console.log(newItem);

    const listItem = document.createElement('li')
    const span = document.createElement('span')
    const deleteButton = document.createElement('button')
    
    listItem.appendChild(span)
    listItem.appendChild(deleteButton)
    
    span.textContent = newItem
    deleteButton.textContent = "DELETE"
    deleteButton.className = "delete"

    list.appendChild(listItem)

    deleteButton.addEventListener('click', () => {
        list.removeChild(listItem)   
    })
});
