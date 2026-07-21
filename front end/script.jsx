const API = "https://your-backend.onrender.com";

fetch(API + "/products")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("products");
    container.innerHTML = "";

    data.forEach(p => {
      container.innerHTML += `
        <div class="card">
          <img src="${p.image}" />
          <h3>${p.name}</h3>
          <p>GHS ${p.price}</p>
        </div>
      `;
    });
  });