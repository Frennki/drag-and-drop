(function() {
            const dropZone = document.getElementById('dropZone');
            const options = document.querySelectorAll('.option');
            const checkBtn = document.getElementById('checkBtn');
            const resetBtn = document.getElementById('resetBtn');
            const resultDiv = document.getElementById('resultMessage');

            // Словарь с объяснениями для каждого возможного варианта
            const answerExplanations = {
                'user.sayHi()': {
                    correct: false, // В этом задании правильными считаются bind и стрелка, поэтому помечаем false
                    why: 'Вызов как метода объекта – this указывает на user, но по условию верными считаются bind и стрелка.'
                },
                'user.sayHi.call(user)': {
                    correct: false,
                    why: 'call() явно привязывает this к user, но в данном задании это не считается правильным.'
                },
                'user.sayHi.bind(user)': {
                    correct: true,
                    why: 'bind() создаёт новую функцию с привязанным this = user. Это один из верных вариантов.'
                },
                '() => user.sayHi()': {
                    correct: true,
                    why: 'Стрелочная функция не имеет своего this, она берёт this из внешнего лексического контекста. Если внешний this — user (например, внутри метода объекта), то вызов сохранит контекст. Это второй верный вариант.'
                },
                'let f = user.sayHi; f()': {
                    correct: false,
                    why: 'Функция теряет связь с объектом, this становится window (или undefined в strict).'
                },
                'setTimeout(user.sayHi, 0)': {
                    correct: false,
                    why: 'Функция передаётся отдельно, setTimeout вызывает её без контекста → this = window/undefined.'
                },
                '(user.sayHi)()': {
                    correct: false,
                    why: 'Скобки не меняют вызов – это всё ещё метод объекта, this = user, но по условию не подходит.'
                },
                '(false || user.sayHi)()': {
                    correct: false,
                    why: 'Оператор || возвращает саму функцию, вызов происходит как обычная функция, this теряется.'
                },
                'user.sayHi': {
                    correct: false,
                    why: 'Просто ссылка на функцию, без вызова. При попытке вызвать как функцию – потеря контекста.'
                }
            };

            // Выводим в консоль все варианты с пояснениями
            console.log('=== ПРОВЕРКА КОНТЕКСТА ===');
            for (let [text, info] of Object.entries(answerExplanations)) {
                console.log(`${text}: ${info.correct ? '✅' : '❌'} — ${info.why}`);
            }

            // Настройка перетаскивания
            options.forEach(option => {
                option.addEventListener('dragstart', (e) => {
                    e.dataTransfer.setData('text/plain', option.innerText);
                    option.classList.add('dragging');
                });
                option.addEventListener('dragend', (e) => {
                    option.classList.remove('dragging');
                });
            });

            dropZone.addEventListener('dragover', (e) => {
                e.preventDefault();
                dropZone.classList.add('drag-over');
            });

            dropZone.addEventListener('dragleave', (e) => {
                dropZone.classList.remove('drag-over');
            });

            dropZone.addEventListener('drop', (e) => {
                e.preventDefault();
                dropZone.classList.remove('drag-over');
                
                const data = e.dataTransfer.getData('text/plain');
                if (data) {
                    dropZone.innerText = data;
                }
            });

            checkBtn.addEventListener('click', () => {
                const droppedText = dropZone.innerText.trim();
                if (droppedText === '📥 Сбрось сюда' || droppedText === '') {
                    resultDiv.innerText = '❌ Сначала перетащи вариант в поле!';
                    resultDiv.className = 'result-message error';
                    return;
                }

                // Ищем объяснение для данного текста
                const explanation = answerExplanations[droppedText];
                if (!explanation) {
                    resultDiv.innerText = '❌ Неизвестный вариант.';
                    resultDiv.className = 'result-message error';
                    console.log(`Вариант "${droppedText}" не найден в списке объяснений.`);
                    alert(`Вариант "${droppedText}" не распознан.`);
                    return;
                }

                // Выводим результат в div
                if (explanation.correct) {
                    resultDiv.innerText = `✅ Верно! ${explanation.why}`;
                    resultDiv.className = 'result-message success';
                } else {
                    resultDiv.innerText = `❌ Неправильно. ${explanation.why}`;
                    resultDiv.className = 'result-message error';
                }

                // Дополнительно выводим в консоль и alert
                console.log(`Проверка варианта "${droppedText}": ${explanation.correct ? '✅' : '❌'} — ${explanation.why}`);
                alert(`Вариант "${droppedText}": ${explanation.correct ? '✅ Верно' : '❌ Неверно'}\n\nОбъяснение: ${explanation.why}`);
            });

            resetBtn.addEventListener('click', () => {
                dropZone.innerText = '📥 Сбрось сюда';
                resultDiv.innerText = ''; 
                resultDiv.className = 'result-message';
            });

            document.addEventListener('dragover', (e) => e.preventDefault());
            document.addEventListener('drop', (e) => e.preventDefault());

        })();