const name_input = document.querySelector(".user-name");
const email_input = document.querySelector(".user-email");
const pass_input = document.querySelector(".user-pass");

function inputHandlerFocus(lable_className , new_lable_className) {
    const lable = document.querySelector(lable_className);
    if (!lable.classList.contains(new_lable_className)) {
        lable.classList.add(new_lable_className);
    }


}
function inputHandlerUnfocus(lable_className , new_lable_className , element) {
    const lable = document.querySelector(lable_className);
    console.log("worked");

    if (lable.classList.contains(new_lable_className) && element.value == "") {
        lable.classList.remove(new_lable_className);
    }
}


pass_input.addEventListener("focus", function () { inputHandlerFocus(".pass_lable" , "pass_lable_focus") });
pass_input.addEventListener("blur", function () { inputHandlerUnfocus(".pass_lable" , "pass_lable_focus" , pass_input) });
email_input.addEventListener("focus", function () { inputHandlerFocus(".email_lable" , "email_lable_focus") });
email_input.addEventListener("blur", function () { inputHandlerUnfocus(".email_lable" , "email_lable_focus" , email_input) });
name_input.addEventListener("focus", function () { inputHandlerFocus(".name_lable" , "name_lable_focus") });
name_input.addEventListener("blur", function () { inputHandlerUnfocus(".name_lable" , "name_lable_focus") });