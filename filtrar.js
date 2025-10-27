const products = document.querySelectorAll('.container-produtos > div');

  document.getElementById('apply-filter').addEventListener('click', () => {
    const priceLimit = parseFloat(document.getElementById('filter-price').value) || Infinity;
    const typeFilter = document.getElementById('filter-type').value.toLowerCase();

    products.forEach(product => {
      const price = parseFloat(product.querySelector('h5').innerText.replace('R$', '').replace(',', '.'));
      const name = product.querySelector('h6').innerText.toLowerCase();

      if (price <= priceLimit && name.includes(typeFilter)) {
        product.style.display = 'block';
      } else {
        product.style.display = 'none';
      }
    });
  });