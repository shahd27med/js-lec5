

document.querySelector("#formlist").addEventListener("submit" ,toToList);



function toToList(event){
    var works = document.querySelector("#works").value;
    var result = document.querySelector("#result");  //ul

    if(works==""){
        alert("Enter Value");
        event.preventDefault();
        // return false;
    }else{

        var myLi = document.createElement("li");   //<li></li>
        myLi.innerHTML = works ; 
        result.appendChild(myLi);
        document.querySelector("#works").value ="";
        event.preventDefault();
        // return false ;   

    
        // create delbtn
        
        var delBtn = document.createElement("button");
        delBtn.innerHTML = "Delete";
        delBtn.classList.add("btn","btn-danger", "ml-2", "mb-2");

        delBtn.addEventListener("click", function(){
            myLi.remove();
        });

        myLi.appendChild(delBtn);
        result.appendChild(myLi);

    }


}