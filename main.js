function getData(url) {
  return new Promise(function(resolve, reject) {
    const obj = new XMLHttpRequest();
    obj.open("GET", url);
    obj.onload = function () {
      if (obj.status === 200) {
        resolve(JSON.parse(obj.responseText));
      } else {
        reject("Failed");
      }
    };
    obj.onerror = function () {
      reject("Network error");
    };
    obj.send();
  });
}

function renderProducts(products) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  products.forEach(product => {
    const productCard = document.createElement("div");
    productCard.className = "bg-white rounded-lg shadow-md overflow-hidden flex flex-col";

    productCard.innerHTML = `
      <img src="${product.image}" alt="${product.title}" class="h-48 object-contain p-4">
      <div class="p-4 flex flex-col justify-between h-full">
        <h3 class="text-sm font-semibold mb-2 line-clamp-2">${product.title}</h3>
        <p class="text-purple-600 font-bold mb-2">${product.price} $</p>
        <button class="bg-purple-600 text-white px-4 py-2 rounded mt-auto hover:bg-purple-700">Savatga qo'shish</button>
      </div>
    `;

    container.appendChild(productCard);
  });
}

getData("https://fakestoreapi.com/products")
  .then(products => renderProducts(products))
  .catch(error => {
    document.getElementById("product-list").innerHTML = `<p class="text-red-600">${error}</p>`;
  });