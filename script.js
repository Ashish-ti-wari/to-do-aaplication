const input = document.getElementById("input");
const text = document.querySelector(".text");
const btn = document.getElementById("btn");

btn.addEventListener("click",btnclick);
function btnclick(){
    if( input.value == "" ){
       alert("Enter Value to add task");
    }else{
        let list_li = document.createElement('li');
        list_li.innerHTML = ` <span>${input.value}</span> <i class="fa-solid fa-x"></i> `
        text.appendChild(list_li);
        input.value = "" ;

          // delete the li items
        list_li.querySelector('i').addEventListener('click', remove)
        function remove(){
         list_li.remove();

}
    }
   


}
