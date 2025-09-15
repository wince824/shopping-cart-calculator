// items available at the shop and the prices 
let itemNames = ["Apples", "Pears", "Eggs", "Rice"];
let prices = [100, 200, 300, 400];

//when one enters the online shopping app, they add the items available to cart and quantity
let cartItems = []
let cartQuantity = []

// they should be able to display all available items and display
function displayItems(){
    for (let i=0 ; i<itemNames.length; i++){
    
   //alert((i + 1) + ". " + itemNames[i] + " - Kshs" + prices[i]);
   console.log((i + 1) + ". " + itemNames[i] + " - Kshs" + prices[i]);
}
}

//adding an item to cart function 
function addToCart(){
   let order = prompt ("Welcome back, what item would you want to order ?")
  
  if(itemNames.includes(order)){
    let quantity = prompt ("How many of these would you want ?")
    alert("Thanks for purchasing with us" )
    
    cartItems.push(order)
    cartQuantity.push(quantity)
    
    
  }
  else {
    alert("Sorry, the item is out of stock !")
  }
  
} 

//view cart functions
function viewCart(){  
    if (cartItems.length == 0){     
        console.log("Your Cart is empty")  
    } else {         
        let cartTotal = 0; 
        
        // Finding item in cart         
        for (let i = 0; i < cartItems.length; i++) {             
            let itemName = cartItems[i];             
            let quantity = cartQuantity[i];                          
            
            // Find the price of this item             
            let itemPrice = 0;             
            for (let j = 0; j < itemNames.length; j++) {                 
                if (itemNames[j] === itemName) {                     
                    itemPrice = prices[j];                     
                    break;                 
                }             
            }             
            //total amount
            let itemTotal = quantity * itemPrice;
            cartTotal = cartTotal + itemTotal; // Add each item to cart total
                          
                   
        }
        
        console.log("Cart total before discount: Kshs" + cartTotal);
        // Call calculateDiscount from inside viewCart where cartTotal exists
        calculateDiscount(cartTotal);
    }          
}  

function calculateDiscount(totalPrice){         
    let discount = 0;         
    if (totalPrice < 1000){             
        discount = (20/100)*totalPrice;         
    } else {            
        discount = (50/100)*totalPrice;  
    }               
    //total after discount
    let newTotalPrice = totalPrice - discount;   
    console.log("Price after discount: Kshs" + newTotalPrice);     
} 


displayItems()
addToCart()
viewCart()

