const url = 'https://mp3quran.net/api/v3';
const language = 'ar';

const chooseReciter = document.querySelector('#chooseReciter');
const chooseMoshaf = document.querySelector('#chooseMoshaf');
const chooseSurah = document.querySelector('#chooseSurah');
const reciterSearch = document.querySelector('#reciterSearch');
const surahSearch = document.querySelector('#surahSearch');
const reciterSuggestions = document.querySelector('#reciterSuggestions');
const surahSuggestions = document.querySelector('#surahSuggestions');
const reciterStatus = document.querySelector('#reciterSearchStatus');
const surahStatus = document.querySelector('#surahSearchStatus');

let reciters = [];
let surahs = [];
let surahNamesRequest;
let currentAudioServer = '';
let currentAudioSurahIds = [];
let currentTracks = null;
const extraMoshafById = new Map();
let reciterRequestId = 0;
let reciterListOpen = false;
let surahListOpen = false;
let reciterSelectItems = [];
let selectedReciterId = '';
let selectedSurahId = '';
let suggestionSelecting = false;

function normalizeSearch(value) {
    return String(value || '')
        .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/ؤ/g, 'و')
        .replace(/ئ/g, 'ي')
        .trim()
        .replace(/\s+/g, ' ')
        .toLocaleLowerCase('ar');
}

function searchQuery(value) {
    return normalizeSearch(value).replace(/^(سوره|سورة)\s+/, '');
}

function matchesSearch(name, query) {
    if (!query) return true;
    const normalizedName = normalizeSearch(name);
    if (normalizedName.includes(query)) return true;
    const compactName = normalizedName.replace(/\s+/g, '');
    const compactQuery = query.replace(/\s+/g, '');
    return Boolean(compactQuery) && compactName.includes(compactQuery);
}

function filterBySearch(items, value) {
    const query = searchQuery(value);
    if (!query) return items;
    const matched = items.filter(item => matchesSearch(item.name, query));
    return matched.sort((a, b) => {
        const aStarts = normalizeSearch(a.name).startsWith(query) ? 0 : 1;
        const bStarts = normalizeSearch(b.name).startsWith(query) ? 0 : 1;
        return aStarts - bStarts;
    });
}

function resultCountLabel(count) {
    if (!count) return 'لا توجد نتائج';
    if (count === 1) return 'نتيجة واحدة';
    if (count === 2) return 'نتيجتان';
    if (count <= 10) return count + ' نتائج';
    return count + ' نتيجة';
}

function setSelectOptions(select, items, placeholder) {
    const selectedValue = select.value;
    const placeholderOption = document.createElement('option');
    placeholderOption.value = '';
    placeholderOption.textContent = placeholder;
    select.replaceChildren(placeholderOption);

    items.forEach(item => {
        const option = document.createElement('option');
        option.value = String(item.value);
        option.textContent = item.name;
        if (item.server) option.dataset.server = item.server;
        if (item.surahList) option.dataset.surahList = item.surahList;
        select.appendChild(option);
    });
    if (items.some(item => String(item.value) === selectedValue)) select.value = selectedValue;
}

function setClearButton(input) {
    input.parentElement.querySelector('.search-clear').hidden = input.value.length === 0;
}

function renderSuggestions(input, dropdown, items, isOpen, emptyText) {
    const matches = filterBySearch(items, input.value);
    dropdown.replaceChildren();

    if (isOpen) {
        if (matches.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'autocomplete-empty';
            empty.textContent = emptyText || 'لا توجد نتائج';
            dropdown.appendChild(empty);
        } else {
            matches.forEach(item => {
                const result = document.createElement('button');
                result.type = 'button';
                result.className = 'autocomplete-option';
                result.setAttribute('role', 'option');
                result.dataset.resultValue = String(item.value);
                result.textContent = item.name;
                dropdown.appendChild(result);
            });
        }
    }
    dropdown.hidden = !isOpen;
    input.setAttribute('aria-expanded', String(isOpen));
}

function closeOtherSearch(input) {
    if (input === reciterSearch) {
        surahListOpen = false;
        renderSurahSuggestions();
    } else {
        reciterListOpen = false;
        renderReciterSuggestions();
    }
}

