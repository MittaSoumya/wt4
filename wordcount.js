function count(){
let a=document.getElementById("pro").value;
let c=0;
let w=1;
let line=1;
for(let i=0;i<a.length;i++){
    c=c+1;
}
for(let i=0;i<a.length;i++){
    if(a[i]===' '|| a[i]==='\n' || a[i]==='\t'){
       w= w+1;
    }
}
for(let i=0;i<a.length;i++){
    if(a[i]==='\n'){
        line=line+1;
    }
}
 
 document.getElementById("words").value = w;
 document.getElementById("characters").value = c;
 document.getElementById("lines").value = line;
}




