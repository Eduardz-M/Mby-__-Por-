class Validator {

  constructor() {
    this.validations = [
      'data-min-length',
      'data-max-length',
      'data-only-letters',
      'data-email-validate',
      'data-required',
      'data-equal',
      'data-password-validate',
    ];
  }

  // inicia a validação de todos os campos
  validate(form) {

    // limpa todas as validações antigas
    let currentValidations = document.querySelectorAll('form .error-validation');

    if (currentValidations.length) {
      this.cleanValidations(currentValidations);
    }

    // pegar todos inputs
    let inputs = form.getElementsByTagName('input');
    // transformar HTMLCollection em array
    let inputsArray = [...inputs];

    // loop nos inputs e validação mediante aos atributos encontrados
    inputsArray.forEach((input) => {
      for (let i = 0; this.validations.length > i; i++) {
        if (input.hasAttribute(this.validations[i])) {

          let method = this.validations[i]
            .replace('data-', '')
            .replace('-', '');

          let value = input.getAttribute(this.validations[i]);

          this[method](input, value);
        }
      }
    });
  }

  // método para validar tamanho mínimo
  minlength(input, minValue) {
    let inputLength = input.value.length;
    if (inputLength < minValue) {
      let errorMessage = `O campo precisa ter pelo menos ${minValue} caracteres.`;
      this.printMessage(input, errorMessage);
    }
  }

  // método para validar tamanho máximo
  maxlength(input, maxValue) {
    let inputLength = input.value.length;
    if (inputLength > maxValue) {
      let errorMessage = `O campo pode ter no máximo ${maxValue} caracteres.`;
      this.printMessage(input, errorMessage);
    }
  }

  // método para validar strings que só contêm letras
  onlyletters(input) {
    let re = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;
    let inputValue = input.value;

    if (!re.test(inputValue)) {
      let errorMessage = `Este campo não aceita números nem caracteres especiais.`;
      this.printMessage(input, errorMessage);
    }
  }

  // método para validar e-mail
  emailvalidate(input) {
    let re = /\S+@\S+\.\S+/;
    let email = input.value;

    if (!re.test(email)) {
      let errorMessage = `Insira um e-mail válido.`;
      this.printMessage(input, errorMessage);
    }
  }

  // método para comparar campos (ex: senha e confirmação)
  equal(input, inputName) {
    let inputToCompare = document.getElementsByName(inputName)[0];
    let errorMessage = `Este campo precisa estar igual ao ${inputName}`;

    if (input.value !== inputToCompare.value) {
      this.printMessage(input, errorMessage);
    }
  }

  // método para campos obrigatórios
  required(input) {
    let inputValue = input.value;

    if (inputValue === '') {
      let errorMessage = `Este campo é obrigatório.`;
      this.printMessage(input, errorMessage);
    }
  }

  // validação de senha (precisa ter letra maiúscula e número)
  passwordvalidate(input) {
    let charArr = input.value.split('');
    let uppercases = 0;
    let numbers = 0;

    for (let i = 0; i < charArr.length; i++) {
      if (charArr[i] === charArr[i].toUpperCase() && isNaN(parseInt(charArr[i]))) {
        uppercases++;
      } else if (!isNaN(parseInt(charArr[i]))) {
        numbers++;
      }
    }

    if (uppercases === 0 || numbers === 0) {
      let errorMessage = `A senha precisa conter pelo menos uma letra maiúscula e um número.`;
      this.printMessage(input, errorMessage);
    }
  }

  // método para exibir mensagens de erro
  printMessage(input, msg) {
    let errorsQty = input.parentNode.querySelector('.error-validation');

    if (errorsQty === null) {
      let template = document.createElement('div');
      template.classList.add('error-validation');
      template.textContent = msg;
      input.parentNode.appendChild(template);
    }
  }

  // remove todas as validações para fazer a checagem novamente
  cleanValidations(validations) {
    validations.forEach(el => el.remove());
  }
}

// --- Execução ---

let form = document.getElementById('register-form');
let submit = document.getElementById('btn-submit');

let validator = new Validator();

// evento de envio do form, que valida os inputs
submit.addEventListener('click', function (e) {
  e.preventDefault();
  validator.validate(form);
});