function bindSearch(input, dropdown, getItems, setOpen, render, applyFilter) {
    const sync = () => {
        setClearButton(input);
        applyFilter(input.value);
        render();
    };
    input.addEventListener('focus', () => {
        closeOtherSearch(input);
        setOpen(true);
        sync();
    });
    input.addEventListener('input', () => {
        setOpen(true);
        sync();
    });
    input.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
            event.preventDefault();
            const items = filterBySearch(getItems(), input.value);
            if (items.length) items[0].select();
        } else if (event.key === 'Escape') {
            setOpen(false);
            render();
        }
    });
    input.parentElement.querySelector('.search-clear').addEventListener('click', () => {
        input.value = '';
        setOpen(false);
        sync();
        input.focus();
    });
    dropdown.addEventListener('click', event => {
        const result = event.target.closest('[data-result-value]');
        if (!result) return;
        const item = getItems().find(candidate => String(candidate.value) === result.dataset.resultValue);
        if (item) item.select();
    });
}

function getAvailableSurahItems() {
    if (!currentAudioSurahIds.length) {
        return surahs.map(surah => ({ value: surah.id, name: surah.name }));
    }
    const allowed = new Set(currentAudioSurahIds.map(String));
    return surahs
        .filter(surah => allowed.has(String(surah.id)))
        .map(surah => ({ value: surah.id, name: surah.name }));
}

function refreshSurahList() {
    selectedSurahId = '';
    surahSearch.value = '';
    setClearButton(surahSearch);
    surahListOpen = false;
    renderSurahSelect('');
    renderSurahSuggestions();
}

function moshafSurahIds(item) {
    const listed = String(item && item.surah_list ? item.surah_list : '').split(',').filter(Boolean);
    const tracked = item && item.tracks ? Object.keys(item.tracks) : [];
    return listed.concat(tracked.filter(id => !listed.includes(id)));
}

function setSurahScopeFromMoshafs(moshafs) {
    const ids = [];
    (moshafs || []).forEach(item => {
        moshafSurahIds(item).forEach(id => {
            if (!ids.includes(id)) ids.push(id);
        });
    });
    currentAudioSurahIds = ids;
    refreshSurahList();
}

function reciterEmptyMessage() {
    const query = searchQuery(reciterSearch.value);
    return query ? 'لا يوجد قارئ مطابق لـ «' + query + '».' : '';
}

function surahEmptyMessage() {
    const query = searchQuery(surahSearch.value);
    if (!query) return '';
    const outside = surahs.filter(surah => matchesSearch(surah.name, query));
    if (outside.length === 1) {
        return '«' + outside[0].name + '» غير متاحة في الرواية المختارة حالياً. اختر رواية أخرى.';
    }
    if (outside.length > 1) {
        return 'غير متاحة في الرواية المختارة: ' + outside.slice(0, 4).map(surah => surah.name).join('، ');
    }
    return 'لا توجد سورة مطابقة لـ «' + query + '».';
}

function renderReciterSuggestions() {
    renderSuggestions(reciterSearch, reciterSuggestions, getReciterSuggestionItems(), reciterListOpen, reciterEmptyMessage());
}

function renderSurahSuggestions() {
    renderSuggestions(surahSearch, surahSuggestions, getSurahSuggestionItems(), surahListOpen, surahEmptyMessage());
}

function renderReciterSelect(value) {
    const items = filterBySearch(reciterSelectItems, value);
    setSelectOptions(chooseReciter, items, items.length ? 'اختر القارئ' : 'لا توجد نتائج مطابقة');
    if (selectedReciterId && items.some(item => String(item.value) === selectedReciterId)) {
        chooseReciter.value = selectedReciterId;
    }
    reciterStatus.textContent = searchQuery(value) ? resultCountLabel(items.length) : '';
    return items;
}

function renderSurahSelect(value) {
    const items = filterBySearch(getAvailableSurahItems(), value);
    setSelectOptions(chooseSurah, items, items.length ? 'اختر السورة' : 'لا توجد نتائج مطابقة');
    if (selectedSurahId && items.some(item => String(item.value) === selectedSurahId)) {
        chooseSurah.value = selectedSurahId;
    }
    surahStatus.textContent = searchQuery(value) ? resultCountLabel(items.length) : '';
    return items;
}

