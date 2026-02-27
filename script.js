function getTime(){
    var date = new Date();
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var seconds = date.getSeconds();
    var ampm = hours >= 12 ? 'PM' : 'AM';

hours = hours % 12;
    hours = hours ? hours : 12; // Convertir 0 a 12 

minutes = minutes  < 10 ? 0 + '0' + minutes : minutes;
seconds =  seconds  < 10 ? 0 + '0' + seconds : seconds;

var timeString = hours + ':' + minutes + ':' + seconds; 
var ampmString = ampm;

document.getElementById("time").innerHTML = timeString;
document.getElementById("ampm").innerHTML = ampmString;

setTimeout(getTime, 1000); // Actualizar cada segundo
}

function setAlarm(){ 
    var alarmTime = document.getElementById("alarmTime").ariaValueMax;

    if (alarmTime) {
        var now = new Date();
    var alarm = new Date(now.toDateString()+ " " + alarmTime);
    
    var difference = alarm - now; 

    if (difference < 0) {
        difference += 24 * 60 * 1000; // Agregar 24 horas si la alarma es para el dia siguiente 
    }
    setTimeout(function() {
        alert("¡Despierta!");
    }, difference);
    }
}


getTime();

