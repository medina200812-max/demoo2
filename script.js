const dark=document.querySelector('.dark')
const light=document.querySelector('.light')
let typeInput=document.getElementById("result")



dark.addEventListener('click', function(){
    document.body.style.backgroundColor="black";
    document.body.style.color="white";
})
light.addEventListener('click', function(){
    document.body.style.backgroundColor="white";
    document.body.style.color="black";
})

const input = document.getElementById("type");
const results = document.querySelectorAll(".result");

input.addEventListener("input", () => {
    results.forEach(item => {
        item.textContent = input.value || "hello world";
    });
});
