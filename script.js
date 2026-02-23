function alertMe() {
    var name = document.getElementById("nameInput").value;
    alert("Hi " + name + "!");
}


function changeColor() {
    var currentColor = document.body.style.backgroundColor;

    if (currentColor == "green") {
        document.body.style.backgroundColor = "blue";
    } else {
        document.body.style.backgroundColor = "green";
    }
}


function validateText() {
    var text = document.getElementById("textInput").value;
    var validation = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;

    if (validation.test(text)) {
        alert("Special character detected!");
    } else {
        alert("Text is valid!");
    }
}


function addText() {
    var heading = document.getElementById("mainHeading");
    heading.innerHTML = heading.innerHTML + " Add Text";
}