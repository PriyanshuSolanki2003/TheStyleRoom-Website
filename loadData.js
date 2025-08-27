// Fetch and display store locations
fetch('locations.json')
  .then(response => response.json())
  .then(data => {
    const locationContainer = document.querySelector('.location-grid');
    data.forEach(location => {
      locationContainer.innerHTML += `
        <div class="location-card">
          <h3>${location.city}</h3>
          <p>${location.address}</p>
          <p>📞 ${location.contact}</p>
          <p>🕒 ${location.timings}</p>
        </div>
      `;
    });
  });

// Fetch and display collections
document.addEventListener('DOMContentLoaded', () => {
  const galleryContainer = document.querySelector('.gallery-container');
  const loadMoreBtn = document.createElement('button');
  loadMoreBtn.textContent = 'Load More';
  loadMoreBtn.classList.add('load-more');
  document.getElementById('gallery').appendChild(loadMoreBtn);

  const message = document.createElement('p');
  message.classList.add('end-message');
  message.textContent = "More new collection will arrive soon.";
  message.style.display = 'none';
  document.getElementById('gallery').appendChild(message);

  let productData = [];
  let visibleItems = 4;

  // Fetch JSON data with dynamic handling
  fetch('collections.json')
    .then(response => response.json())
    .then(data => {
      console.log("Raw data from JSON:", data);
      if (Array.isArray(data.products)) {
        productData = data.products;
        console.log("Parsed product data:", productData);
        renderProducts();
      } else {
        console.warn("Expected 'products' array in JSON.");
      }
    })
    .catch(error => console.error('Error loading products:', error));

  // Render Products Function
  function renderProducts() {
    console.log("Rendering with visibleItems:", visibleItems);
    galleryContainer.innerHTML = '';
    if (productData.length) {
      productData.slice(0, visibleItems).forEach(product => {
        console.log("Displaying product:", product);
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
          <img src="${product.image}" alt="${product.name}">
          <h4>${product.name}</h4>
          <p class="description">${product.description}</p>
          <p>₹${product.price}</p>
         
        `;
        galleryContainer.appendChild(productCard);
      });
    } else {
      console.warn("No products available to display.");
    }

    if (visibleItems >= productData.length) {
      loadMoreBtn.style.display = 'none';
      message.style.display = 'block';
    } else {
      loadMoreBtn.style.display = 'block';
      message.style.display = 'none';
    }
  }

  // Load More Button Click Event
  loadMoreBtn.addEventListener('click', () => {
    visibleItems += 4;
    console.log("Load More clicked, visibleItems now:", visibleItems);
    renderProducts();
  });
});

function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('active');
}
 
