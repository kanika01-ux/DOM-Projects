const main = document.querySelector("main")
const btn = document.querySelector("button")
const timer = document.querySelector("#timer")
const overlay = document.querySelector("#overlay")


const box = document.createElement("div");

const scoree = document.querySelector("#score")
//add class name box in div
box.classList.add("box")


//box random jagha place ho rha h
let interval;
let time = 0;
let score = 0
let isclicked = true;


const randomColor = ()=>{
    let r = Math.floor(Math.random() *256)
    let g = Math.floor(Math.random() *256)
    let b = Math.floor(Math.random() *256)

    //this will return rgb(244, 0 ,0)
    return `rgb(${r}, ${g}, ${b})`;
}
const randomBox = ()=>{
    //element create kia h dynamically then we need to also append or add than in html
    //else it won't show
    isclicked = false;
    box.style.display = "flex"
    box.style.backgroundColor = randomColor();
    main.append(box)

    //this give ht and wt in px
    let mainW = main.clientWidth - box.offsetWidth;
    let mainH = main.clientHeight - box.offsetHeight;

        const rX = Math.random() *mainW;
        const rY = Math.random() *mainH;
        box.style.top = `${rY}px`;
        box.style.left = `${rX}px`;
}




btn.addEventListener("click", ()=>{
    clearInterval(interval)

    //now we want jaise hi button click ho waise hi timer chal jaye
    //and box random jagha place ho

    time = 0;
    score = 0;
    timer.textContent = time;
    scoree.textContent = score;
    overlay.style.display = "none";

    interval = setInterval(()=>{
        time +=1;
        timer.textContent = time;
        randomBox()
    },1000)

    //now agar baar baar click karege toh baar baar interval renew hoga
    //so for that we want if hum bohot baar click kare start per then
    //for this we will right on top clearInterval()

    //now we want jab jab box per click kare score update ho
    // Keep this event listener outside the button event

    //Game Over after 10 seconds
    setTimeout(() => {
        clearInterval(interval)
        overlay.style.display = "flex"

        //now we want to hide game over after 3 sec
        setTimeout(()=>{
            time = 0;
            score = 0;

            overlay.style.display = "none"

            timer.textContent = time;
            scoree.textContent = score;
            box.style.display = "none"

        },3000);

    },10000);

})


//now we want jab jab box per click kare score update ho
box.addEventListener("click", ()=>{
    //isclicked will make sure ek ke liye ek baar hi chale
    if(!isclicked){
        score +=1;
    scoree.textContent = score

    isclicked = true;
    }
    
})