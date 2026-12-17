const form = document.querySelector("form");
const inp1 = document.querySelector("#name");
const inp2 = document.querySelector("#email");
const users = document.querySelector(".users");
const url = document.querySelector("#url")

let usersData = [
  {
    "id": 1,
    "name": "Aarav Sharma",
    "email": "aarav.sharma@example.com",
    "image": "https://i.pravatar.cc/150?img=12",
    "dob": "2003-05-14"
  },
  {
    "id": 2,
    "name": "Ananya Mehta",
    "email": "ananya.mehta@example.com",
    "image": "https://i.pravatar.cc/150?img=47",
    "dob": "2004-09-22"
  },
  {
    "id": 3,
    "name": "Rohan Verma",
    "email": "rohan.verma@example.com",
    "image": "https://i.pravatar.cc/150?img=33",
    "dob": "2002-12-08"
  },
  {
    "id": 4,
    "name": "Ishita Kapoor",
    "email": "ishita.kapoor@example.com",
    "image": "https://i.pravatar.cc/150?img=44",
    "dob": "2005-03-19"
  },
  {
    "id": 5,
    "name": "Kabir Singh",
    "email": "kabir.singh@example.com",
    "image": "https://i.pravatar.cc/150?img=68",
    "dob": "2003-11-27"
  }
]
var ui = () => {
  users.innerHTML="";
  usersData.forEach((elem, index)=> {
    users.innerHTML += `<div class="user-card">
            <div class="img-box">
                <img src="${elem.image}"
                alt = "image here"
                />
            </div>
            <div class="text">
                <h3>Name- ${elem.name}</h3>
                <p>Email- ${elem.email}</p>
            </div>
            <div class="actions">
                <button id="edit">Edit</button>
                <button onclick="deletecard(${index})" id="delete">Delete</button>
            </div>
        </div>`
})
}
ui();


form.addEventListener("submit", (events)=>{
    events.preventDefault();
    let name = inp1.value;
    let email = inp2.value;
    let image = url.value
    if(name.trim()==="" && email.trim()==="" && image.trim()==="") return;
    usersData.push({
      name,
      email, 
      image
});
ui();
        form.reset();
})
let deletecard = (index) =>{
  usersData.splice(index , 1)
  ui();
}