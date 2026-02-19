const form = document.querySelector('#form') as HTMLFormElement;
const userName = document.querySelector('#name') as HTMLInputElement;
const email = document.querySelector('#email') as HTMLInputElement;
const password = document.querySelector('#password') as HTMLInputElement;
const confirmPassword = document.querySelector('#confirmPassword') as HTMLInputElement;
const allSpans = document.querySelectorAll('.allSpans') as NodeListOf<HTMLElement>;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

const setError = (index: number, message: string, element: HTMLElement) => {
    const span = allSpans[index];
    if (span) {
        span.innerHTML = message;
        element.classList.add('required')
    }
}

const removeError = (index: number, message: string, element: HTMLElement) => {
    const span = allSpans[index];
    if (span) {
        span.innerHTML = message;
        element.classList.remove('required')
    }
}

const nameValidate = () => {
    if (userName?.value.trim().length == 0) {
        setError(0, 'O nome é obrigatório', userName);
    } else {
        removeError(0, '', userName);
    }
}

const emailValidate = () => {
    if (!emailRegex.test(email.value)) {
        setError(1, 'Digite um e-mail válido', email);
    } else {
        removeError(1, '', email);
    }

}

const passwordValidate = () => {
    if(password.value.trim().length < 5) {
        setError(2, 'A senha deve ter no mínimo 5 caracteres', password)
    } else {
        removeError(2, '', password)
    }
}

const confirmPasswordValidate = () => {
    if(confirmPassword.value !== password.value) {
        setError(3, 'A senha deve ser igual a anterior', confirmPassword);
    } else {
        removeError(3, '', confirmPassword);
    }
}

form?.addEventListener('submit', (event) => {
    event.preventDefault();
    nameValidate();
    emailValidate();
    passwordValidate();
    confirmPasswordValidate();
})

userName.addEventListener('input', nameValidate);
email.addEventListener('input', emailValidate);
password.addEventListener('input', passwordValidate);
confirmPassword.addEventListener('input', confirmPasswordValidate);