function sorta(){
    let arr=document.getElementById("arr1").value;
    arr.split('');
    let a=new Array();
    for(let i=0;i<arr.length;i++){
        a[i]=parseInt(arr[i]);
    }
      a.sort();
    a.reverse();
    //console.log(a);
    for(let i=0;i<a.length;i++)
        {
     
     document.getElementById("arr2").value += a[i];
    }
    }
