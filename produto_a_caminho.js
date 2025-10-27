document.addEventListener("DOMContentLoaded", () => {
  const progress = document.querySelector(".progress");
  const steps = document.querySelectorAll(".progress-steps .step");
  const statusText = document.querySelector(".status p strong");
  const mainStatus = document.querySelector(".status");
  const button = document.querySelector("aside button");

  const statuses = [
    "Pedido confirmado",
    "Enviado",
    "A caminho",
    "Entregue"
  ];

  let currentStep = 0;

  function updateProgress() {

    const percentage = (currentStep / (statuses.length - 1)) * 100;
    progress.style.width = `${percentage}%`;

    steps.forEach((step, index) => {
      if (index <= currentStep) {
        step.classList.add("active");
      } else {
        step.classList.remove("active");
      }
    });

    const statusLines = mainStatus.querySelectorAll("p");
    statusLines[0].innerHTML = `<strong>Status:</strong> ${statuses[currentStep]}`;

    if (currentStep === statuses.length - 1) {
      const msg = document.createElement("div");
      msg.textContent = "✅ Seu produto foi entregue com sucesso!";
      msg.style.marginTop = "20px";
      msg.style.color = "green";
      msg.style.fontWeight = "bold";
      mainStatus.appendChild(msg);
    }
  }

  const interval = setInterval(() => {
    if (currentStep < statuses.length - 1) {
      currentStep++;
      updateProgress();
    } else {
      clearInterval(interval);
    }
  }, 3000);

  button.addEventListener("click", () => {
    window.location.href = "pagina_inicial.html";
  });

  updateProgress();
});
