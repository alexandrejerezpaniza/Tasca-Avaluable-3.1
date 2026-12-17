// Array amb el nom de tots els mesos de l'any
var mesos = ["gener","febrer","març","abril","maig","juny","juliol","agost","setembre","octubre","novembre","desembre"];

// Demanam un número de l'1 al 12 a l'usuari
var numero = Number(prompt("Introdueix un número de mes (de l'1 al 12):"));

// Comprovam que el número estigui dins del rang vàlid i mostram el mes corresponent
// Restam 1 perquè els arrays comencen a la posició 0
if (numero >= 1 && numero <= 12) {
    alert(mesos[numero - 1]);
} else {
    alert("Número no vàlid. Ha de ser entre 1 i 12.");
}