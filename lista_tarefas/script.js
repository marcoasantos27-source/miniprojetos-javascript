var input = document.getElementById("taskInput");
var btn = document.getElementById("addTaskBtn");
var lista = document.getElementById("taskList");

btn.addEventListener("click", function () {
    if (input.value.trim() === "") return;

    var li = document.createElement("li");
    li.textContent = input.value + " ";

    var btnRemover = document.createElement("button");
    btnRemover.innerHTML = "&times;";

    btnRemover.addEventListener("click", function () {
        lista.removeChild(li);
    });

    li.appendChild(btnRemover);
    lista.appendChild(li);

    input.value = "";
    input.focus();
});