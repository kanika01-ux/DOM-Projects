const createbtn = document.querySelector("#create")
const formdiv = document.querySelector(".form")
const closebtn = document.querySelector("#close")
const productDiv = document.querySelector(".products")
const form = document.querySelector("form")


//yeh line hame local storage ka data de rhi h
//and this will make sure 
//agar hum dusri image dale toh woh first wali se swap na ho jayega
//basically local storage data store nhi karta so we will getItem from local storage so that phele wala data fetch ho jaye

//here also if local storage is empty get item will return null
//and null per for each chal hi nhi sakta h

//for this problem we will add || []
//this will make sure agar getItem mai null aa gya then 
//[] empty arr joh ki ek truth value hai woh aa jayegi
const productArr = JSON.parse(localStorage.getItem("products")) || [];

let updateIndex =null;

//Now you might be thinking create element ke through kar lege
//as there are so many elements, it would be much harder to append each element
//we the ui fx we will add products dynamically into productdiv
 let ui = () => {
    productDiv.innerHTML = "";

    productArr.forEach((elem, index) => {
        productDiv.innerHTML += `
            <div class="product-card">
                <div class="img">
                    <img src="${elem.image}" alt="">
                </div>

                <div class="text">
                    <h3>${elem.productName}</h3>
                    <p>${elem.description}</p>
                    <p>${elem.price}</p>
                </div>

                <div class="btns">
                    <button onclick ="updateProduct('${elem.productName}')" id="update">Update</button>
                    <button onclick = "deleteProduct(${index})" id="delete">Delete</button>
                </div>
            </div>
        `;
    });
};

ui();

createbtn.addEventListener("click", ()=>{
    //this will help us 
    //when we will click on createbtn then form will appear
    //per yeh aa jayega fir jayega nhi
    formdiv.style.display = "flex";
})

closebtn.addEventListener("click", ()=>{
    //now on clicking cross icon form will be closed
    formdiv.style.display = "none";
})

form.addEventListener("submit", (event)=>{
    event.preventDefault();

    let productName = event.target[0].value;
    let description = event.target[1].value;
    let price = event.target[2].value;
    let image = event.target[3].value;

    //now we want blank form submit na ho
    //for this we can add required in the input
    //or we can:
    //here .trim() will remove the spaces  
    if(productName.trim()==="" || description.trim()===""|| price.trim()==="" || image.trim()===""){
        alert("please fill all the fields")
        return;
    }

    //it will create a key value pair where 
    //key will be the productName and value will be its correspoding value
    let obj = {
        productName,
        description, 
        price,
        image
    };

    if(updateIndex !=null){
        //agar hum update karege toh this will make sure new product na bane
        //uss product mai hi update ho
        //so for this we have intilized updateIndex with null in the beg 
        //and we are finding the index through findIndex
        //if we got the index then we will update that index only
        productArr[updateIndex] = obj;
        updateIndex = null;

        localStorage.setItem("products", JSON.stringify(productArr));
    }
    else{
        //push obj in empty arr   
        productArr.push(obj);
        //so now we want ki jab jab hum reload kare page data gaya na ho
    //for that we will push data in local localStorage
    //in case hum data load karege then data gayab ho jayga but local storage mai rahega

    localStorage.setItem("products", JSON.stringify(productArr));
    }


    
    


    ui(); 

    console.log(productArr)

    //bar bar ek hi value push nhi karega  
    form.reset();

    formdiv.style.display = "none";
})

const updateProduct = (name) =>{

    //on clicking the update btn this will show the update form
    formdiv.style.display = "flex";

    //here we will use find to find the entire product data throug productName
    //here product will return the object which will show entire datea
    let product = productArr.find((elem)=> elem.productName === name);
    updateIndex = productArr.findIndex((elem)=> elem.productName === name);
    //now we will set the form inputs as product values which we got from the find 
    form[0].value = product.productName
    form[1].value = product.description
    form[2].value = product.price
    form[3].value = product.image 


}

const deleteProduct = (index)=>{
    productArr.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(productArr))
    //the ui fx will show rest of the ui after deletion
    ui();
}



// let data = [
//     {
//         name : "Kanika",
//         age : 20,
//         place : "jaipur"
//     }
// ]

// localStorage.setItem("cutus", JSON.stringify(data));
// const lsd = localStorage.getItem("cutus")
// let value = JSON.parse(lsd)
// console.log(value)

// localStorage.removeItem("cutus")