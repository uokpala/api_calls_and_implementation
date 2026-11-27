const apiEndpoint = 'https://dummyjson.com/products';
 const container = document.getElementById('products-container');
 const statusBox = document.getElementById('status-box');


function renderProducts(productsList){
    container.innerHTML = productsList.map(product => 
        `
        <div class="product-card" id=product-${product.id}>
        <h3> #${product.id} - ${product.title} </h3> 
        <p>Category: ${product.category}</p>  <p><strong>Price: ${product.price}</strong></p>
         </div>
        `
     ).join('')
}


// get method. used to only retrieve information.

async function getProducts() {
      try {
     const res = await fetch(`${apiEndpoint}`);
     console.log(res)
     const data = await res.json();

     statusBox.innerHTML = `<strong> GET (${res.status}): </strong> Loaded ${data.products.length} products` 
     renderProducts(data.products);  

   } catch (error) {
    console.log(error.message)
   }
}



// post method. used for sending information.



