<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = htmlspecialchars(trim($_POST['username'] ?? 'Аноним'));
    $message = htmlspecialchars(trim($_POST['message'] ?? ''));

    if (!empty($message)) {
        $date = date('d.m.Y H:i:s');
        $entry = "[$date] От: $name\nСообщение: $message\n" . str_repeat("-", 40) . "\n";
        
        // Записываем в файл messages.txt
        if (file_put_contents('messages.txt', $entry, FILE_APPEND | LOCK_EX)) {
            echo "Спасибо, $name! Ваше обращение успешно сохранено.";
        } else {
            echo "Ошибка записи в файл на сервере.";
        }
    } else {
        echo "Пожалуйста, введите текст сообщения.";
    }
}
?>