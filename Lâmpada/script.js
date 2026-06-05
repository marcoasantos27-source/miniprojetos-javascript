const lamp = document.getElementById("lamp");

let ligado = false;

lamp.addEventListener("click", function () {
    if (ligado === false) {
        lamp.src = "assets/lamp_on.png";
        lamp.alt = "Lâmpada acesa";

        document.body.style.background =
            "radial-gradient(circle, #fff7b0 20%, #f5c842 60%, #222 100%)";

        ligado = true;
    } else {
        lamp.src = "assets/lamp_off.png";
        lamp.alt = "Lâmpada apagada";

        document.body.style.background =
            "radial-gradient(circle, white 8%, black 100%)";

        ligado = false;
    }
});