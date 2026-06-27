// Имитация сервера
function fakeApiServer(message) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (message.length > 20) {
                reject(new Error("Текст слишком длинный"));
            } else {
                resolve({
                    status: "OK",
                    message: message
                });
            }
        }, 1000);
    });
}

// Функция отправки уведомления
function sendNotification(message) {
    if (message === "") {
        throw new Error("Текст уведомления не может быть пустым");
    }

    return fakeApiServer(message);
}

// Функция для обработки
function testNotification(message) {
    Promise.resolve()
        .then(() => sendNotification(message))
        .then(response => {
            console.log("Успешно отправлено!");
            console.log(response);
        })
        .catch(error => {
            console.log("Ошибка отправки:", error.message);
        })
        .finally(() => {
            console.log("Очистка буфера отправки.");
        });
}

// =======================
// Тесты
// =======================

testNotification("Привет!");

testNotification("");

testNotification("Приветик! Как твои дела? Что делаешь?");