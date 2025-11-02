// var a=document.getElementById("app_mode");
// var flag=0;
// a.addEventListener("click",()=>{

// if(flag==0){

// }

// });
$(document).ready(function () {

    var mode = $("#app_mode");
    var flag = 0;
    var change = 0;

    mode.on("click", () => {
        if (flag == 0) {
            $(":root").css("transition", "0.5s all");
            $(":root").css("--bg_color", "black");
            $(":root").css("--color", "white");
            $(":root").css("--btn_bg", "brown");
            mode.html(" <i class='bi bi-brightness-high'></i>");
            flag = 1;


        } else {
            $(":root").css("transition", "0.5s all");
            $(":root").css("--btn_bg", "white");
            $(":root").css("--bg_color", "white");
            $(":root").css("--color", "black");
            $(":root").css("--btn_bg", "rgb(219, 214, 214)");
            mode.html("  <i class='bi bi-cloud-sun'></i>");
            flag = 0;
        }



    });






});