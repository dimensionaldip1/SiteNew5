document.addEventListener('DOMContentLoaded', () => {
    console.log("Скрипт успішно запущено!");

    const box1 = document.getElementById('box1');
    const box6 = document.getElementById('box6');

    if (box1 && box6) {
        const content1 = box1.innerHTML;
        const content6 = box6.innerHTML;
        box1.innerHTML = content6;
        box6.innerHTML = content1;
    }

    const box3 = document.getElementById('box3');
    
    const rhombusDiv = document.createElement('div');
    rhombusDiv.className = 'lab-form';
    rhombusDiv.innerHTML = `
        <h4>Task 2: Площа ромба</h4>
        <input type="number" id="d1" placeholder="Діагональ 1 (d1)" class="lab-input">
        <input type="number" id="d2" placeholder="Діагональ 2 (d2)" class="lab-input">
        <button id="calcRhombus" class="lab-btn">Обчислити площу</button>
        <div id="rhombusResult" style="margin-top:5px; font-weight:bold;"></div>
    `;
    box3.appendChild(rhombusDiv);

    document.getElementById('calcRhombus').addEventListener('click', () => {
        const d1 = parseFloat(document.getElementById('d1').value);
        const d2 = parseFloat(document.getElementById('d2').value);
        const resultDiv = document.getElementById('rhombusResult');

        if (d1 > 0 && d2 > 0) {
            const area = (d1 * d2) / 2;
            resultDiv.innerHTML = `Площа: ${area}`;
        } else {
            resultDiv.innerHTML = '<span style="color:red">Введіть коректні числа > 0</span>';
        }
    });

    function setCookie(name, value, days) {
        let expires = "";
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + (value || "") + expires + "; path=/";
    }

    function getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for(let i=0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }

    function eraseCookie(name) {
        document.cookie = name + '=; Max-Age=-99999999; path=/';
    }

    const triangleResult = getCookie('triangleResult');
    const triangleDiv = document.createElement('div');
    triangleDiv.className = 'lab-form';
    box3.appendChild(triangleDiv); 

    if (triangleResult) {
        const deleteCookies = confirm(`Збережений результат: "${triangleResult}".\nНатисніть ОК, щоб видалити cookies.\nНатисніть Скасувати, щоб залишити.`);
        
        if (deleteCookies) {
            eraseCookie('triangleResult');
            alert("Cookies видалено. Сторінка буде перезавантажена.");
            location.reload();
        } else {
            alert('Cookies залишились. Необхідно перезавантажити сторінку для скидання.');
            location.reload(); 
        }
    } else {
        triangleDiv.innerHTML = `
            <h4>Task 3: Перевірка трикутника</h4>
            <input type="number" id="sideA" placeholder="Сторона A" class="lab-input">
            <input type="number" id="sideB" placeholder="Сторона B" class="lab-input">
            <input type="number" id="sideC" placeholder="Сторона C" class="lab-input">
            <button id="calcTriangle" class="lab-btn">Перевірити і зберегти</button>
        `;

        document.getElementById('calcTriangle').addEventListener('click', () => {
            const a = parseFloat(document.getElementById('sideA').value);
            const b = parseFloat(document.getElementById('sideB').value);
            const c = parseFloat(document.getElementById('sideC').value);

            if (a > 0 && b > 0 && c > 0) {
                const isTriangle = (a + b > c) && (a + c > b) && (b + c > a);
                const msg = isTriangle ? "Трикутник існує" : "Трикутник НЕ існує";
                
                alert(msg);
                setCookie('triangleResult', msg, 1); 
                location.reload(); 
            } else {
                alert("Введіть коректні сторони!");
            }
        });
    }

    const box2 = document.getElementById('box2');
    const italicControls = document.getElementById('italic-controls');

    if (italicControls && box2) {
        italicControls.innerHTML = `
            <hr>
            <label><input type="radio" name="italicMode" value="on"> Курсив ON</label>
            <label><input type="radio" name="italicMode" value="off" checked> Курсив OFF</label>
        `;

        const savedItalic = localStorage.getItem('italicBox2');
        if (savedItalic === 'true') {
            box2.style.fontStyle = 'italic';
            const radioOn = document.querySelector('input[name="italicMode"][value="on"]');
            if(radioOn) radioOn.checked = true;
        }

        box2.addEventListener('mouseover', () => {
            const isModeOn = document.querySelector('input[name="italicMode"][value="on"]').checked;
            if (isModeOn) {
                box2.style.fontStyle = 'italic';
                localStorage.setItem('italicBox2', 'true');
            }
        });

        const radios = document.querySelectorAll('input[name="italicMode"]');
        radios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                if (e.target.value === 'on') {
                    box2.style.fontStyle = 'italic';
                    localStorage.setItem('italicBox2', 'true');
                } else {
                    box2.style.fontStyle = 'normal';
                    localStorage.setItem('italicBox2', 'false');
                }
            });
        });
    }

    
    function setupListFeature(blockId) {
        const block = document.getElementById(blockId);
        if (!block) return;

        const storageKey = `zebraList_${blockId}`;
        const savedListJSON = localStorage.getItem(storageKey);

        if (savedListJSON) {
            const items = JSON.parse(savedListJSON);
            renderList(block, items, storageKey);
        } else {
            const link = document.createElement('a');
            link.href = '#';
            link.innerText = ' [Створити список Task 5]';
            link.className = 'edit-link'; 
            link.style.display = 'block';
            
            block.appendChild(link);

            link.addEventListener('click', (e) => {
                e.preventDefault();
                createListForm(block, storageKey);
            });
        }
    }

    function createListForm(block, key) {
        block.innerHTML = `
            <div class="lab-form" style="background:white; padding:10px; border:1px solid gray;">
                <h4>Додавання пунктів списку</h4>
                <input type="text" id="input_${key}" class="lab-input" placeholder="Текст пункту">
                <button id="add_${key}" class="lab-btn">Додати</button>
                <button id="save_${key}" class="lab-btn" style="background:#cfc;">Зберегти в LocalStorage</button>
                <ol id="preview_${key}" class="zebra-list" style="margin-top:10px;"></ol>
            </div>
        `;

        const input = document.getElementById(`input_${key}`);
        const listPreview = document.getElementById(`preview_${key}`);
        let currentItems = [];

        document.getElementById(`add_${key}`).addEventListener('click', () => {
            const text = input.value;
            if (text) {
                currentItems.push(text);
                const li = document.createElement('li');
                li.innerText = text;
                listPreview.appendChild(li);
                input.value = '';
            }
        });

        document.getElementById(`save_${key}`).addEventListener('click', () => {
            if (currentItems.length > 0) {
                localStorage.setItem(key, JSON.stringify(currentItems));
                location.reload();
            } else {
                alert("Список порожній!");
            }
        });
    }

    function renderList(block, items, key) {
        block.innerHTML = '';
        
        const ol = document.createElement('ol');
        ol.className = 'zebra-list';

        items.forEach(text => {
            const li = document.createElement('li');
            li.innerText = text;
            ol.appendChild(li);
        });

        block.appendChild(ol);

        const resetBtn = document.createElement('button');
        resetBtn.innerText = 'Видалити список і повернути контент';
        resetBtn.className = 'lab-btn';
        resetBtn.style.marginTop = '10px';
        resetBtn.addEventListener('click', () => {
            localStorage.removeItem(key);
            location.reload();
        });
        block.appendChild(resetBtn);
    }

    ['box1', 'box2', 'box3', 'box4', 'box5', 'box6'].forEach(id => setupListFeature(id));
});