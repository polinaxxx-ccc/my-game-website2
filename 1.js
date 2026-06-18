const FORMSPREE_URL = "https://formspree.io/f/mkoaapzk";

const bookingForm = document.getElementById('bookingForm');
const successMessage = document.getElementById('successMessage');

// Функция для отправки данных
async function submitForm(event) {
    event.preventDefault(); // Отменяем перезагрузку страницы

    // Собираем данные из формы
    const formData = new FormData(bookingForm);
    const data = Object.fromEntries(formData.entries());

    try {
        const response = await fetch(FORMSPREE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            // Успех! Показываем сообщение и очищаем форму
            successMessage.style.display = 'block';
            successMessage.scrollIntoView({ behavior: 'smooth' });
            bookingForm.reset(); // Очищаем все поля формы
        } else {
            // Если сервер вернул ошибку
            alert('Что-то пошло не так. Попробуйте ещё раз.');
        }
    } catch (error) {
        // Если не удалось отправить запрос (нет интернета и т.д.)
        console.error('Ошибка:', error);
        alert('Не удалось отправить данные. Проверьте соединение.');
    }
}

// Вешаем обработчик на отправку формы
if (bookingForm) {
    bookingForm.addEventListener('submit', submitForm);
}

var phoneInput = document.getElementById("phone");

if(phoneInput){

    phoneInput.addEventListener("input", function(){

        var numbers =
        phoneInput.value.replace(/[^0-9]/g, "");

        if(numbers.charAt(0) === "8"){
            numbers = "7" + numbers.substring(1);
        }

        if(numbers.charAt(0) !== "7"){
            numbers = "7" + numbers;
        }

        numbers = numbers.substring(0,11);

        var result = "+7";

        if(numbers.length > 1){
            result += " (" + numbers.substring(1,4);
        }

        if(numbers.length >= 4){
            result += ")";
        }

        if(numbers.length > 4){
            result += " " + numbers.substring(4,7);
        }

        if(numbers.length > 7){
            result += "-" + numbers.substring(7,9);
        }

        if(numbers.length > 9){
            result += "-" + numbers.substring(9,11);
        }

        phoneInput.value = result;

    });
}

var burger = document.getElementById("burger");
var navLinks = document.getElementById("navLinks");

if(burger && navLinks){

    burger.onclick = function(){

        if(navLinks.style.display == "flex"){

            navLinks.style.display = "none";

        }else{

            navLinks.style.display = "flex";

        }

    };

}