

function getBirth(){
   const dateBirth = document.getElementById("date-birth");
   const output = document.getElementById("resulta");
   const selectedDate = new Date(dateBirth.value);
   const today = new Date();


   if(isNaN(selectedDate)){
    console.log("Invalid date");
    return;
   }
   
   const differenceInDays = selectedDate.getDay() - today.getDay() ;
   const differenceInYears = today.getFullYear() - selectedDate.getFullYear();
   let monthDifference = today.getMonth() - selectedDate.getMonth();
   output.innerHTML = `You are ${differenceInYears} years ${monthDifference} months ${differenceInDays} days old`;


   
}

const calcu_btn = document.getElementById("calcu2");
calcu_btn.addEventListener('click', ()=>{
    getBirth();
});

