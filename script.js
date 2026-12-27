document.getElementById("nameForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("username").value.trim();

    if (name !== "") {
        document.getElementById("greeting").innerText =
            "Hello, " + name + "!";
    }

});
