var names=["Ali","Ahmad","Murtaza","Raza","Zain","Hassan","Amjad"]


function name_Present()
{
let name=document.getElementById("EmployName").value;
let found=false;

for(let i = 0; i < names.length; i++)
    {
if(names[i].toLowerCase() === name.toLowerCase()){
found=true;
break;
}
}
if(found)
    {
    document.getElementById("result").innerHTML="Present"
    document.getElementById("result").style.color="green"
    }
else{
    document.getElementById("result").innerHTML = "Absent";
    document.getElementById("result").style.color = "red";
    }
}

