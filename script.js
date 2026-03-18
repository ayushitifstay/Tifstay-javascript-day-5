
//Calculating total cost on daily,weekly,and monthly basis
function TiffinCost(plan,days)
{
    let rate;
    if (plan=="daily")
    {
        rate=80;
    }
    else if (plan=="weekly")
    {
        rate=70;
    }
    else if (plan=="monthly")
    {
        rate=60;
    }
    else {
        console.log("invalid input");
    }
    return rate*days;
    
}
console.log("TiffinCost on Daily Basis= "+TiffinCost("daily",5));
console.log("TiffinCost on weekly Basis= "+TiffinCost("weekly",5));
console.log("TiffinCost on monthly Basis= "+TiffinCost("monthly",5));



//filtering pg's by budget 
pglist=[
    {name:"StayHomes",price:5000,amenities:["wifi","AC","housekeeping"]},
    {name:"lighthousePGs",price:6000,amenities:["wifi","AC","loundary"]},
    {name:"RaisoniPGs",price:4500,amenities:["wifi","AC"]},
    {name:"StableHomePGs",price:7000,amenities:["wifi","AC","housekeeping","parking"]},
];
function filterPGsByBudget(pglist, min, max){
    let rangeprice=[];
    for(let i=0; i<pglist.length;i++)  //condition for pg price
    {
        if(pglist[i].price>=min && pglist[i].price<=max)  //condition for pg price in list given
        {
            rangeprice.push(pglist[i]);
        }
    }
    return rangeprice;
}
console.log(filterPGsByBudget(pglist,5000,6000));
console.log(filterPGsByBudget(pglist,6000,7000));


//Get PG's by Amenity selected
let result=[];
function getPGsByAmenity(pglist, amenitiy){
    for(let i=0;i<pglist.length;i++)   //visiting each object in array
    {
        let pgamenity=pglist[i].amenities    //storing array of amenities in variable
        for(let j=0;j<pgamenity.length;j++)    //visiting amentities of every object
        {
            if(pgamenity[j].toLowerCase()===amenitiy.toLowerCase())    //converting into lowercase
            {
                result.push(pglist[i]);
            }
        }
    }
    return result;    
}
console.log("PGlist of having amenity wifi");
console.log(getPGsByAmenity(pglist,"wifi"));



//Tifsaty Conter
function tifstaycounter()
{
    for (let i=1; i<=50; i++)
    {
        if(i%3==0 && i%5==0)      //Divisible by 3 and 5 both
        {
            console.log("Tifstay");
        }
        else if(i%3==0)        //Divisible by 3 
        {
            console.log("Tiffin");
        }
        else if(i%5==0)        //Divisible by 5
        {
            console.log("Stay");
        }
        else{
            console.log(i);
        }
    }
    return "";
}
console.log(tifstaycounter());



//Generating Refferal Code
function generateReferralCode(username){
    let randomnum=Math.floor(Math.random()*(9999-1000))+1000;    //condition for defining code
    let refname=username.slice(0, 4).toUpperCase();           //converting to uppercase

    console.log(refname + "-" +randomnum);  
    return "";
}
console.log(generateReferralCode("Ayushi"));



//Calculating commission rate
function Commission(totalAmount, commissionRate)
{
    if(typeof(totalAmount)!=="number" || typeof(commissionRate)!=="number")
    {
        console.log("Invalid Input");
    }
    let grossAmount=totalAmount;          
    let commissionAmount=(commissionRate/100)*totalAmount;     //calculating commission rate
    let netAmount=totalAmount-commissionAmount;             //Calculating net ammount
    return{
        grossAmount:grossAmount,
        commissionAmount:commissionAmount,
        netAmount:netAmount
    }
}
console.log(Commission(5000,10));
