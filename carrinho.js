document.addEventListener("DOMContentLoaded", () => {
  const cartTable = document.querySelector("table tbody");
  const subtotalLine = document.querySelector("aside .box .info > div:first-child span:last-child");
  const totalFooter = document.querySelector("aside .box footer span:last-child");
  const couponButton = document.querySelector("aside .box .info button");
  let discountPercent = 0; // desconto inicial (em %)

  // Função para atualizar subtotal e total
  function updateTotals() {
    let subtotal = 0;

    document.querySelectorAll("table tbody tr").forEach(row => {
      const priceText = row.querySelector("td:nth-child(2)").innerText.replace("R$", "").trim();
      const quantity = parseInt(row.querySelector(".qty span").innerText);
      const price = parseFloat(priceText);

      const total = price * quantity;
      row.querySelector("td:nth-child(4)").innerText = `R$ ${total.toFixed(2)}`;
      subtotal += total;
    });

    subtotalLine.innerText = `R$ ${subtotal.toFixed(2)}`;

    const discountValue = subtotal * (discountPercent / 100);
    const total = subtotal - discountValue;

    totalFooter.innerText = `R$ ${total.toFixed(2)}`;
  }

  // Função para aplicar cupom de desconto
  function applyCoupon() {
    const coupon = prompt("Digite o seu cupom de desconto:");

    if (!coupon) return;

    // 💡 Aqui você define os cupons válidos
    const coupons = {
      "DESCONTO10": 10,
      "DESCONTO20": 20,
      "FRETEGRATIS": 0 // só exemplo
    };

    if (coupons[coupon.toUpperCase()] !== undefined) {
      discountPercent = coupons[coupon.toUpperCase()];
      alert(`Cupom aplicado com sucesso! Desconto de ${discountPercent}%`);
    } else {
      alert("Cupom inválido. Tente novamente.");
      discountPercent = 0;
    }

    updateTotals();
  }

  // Eventos de + e -
  document.querySelectorAll(".qty button:last-child").forEach(button => {
    button.addEventListener("click", (e) => {
      const qtySpan = e.target.closest(".qty").querySelector("span");
      qtySpan.innerText = parseInt(qtySpan.innerText) + 1;
      updateTotals();
    });
  });

  document.querySelectorAll(".qty button:first-child").forEach(button => {
    button.addEventListener("click", (e) => {
      const qtySpan = e.target.closest(".qty").querySelector("span");
      let quantity = parseInt(qtySpan.innerText);
      if (quantity > 1) {
        qtySpan.innerText = quantity - 1;
        updateTotals();
      }
    });
  });

  // Evento de remover produto
  document.querySelectorAll(".remove").forEach(button => {
    button.addEventListener("click", (e) => {
      const row = e.target.closest("tr");
      row.remove();
      updateTotals();
    });
  });

  // Evento do botão de cupom
  couponButton.addEventListener("click", applyCoupon);

  // Atualiza ao carregar
  updateTotals();
});
