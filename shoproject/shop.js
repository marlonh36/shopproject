const items = [
    {
        name: "shirt",
        category: "clothing",
        price: 10
    },
    {
        name: "pants",
        category: "clothing",
        price: 20
    },
    {
        name: "socks",
        category: "clothing",
        price: 5 
    },
    {
        name: "underwear",
        category: "clothing",
        price: 5 
    },
    {
        name: "wallet",
        category: "storage",
        price: 7 
    },
    {
        name: "backpack",
        category: "storage",
        price: 30
    },
    {
        name: "purse",
        category: "storage",
        price: 50
    },
    {
        name: "fanny pack",
        category: "storage",
        price: 30 
    },
    {
        name: "sunglasses",
        category: "accessories",
        price: 100 
    },
    {
        name: "watch",
        category: "accessories",
        price: 500
    },
    {
        name: "bracelet",
        category: "accessories",
        price: 1000
    },
    {
        name: "necklace",
        category: "accessories",
        price: 2000 
    },
    {
        name: "beanie",
        category: "winter",
        price: 6 
    },
    {
        name: "earmuffs",
        category: "winter",
        price: 12 
    },
    {
        name: "scarf",
        category: "winter",
        price: 6 
    },
    {
        name: "gloves",
        category: "winter",
        price: 6
    },
    {
        name: "sneakers",
        category: "footwear",
        price: 80 
    },
    {
        name: "crocs",
        category: "footwear",
        price: 60 
    },
    {
        name: "boots",
        category: "footwear",
        price: 150 
    },
    {
        name: "sandals",
        category: "footwear",
        price: 25 
    },
]




//make 1 html card, comment it out
//select the container
//forEach on items to inject to screen
//select add cart buttons


//make sure to use a class instead


function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card" data-item="${item.name}">
        <h2 class="card-title">${item.name}</h2>
        <img class= "card-img" src="${item.name}.png" alt="" />
        <p> $${item.price}</p>
        <button id="btn" class="card-btn">Add to cart</button>
        <button class="cart"> <img class= "cart-img" src="cart.png" alt=""/> Your Cart: (${cart.length} items) $${totalprice}</button>
      </div> `,
  );
}

/* function cart(s) {
    const container = document.querySelector(".hero-content");
  container.insertAdjacentHTML(
    "beforeend",
    `<button class="cart"> <img class= "cart-img" src="cart.png" alt=""/> Your Cart: ${s}</button>`
  );
} */




const buttons = document.querySelectorAll("button");
console.log(buttons);
buttons.forEach((button) =>
button.addEventListener("click", function (event) {
  console.log(event.target.closest(".card").getAttribute("data-item"));
}),
)
//Since your product buttons are created dynamically inside inject(), selecting a .card-btn 
// before items.forEach(inject) runs won’t find one. You don’t need a btn variable here—use a click listener 
// on the container instead. In shop.js, remove the undefined btn.addEventListener(...) and replace the later buttons listener with:
const container = document.querySelector(".container");
container.addEventListener("click", function (event) {
  const button = event.target.closest(".card-btn");
  if (!button) return;

  const card = button.closest(".card");
  console.log(card.dataset.item);
});
//This handles clicks on product buttons, including ones added later, and ignores your category buttons.


const cart = []

function addcart(item) {
cart.push(item)
}

/* function removecart(item) {
cart.pop(item.item)
} */

let totalprice = 0
function addtotalprice() {
for(let i = 0; i<cart.length; i++) {
    totalprice = totalprice+cart[i].price
    }
}
/* 
console.log(items[7].item) */
addcart(items[1])
addcart(items[1])
addcart(items[1])
addcart(items[1])
addcart(items[1])
addtotalprice()
/* removecart(items[3]) */

items.forEach(inject)
console.log(i)
console.log(cart)
console.log(totalprice)
cart(5)





