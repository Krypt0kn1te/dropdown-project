const select = document.getElementById('select')
const dropdown = document.getElementById('dropdown')
const options = document.querySelectorAll('.option')
const content = document.querySelector('.content')
const icon = document.querySelector('.icon')

select.addEventListener('click', () =>{
    dropdown.classList.toggle('show')
    icon.classList.toggle('icon-rotate')
})




options.forEach(option =>{
    option.addEventListener('click', () =>{
        content.innerText = option.innerText
        dropdown.classList.remove('show') 
        icon.classList.remove('icon-rotate')
    })

})    