function getReciterSuggestionItems() {
    return reciterSelectItems.map(reciter => ({
        value: reciter.value,
        name: reciter.name,
        select: () => {
            suggestionSelecting = true;
            selectedReciterId = String(reciter.value);
            chooseReciter.value = String(reciter.value);
            reciterSearch.value = reciter.name;
            setClearButton(reciterSearch);
            reciterListOpen = false;
            renderReciterSelect(reciterSearch.value);
            chooseReciter.value = String(reciter.value);
            renderReciterSuggestions();
            chooseReciter.dispatchEvent(new Event('change', { bubbles: true }));
            suggestionSelecting = false;
        }
    }));
}

function getSurahSuggestionItems() {
    return getAvailableSurahItems().map(surah => ({
        value: surah.value,
        name: surah.name,
        select: () => {
            suggestionSelecting = true;
            selectedSurahId = String(surah.value);
            chooseSurah.value = String(surah.value);
            surahSearch.value = surah.name;
            setClearButton(surahSearch);
            surahListOpen = false;
            renderSurahSelect(surahSearch.value);
            chooseSurah.value = String(surah.value);
            renderSurahSuggestions();
            chooseSurah.dispatchEvent(new Event('change', { bubbles: true }));
            suggestionSelecting = false;
        }
    }));
}

bindSearch(reciterSearch, reciterSuggestions, getReciterSuggestionItems, value => { reciterListOpen = value; }, renderReciterSuggestions, renderReciterSelect);
bindSearch(surahSearch, surahSuggestions, getSurahSuggestionItems, value => { surahListOpen = value; }, renderSurahSuggestions, renderSurahSelect);

document.querySelector('#search-form').addEventListener('submit', event => event.preventDefault());
document.addEventListener('click', event => {
    const insideReciterSearch = reciterSearch.parentElement.contains(event.target);
    const insideSurahSearch = surahSearch.parentElement.contains(event.target);
    if (!insideReciterSearch && !insideSurahSearch) {
        reciterListOpen = false;
        surahListOpen = false;
        renderReciterSuggestions();
        renderSurahSuggestions();
    }
});

chooseReciter.addEventListener('change', event => {
    selectedReciterId = event.target.value || '';
    const selected = reciters.find(reciter => String(reciter.id) === event.target.value);
    if (!suggestionSelecting) {
        reciterSearch.value = '';
        setClearButton(reciterSearch);
        renderReciterSelect('');
    }
    if (selected && suggestionSelecting && reciterSearch.value !== selected.name) {
        reciterSearch.value = selected.name;
        setClearButton(reciterSearch);
    }
    reciterListOpen = false;
    renderReciterSuggestions();
    getMoshaf(event.target.value);
});

function hasAudioSource() {
    return Boolean(currentAudioServer) || Boolean(currentTracks);
}

chooseMoshaf.addEventListener('change', () => {
    const selected = chooseMoshaf.options[chooseMoshaf.selectedIndex];
    const extra = selected ? extraMoshafById.get(selected.value) : null;
    currentTracks = extra && extra.tracks ? extra.tracks : null;
    currentAudioServer = selected?.dataset.server || (extra && extra.server) || '';
    const listed = selected?.dataset.surahList ? selected.dataset.surahList.split(',') : [];
    const tracked = currentTracks ? Object.keys(currentTracks) : [];
    currentAudioSurahIds = listed.concat(tracked.filter(id => !listed.includes(id)));
    const previousSurah = chooseSurah.value;
    refreshSurahList();
    if (hasAudioSource() && previousSurah && currentAudioSurahIds.includes(previousSurah)) {
        const previous = surahs.find(surah => String(surah.id) === previousSurah);
        chooseSurah.value = previousSurah;
        surahSearch.value = previous ? previous.name : '';
        setClearButton(surahSearch);
        surahStatus.textContent = '';
        playSurah(previousSurah);
    } else if (hasAudioSource() && previousSurah) {
        surahStatus.textContent = 'السورة المختارة غير متاحة في هذه الرواية.';
    } else {
        surahStatus.textContent = '';
    }
});

