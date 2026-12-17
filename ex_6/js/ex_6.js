// Funció que calcula la lletra del DNI a partir del número
function lletraDni(numero) {
    // Cadena ordenada amb les 23 lletres oficials del DNI
    var lletres = "TRWAGMYFPDXBNJZSQVHLCKET";
    
    // Calculam el residu de dividir el número del DNI entre 23
    var residu = numero % 23;
    
    // Obtenim la lletra corresponent a la posició indicada pel residu
    var lletra = lletres.charAt(residu);
    
    return lletra;
}

// Demanam el número del DNI a l'usuari (sense la lletra)
var numDni = Number(prompt("Introdueix el número del teu DNI (sense la lletra):"));

// Cridam a la funció i guardam la lletra obtinguda
var resultat = lletraDni(numDni);

// Mostram el resultat final amb un alert
alert("La seva lletra és " + resultat);