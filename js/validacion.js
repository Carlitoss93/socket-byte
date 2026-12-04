// valida los campos vacios del formulario de contacto
function validarContacto() {
    let nombre = document.forms["formContacto"]["nombre"].value;
    let apellido = document.forms["formContacto"]["apellido"].value;
    let email = document.forms["formContacto"]["email"].value;
    let comentario = document.forms["formContacto"]["comentario"].value;

    if (nombre == "") {
        alert("El nombre es obligatorio");
        return false;
    }
    if (apellido == "") {
        alert("El apellido es obligatorio");
        return false;
    }
    if (email == "") {
        alert("El email es obligatorio");
        return false;
    }
    if (comentario == "") {
        alert("Escribe un comentario");
        return false;
    }
}

// valida los campos vacios del login
function validarLogin() {
    let usuario = document.forms["formLogin"]["usuario"].value;
    let password = document.forms["formLogin"]["password"].value;

    if (usuario == "") {
        alert("Introduce tu email o usuario");
        return false;
    }
    if (password == "") {
        alert("Introduce tu contraseña");
        return false;
    }
}
