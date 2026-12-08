/*! QURAN — tafsir page (moved out of an inline block so the page can run under a strict CSP) */
(function () {
    'use strict';

    var surahSelect = document.getElementById('surahSelect');
    var ayahSelect = document.getElementById('ayahSelect');
    var tafsirResult = document.getElementById('tafsirResult');
    var tafsirButton = document.getElementById('tafsirButton');
    var tafsirSelect = document.getElementById('tafsirSelect');

    function resetSelect(select, label) {
        select.replaceChildren();
        var option = document.createElement('option');
        option.value = '';
        option.textContent = label;
        select.appendChild(option);
    }

    function addOption(select, value, label) {
        var option = document.createElement('option');
        option.value = String(value);
        option.textContent = label;
        select.appendChild(option);
    }

    async function loadSurahs() {
        try {
            var res = await fetch('https://api.alquran.cloud/v1/surah');
            if (!res.ok) throw new Error('surah request failed');
            var data = await res.json();
            resetSelect(surahSelect, 'اختر السورة');
            data.data.forEach(function (surah) {
                addOption(surahSelect, surah.number, surah.name);
            });
        } catch (err) {
            console.error('سور loading failed:', err);
        }
    }

    surahSelect.addEventListener('change', async function () {
        var surahNumber = this.value;
        if (!surahNumber) {
            resetSelect(ayahSelect, 'اختر الآية');
            return;
        }
        try {
            var res = await fetch('https://api.alquran.cloud/v1/surah/' + encodeURIComponent(surahNumber));
            if (!res.ok) throw new Error('ayah request failed');
            var data = await res.json();
            resetSelect(ayahSelect, 'اختر الآية');
            data.data.ayahs.forEach(function (ayah) {
                addOption(ayahSelect, ayah.numberInSurah, 'آية ' + ayah.numberInSurah);
            });
        } catch (err) {
            console.error('ayah loading failed:', err);
        }
    });

    async function getTafsir() {
        var surah = surahSelect.value;
        var ayah = ayahSelect.value;
        var tafsir = tafsirSelect.value;

        if (!surah || !ayah) {
            tafsirResult.innerText = 'اختار السورة والآية الأول';
            return;
        }

        tafsirResult.innerText = 'جاري التحميل...';

        try {
            var url = 'https://api.alquran.cloud/v1/ayah/' + encodeURIComponent(surah) + ':' + encodeURIComponent(ayah) + '/' + encodeURIComponent(tafsir);
            var res = await fetch(url);
            if (!res.ok) throw new Error('tafsir request failed');
            var data = await res.json();
            tafsirResult.innerText = data.data.text;
        } catch (err) {
            tafsirResult.innerText = 'حصل خطأ أثناء جلب التفسير، تأكد من اتصالك بالإنترنت.';
            console.error('tafsir loading failed:', err);
        }
    }

    if (tafsirButton) tafsirButton.addEventListener('click', getTafsir);
    loadSurahs();
})();
