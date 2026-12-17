// Funció que retorna el nom del dia de la setmana segons un número (1 = diumenge ... 7 = dissabte)
function dia(numero) {
    switch (numero) {
        case 1: return "diumenge";
        case 2: return "dilluns";
        case 3: return "dimarts";
        case 4: return "dimecres";
        case 5: return "dijous";
        case 6: return "divendres";
        case 7: return "dissabte";
    }
}

// Funció que retorna el nom del mes segons un número (1 = gener ... 12 = desembre)
function mes(numero) {
    switch (numero) {
        case 1: return "gener";
        case 2: return "febrer";
        case 3: return "març";
        case 4: return "abril";
        case 5: return "maig";
        case 6: return "juny";
        case 7: return "juliol";
        case 8: return "agost";
        case 9: return "setembre";
        case 10: return "octubre";
        case 11: return "novembre";
        case 12: return "desembre";
    }
}

// Cream un objecte Date amb la data i hora actuals del sistema
var data = new Date();

// Mostram la informació per pantalla amb document.write()
// Sumam 1 a getDay() i getMonth() perquè en JavaScript comencen en 0
document.write("Dia de la setmana: " + dia(data.getDay() + 1) + "<br>");
document.write("Dia del mes: " + data.getDate() + "<br>");
document.write("Mes: " + mes(data.getMonth() + 1) + "<br>");
document.write("Any: " + data.getFullYear() + "<br>");
document.write("Hora: " + data.getHours() + "<br>");
document.write("Minuts: " + data.getMinutes() + "<br>");
document.write("Segons: " + data.getSeconds() + "<br>");