chooseSurah.addEventListener('change', event => {
    selectedSurahId = event.target.value || '';
    const selected = surahs.find(surah => String(surah.id) === event.target.value);
    if (!suggestionSelecting) {
        surahSearch.value = '';
        setClearButton(surahSearch);
        renderSurahSelect('');
    }
    if (selected && suggestionSelecting && surahSearch.value !== selected.name) {
        surahSearch.value = selected.name;
        setClearButton(surahSearch);
    }
    surahListOpen = false;
    renderSurahSuggestions();
    if (hasAudioSource() && selected && currentAudioSurahIds.includes(String(selected.id))) {
        surahStatus.textContent = '';
        playSurah(selected.id);
    } else if (hasAudioSource() && selected) {
        surahStatus.textContent = 'السورة المختارة غير متاحة في هذه الرواية.';
    } else if (selected) {
        surahStatus.textContent = 'تم اختيار السورة. اختر قارئاً ورواية لتشغيلها.';
    }
});

async function getReciters() {
    chooseReciter.disabled = true;
    reciterSearch.disabled = true;
    reciterStatus.textContent = 'جارٍ تحميل القراء...';
    setSelectOptions(chooseReciter, [], 'جارٍ تحميل القراء...');
    try {
        const response = await fetch(`${url}/reciters?language=${language}`);
        if (!response.ok) throw new Error(`Reciters request failed (${response.status})`);
        const data = await response.json();
        reciters = Array.isArray(data.reciters) ? data.reciters : [];
        reciters = reciters.concat(window.QURAN_EXTRA_RECITERS || []);
        reciterSelectItems = reciters.map(item => ({ value: item.id, name: item.name }));
        renderReciterSelect(reciterSearch.value);
        chooseReciter.disabled = false;
        reciterSearch.disabled = false;
        reciterStatus.textContent = reciters.length ? '' : 'لا توجد أسماء قراء متاحة.';
        renderReciterSuggestions();
    } catch (error) {
        setSelectOptions(chooseReciter, [], 'تعذر تحميل القراء');
        reciterStatus.textContent = 'تعذر تحميل القراء. تحقق من الاتصال ثم أعد المحاولة.';
        console.error(error);
    }
}

function getSurahNames() {
    if (!surahNamesRequest) {
        surahNamesRequest = fetch(`${url}/suwar`).then(response => {
            if (!response.ok) throw new Error(`Surah names request failed (${response.status})`);
            return response.json();
        }).then(data => Array.isArray(data.suwar) ? data.suwar : []).catch(error => {
            surahNamesRequest = null;
            throw error;
        });
    }
    return surahNamesRequest;
}

async function loadSurahs() {
    surahSearch.disabled = true;
    surahStatus.textContent = 'جارٍ تحميل السور...';
    setSelectOptions(chooseSurah, [], 'جارٍ تحميل السور...');
    try {
        surahs = await getSurahNames();
        renderSurahSelect(surahSearch.value);
        surahSearch.disabled = false;
        surahStatus.textContent = surahs.length ? '' : 'لا توجد أسماء سور متاحة.';
        renderSurahSuggestions();
    } catch (error) {
        setSelectOptions(chooseSurah, [], 'تعذر تحميل السور');
        surahStatus.textContent = 'تعذر تحميل السور. تحقق من الاتصال ثم أعد المحاولة.';
        console.error(error);
    }
}

