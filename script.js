container = document.querySelector(".container");

for (let i = 0; i < 10; i++){
    for(let j = 0; j < 10; j++){
        box = document.createElement("div");
        box.style.width = "10%";
        box.style.height = "10%";
        box.style.backgroundColor = "white";
        box.style.border = "1px solid black"
        container.appendChild(box);
    }
}

const boxes = document.querySelectorAll(".container div")
boxes.forEach(box => {
    box.addEventListener("mouseenter", event => {
        event.target.style.backgroundColor = "black";
    })
})