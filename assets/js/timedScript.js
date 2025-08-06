const {ipcRenderer} = require('electron');

let form = document.querySelector("form");

form.addEventListener("submit" , function(e){
    e.preventDefault();
    let note = document.querySelector(".note").value;
        pickedHoures = document.querySelector(".pick-hours").value * 3600000;
        pickedMintes = document.querySelector(".pick-minutes").value * 60000;
        notificationDate = Date.now();

        notificationDate += (pickedHoures + pickedMintes);

        notificationDate = new Date(notificationDate);
        
        ipcRenderer.send('add-timed-note' , note ,notificationDate);
})