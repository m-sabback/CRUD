const formEl = document.getElementById('form-post')
const inputEl = document.getElementById('input-post')
const btnPostEl = document.querySelector('.btn-post')
const errMsgEl = document.querySelector('.error')
const postsEl = document.getElementById('posts')
const rightClass = document.querySelector('.right')
    rightClass.classList.add('img')

const data = {}

formEl.addEventListener('submit', (e)=>{
    e.preventDefault()
    formValidation()
    
})

inputEl.addEventListener('keyup', ()=>{
    if(inputEl.value === ""){
        btnPostEl.classList.remove('active')
    }else{
        btnPostEl.classList.add('active') 
        errMsgEl.textContent = ""
        errMsgEl.classList.remove('active')
    }
})

const formValidation = ()=>{
    if(inputEl.value === ""){
        errMsgEl.classList.add('active')
        errMsgEl.textContent = "You must enter a value !!!"
    }else{
        errMsgEl.textContent = ""
        acceptData()
        inputEl.value = ""
        btnPostEl.classList.remove('active')
        createPost()
        rightClass.classList.add('active')
        rightClass.classList.remove('img')
    }
}


const acceptData = ()=>{
    data["text"] = inputEl.value 
}

const createPost = ()=>{
    postsEl.innerHTML += `<div class="post">
    <p class="title">${data.text}</p>
    <div class="icons-container">
    <span class="icons">
    <i onClick="updatePost(this)" class="fa-solid fa-pen-to-square"></i>
    <i onClick="deletePost(this)" class="fa-solid fa-trash"></i>
    </span>
    </div>
    </div>`
}

let deletePost = (e)=>{
    e.parentElement.parentElement.parentElement.remove()
    if(postsEl.children.length === 0) {
        rightClass.classList.remove('active')
        rightClass.classList.add('img')
    }else{
        rightClass.classList.add('active')
        // rightClass.classList.add('img-task')
    }

    // if(postsEl.children.length === 0) console.log("0")
    //     else{console.log("no")}
}

// FIXME: let updatePost = (e)=> {
//     inputEl.value = e.parentElement.parentElement.parentElement.previousElementSibling
//     console.log("hi");
//     e.parentElement.parentElement.parentElement.remove()

// }