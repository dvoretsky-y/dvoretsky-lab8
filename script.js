// Определяем элементы для того, чтобы иметь к ним доступ с JS кода.
const user_input = document.getElementById("current_number");
const processing_button = document.getElementById("processing");
// Создание функции проверки числе на чётность.
function inspect() {
    let raw_value = user_input.value;
    if (raw_value != "" && !isNaN(raw_value)) {
        // Если имеющиеся в поле есть данные и это число, то
        // парсим это число как число с плавающей точкой.
        let current_number = parseFloat(raw_value);
        // Выводим в концоль решение о том, является ли число чётным.
        if (current_number % 2 == 0)
            {
                console.log("Введённое число является чётным.");
            }
        else
            {
                console.log("Введённое число является нечётным.");
            }
    }
}
// В случае клика на кнопку вызываем функцию inspect.
processing_button.addEventListener("click", inspect);


// При загрузке страницы...
let mass = []; // Создаём пустой массив
for (let i = 1; i < 6; i += 1)
    { // и заполняем его с помощью цикла.
        mass.push(i);
    }
// Находим на странице элемент, в который далее будем добавлять список.
const list_cont = document.getElementById("list_container");
// Создаём элемент для списка для неименованного списка.
const unli = document.createElement("ul");
// С помощью цикла вставляем в конец списка пункты с массива.
for (let i = 0; i < mass.length; i += 1)
    {
        let oneofli = document.createElement("li"); // Создали элемент
        oneofli.textContent = mass[i]; // Задали текст
        unli.append(oneofli); // Добавили в список
    }
list_cont.append(unli); // Добавили уже готовый список на страницу (в div с id="list_container").