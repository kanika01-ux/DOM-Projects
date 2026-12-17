
// const inp = document.querySelector("input");
// const btn = document.querySelector("#add");
// const todoBox = document.querySelector(".todo-list");

// btn.addEventListener("click", () => {
//     const value = inp.value;

//     // This will eliminate spaces as well as empty list items
//     if (value.trim() === "") return;

//     todoBox.innerHTML += `
//         <div class="li">
//             <h3>${value}</h3>
//             <div>
//                 <button class="btn edit">Edit</button>
//                 <button class="btn del">Delete</button>
//             </div>
//         </div>`;

//     // After adding the task, clear the input box
//     inp.value = "";
// });



const inp = document.querySelector("input")
const btn = document.querySelector("#add")
const todo = document.querySelector(".todo-list")

btn.addEventListener("click", ()=>{
    let value = inp.value;
    if(value.trim()==="") return;
    let div = document.createElement("div");
    //div ko class di
    div.setAttribute("class", "li")
    //we can also give div class by
    //div.className = "li";
    let heading = document.createElement("h3");
    //now i want h3 mai value aa jaye input ki
    heading.textContent = value;

    let boxdiv = document.createElement("div");
    let edit = document.createElement("button");
    edit.className = "btn edit";
    
    edit.textContent = "Edit";
    let del = document.createElement('button');
    del.className = "btn del";
    del.textContent = "Delete";

    boxdiv.append(edit, del)


    //now we will append everthing in correct order
    div.append(heading, boxdiv);
    todo.appendChild(div);
    
    inp.value = ""

})


//delete the task
