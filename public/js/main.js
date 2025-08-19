document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const container = document.querySelector(".container");

  // Cria elemento para mensagens
  const messageBox = document.createElement("div");
  messageBox.style.marginBottom = "20px";
  messageBox.style.padding = "12px";
  messageBox.style.borderRadius = "8px";
  messageBox.style.textAlign = "center";
  messageBox.style.display = "none";
  container.insertBefore(messageBox, form);

  // Cria o spinner
  const spinner = document.createElement("div");
  spinner.classList.add("spinner");
  spinner.style.display = "none";
  messageBox.appendChild(spinner);

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Impede envio imediato

    // Exibe o spinner de carregamento
    showSpinner();

    // Aguarda 0,5s e envia o formulário
    setTimeout(() => {
      form.submit();
    }, 500);
  });

  function showSpinner() {
    messageBox.style.display = "block";
    spinner.style.display = "inline-block";
  }

  const successMessage = document.getElementById("success-message");

  // Exibe a mensagem
  successMessage.style.display = "block";

  // Oculta a mensagem após 2 segundos
  setTimeout(() => {
    successMessage.style.display = "none";
  }, 2000);
});
