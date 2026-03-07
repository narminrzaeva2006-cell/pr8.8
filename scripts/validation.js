// scripts/validation.js
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('feedbackForm');
    if (!form) return;

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        // Удаляем предыдущие ошибки
        document.querySelectorAll('.input-error, .textarea-error').forEach(el => {
            el.classList.remove('input-error', 'textarea-error');
        });
        document.querySelectorAll('.error-message').forEach(el => el.remove());

        let isValid = true;

        // 1. Проверка ФИО
        const fullname = document.getElementById('fullname');
        const fullnameValue = fullname.value.trim();
        if (fullnameValue === '') {
            showError(fullname, 'Введите фамилию и имя');
            isValid = false;
        } else if (fullnameValue.split(' ').length < 2) {
            showError(fullname, 'Введите фамилию и имя');
            isValid = false;
        }

        // 2. Проверка телефона
        const phone = document.getElementById('phone');
        const phoneValue = phone.value.trim();
        const phoneDigits = phoneValue.replace(/\D/g, '');
        if (phoneValue === '') {
            showError(phone, 'Введите номер телефона');
            isValid = false;
        } else if (phoneDigits.length < 10) {
            showError(phone, 'Введите 10 цифр номера');
            isValid = false;
        }

        // 3. Проверка email
        const email = document.getElementById('email');
        const emailValue = email.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailValue === '') {
            showError(email, 'Введите email');
            isValid = false;
        } else if (!emailPattern.test(emailValue)) {
            showError(email, 'Введите корректный email');
            isValid = false;
        }

        // 4. Проверка согласия
        const agreement = document.getElementById('agreement');
        if (!agreement.checked) {
            const agreementField = agreement.closest('.field');
            showError(agreement, 'Необходимо ваше согласие');
            isValid = false;
        }

        // Если всё корректно
        if (isValid) {
            const formData = {
                fullname: fullnameValue,
                phone: phoneValue,
                email: emailValue,
                message: document.getElementById('message').value.trim() || '(не заполнено)'
            };
            const event = new CustomEvent('formValid', { detail: formData });
            document.dispatchEvent(event);
            alert('Форма отправлена! Данные в консоли.');
        }
    });

    // Функция показа ошибки (адаптирована под твои стили)
    function showError(input, message) {
        input.style.borderColor = 'red';
        input.classList.add('input-error');
        
        const help = document.createElement('p');
        help.classList.add('error-message');
        help.style.color = 'red';
        help.style.fontSize = '0.9em';
        help.style.marginTop = '5px';
        help.textContent = message;
        
        input.parentNode.parentNode.appendChild(help);
    }

    // Сброс ошибки при вводе
    document.querySelectorAll('.input, .textarea, #agreement').forEach(input => {
        input.addEventListener('input', function() {
            this.style.borderColor = '';
            this.classList.remove('input-error');
            const parent = this.parentNode.parentNode;
            const errors = parent.querySelectorAll('.error-message');
            errors.forEach(el => el.remove());
        });
        
        if (input.type === 'checkbox') {
            input.addEventListener('change', function() {
                const parent = this.closest('.field');
                const errors = parent.querySelectorAll('.error-message');
                errors.forEach(el => el.remove());
            });
        }
    });
});