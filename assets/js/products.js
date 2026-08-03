let products = [];


// Charger les produits

fetch("data/products.json")

.then(response => response.json())

.then(data => {

    products = data;

    displayProducts(products);

});




// Afficher les produits

function displayProducts(products){


    const container =
    document.getElementById("products-container");


    container.innerHTML="";


    products.forEach(product=>{


        const card = document.createElement("div");


        card.classList.add("product-card");


        card.innerHTML = `

            <img src="${product.image}" 
            alt="${product.name}">


            <h3>
            ${product.name}
            </h3>


            <p>
            ${product.brand}
            </p>


          <strong class="price">
    ${Number(product.price)
    .toLocaleString()} FCFA
</strong>

            <a href="https://wa.me/221771025939"
            class="btn-product">

            Commander

            </a>

        `;


        container.appendChild(card);


    });


}




// Filtrer les produits


const filterButtons =
document.querySelectorAll(".categories button");



filterButtons.forEach(button=>{


button.addEventListener("click",()=>{


    const category =
    button.dataset.category;



    if(category==="all"){


        displayProducts(products);


    }

    else{


        const filtered =
        products.filter(product=>
        product.category===category
        );


        displayProducts(filtered);


    }



});


});