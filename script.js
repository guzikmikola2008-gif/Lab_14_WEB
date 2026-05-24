document.addEventListener('DOMContentLoaded', () => {
    // Знаходимо форму та блок для повідомлення про успіх
    const form = document.querySelector('#clubForm');
    const successMessage = document.querySelector('#successMessage');

    form.addEventListener('submit', function(event) {
        // Забороняємо стандартне надсилання форми (щоб сторінка не перезавантажувалась)
        event.preventDefault();

        // Очищуємо попередні помилки перед новою перевіркою
        clearErrors();
        successMessage.classList.add('hidden');

        let isValid = true;

        // 1. Перевірка імені (не порожнє, перевірка довжини)
        const nameInput = document.querySelector('#name');
        if (nameInput.value.trim() === '') {
            showError(nameInput, 'Будь ласка, введіть ваше ім\'я.');
            isValid = false;
        } else if (nameInput.value.trim().length < 2) {
            showError(nameInput, 'Ім\'я повинно містити не менше 2 символів.');
            isValid = false;
        }

        // 2. Перевірка Email (регулярний вираз для перевірки формату)
        const emailInput = document.querySelector('#email');
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() === '') {
            showError(emailInput, 'Будь ласка, введіть ваш email.');
            isValid = false;
        } else if (!emailPattern.test(emailInput.value.trim())) {
            showError(emailInput, 'Введіть коректну адресу електронної пошти.');
            isValid = false;
        }

        // 3. Перевірка телефону (має містити від 10 до 13 цифр, може починатися з +)
        const phoneInput = document.querySelector('#phone');
        const phonePattern = /^\+?\d{10,13}$/; 
        if (phoneInput.value.trim() === '') {
            showError(phoneInput, 'Будь ласка, введіть номер телефону.');
            isValid = false;
        } else if (!phonePattern.test(phoneInput.value.trim().replace(/[\s-]/g, ''))) {
            showError(phoneInput, 'Введіть коректний номер (наприклад: +380501234567).');
            isValid = false;
        }

        // 4. Перевірка віку (число, діапазон)
        const ageInput = document.querySelector('#age');
        const ageValue = parseInt(ageInput.value, 10);
        if (ageInput.value.trim() === '') {
            showError(ageInput, 'Будь ласка, введіть ваш вік.');
            isValid = false;
        } else if (isNaN(ageValue) || ageValue < 14 || ageValue > 100) {
            showError(ageInput, 'Вік для запису має бути від 14 до 100 років.');
            isValid = false;
        }

        // 5. Перевірка вибору абонемента (select не має бути порожнім)
        const planSelect = document.querySelector('#plan');
        if (planSelect.value === '') {
            showError(planSelect, 'Будь ласка, оберіть тип абонемента.');
            isValid = false;
        }

        // Якщо всі поля пройшли перевірку
        if (isValid) {
            // Показуємо повідомлення про успіх
            successMessage.classList.remove('hidden');
            // Очищаємо поля форми
            form.reset();
        }
    });

    // Допоміжна функція для відображення помилки
    function showError(inputElement, message) {
        // Змінюємо CSS-клас для поля з помилкою
        inputElement.classList.add('error-field'); 
        
        // Знаходимо відповідний span для тексту помилки та записуємо туди повідомлення
        const errorSpan = document.querySelector(`#${inputElement.id}Error`);
        if (errorSpan) {
            errorSpan.textContent = message;
        }
    }

    // Допоміжна функція для очищення повідомлень про помилки
    function clearErrors() {
        const errorFields = document.querySelectorAll('.error-field');
        errorFields.forEach(field => {
            field.classList.remove('error-field');
        });

        const errorSpans = document.querySelectorAll('.error-message');
        errorSpans.forEach(span => {
            span.textContent = '';
        });
    }
});