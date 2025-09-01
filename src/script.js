 let hrs = document.getElementById("hrs");
 let min = document.getElementById("min");
 let sec = document.getElementById("sec");
/*Date() function is used to get the current time, day, date, month, year */
 

/* 
hrs.innerHTML = currentTime.getHours();
min.innerHTML = currentTime.getMinutes();
sec.innerHTML = currentTime.getSeconds();   

These lines only show the current time but it dosen't change or doesn't update by 
itself. 
for updating the time with particular time whe should  use" setInteraval()" function.
*/ 

setInterval(() =>{
      let currentTime = new Date();

hrs.innerHTML = (currentTime.getHours() < 10 ? "0" : "") + currentTime.getHours();
min.innerHTML = (currentTime.getMinutes() < 10 ? "0" : "") + currentTime.getMinutes();
sec.innerHTML = (currentTime.getSeconds() < 10 ? "0" : "") + currentTime.getSeconds();

/*And it is showing in the single digit form so now im going to change the single digit
to double digit by using small urnary condition statement..
(currentTime.getHours()  < 10 ? "0"  : "") + currentTime.getHours();
*/
}, 1000) 



