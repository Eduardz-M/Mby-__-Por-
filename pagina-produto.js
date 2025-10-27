// document.addEventListener("DOMContentLoaded", () => {
//   const comprarBtn = document.querySelector(".btn.comprar");
//   const carrinhoBtn = document.querySelector(".btn.carrinho");

//   // Função para adicionar produto ao carrinho
//   function addToCart() {
//     const produto = {
//       nome: document.querySelector(".produto-info h1").innerText,
//       sub: document.querySelector(".produto-info .sub").innerText,
//       preco: parseFloat(document.querySelector(".produto-info .preco").innerText.replace("R$", "").replace(",", ".")),
//       quantidade: 1,
//       imagem: document.querySelector(".produto-imagem img").src
//     };

//     // Pega carrinho do localStorage ou cria vazio
//     let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

//     // Verifica se produto já existe
//     const index = carrinho.findIndex(item => item.nome === produto.nome);
//     if (index > -1) {
//       carrinho[index].quantidade += 1;
//     } else {
//       carrinho.push(produto);
//     }

//     localStorage.setItem("carrinho", JSON.stringify(carrinho));
//     alert("Produto adicionado ao carrinho!");
//   }

//   // Comprar agora (redireciona para o carrinho)
//   function buyNow() {
//     addToCart();
//     window.location.href = "carrinho.html";
//   }

//   carrinhoBtn.addEventListener("click", addToCart);
//   comprarBtn.addEventListener("click", buyNow);
// });
