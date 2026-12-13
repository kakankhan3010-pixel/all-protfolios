let products=[]
async function fetchData(){
    let response= await fetch ('https://fakestoreapi.noksha.dev/api/products');
    let data = await response.json();
    console.log(data);
    products=data.data
    showProducts()
}

fetchData()


function showProducts(){
    let productList=document.getElementById("productList");
    if(productList){
        productList.innerHTML=""
        products.map(function(product, index){
            let item=`
              <div class="product">
                <img  src="${product.image}">
                <h2>${product._id}</h2>
                <h3>${product.title}</h3>
                <h4>${product.isNew}</h4>
                <p>${product.oldPrice}</p>
                <p>${product.price}</p>

                <button onclick="addToBuy(${index})"> Add To Buy</button>
              </div>
            `;

            productList.innerHTML+=item;
        })
    }
}

showProducts()

let cart =[];


function addToBuy(index){
    cart.push(cart[index]);
    localStorage.setItem("cart",JSON.stringify(cart));
    upToDateCart();
    alert("product are added")
}

function upToDateCart(){
    document.getElementById("cartCount").innerHTML= cart.lenght;
}

upToDateCart()


// 