async function getMoshaf(reciter) {
    const requestId = ++reciterRequestId;
    currentAudioServer = '';
    currentAudioSurahIds = [];
    currentTracks = null;
    reciterStatus.textContent = '';
    setSelectOptions(chooseMoshaf, [], reciter ? 'جارٍ تحميل الروايات...' : 'اختر الرواية');
    chooseSurah.value = '';
    surahStatus.textContent = '';
    refreshSurahList();
    if (!reciter) return;

    const extraReciter = (window.QURAN_EXTRA_RECITERS || []).find(item => String(item.id) === String(reciter));
    if (extraReciter) {
        const extraMoshafs = extraReciter.moshaf || [];
        extraMoshafById.clear();
        extraMoshafs.forEach(item => extraMoshafById.set(String(item.id), item));
        setSelectOptions(chooseMoshaf, extraMoshafs.map(item => ({
            value: item.id,
            name: item.name,
            server: item.server,
            surahList: item.surah_list
        })), extraMoshafs.length ? 'اختر الرواية' : 'لا توجد روايات متاحة');
        setSurahScopeFromMoshafs(extraMoshafs);
        return;
    }

    try {
        const response = await fetch(`${url}/reciters?language=${language}&reciter=${encodeURIComponent(reciter)}`);
        if (!response.ok) throw new Error(`Recitations request failed (${response.status})`);
        const data = await response.json();
        if (requestId !== reciterRequestId) return;
        const moshafs = data.reciters?.[0]?.moshaf || [];
        setSelectOptions(chooseMoshaf, moshafs.map(item => ({
            value: item.id,
            name: item.name,
            server: item.server,
            surahList: item.surah_list
        })), moshafs.length ? 'اختر الرواية' : 'لا توجد روايات متاحة');
        setSurahScopeFromMoshafs(moshafs);
    } catch (error) {
        if (requestId !== reciterRequestId) return;
        setSelectOptions(chooseMoshaf, [], 'تعذر تحميل الروايات');
        reciterStatus.textContent = 'تعذر تحميل الروايات لهذا القارئ.';
        console.error(error);
    }
}

function playSurah(surahId) {
    const key = String(surahId);
    const direct = currentTracks ? currentTracks[key] : '';
    if (!direct && !currentAudioServer) return;
    const id = key.padStart(3, '0');
    const audioPlayer = document.querySelector('#audioPlayer');
    if (activeLiveChannel) {
        stopLiveRequest(true);
        activeLiveChannel = null;
        setLiveStatus('idle', 'اختر قناة لبدء البث المباشر.');
    }
    audioPlayer.src = direct || `${currentAudioServer}${id}.mp3`;
    const playback = audioPlayer.play();
    if (playback && typeof playback.catch === 'function') {
        playback.catch(error => console.error('Audio playback failed:', error));
    }
}

const liveChannels = {
    quran: {
        url: 'https://cdn-globecast.akamaized.net/live/eds/saudi_quran/hls_roku/index.m3u8',
        officialUrl: 'https://aloula.sba.sa/ar/live/quran/'
    },
    sunnah: {
        url: 'https://cdn-globecast.akamaized.net/live/eds/saudi_sunnah/hls_roku/index.m3u8',
        officialUrl: 'https://aloula.sba.sa/ar/live/sunna/'
    }
};

const livePlayer = document.querySelector('#livePlayer');
const liveStatus = document.querySelector('#liveStatus');
const liveRetry = document.querySelector('#liveRetry');
const liveOfficialLink = document.querySelector('#liveOfficialLink');
let activeLiveChannel = null;
let activeLiveHls = null;
let liveConnectTimer = null;
let liveStallTimer = null;
let liveHasPlayed = false;
let recoveredLiveMedia = false;
let liveWasOffline = false;

function setLiveStatus(state, message) {
    liveStatus.dataset.state = state;
    liveStatus.textContent = message;
    const failed = state === 'error';
    liveRetry.hidden = !failed;
    liveOfficialLink.hidden = !failed || !activeLiveChannel;
}

function clearLiveTimers() {
    clearTimeout(liveConnectTimer);
    clearTimeout(liveStallTimer);
    liveConnectTimer = null;
    liveStallTimer = null;
}

function stopLiveRequest(clearVideo) {
    clearLiveTimers();
    if (activeLiveHls) {
        activeLiveHls.destroy();
        activeLiveHls = null;
    }
    if (clearVideo) {
        livePlayer.pause();
        livePlayer.removeAttribute('src');
        livePlayer.load();
    }
}

function failLive(message) {
    stopLiveRequest(true);
    setLiveStatus('error', message);
}

