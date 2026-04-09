let btn1=document.querySelector("#btn1")
//btn1.onclick=(e)=>{
    //console.log(e);
    //console.log(e.type);
    //console.log(e.target);
    //console.log(e.clientX,e.clientY);
    let currmode="light";
    btn1.addEventListener("click",()=>{
        if(currmode==="light"){
            currmode="dark";
            document.querySelector("body").style.backgroundColor="black";
        }
    else{
        currmode="light";
        document.querySelector("body").style.backgroundColor="white";
    }

        console.log(currmode);
    });
    

    

//let div=document.querySelector("div");
//div.onmouseover=(e)=>{
    //console.log(e);
    //console.log(e.type);
    //console.log(e.target);
    //console.log(e.clientX,e.clientY);
    

   // console.log("hello!iam div");

//};
