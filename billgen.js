

var sum1=[]
const print=document.getElementById("print")

print.addEventListener("click",function printbill(){
  window.print();
})


function addnewitem(){

    
    const num1 = Number(document.getElementById("num").value)
    const item1 = document.getElementById("name").value
    const quantity=Number(document.getElementById("quantity").value)

    


    if (num1 == 0){
        bill.innerHTML="please enter price of item"

    }else{

      sum1.push({name:item1,cost:num1,quantity:quantity})
    document.getElementById("num").value ="";
    document.getElementById("name").value ="";
    document.getElementById("quantity").value="";
    console.log("sum1:"+ sum1)
    }
    



}
function sum(){
   var total=0
  for( var i=0;i<sum1.length ; i++){
   total +=sum1[i].cost*sum1[i].quantity
   console.log("total :"+total)
   console.log("sum1:"+ sum1[i].cost)

  }
bill.innerHTML = total;
}

function display(){
  var item =""
  var total=0
  for(var i = 0; i<sum1.length;i++)
  {
     item += sum1[i].name +"----"+ sum1[i].cost+ "------"+ sum1[i].quantity+"<br>" 
     total +=          sum1[i].cost*sum1[i].quantity




  }
  document.getElementById("itemname").innerHTML=item
  document.getElementById("totalprices").innerHTML="the total bill is: ₹" + total
}
function clearbill(){

    sum1=[]
    console.log("sum1:"+ sum1+"empty")
    document.getElementById("itemname").innerHTML=""
    document.getElementById("totalprices").innerHTML=""
    document.getElementById("bill").innerHTML="";  
}