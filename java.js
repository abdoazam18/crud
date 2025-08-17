var products = JSON.parse(localStorage.getItem("products")) || [];

var Name = document.getElementById("productName");
var price = document.getElementById("productPrice");
var category = document.getElementById("productCategory");
var desc = document.getElementById("productDescription");





function addProduct() {
  var product = {
    name: Name.value,
    price: price.value,
    category: category.value,
    desc: desc.value,
    image: "a.jpg"
  };

  products.push(product);
  localStorage.setItem("products", JSON.stringify(products)); 
  displayProducts(products);
  clearForm();
}

function clearForm() {
  Name.value = "";
  price.value = "";
  category.value = "";
  desc.value = "";
}

function displayProducts(list) {
  var box = "";
  for (var i = 0; i < list.length; i++) {
    box += `
      <tr>
        <td>${i + 1}</td>
        <td>${list[i].name}</td>
        <td>${list[i].price}</td>
        <td>${list[i].category}</td>
        <td>${list[i].desc}</td>
        <td><img src="${list[i].image}" style="width: 50px; "></td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteProduct(${i})">Delete</button>
        </td>
      </tr>
    `;
  }

  document.getElementById("productTableBody").innerHTML = box;
}

function deleteProduct(index) {
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  displayProducts(products);
}

function searchProduct() {
  var term = document.getElementById("searchInput").value.toLowerCase();

 var filtered = products.filter(function(product) {
    return product.name.toLowerCase().includes(term);
  });

  displayProducts(filtered);
}



displayProducts(products);
