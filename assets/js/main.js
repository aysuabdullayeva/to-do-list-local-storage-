let form = document.getElementsByTagName("form")[0];
// let form = document.querySelector("form input");
let inp = document.querySelector(".text")

// butona klik etdikde ashagidaki funksiya ishe dushur;
form.addEventListener("submit", (e) => {
    e.preventDefault();
    // if(inp.value.length==0)  {

    // }- yazsaq space click etdikde yaranan 
    // boshluglar simvol kimi qebul olunacaq ve logda gosterilecek.
    if (!inp.value.trim()) {
        return alert("todo daxil et")
    }
    let newId = Math.floor(Math.random() * 1000000);
    console.log(newId);

    let newTodo = {
        id: newId,
        todo: inp.value
    }
    getAddTodo(newTodo)
    // onceki texti yazib enter etdikden sonra inputun 
    // icindeki textin silinmesi ucun:
    //     setTimeout(()=>{
    //     },2000) 
    //     inp.value = "temizlendi"
    inp.value = ""
})

const getAddTodo = (newTodo) => {
    // localda todo varsa todo versin yoxdursa bosh array versin
    let toDoArray = JSON.parse(localStorage.getItem("todo")) || [];
    if (toDoArray.length > 0) {
        // forEach deyisene teyin olunmur
        let result = toDoArray.filter((item) => item.todo == newTodo.todo)
        if (result.length > 0) {
            return alert("todo movcuddur yenisini daxil et")
        }
    }
    // console.log(toDo);
    toDoArray.push(newTodo)
    // console.log(toDoArray);
    // get item ve set item icindeki text eyni olmalidir
    localStorage.setItem("todo", JSON.stringify(toDoArray))
    getVisibleTodo()
}

const getVisibleTodo = () => {
    let toDoArray = JSON.parse(localStorage.getItem("todo")) || [];
    let ul = document.getElementsByTagName("ul")[0]

    if (toDoArray.length == 0) {
        ul.innerHTML = `<h1 class="unvisible"> todo boshdur Todo daxil edin</h1>`
    } else {
        ul.innerHTML = ""
        toDoArray.map((item) => {
            // Aysu pen-de onclick hissesini yaza bilmemishdin muellim yazdi diqqet et:
            ul.innerHTML += `<li>${item.todo}  <div><i id="penn" onclick="getUpdate(${item.id})" class="fa-solid fa-pencil"></i><i onclick="getRemoveTodo(${item.id})" class="fa-solid fa-trash"></i></div>  </li>`
        })
    }
}

// sehife yuklenende ishe dushecek function:
window.onload = () => {
    getVisibleTodo()
}

const getRemoveTodo = (id) => {
    // console.log("remove func ishe dushdu", id);
    let toDoArray = JSON.parse(localStorage.getItem("todo"));
    //  console.log(toDoArray);
    let filterArray = toDoArray.filter((item) => item.id != id)
    localStorage.setItem("todo", JSON.stringify(filterArray))
    // console.log(filterArray);
    getVisibleTodo()
}



// bu hissedeki kodlari nezerden kecir
const getUpdate = (id) => {
    let toDoArray = JSON.parse(localStorage.getItem("todo"));
    let result = toDoArray.find((item) => item.id == id)
    let modal = document.querySelector(".modalContainer")
    modal.classList.add("activeModal")
    if (result) {
        let updateInput = document.getElementById("updateInput")
        updateInput.setAttribute("value", result.todo)
    }

    // updateInput.addEventListener("input",() =>{

    //     // console.log(updateInput.value);
    // })

    document.getElementById("save").addEventListener("click", () => {
        let updateInput = document.getElementById("updateInput")
        toDoArray.forEach((item) => item.id == result.id ? item.todo = updateInput.value : null)
        // console.log("aysu vallah isleyir ");
        localStorage.setItem("todo", JSON.stringify(toDoArray))
        getVisibleTodo()
        modal.classList.remove("activeModal")
        
    })

}

document.getElementById("allDelete").addEventListener("click", () => {
    localStorage.removeItem("todo")
    // localStorage.clear()
    getVisibleTodo()
})