function requestLivePlayback() {
    const channel = liveChannels[activeLiveChannel];
    if (!channel) return;
    if (!navigator.onLine) {
        failLive('لا يوجد اتصال بالإنترنت. أعد المحاولة بعد عودة الاتصال.');
        return;
    }

    clearLiveTimers();
    if (activeLiveHls) {
        activeLiveHls.destroy();
        activeLiveHls = null;
    }
    livePlayer.pause();
    livePlayer.removeAttribute('src');
    livePlayer.load();
    livePlayer.muted = false;
    liveHasPlayed = false;
    recoveredLiveMedia = false;
    liveOfficialLink.href = channel.officialUrl;
    setLiveStatus('loading', 'جارٍ الاتصال بالبث المباشر...');
    liveConnectTimer = setTimeout(() => {
        failLive('استغرق الاتصال وقتاً أطول من المتوقع. تحقق من الشبكة ثم أعد المحاولة.');
    }, 20000);

    if (window.Hls && Hls.isSupported()) {
        const hls = new Hls({
            enableWorker: true,
            lowLatencyMode: false,
            manifestLoadingTimeOut: 10000,
            manifestLoadingMaxRetry: 1,
            levelLoadingTimeOut: 10000,
            levelLoadingMaxRetry: 1,
            fragLoadingTimeOut: 12000,
            fragLoadingMaxRetry: 2
        });
        activeLiveHls = hls;
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
            if (activeLiveHls !== hls) return;
            livePlayer.play().catch(() => {
                failLive('تعذر بدء تشغيل الصوت. اضغط إعادة المحاولة أو افتح القناة الرسمية.');
            });
        });
        hls.on(Hls.Events.ERROR, (_event, data) => {
            if (activeLiveHls !== hls || !data.fatal) return;
            if (data.type === Hls.ErrorTypes.MEDIA_ERROR && !recoveredLiveMedia) {
                recoveredLiveMedia = true;
                hls.recoverMediaError();
                return;
            }
            failLive('انقطع الاتصال بالبث المباشر. أعد المحاولة أو افتح القناة الرسمية.');
        });
        hls.loadSource(channel.url);
        hls.attachMedia(livePlayer);
        return;
    }

    if (livePlayer.canPlayType('application/vnd.apple.mpegurl') || livePlayer.canPlayType('application/x-mpegURL')) {
        livePlayer.src = channel.url;
        livePlayer.load();
        livePlayer.play().catch(() => {
            failLive('تعذر بدء تشغيل الصوت. اضغط إعادة المحاولة أو افتح القناة الرسمية.');
        });
        return;
    }

    failLive('هذا المتصفح لا يدعم تشغيل بث HLS. افتح القناة على المنصة الرسمية.');
}

function playLive(channelName) {
    if (!liveChannels[channelName]) return;
    document.querySelector('#audioPlayer').pause();
    activeLiveChannel = channelName;
    requestLivePlayback();
}

livePlayer.addEventListener('playing', () => {
    liveHasPlayed = true;
    clearLiveTimers();
    setLiveStatus('playing', 'البث المباشر يعمل الآن.');
});

livePlayer.addEventListener('waiting', () => {
    if (!liveHasPlayed || liveStallTimer) return;
    setLiveStatus('loading', 'جاري استعادة اتصال البث...');
    liveStallTimer = setTimeout(() => {
        if (livePlayer.readyState < 3) {
            failLive('توقف تدفق البث. تحقق من الاتصال ثم أعد المحاولة.');
        }
    }, 15000);
});

livePlayer.addEventListener('error', () => {
    if (activeLiveChannel && liveStatus.dataset.state !== 'error' && (livePlayer.currentSrc || livePlayer.src)) {
        failLive('تعذر تحميل البث المباشر. أعد المحاولة أو افتح القناة الرسمية.');
    }
});

liveRetry.addEventListener('click', requestLivePlayback);

window.addEventListener('offline', () => {
    liveWasOffline = Boolean(activeLiveChannel);
    if (liveWasOffline) failLive('انقطع اتصال الإنترنت. سيعاد الاتصال عند عودة الشبكة.');
});

window.addEventListener('online', () => {
    if (!liveWasOffline || !activeLiveChannel) return;
    liveWasOffline = false;
    requestLivePlayback();
});

getReciters();
loadSurahs();
