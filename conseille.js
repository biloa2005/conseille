var button= document.querySelector(".generer");
var boite=document.querySelector(".boite");

button.onclick= function(){
    var url=" https://api.adviceslip.com/advice";
    fetch(url).then((response)=>
    response.json().then((data)=>
    {
        console.log(data)
        boite.innerHTML = `${data.slip.advice}`
    }
    ));

}