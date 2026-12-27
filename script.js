document.addEventListener('DOMContentLoaded', () => {
    // 2. Анимация появления блоков контента
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('visible');
        }, index * 150);
    });

    // 3. Слайд-шоу на странице фотографий
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');

    if (slides.length > 0) {
        let currentSlide = 0;

        function showSlide(index) {
            slides.forEach(s => s.classList.remove('active'));
            currentSlide = (index + slides.length) % slides.length;
            slides[currentSlide].classList.add('active');
        }

        prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
        nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));

        // Автопрокрутка каждые 4 секунды
        setInterval(() => showSlide(currentSlide + 1), 4000);
    }

    // 4. Чтение новостей из текстового файла news.txt
    const newsContainer = document.getElementById('news-container');
    if (newsContainer) {
        fetch('news.txt')
            .then(response => {
                if (!response.ok) throw new Error('Файл новостей не найден');
                return response.text();
            })
            .then(text => {
                const lines = text.trim().split('\n');
                newsContainer.innerHTML = '';
                lines.forEach(line => {
                    // Формат строки в файле: Дата | Заголовок | Текст
                    const [date, title, content] = line.split('|');
                    if (date && title && content) {
                        const item = document.createElement('div');
                        item.className = 'news-item';
                        item.innerHTML = `
                            <div class="news-date">${date.trim()}</div>
                            <h3>${title.trim()}</h3>
                            <p>${content.trim()}</p>
                        `;
                        newsContainer.appendChild(item);
                    }
                });
            })
            .catch(err => {
                newsContainer.innerHTML = `<p style="color:red;">Не удалось загрузить новости. Убедитесь, что сайт запущен через локальный сервер.</p>`;
            });
    }

    // 5. Отправка обращения и сохранение через PHP
    const feedbackForm = document.getElementById('feedback-form');
    const formStatus = document.getElementById('form-status');

    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(feedbackForm);

            fetch('save_msg.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.text())
            .then(result => {
                formStatus.style.color = 'green';
                formStatus.textContent = result;
                feedbackForm.reset();
            })
            .catch(() => {
                formStatus.style.color = 'red';
                formStatus.textContent = 'Ошибка отправки. Проверьте работу PHP-сервера.';
            });
        });
    }
});