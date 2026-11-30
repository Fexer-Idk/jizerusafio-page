
(function () {
    if (window.JizeruTecladoHTML5) return;

    window.JizeruTecladoHTML5 = {
        input: null,
        texto: "",

        // =====================================
        // CREAR CAMPO HTML
        // =====================================

        crear: function () {

            if (this.input) return;

            var campo = document.createElement("input");

            campo.type = "text";
            campo.maxLength = 16;
            campo.autocomplete = "off";
            campo.autocapitalize = "none";
            campo.spellcheck = false;

            campo.style.position = "fixed";
            campo.style.left = "50%";
            campo.style.top = "50%";
            campo.style.transform = "translate(-50%, -50%)";

            campo.style.width = "300px";
            campo.style.height = "50px";
            campo.style.padding = "8px";
            campo.style.boxSizing = "border-box";

            campo.style.opacity = "1";
            campo.style.visibility = "visible";
            campo.style.display = "block";

            campo.style.background = "#ffffff";
            campo.style.color = "#000000";
            campo.style.border = "3px solid #ffcc00";
            campo.style.borderRadius = "8px";
            campo.style.fontSize = "20px";

            campo.style.zIndex = "999999";
            campo.style.pointerEvents = "auto";
// =====================================
// DETECTAR CLIC DIRECTO EN EL CAMPO
// =====================================

campo.addEventListener("pointerdown", function (evento) {

    // Evitar que el clic llegue al juego
    evento.stopPropagation();

    // Solicitar el enfoque directamente al navegador
    campo.focus();

});

// =====================================
// DETECTAR ESCRITURA
// =====================================

campo.addEventListener("input", function () {

    window.JizeruTecladoHTML5.texto = campo.value;

});
            });

            document.body.appendChild(campo);

            this.input = campo;
        },

        // =====================================
        // ABRIR TECLADO
        // =====================================

        abrir: function (nombreInicial) {

            this.crear();

            this.texto = nombreInicial || "";
            this.input.value = this.texto;


        },

        // =====================================
        // OBTENER TEXTO
        // =====================================

        obtener: function () {
            return this.input ? this.input.value : "";
        },

        // =====================================
        // CERRAR TECLADO
        // =====================================

        cerrar: function () {

            if (this.input) {
                this.texto = this.input.value;
                this.input.blur();
            }
        }
    };

})();


// =====================================
// FUNCIONES EXPUESTAS A GAMEMAKER
// =====================================

function jizeru_teclado_abrir(argument0) {

    if (window.JizeruTecladoHTML5) {
        window.JizeruTecladoHTML5.abrir(argument0);
    }

    return "";
}

function jizeru_teclado_obtener() {

    if (window.JizeruTecladoHTML5) {
        return window.JizeruTecladoHTML5.obtener();
    }

    return "";
}

function jizeru_teclado_cerrar() {

    if (window.JizeruTecladoHTML5) {
        window.JizeruTecladoHTML5.cerrar();
    }

    return "";
}
