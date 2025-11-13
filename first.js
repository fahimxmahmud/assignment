function totalFine(ticketPrice){
    if(ticketPrice <= 0 || typeof ticketPrice !== "number"){
return "invalidd";
    }

const totalPirce = ticketPrice + ticketPrice * (20/100) + 30;
    return totalPirce;
    
}

const price = totalFine(200);
const price1 = totalFine(0);
const price2 = totalFine(50);
const price3 = totalFine(552);
const price4 = totalFine(-35);
const price5 = totalFine("54");
const price6 = totalFine("gorib ticket kati nai");
console.log(price, price1, price2, price3, price4, price5, price6);