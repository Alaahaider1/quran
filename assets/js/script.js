const url = 'https://mp3quran.net/api/v3';
const language = 'ar';

// ================== GET RECITERS ==================
async function getReciters() {
    const chooseReciter = document.querySelector('#chooseReciter');

    const res = await fetch(`${url}/reciters?language=${language}`);
    const data = await res.json();

    chooseReciter.innerHTML = `<option value="">اختر القارئ</option>`;

    data.reciters.forEach(reciter => {
        chooseReciter.innerHTML += `
            <option value="${reciter.id}">
                ${reciter.name}
            </option>`;
    });

    chooseReciter.onchange = e => {
        getMoshaf(e.target.value);
    };
}

getReciters();


// ================== GET MOSHAF ==================
async function getMoshaf(reciter) {
    const chooseMoshaf = document.querySelector('#chooseMoshaf');

    const res = await fetch(`${url}/reciters?language=${language}&reciter=${reciter}`);
    const data = await res.json();

    const moshafs = data.reciters[0].moshaf;

    chooseMoshaf.innerHTML = `<option value="">اختر الرواية</option>`;

    moshafs.forEach(moshaf => {
        chooseMoshaf.innerHTML += `
            <option 
                value="${moshaf.id}"
                data-server="${moshaf.server}"
                data-surah-list="${moshaf.surah_list}">
                ${moshaf.name}
            </option>`;
    });

    chooseMoshaf.onchange = e => {
        const selected = chooseMoshaf.options[chooseMoshaf.selectedIndex];

        const server = selected.dataset.server;
        const surahList = selected.dataset.surahList;

        if (server && surahList) {
            getSurah(server, surahList);
        }
    };
}


// ================== GET SURAH ==================
async function getSurah(surahServer, surahList) {
    const chooseSurah = document.querySelector('#chooseSurah');

    const res = await fetch(`${url}/suwar`);
    const data = await res.json();

    const surahNames = data.suwar;
    const surahArray = surahList.split(',');

    chooseSurah.innerHTML = `<option value="">اختر السورة</option>`;

    surahArray.forEach(surah => {
        const padSurah = surah.padStart(3, '0');

        const surahData = surahNames.find(s => s.id == surah);

        if (surahData) {
            chooseSurah.innerHTML += `
                <option value="${surahServer}${padSurah}.mp3">
                    ${surahData.name}
                </option>`;
        }
    });

        chooseSurah.addEventListener('change', e => {
            const selectedSurah = chooseSurah.options[chooseSurah.selectedIndex]
            playSurah(selectedSurah.value)
        });
}
function playSurah(surahmp3) {
    const audioPlayer = document.querySelector('#audioPlayer');
    audioPlayer.src = surahmp3;
    audioPlayer.play();

}
function playLive(channel) {
    if (Hls.isSupported()) {
        var video = document.getElementById('livePlayer');
        var hls = new Hls();
        hls.loadSource(channel);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, function () {
            video.play();
        });
    }
}
