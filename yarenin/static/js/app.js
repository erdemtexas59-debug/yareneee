/* global lucide */

const MAX_SKY_ELEMENTS = 40;
const MAX_HEART_ELEMENTS = 20;
const friendshipStart = new Date('2025-08-27T00:00:00');

const quotes = [
    "Dostluk, iki bedende yaşayan bir ruhtur.",
    "Gerçek dostluk, sessizlikte bile anlaşabilmektir.",
    "Seninle geçen her saniye, biriktirdiğimiz en güzel anı.",
    "Dostluk, dünyayı bir arada tutan tek bağdır.",
    "Yollarımız ayrılsa da kalplerimiz her zaman bir.",
    "En karanlık gecede bile dostluğun ışığı yolumuzu aydınlatır.",
    "Birlikte gülmek, dünyadaki en güzel melodi.",
    "Senin gibi bir dosta sahip olmak, hayatın en büyük hediyesi.",
    "Dostluk, paylaştıkça çoğalan bir mucizedir.",
    "Zaman geçer, her şey değişir ama bu bağ hep aynı kalır."
];

const floatingQuotes = [
    "Kalbin çok güzel, bunu her an hissettiriyorsun.",
    "Gülüşün bir güneş gibi içimizi ısıtıyor.",
    "Seninle her şey daha nazik ve daha güzel.",
    "Varlığın bir huzur gibi, iyi ki varsın.",
    "Ne olursa olsun, sen çok kıymetlisin.",
    "Işığın her yerde hissediliyor.",
    "Senin enerjin yaşamı güzelleştiriyor.",
    "İyi ki hayatımızdasın.",
    "Gözlerindeki umut her şeye yeter.",
    "Kalbindeki iyilik dünyayı güzelleştiriyor."
];

const moodPhrases = {
    mutlu: [
        "Gülüşün bu dünyanın en tatlı melodisi, iyi ki varsın Yaren.",
        "Mutluluğun etrafa ışık saçıyor, her şey seninle daha güzel.",
        "Neşe senin doğal halin; yanında olmak içimi ısıtıyor.",
        "Gözlerindeki parlaklık, günü bir anda güzelleştiriyor.",
        "Sen mutluysan dünya da daha renkli, bunu hissediyorum.",
        "Kahkahan kalbime güneş gibi doğuyor.",
        "Bugün içindeki ışık her yere yayılmış, harika görünüyorsun."
    ],
    uzgun: [
        "Üzgün olsan da çok değerlisin; yanında olduğunu bil.",
        "Kalbin yorgun olabilir ama sen hep çok özelsin.",
        "Bu his geçecek; senin gücün buna yeter.",
        "Biraz dinlen, ben buradayım; sen harikasın.",
        "Kendine nazik ol, çünkü sen gerçekten çok kıymetlisin.",
        "Üzüntünün üstünde, senin sıcaklığın var.",
        "Bu halin bile çok güzel; çünkü sen sensin."
    ],
    huzurlu: [
        "Huzurun yüzüne çok yakışıyor, adeta bir şiir gibisin.",
        "Sende sakinlik var; yanındayken ben de huzur buluyorum.",
        "Dinginliğin içimi yumuşatıyor, iyi ki varsın.",
        "Sessizliğin bile güzel; kalbin çok zarif.",
        "Senin huzurun, çevrendekilere de iyi geliyor.",
        "Sakinliğin bir liman gibi; güven veriyorsun.",
        "Bugün dinginliğin parlıyor, çok zarifsin."
    ],
    depresif: [
        "Şu an zor olabilir ama sen hâlâ çok değerlisin.",
        "Kendini kötü hissetsen de içindeki güzellik kaybolmaz.",
        "Senin varlığın kıymetli, bunu unutma.",
        "Zor günler geçer; sen yine parlayacaksın.",
        "Bu ağırlığı tek başına taşımak zorunda değilsin.",
        "Kendine biraz şefkat ver, çünkü bunu hak ediyorsun.",
        "Bugün düşük hissetsen de sen hep özelsin."
    ],
    sinirli: [
        "Öfken anlaşılır; ama senin zarafetin hep orada.",
        "Sinirli olduğunda bile güçlü ve etkileyicisin.",
        "Derin bir nefes; senin duruşun her zaman çok güzel.",
        "Tepkilerin bile içindeki değeri azaltmaz.",
        "Bu duygu geçecek; sen hâlâ harikasın.",
        "Kızgın olsan da kalbin güzel; bunu biliyorum.",
        "Sakinleşince yine ışıldayacaksın."
    ]
};

const moodQueues = {};
let currentUserName = "";
let petsState = {};

const PETS_INTERVAL_MS = 12 * 60 * 60 * 1000;
const PLANT_INTERVAL_MS = 12 * 60 * 60 * 1000;
const petThanksPhrases = [
    "Teşekkürler! Karnım doydu.",
    "Mmm, çok lezzetliydi!",
    "Sen harikasın!",
    "Enerjim geri geldi.",
    "Mutlu oldum, teşekkürler!"
];

let plantState = null;
let moodsState = {};
let weatherState = null;
let wishlistItems = [];
let plansItems = [];
let bucketItems = [];

function init() {
    lucide.createIcons();

    const loginBtn = document.getElementById('login-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const msgSendBtn = document.getElementById('msg-send');
    const todoSendBtn = document.getElementById('todo-send');
    const confessionOpenBtn = document.getElementById('confession-open');
    const confessionSaveBtn = document.getElementById('confession-save');
    const confessionSaveErdemBtn = document.getElementById('confession-save-erdem');
    const captionsSaveBtn = document.getElementById('captions-save');
    const moodNewBtn = document.getElementById('mood-new');
    const thoughtSendBtn = document.getElementById('thought-send');

    loginBtn.addEventListener('click', checkLogin);
    logoutBtn.addEventListener('click', logout);
    msgSendBtn.addEventListener('click', sendMessage);
    todoSendBtn.addEventListener('click', sendTodo);
    confessionOpenBtn.addEventListener('click', openConfession);
    confessionSaveBtn.addEventListener('click', saveConfession);
    confessionSaveErdemBtn.addEventListener('click', saveConfessionErdem);
    captionsSaveBtn.addEventListener('click', saveCaptions);
    moodNewBtn.addEventListener('click', showMoodPhrase);
    thoughtSendBtn.addEventListener('click', sendThought);
    document.getElementById('plant-water').addEventListener('click', waterPlant);
    document.getElementById('mood-save-emoji').addEventListener('click', saveEmojiMood);
    document.getElementById('wishlist-send').addEventListener('click', addWishlistItem);
    document.getElementById('plans-button').addEventListener('click', openPlansModal);
    document.getElementById('plans-close').addEventListener('click', closePlansModal);
    document.getElementById('plans-send').addEventListener('click', addPlanItem);
    document.getElementById('tab-plans').addEventListener('click', () => switchPlansTab('plans'));
    document.getElementById('tab-wishlist').addEventListener('click', () => switchPlansTab('wishlist'));
    document.getElementById('bucket-send').addEventListener('click', addBucketItem);
    document.getElementById('bucket-tab-list').addEventListener('click', () => switchBucketTab('list'));
    document.getElementById('bucket-tab-memories').addEventListener('click', () => switchBucketTab('memories'));
    document.getElementById('settings-btn').addEventListener('click', openSettings);
    document.getElementById('settings-close').addEventListener('click', closeSettings);
    document.getElementById('pw-save').addEventListener('click', savePassword);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const overlayVisible = !document.getElementById('login-overlay').classList.contains('hidden');
            if (overlayVisible) checkLogin();
        }
    });
}

async function checkLogin() {
    const userIn = document.getElementById('username').value.trim();
    const passIn = document.getElementById('password').value;
    const errorMsg = document.getElementById('login-error');

    errorMsg.classList.add('hidden');

    try {
        const res = await fetch('/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: userIn, password: passIn })
        });

        if (!res.ok) {
            throw new Error('login_failed');
        }

        const data = await res.json();
        if (!data.ok) {
            throw new Error('login_failed');
        }

        document.getElementById('login-overlay').classList.add('hidden');
        document.getElementById('main-content').classList.remove('hidden');
        renderPersonal(data.user);
        currentUserName = data.user.name;
        const nameInput = document.getElementById('msg-name');
        if (nameInput && currentUserName) {
            nameInput.value = currentUserName;
            nameInput.setAttribute('readonly', 'readonly');
        }
        const todoNameInput = document.getElementById('todo-name');
        if (todoNameInput && currentUserName) {
            todoNameInput.value = currentUserName;
            todoNameInput.setAttribute('readonly', 'readonly');
        }
        await renderMemories();
        await loadMessages();
        await loadTodos();
        await setupConfessionUI();
        await setupCaptionsEditor();
        setupMoodMode();
        await setupThoughts();
        await loadPets();
        await loadPlant();
        await loadEmojiMoods();
        await loadWeather();
        await setupWishlist();
        await setupPlans();
        await setupBucketlist();
        initDynamicFeatures();
    } catch (err) {
        errorMsg.classList.remove('hidden');
    }
}

async function renderMemories() {
    const grid = document.getElementById('memories-grid');
    grid.innerHTML = '';

    try {
        const res = await fetch('/memories');
        const data = await res.json();
        const items = (data.items || []).slice().reverse();

        if (items.length === 0) {
            grid.innerHTML = '<div class="glass rounded-3xl p-8 text-center opacity-70">Henüz fotoğraf eklenmedi.</div>';
            return;
        }

        grid.innerHTML = items.map((item, index) => `
            <div class="memory-card glass rounded-3xl overflow-hidden shadow-xl border border-white/20">
                <div class="h-64 overflow-hidden">
                    <img src="${item.url}" alt="${item.caption || 'Anı'}" class="w-full h-full object-cover">
                </div>
                <div class="p-6 text-center">
                    <p class="text-rose-500 text-xs font-semibold mb-2 uppercase tracking-tighter">Hatıra #${index + 1}</p>
                    <p class="opacity-80 italic text-sm">${item.caption || 'Sadece size aittir.'}</p>
                </div>
            </div>
        `).join('');
    } catch (err) {
        grid.innerHTML = '<div class="glass rounded-3xl p-8 text-center opacity-70">Fotoğraflar yüklenemedi.</div>';
    }
}

function renderPersonal(user) {
    document.getElementById('user-display').innerText = `Dost: ${user.name.charAt(0).toUpperCase() + user.name.slice(1)}`;
    const container = document.getElementById('personal-content');
    container.style.background = user.color;
    container.innerHTML = `
        <div class="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div class="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/30">
                <i data-lucide="${user.icon}" class="w-10 h-10"></i>
            </div>
            <div>
                <h3 class="text-3xl font-brand font-bold mb-3">${user.title}</h3>
                <p class="text-white/90 text-lg leading-relaxed italic">"${user.msg}"</p>
            </div>
        </div>
    `;
    lucide.createIcons();
}

async function loadMessages() {
    const list = document.getElementById('messages-list');
    list.innerHTML = '';

    try {
        const res = await fetch('/messages');
        const data = await res.json();
        const items = data.items || [];

        if (items.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'glass rounded-3xl p-6 text-center opacity-70';
            empty.textContent = 'Henüz mesaj yok. İlk mesajı sen bırak.';
            list.appendChild(empty);
            return;
        }

        items.forEach((item) => {
            list.appendChild(createMessageElement(item));
        });
    } catch (err) {
        const fail = document.createElement('div');
        fail.className = 'glass rounded-3xl p-6 text-center opacity-70';
        fail.textContent = 'Mesajlar yüklenemedi.';
        list.appendChild(fail);
    }
}

function createMessageElement(item) {
    const wrap = document.createElement('div');
    wrap.className = 'glass rounded-3xl p-5';

    const nameEl = document.createElement('div');
    nameEl.className = 'text-rose-400 font-semibold mb-1';
    nameEl.textContent = item.name || 'Misafir';

    const timeEl = document.createElement('div');
    timeEl.className = 'text-xs opacity-60 mb-2';
    if (item.ts) {
        const dt = new Date(item.ts);
        timeEl.textContent = dt.toLocaleString('tr-TR');
    }

    const textEl = document.createElement('div');
    textEl.className = 'opacity-80 italic';
    textEl.textContent = item.text || '';

    wrap.appendChild(nameEl);
    wrap.appendChild(timeEl);
    wrap.appendChild(textEl);
    return wrap;
}

async function sendMessage() {
    const nameInput = document.getElementById('msg-name');
    const textInput = document.getElementById('msg-text');
    const errorEl = document.getElementById('msg-error');

    errorEl.classList.add('hidden');

    const name = (currentUserName || nameInput.value || '').trim();
    const text = (textInput.value || '').trim();

    if (!name || !text) {
        errorEl.textContent = 'İsim ve mesaj gerekli.';
        errorEl.classList.remove('hidden');
        return;
    }

    try {
        const res = await fetch('/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, text })
        });

        if (!res.ok) {
            throw new Error('send_failed');
        }

        textInput.value = '';
        await loadMessages();
    } catch (err) {
        errorEl.textContent = 'Mesaj gönderilemedi.';
        errorEl.classList.remove('hidden');
    }
}

async function loadTodos() {
    await Promise.all([
        renderTodosFor('yaren'),
        renderTodosFor('erdem')
    ]);
}

async function renderTodosFor(user) {
    const target = document.getElementById(`todos-${user}`);
    target.innerHTML = '';

    try {
        const res = await fetch(`/todos?user=${encodeURIComponent(user)}`);
        const data = await res.json();
        const items = (data.items || []).slice().reverse();

        if (items.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'glass rounded-2xl p-4 text-center opacity-70';
            empty.textContent = 'Henüz görev yok.';
            target.appendChild(empty);
            return;
        }

        items.forEach((item) => {
            target.appendChild(createTodoElement(item));
        });
    } catch (err) {
        const fail = document.createElement('div');
        fail.className = 'glass rounded-2xl p-4 text-center opacity-70';
        fail.textContent = 'Görevler yüklenemedi.';
        target.appendChild(fail);
    }
}

async function setupThoughts() {
    const section = document.getElementById('thoughts');
    const list = document.getElementById('thoughts-list');
    section.classList.add('hidden');
    list.innerHTML = '';

    if (!currentUserName) return;

    section.classList.remove('hidden');
    await loadThoughts();
}

async function loadThoughts() {
    const list = document.getElementById('thoughts-list');
    list.innerHTML = '';

    try {
        const res = await fetch(`/thoughts?user=${encodeURIComponent(currentUserName)}`);
        const data = await res.json();
        const items = (data.items || []).slice().reverse();

        if (items.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'glass rounded-3xl p-6 text-center opacity-70';
            empty.textContent = 'Henüz bir düşünce yazılmadı.';
            list.appendChild(empty);
            return;
        }

        items.forEach((item) => {
            list.appendChild(createThoughtElement(item));
        });
    } catch (err) {
        const fail = document.createElement('div');
        fail.className = 'glass rounded-3xl p-6 text-center opacity-70';
        fail.textContent = 'Düşünceler yüklenemedi.';
        list.appendChild(fail);
    }
}

function createThoughtElement(item) {
    const wrap = document.createElement('div');
    wrap.className = 'glass rounded-3xl p-5';

    const timeEl = document.createElement('div');
    timeEl.className = 'text-xs opacity-60 mb-2';
    if (item.ts) {
        const dt = new Date(item.ts);
        timeEl.textContent = dt.toLocaleString('tr-TR');
    }

    const textEl = document.createElement('div');
    textEl.className = 'opacity-80 italic';
    textEl.textContent = item.text || '';

    wrap.appendChild(timeEl);
    wrap.appendChild(textEl);
    return wrap;
}

async function sendThought() {
    const textInput = document.getElementById('thought-text');
    const errorEl = document.getElementById('thought-error');

    errorEl.classList.add('hidden');

    const text = (textInput.value || '').trim();
    if (!text) {
        errorEl.textContent = 'Yazı boş olamaz.';
        errorEl.classList.remove('hidden');
        return;
    }

    try {
        const res = await fetch('/thoughts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: currentUserName, text })
        });
        if (!res.ok) {
            throw new Error('thought_failed');
        }
        textInput.value = '';
        await loadThoughts();
    } catch (err) {
        errorEl.textContent = 'Kaydedilemedi.';
        errorEl.classList.remove('hidden');
    }
}

async function loadPets() {
    try {
        const res = await fetch('/pets');
        const data = await res.json();
        if (!data.ok) return;
        petsState = data.pets || {};
        renderPets();
        checkPetsHunger();
    } catch (err) {
        // silent
    }
}

function renderPets() {
    const grid = document.getElementById('pets-grid');
    grid.innerHTML = '';

    const pets = Object.entries(petsState);
    if (pets.length === 0) {
        grid.innerHTML = '<div class="glass rounded-3xl p-6 text-center opacity-70">Henüz evcil hayvan yok.</div>';
        return;
    }

    const now = Date.now();
    grid.innerHTML = pets.map(([id, pet]) => {
        const lastFedText = pet.last_fed ? `${timeAgoText(pet.last_fed)} önce beslendi` : 'Henüz beslenmedi';
        const isHungry = !pet.last_fed || (now - new Date(pet.last_fed).getTime() >= PETS_INTERVAL_MS);
        const history = (pet.history || []).slice().reverse();
        const avatar = id === 'tursu' ? '🐱' : (id === 'kurabis' ? '🐰' : '🐶');
        const avatarClass = id === 'kurabis' ? 'rabbit' : (id === 'pasa' ? 'dog' : 'cat');
        const historyHtml = history.length === 0
            ? '<div class="text-xs opacity-60">Henüz besleme yok.</div>'
            : history.map((h) => {
                const who = h.user ? h.user.charAt(0).toUpperCase() + h.user.slice(1) : 'Biri';
                const when = h.ts ? new Date(h.ts).toLocaleString('tr-TR') : '';
                return `<div class="text-xs opacity-60">${who} · ${when}</div>`;
            }).join('');
        return `
            <div class="glass rounded-3xl p-6 text-center">
                <div class="pet-avatar ${avatarClass}">${avatar}</div>
                <p class="text-rose-400 font-semibold text-xl mb-1">${pet.name}</p>
                <p class="text-xs uppercase tracking-widest opacity-60 mb-4">${pet.type}</p>
                <p class="text-sm opacity-80 mb-4">Son besleme: ${lastFedText}</p>
                ${isHungry ? '<p class="text-red-400 text-sm font-semibold mb-3">Açlık uyarısı!</p>' : ''}
                <button data-pet-id="${id}" class="pet-feed w-full bg-rose-500 text-white py-2.5 rounded-xl font-semibold hover:bg-rose-600 transition shadow-lg">
                    Besle
                </button>
                <div class="pet-thanks-slot mt-3 min-h-[20px]"></div>
                <div class="mt-4 text-left">
                    <p class="text-xs uppercase tracking-widest opacity-50 mb-2">Besleme Geçmişi</p>
                    ${historyHtml}
                </div>
            </div>
        `;
    }).join('');

    Array.from(document.querySelectorAll('.pet-feed')).forEach((btn) => {
        btn.addEventListener('click', () => feedPet(btn.getAttribute('data-pet-id')));
    });
}

async function feedPet(petId) {
    try {
        const res = await fetch('/pets/feed', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: currentUserName, pet_id: petId })
        });
        if (!res.ok) {
            throw new Error('feed_failed');
        }
        const data = await res.json();
        petsState = data.pets || petsState;
        renderPets();
        checkPetsHunger();
        showPetThanks(petId);
    } catch (err) {
        // silent
    }
}

function checkPetsHunger() {
    const warning = document.getElementById('pets-warning');
    if (!warning) return;

    const now = Date.now();
    const hungry = Object.values(petsState).some((pet) => {
        if (!pet.last_fed) return true;
        const last = new Date(pet.last_fed).getTime();
        return now - last >= PETS_INTERVAL_MS;
    });

    if (hungry) {
        warning.textContent = 'Aç kalan hayvanlar var!';
        warning.classList.remove('hidden');
    } else {
        warning.classList.add('hidden');
    }
}

async function loadPlant() {
    try {
        const res = await fetch('/plant');
        const data = await res.json();
        if (!data.ok) return;
        plantState = data.plant;
        renderPlant();
        checkPlant();
    } catch (err) {
        // silent
    }
}

async function waterPlant() {
    try {
        const res = await fetch('/plant/water', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: currentUserName })
        });
        if (!res.ok) throw new Error('water_failed');
        const data = await res.json();
        plantState = data.plant;
        renderPlant();
        checkPlant();
        showPlantThanks();
    } catch (err) {
        // silent
    }
}

function renderPlant() {
    if (!plantState) return;
    const nameEl = document.getElementById('plant-name');
    const statusEl = document.getElementById('plant-status');
    const visual = document.getElementById('plant-visual');
    const last = plantState.last_watered;
    if (nameEl && plantState.name) nameEl.textContent = plantState.name;
    statusEl.textContent = last ? `${timeAgoText(last)} önce sulandı` : 'Henüz sulanmadı.';
    visual.textContent = last ? '🌸' : '🥀';
}

function checkPlant() {
    if (!plantState) return;
    const warning = document.getElementById('plant-warning');
    const visual = document.getElementById('plant-visual');
    const last = plantState.last_watered;
    const thirsty = !last || (Date.now() - new Date(last).getTime() >= PLANT_INTERVAL_MS);

    if (thirsty) {
        warning.classList.remove('hidden');
        visual.classList.remove('bloom');
        visual.classList.add('wilt');
        visual.textContent = '🥀';
    } else {
        warning.classList.add('hidden');
        visual.classList.remove('wilt');
        visual.classList.add('bloom');
        visual.textContent = '🌸';
    }
}

function showPlantThanks() {
    const statusEl = document.getElementById('plant-status');
    const msg = document.createElement('div');
    msg.className = 'pet-thanks text-emerald-400 text-sm font-semibold';
    msg.textContent = 'Çiçek canlandı, teşekkürler!';
    statusEl.parentElement.appendChild(msg);
    setTimeout(() => {
        if (msg.parentElement) msg.parentElement.removeChild(msg);
    }, 1300);
}

async function loadEmojiMoods() {
    try {
        const res = await fetch('/moods');
        const data = await res.json();
        if (!data.ok) return;
        moodsState = data.moods || {};
        renderEmojiMoods();
        updateSoftNotice();
    } catch (err) {
        // silent
    }
}

async function saveEmojiMood() {
    const select = document.getElementById('mood-select-emoji');
    const statusEl = document.getElementById('mood-save-status');
    statusEl.classList.add('hidden');

    const selected = select.options[select.selectedIndex];
    const emoji = selected.getAttribute('data-emoji') || '✨';
    const label = selected.getAttribute('data-label') || selected.value;

    try {
        const res = await fetch('/moods', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: currentUserName, emoji, label })
        });
        if (!res.ok) throw new Error('mood_failed');
        const data = await res.json();
        moodsState = data.moods || moodsState;
        renderEmojiMoods();
        updateSoftNotice();
        statusEl.classList.remove('hidden');
    } catch (err) {
        // silent
    }
}

function renderEmojiMoods() {
    const erdemEl = document.getElementById('mood-erdem');
    const yarenEl = document.getElementById('mood-yaren');

    const erdemMood = moodsState.erdem;
    const yarenMood = moodsState.yaren;

    erdemEl.textContent = erdemMood ? `${erdemMood.emoji} ${erdemMood.label}` : '—';
    yarenEl.textContent = yarenMood ? `${yarenMood.emoji} ${yarenMood.label}` : '—';
    updateWeatherMoodEffects();
}

function updateSoftNotice() {
    const notice = document.getElementById('mood-notice');
    if (!notice) return;

    const other = currentUserName === 'yaren' ? moodsState.erdem : moodsState.yaren;
    if (other && other.label && other.label.toLowerCase() === 'üzgün') {
        notice.textContent = 'Arkadaşının sana ihtiyacı olabilir.';
        notice.classList.remove('hidden');
        return;
    }
    notice.classList.add('hidden');
}

async function loadWeather() {
    try {
        const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=41.0278&longitude=37.5014&current_weather=true&timezone=Europe/Istanbul');
        const data = await res.json();
        if (!data || !data.current_weather) return;
        weatherState = data.current_weather;
        renderWeatherPanel();
        updateWeatherMoodEffects();
    } catch (err) {
        // silent
    }
}

function renderWeatherPanel() {
    const statusEl = document.getElementById('weather-status');
    const detailEl = document.getElementById('weather-detail');
    if (!statusEl || !detailEl || !weatherState) return;

    const temp = Math.round(weatherState.temperature);
    const code = weatherState.weathercode;
    const desc = describeWeather(code);
    statusEl.textContent = `${desc} · ${temp}°C`;
    detailEl.textContent = 'Fatsa, Ordu';
}

function updateWeatherMoodEffects() {
    const body = document.body;
    const msgEl = document.getElementById('weather-mood-message');

    body.classList.remove('mood-rain');
    body.classList.remove('mood-sun');

    if (!weatherState) return;

    const isRain = isRainyCode(weatherState.weathercode);
    const yarenMood = (moodsState.yaren && moodsState.yaren.label || '').toLowerCase();
    const erdemMood = (moodsState.erdem && moodsState.erdem.label || '').toLowerCase();

    if (isRain && yarenMood === 'üzgün') {
        body.classList.add('mood-rain');
        if (msgEl) msgEl.textContent = 'Fatsa yağmurlu ve Yaren üzgün… ekran da buna eşlik ediyor.';
        return;
    }

    const isSunny = weatherState.weathercode === 0 || weatherState.weathercode === 1;
    if (isSunny && yarenMood === 'mutlu' && erdemMood === 'mutlu') {
        body.classList.add('mood-sun');
        if (msgEl) msgEl.textContent = 'Fatsa güneşli ve ikiniz de mutlu… ışık yayılıyor.';
        return;
    }

    if (msgEl) msgEl.textContent = '';
}

function isRainyCode(code) {
    return [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code);
}

function describeWeather(code) {
    const map = {
        0: 'Güneşli',
        1: 'Açık',
        2: 'Parçalı bulutlu',
        3: 'Bulutlu',
        45: 'Sisli',
        48: 'Kırağılı sis',
        51: 'Hafif çisenti',
        53: 'Çisenti',
        55: 'Yoğun çisenti',
        56: 'Hafif buzlu çisenti',
        57: 'Buzlu çisenti',
        61: 'Hafif yağmur',
        63: 'Yağmur',
        65: 'Yoğun yağmur',
        66: 'Hafif buzlu yağmur',
        67: 'Buzlu yağmur',
        71: 'Hafif kar',
        73: 'Kar',
        75: 'Yoğun kar',
        80: 'Sağanak',
        81: 'Yoğun sağanak',
        82: 'Şiddetli sağanak',
        95: 'Fırtınalı',
    };
    return map[code] || 'Hava';
}

function createRainDrop() {
    const layer = document.getElementById('rain-layer');
    if (!layer) return;
    if (!document.body.classList.contains('mood-rain')) return;

    const drop = document.createElement('div');
    drop.className = 'raindrop';
    drop.style.left = Math.random() * 100 + 'vw';
    drop.style.animationDuration = (Math.random() * 0.6 + 1.6) + 's';
    layer.appendChild(drop);
    setTimeout(() => drop.remove(), 2500);
}

async function setupWishlist() {
    const addBox = document.getElementById('wishlist-add');
    addBox.classList.add('hidden');

    if (currentUserName === 'yaren') {
        addBox.classList.remove('hidden');
    }

    await loadWishlist();
}

async function loadWishlist() {
    const list = document.getElementById('wishlist-list');
    list.innerHTML = '';
    try {
        const res = await fetch('/wishlist');
        const data = await res.json();
        if (!data.ok) return;
        wishlistItems = data.items || [];
        renderWishlist();
    } catch (err) {
        const fail = document.createElement('div');
        fail.className = 'glass rounded-3xl p-6 text-center opacity-70';
        fail.textContent = 'Liste yüklenemedi.';
        list.appendChild(fail);
    }
}

function renderWishlist() {
    const list = document.getElementById('wishlist-list');
    list.innerHTML = '';

    if (!wishlistItems.length) {
        const empty = document.createElement('div');
        empty.className = 'glass rounded-3xl p-6 text-center opacity-70';
        empty.textContent = 'Henüz bir istek eklenmedi.';
        list.appendChild(empty);
        return;
    }

    wishlistItems.slice().reverse().forEach((item) => {
        const wrap = document.createElement('div');
        wrap.className = 'glass rounded-3xl p-5';

        const textEl = document.createElement('div');
        textEl.className = 'text-lg font-semibold mb-2';
        textEl.textContent = item.text || '';

        const noteEl = document.createElement('div');
        noteEl.className = 'text-sm opacity-80 italic mb-3';
        noteEl.textContent = item.note ? `Not: ${item.note}` : 'Henüz not yok.';

        wrap.appendChild(textEl);
        wrap.appendChild(noteEl);

        if (currentUserName === 'erdem') {
            const input = document.createElement('input');
            input.type = 'text';
            input.placeholder = 'Bunu ben alacağım! / Bu köşeye çok yakışır';
            input.value = item.note || '';
            input.className = 'w-full px-4 py-2.5 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white/10 text-current placeholder:text-gray-400';

            const btn = document.createElement('button');
            btn.className = 'mt-3 w-full bg-rose-500 text-white py-2.5 rounded-xl font-semibold hover:bg-rose-600 transition shadow-lg';
            btn.textContent = 'Notu Kaydet';
            btn.addEventListener('click', () => saveWishlistNote(item.id, input.value));

            wrap.appendChild(input);
            wrap.appendChild(btn);
        }

        list.appendChild(wrap);
    });
}

async function addWishlistItem() {
    const textInput = document.getElementById('wishlist-text');
    const errorEl = document.getElementById('wishlist-error');
    errorEl.classList.add('hidden');

    const text = (textInput.value || '').trim();
    if (!text) {
        errorEl.textContent = 'İçerik boş olamaz.';
        errorEl.classList.remove('hidden');
        return;
    }

    try {
        const res = await fetch('/wishlist', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: 'yaren', text })
        });
        if (!res.ok) throw new Error('wish_failed');
        const data = await res.json();
        wishlistItems = data.items || wishlistItems;
        textInput.value = '';
        renderWishlist();
    } catch (err) {
        errorEl.textContent = 'Listeye eklenemedi.';
        errorEl.classList.remove('hidden');
    }
}

async function saveWishlistNote(id, note) {
    if (!note || !note.trim()) return;
    try {
        const res = await fetch('/wishlist/note', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: 'erdem', id, note: note.trim() })
        });
        if (!res.ok) throw new Error('note_failed');
        const data = await res.json();
        wishlistItems = data.items || wishlistItems;
        renderWishlist();
    } catch (err) {
        // silent
    }
}

async function setupPlans() {
    const addBox = document.getElementById('plans-add');
    addBox.classList.add('hidden');
    if (currentUserName === 'yaren') {
        addBox.classList.remove('hidden');
    }
    switchPlansTab('plans');
    await loadPlans();
}

function openPlansModal() {
    document.getElementById('plans-modal').classList.remove('hidden');
}

function closePlansModal() {
    document.getElementById('plans-modal').classList.add('hidden');
}

function switchPlansTab(tab) {
    const plansTab = document.getElementById('tab-plans');
    const wishlistTab = document.getElementById('tab-wishlist');
    const plansAdd = document.getElementById('plans-add');
    const plansList = document.getElementById('plans-list');
    const wishlistPanel = document.getElementById('wishlist-panel');

    if (tab === 'wishlist') {
        plansTab.classList.remove('active');
        wishlistTab.classList.add('active');
        plansAdd.classList.add('hidden');
        plansList.classList.add('hidden');
        wishlistPanel.classList.remove('hidden');
        loadWishlist();
        return;
    }

    plansTab.classList.add('active');
    wishlistTab.classList.remove('active');
    plansList.classList.remove('hidden');
    wishlistPanel.classList.add('hidden');
    if (currentUserName === 'yaren') {
        plansAdd.classList.remove('hidden');
    } else {
        plansAdd.classList.add('hidden');
    }
}

function openSettings() {
    document.getElementById('settings-modal').classList.remove('hidden');
}

function closeSettings() {
    document.getElementById('settings-modal').classList.add('hidden');
}

async function savePassword() {
    const currentEl = document.getElementById('pw-current');
    const newEl = document.getElementById('pw-new');
    const statusEl = document.getElementById('pw-status');
    const errorEl = document.getElementById('pw-error');

    statusEl.classList.add('hidden');
    errorEl.classList.add('hidden');

    const currentPw = (currentEl.value || '').trim();
    const newPw = (newEl.value || '').trim();
    if (!currentPw || !newPw) {
        errorEl.textContent = 'Alanlar boş olamaz.';
        errorEl.classList.remove('hidden');
        return;
    }

    try {
        const res = await fetch('/password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: currentUserName, current: currentPw, new: newPw })
        });
        if (!res.ok) throw new Error('pw_failed');
        statusEl.classList.remove('hidden');
        currentEl.value = '';
        newEl.value = '';
    } catch (err) {
        errorEl.textContent = 'Şifre güncellenemedi.';
        errorEl.classList.remove('hidden');
    }
}

async function loadPlans() {
    const list = document.getElementById('plans-list');
    list.innerHTML = '';
    try {
        const res = await fetch('/plans');
        const data = await res.json();
        if (!data.ok) return;
        plansItems = data.items || [];
        renderPlans();
    } catch (err) {
        const fail = document.createElement('div');
        fail.className = 'glass rounded-3xl p-6 text-center opacity-70';
        fail.textContent = 'Planlar yüklenemedi.';
        list.appendChild(fail);
    }
}

function renderPlans() {
    const list = document.getElementById('plans-list');
    list.innerHTML = '';

    if (!plansItems.length) {
        const empty = document.createElement('div');
        empty.className = 'glass rounded-3xl p-6 text-center opacity-70';
        empty.textContent = 'Henüz bir hayal eklenmedi.';
        list.appendChild(empty);
        return;
    }

    plansItems.slice().reverse().forEach((item) => {
        const wrap = document.createElement('div');
        wrap.className = 'glass rounded-3xl p-5';

        const textEl = document.createElement('div');
        textEl.className = 'text-lg font-semibold mb-2';
        textEl.textContent = item.text || '';

        const noteEl = document.createElement('div');
        noteEl.className = 'text-sm opacity-80 italic mb-3';
        noteEl.textContent = item.note ? `Destek notu: ${item.note}` : 'Henüz destek notu yok.';

        wrap.appendChild(textEl);
        wrap.appendChild(noteEl);

        if (currentUserName === 'erdem') {
            const input = document.createElement('input');
            input.type = 'text';
            input.placeholder = 'Onu nasıl desteklemek istersin?';
            input.value = item.note || '';
            input.className = 'w-full px-4 py-2.5 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white/10 text-current placeholder:text-gray-400';

            const btn = document.createElement('button');
            btn.className = 'mt-3 w-full bg-rose-500 text-white py-2.5 rounded-xl font-semibold hover:bg-rose-600 transition shadow-lg';
            btn.textContent = 'Notu Kaydet';
            btn.addEventListener('click', () => savePlanNote(item.id, input.value));

            wrap.appendChild(input);
            wrap.appendChild(btn);
        }

        list.appendChild(wrap);
    });
}

async function addPlanItem() {
    const textInput = document.getElementById('plans-text');
    const errorEl = document.getElementById('plans-error');
    errorEl.classList.add('hidden');

    const text = (textInput.value || '').trim();
    if (!text) {
        errorEl.textContent = 'İçerik boş olamaz.';
        errorEl.classList.remove('hidden');
        return;
    }

    try {
        const res = await fetch('/plans', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: 'yaren', text })
        });
        if (!res.ok) throw new Error('plan_failed');
        const data = await res.json();
        plansItems = data.items || plansItems;
        textInput.value = '';
        renderPlans();
    } catch (err) {
        errorEl.textContent = 'Eklenemedi.';
        errorEl.classList.remove('hidden');
    }
}

async function savePlanNote(id, note) {
    if (!note || !note.trim()) return;
    try {
        const res = await fetch('/plans/note', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: 'erdem', id, note: note.trim() })
        });
        if (!res.ok) throw new Error('plan_note_failed');
        const data = await res.json();
        plansItems = data.items || plansItems;
        renderPlans();
    } catch (err) {
        // silent
    }
}

async function setupBucketlist() {
    switchBucketTab('list');
    await loadBucketItems();
}

function switchBucketTab(tab) {
    const listTab = document.getElementById('bucket-tab-list');
    const memoriesTab = document.getElementById('bucket-tab-memories');
    const listEl = document.getElementById('bucket-list');
    const memoriesEl = document.getElementById('bucket-memories');

    if (tab === 'memories') {
        listTab.classList.remove('active');
        memoriesTab.classList.add('active');
        listEl.classList.add('hidden');
        memoriesEl.classList.remove('hidden');
        renderBucketMemories();
        return;
    }

    listTab.classList.add('active');
    memoriesTab.classList.remove('active');
    memoriesEl.classList.add('hidden');
    listEl.classList.remove('hidden');
    renderBucketList();
}

async function loadBucketItems() {
    try {
        const res = await fetch('/bucketlist');
        const data = await res.json();
        if (!data.ok) return;
        bucketItems = data.items || [];
        renderBucketList();
        renderBucketMemories();
    } catch (err) {
        // silent
    }
}

function renderBucketList() {
    const listEl = document.getElementById('bucket-list');
    listEl.innerHTML = '';
    const items = bucketItems.filter((item) => !item.done);

    if (!items.length) {
        const empty = document.createElement('div');
        empty.className = 'glass rounded-3xl p-6 text-center opacity-70';
        empty.textContent = 'Henüz bir madde eklenmedi.';
        listEl.appendChild(empty);
        return;
    }

    items.slice().reverse().forEach((item) => {
        const wrap = document.createElement('div');
        wrap.className = 'glass rounded-3xl p-5';

        const textEl = document.createElement('div');
        textEl.className = 'text-lg font-semibold mb-2';
        textEl.textContent = item.text || '';

        const btn = document.createElement('button');
        btn.className = 'mt-2 w-full bg-emerald-500 text-white py-2.5 rounded-xl font-semibold hover:bg-emerald-600 transition shadow-lg';
        btn.textContent = 'Tamamlandı';
        btn.addEventListener('click', () => completeBucketItem(item.id));

        wrap.appendChild(textEl);
        wrap.appendChild(btn);
        listEl.appendChild(wrap);
    });
}

function renderBucketMemories() {
    const listEl = document.getElementById('bucket-memories');
    listEl.innerHTML = '';
    const items = bucketItems.filter((item) => item.done);

    if (!items.length) {
        const empty = document.createElement('div');
        empty.className = 'glass rounded-3xl p-6 text-center opacity-70';
        empty.textContent = 'Henüz tamamlanan bir madde yok.';
        listEl.appendChild(empty);
        return;
    }

    items.slice().reverse().forEach((item) => {
        const wrap = document.createElement('div');
        wrap.className = 'glass rounded-3xl p-5 bucket-done';

        const textEl = document.createElement('div');
        textEl.className = 'text-lg font-semibold mb-2';
        textEl.textContent = item.text || '';

        const metaEl = document.createElement('div');
        metaEl.className = 'text-xs opacity-60';
        if (item.done_ts) {
            const who = item.done_by ? item.done_by.charAt(0).toUpperCase() + item.done_by.slice(1) : 'Biri';
            const when = new Date(item.done_ts).toLocaleString('tr-TR');
            metaEl.textContent = `${who} · ${when}`;
        } else {
            metaEl.textContent = 'Tamamlandı';
        }

        wrap.appendChild(textEl);
        wrap.appendChild(metaEl);
        listEl.appendChild(wrap);
    });
}

async function addBucketItem() {
    const textInput = document.getElementById('bucket-text');
    const errorEl = document.getElementById('bucket-error');
    errorEl.classList.add('hidden');

    const text = (textInput.value || '').trim();
    if (!text) {
        errorEl.textContent = 'İçerik boş olamaz.';
        errorEl.classList.remove('hidden');
        return;
    }

    try {
        const res = await fetch('/bucketlist', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: currentUserName, text })
        });
        if (!res.ok) throw new Error('bucket_failed');
        const data = await res.json();
        bucketItems = data.items || bucketItems;
        textInput.value = '';
        renderBucketList();
        renderBucketMemories();
    } catch (err) {
        errorEl.textContent = 'Listeye eklenemedi.';
        errorEl.classList.remove('hidden');
    }
}

async function completeBucketItem(id) {
    try {
        const res = await fetch('/bucketlist/complete', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: currentUserName, id })
        });
        if (!res.ok) throw new Error('bucket_done_failed');
        const data = await res.json();
        bucketItems = data.items || bucketItems;
        renderBucketList();
        renderBucketMemories();
        switchBucketTab('memories');
    } catch (err) {
        // silent
    }
}

function showPetThanks(petId) {
    const card = document.querySelector(`[data-pet-id="${petId}"]`);
    if (!card) return;
    const slot = card.parentElement.querySelector('.pet-thanks-slot');
    if (!slot) return;
    const msg = document.createElement('div');
    msg.className = 'pet-thanks text-emerald-400 text-sm font-semibold';
    msg.textContent = petThanksPhrases[Math.floor(Math.random() * petThanksPhrases.length)];
    slot.innerHTML = '';
    slot.appendChild(msg);
    setTimeout(() => {
        if (slot.contains(msg)) slot.removeChild(msg);
    }, 1300);
}

function timeAgoText(iso) {
    const last = new Date(iso).getTime();
    if (Number.isNaN(last)) return 'az önce';
    const diffMs = Date.now() - last;
    const mins = Math.floor(diffMs / (1000 * 60));
    if (mins < 1) return 'az önce';
    if (mins < 60) return `${mins} dakika`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} saat`;
    const days = Math.floor(hours / 24);
    return `${days} gün`;
}

function createTodoElement(item) {
    const wrap = document.createElement('div');
    wrap.className = 'glass rounded-2xl p-4';

    const timeEl = document.createElement('div');
    timeEl.className = 'text-xs opacity-60 mb-2';
    if (item.ts) {
        const dt = new Date(item.ts);
        timeEl.textContent = dt.toLocaleString('tr-TR');
    }

    const textEl = document.createElement('div');
    textEl.className = 'opacity-80';
    textEl.textContent = item.text || '';

    wrap.appendChild(timeEl);
    wrap.appendChild(textEl);
    return wrap;
}

async function sendTodo() {
    const nameInput = document.getElementById('todo-name');
    const textInput = document.getElementById('todo-text');
    const errorEl = document.getElementById('todo-error');

    errorEl.classList.add('hidden');

    const name = (currentUserName || nameInput.value || '').trim().toLowerCase();
    const text = (textInput.value || '').trim();

    if (!name || !text) {
        errorEl.textContent = 'İsim ve görev gerekli.';
        errorEl.classList.remove('hidden');
        return;
    }

    try {
        const res = await fetch('/todos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: name, text })
        });

        if (!res.ok) {
            throw new Error('todo_failed');
        }

        textInput.value = '';
        await loadTodos();
    } catch (err) {
        errorEl.textContent = 'Görev eklenemedi.';
        errorEl.classList.remove('hidden');
    }
}

function initDynamicFeatures() {
    updateMode();
    setInterval(updateMode, 5 * 60 * 1000);
    setInterval(updateCounter, 1000);
    updateCounter();
    startQuoteRotation();
    setInterval(() => createFloatingQuote(), 3500);
    setInterval(() => createWeatherElement(), 1500);
    setInterval(() => createHeart(), 2500);
    setInterval(() => checkPetsHunger(), 60 * 1000);
    setInterval(() => checkPlant(), 60 * 1000);
    setInterval(() => loadEmojiMoods(), 60 * 1000);
    setInterval(() => loadWeather(), 10 * 60 * 1000);
    setInterval(() => createRainDrop(), 180);
}

function setupMoodMode() {
    const moodSection = document.getElementById('mood-mode');
    const moodSelect = document.getElementById('mood-select');

    moodSection.classList.add('hidden');
    if (currentUserName !== 'yaren') {
        return;
    }

    moodSection.classList.remove('hidden');
    moodSelect.addEventListener('change', showMoodPhrase);
    showMoodPhrase();
}

function showMoodPhrase() {
    const moodSelect = document.getElementById('mood-select');
    const moodQuote = document.getElementById('mood-quote');
    const mood = (moodSelect.value || '').toLowerCase();

    if (!moodPhrases[mood]) {
        moodQuote.textContent = 'Bu ruh hali için söz bulunamadı.';
        return;
    }

    if (!moodQueues[mood] || moodQueues[mood].length === 0) {
        moodQueues[mood] = shuffle([...moodPhrases[mood]]);
    }

    const next = moodQueues[mood].shift();
    moodQuote.textContent = next;
}

function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function startQuoteRotation() {
    const quoteEl = document.getElementById('dynamic-quote');
    let index = 0;
    const updateQuote = () => {
        quoteEl.style.opacity = 0;
        setTimeout(() => {
            quoteEl.innerText = quotes[index];
            quoteEl.style.opacity = 1;
            index = (index + 1) % quotes.length;
        }, 800);
    };
    updateQuote();
    setInterval(updateQuote, 5000);
}

function updateMode() {
    const hours = new Date().getHours();
    const isNight = hours >= 18 || hours < 8;
    const body = document.body;
    const statusText = document.getElementById('time-status-text');
    if (isNight) {
        body.className = 'mode-night overflow-x-hidden';
        statusText.innerText = "Yıldızların Altında Bir Dostluk";
    } else {
        body.className = 'mode-day overflow-x-hidden';
        statusText.innerText = "Güneşin Işığıyla Parlayan Dostluk";
    }
}

function createWeatherElement() {
    const hours = new Date().getHours();
    const isNight = hours >= 18 || hours < 8;
    const sky = document.getElementById('sky-elements');
    const el = document.createElement('div');

    if (sky.childElementCount > MAX_SKY_ELEMENTS) {
        const first = sky.firstElementChild;
        if (first) first.remove();
    }

    if (isNight) {
        el.className = 'star';
        const size = Math.random() * 8 + 4;
        el.style.width = `${size}px`; el.style.height = `${size}px`;
        el.style.left = Math.random() * 100 + 'vw'; el.style.top = '100vh';
    } else {
        el.className = 'cloud';
        const width = Math.random() * 100 + 100;
        el.style.width = `${width}px`; el.style.height = `${width / 2.5}px`;
        el.style.left = '-150px'; el.style.top = (Math.random() * 40) + 'vh';
    }
    sky.appendChild(el);
    setTimeout(() => el.remove(), 20000);
}

function createHeart() {
    const sky = document.getElementById('sky-elements');
    const heart = document.createElement('div');

    if (sky.querySelectorAll('.heart').length > MAX_HEART_ELEMENTS) {
        const firstHeart = sky.querySelector('.heart');
        if (firstHeart) firstHeart.remove();
    }

    heart.className = 'heart';
    const size = Math.random() * 10 + 10;
    heart.style.width = `${size}px`; heart.style.height = `${size}px`;
    heart.style.left = Math.random() * 100 + 'vw'; heart.style.top = '100vh';
    heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
    sky.appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
}

function createFloatingQuote() {
    const layer = document.getElementById('floating-quotes');
    if (!layer) return;

    if (layer.childElementCount > 12) {
        const first = layer.firstElementChild;
        if (first) first.remove();
    }

    const el = document.createElement('div');
    el.className = 'floating-quote';
    el.textContent = floatingQuotes[Math.floor(Math.random() * floatingQuotes.length)];
    el.style.top = Math.random() * 80 + 'vh';
    el.style.left = '-30vw';
    el.style.fontSize = (Math.random() * 6 + 18) + 'px';
    layer.appendChild(el);
    setTimeout(() => el.remove(), 17000);
}

function updateCounter() {
    const now = new Date();
    const diff = now - friendshipStart;
    const label = document.getElementById('counter-label');
    const absDiff = Math.abs(diff);
    const days = Math.floor(absDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((absDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((absDiff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((absDiff % (1000 * 60)) / 1000);
    if (diff < 0) label.innerText = "Büyük buluşmaya kalan süre...";
    else label.innerText = "Dostluğumuz başlayalı beri...";
    document.getElementById('count-days').innerText = days;
    document.getElementById('count-hours').innerText = hours;
    document.getElementById('count-mins').innerText = mins;
    document.getElementById('count-secs').innerText = secs;
}

function logout() {
    location.reload();
}

async function setupConfessionUI() {
    const yarenPanel = document.getElementById('confession-yaren');
    const erdemPanel = document.getElementById('confession-erdem');
    const erdemOpenPanel = document.getElementById('confession-open-erdem');
    const contentYaren = document.getElementById('confession-content-yaren');
    const contentErdem = document.getElementById('confession-content-erdem');
    const errorEl = document.getElementById('confession-error');

    yarenPanel.classList.add('hidden');
    erdemPanel.classList.add('hidden');
    erdemOpenPanel.classList.add('hidden');
    contentYaren.classList.add('hidden');
    contentErdem.classList.add('hidden');
    errorEl.classList.add('hidden');

    if (currentUserName === 'yaren') {
        yarenPanel.classList.remove('hidden');
        await loadConfessionForYaren();
        erdemOpenPanel.classList.remove('hidden');
        return;
    }

    if (currentUserName === 'erdem') {
        erdemPanel.classList.remove('hidden');
        await loadConfessionForErdem();
    }
}

async function loadConfessionForYaren() {
    const textInput = document.getElementById('confession-text');
    const statusEl = document.getElementById('confession-save-status');
    const errorEl = document.getElementById('confession-save-error');

    statusEl.classList.add('hidden');
    errorEl.classList.add('hidden');

    try {
        const res = await fetch('/confession?owner=yaren&reader=yaren');
        if (!res.ok) {
            return;
        }
        const data = await res.json();
        if (data.ok && data.text) {
            textInput.value = data.text;
        }
    } catch (err) {
        // silent
    }
}

async function saveConfession() {
    const textInput = document.getElementById('confession-text');
    const passInput = document.getElementById('confession-pass');
    const statusEl = document.getElementById('confession-save-status');
    const errorEl = document.getElementById('confession-save-error');

    statusEl.classList.add('hidden');
    errorEl.classList.add('hidden');

    const text = (textInput.value || '').trim();
    const password = (passInput.value || '').trim();

    if (!text || !password) {
        errorEl.textContent = 'Metin ve şifre gerekli.';
        errorEl.classList.remove('hidden');
        return;
    }

    try {
        const res = await fetch('/confession', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: 'yaren', text, password })
        });
        if (!res.ok) {
            throw new Error('save_failed');
        }
        statusEl.textContent = 'Kapsül kaydedildi.';
        statusEl.classList.remove('hidden');
    } catch (err) {
        errorEl.textContent = 'Kapsül kaydedilemedi.';
        errorEl.classList.remove('hidden');
    }
}

async function loadConfessionForErdem() {
    const textInput = document.getElementById('confession-text-erdem');
    const statusEl = document.getElementById('confession-save-status-erdem');
    const errorEl = document.getElementById('confession-save-error-erdem');

    statusEl.classList.add('hidden');
    errorEl.classList.add('hidden');

    try {
        const res = await fetch('/confession?owner=erdem&reader=erdem');
        if (!res.ok) {
            return;
        }
        const data = await res.json();
        if (data.ok && data.text) {
            textInput.value = data.text;
        }
    } catch (err) {
        // silent
    }
}

async function saveConfessionErdem() {
    const textInput = document.getElementById('confession-text-erdem');
    const passInput = document.getElementById('confession-pass-erdem');
    const statusEl = document.getElementById('confession-save-status-erdem');
    const errorEl = document.getElementById('confession-save-error-erdem');

    statusEl.classList.add('hidden');
    errorEl.classList.add('hidden');

    const text = (textInput.value || '').trim();
    const password = (passInput.value || '').trim();

    if (!text || !password) {
        errorEl.textContent = 'Metin ve şifre gerekli.';
        errorEl.classList.remove('hidden');
        return;
    }

    try {
        const res = await fetch('/confession', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: 'erdem', text, password })
        });
        if (!res.ok) {
            throw new Error('save_failed');
        }
        statusEl.textContent = 'Kapsül kaydedildi.';
        statusEl.classList.remove('hidden');
    } catch (err) {
        errorEl.textContent = 'Kapsül kaydedilemedi.';
        errorEl.classList.remove('hidden');
    }
}

async function openConfession() {
    const passInput = document.getElementById('confession-open-pass');
    const errorEl = document.getElementById('confession-error');
    const contentYaren = document.getElementById('confession-content-yaren');
    const contentErdem = document.getElementById('confession-content-erdem');
    const displayYaren = document.getElementById('confession-display');
    const displayErdem = document.getElementById('confession-display-erdem');

    errorEl.classList.add('hidden');
    contentYaren.classList.add('hidden');
    contentErdem.classList.add('hidden');

    const pass = (passInput.value || '').trim();
    if (!pass) {
        errorEl.textContent = 'Şifre gerekli.';
        errorEl.classList.remove('hidden');
        return;
    }

    try {
        const owner = currentUserName === 'yaren' ? 'erdem' : 'yaren';
        const reader = currentUserName === 'yaren' ? 'yaren' : 'erdem';
        const res = await fetch(`/confession?owner=${owner}&reader=${reader}&password=${encodeURIComponent(pass)}`);
        if (!res.ok) {
            throw new Error('open_failed');
        }
        const data = await res.json();
        if (currentUserName === 'yaren') {
            displayErdem.textContent = data.text || '';
            contentErdem.classList.remove('hidden');
        } else {
            displayYaren.textContent = data.text || '';
            contentYaren.classList.remove('hidden');
        }
    } catch (err) {
        errorEl.textContent = 'Şifre yanlış.';
        errorEl.classList.remove('hidden');
    }
}

async function setupCaptionsEditor() {
    const editor = document.getElementById('captions-editor');
    const list = document.getElementById('captions-list');
    const statusEl = document.getElementById('captions-status');
    const errorEl = document.getElementById('captions-error');

    editor.classList.add('hidden');
    statusEl.classList.add('hidden');
    errorEl.classList.add('hidden');

    if (currentUserName !== 'erdem') return;

    try {
        const res = await fetch('/captions?user=erdem');
        const data = await res.json();
        if (!data.ok) return;

        if (data.used) {
            editor.classList.remove('hidden');
            list.innerHTML = '<div class="glass rounded-2xl p-4 text-center opacity-70">Düzenleme hakkı kullanıldı.</div>';
            document.getElementById('captions-save').classList.add('hidden');
            return;
        }

        editor.classList.remove('hidden');
        document.getElementById('captions-save').classList.remove('hidden');

        const items = data.items || [];
        if (items.length === 0) {
            list.innerHTML = '<div class="glass rounded-2xl p-4 text-center opacity-70">Henüz fotoğraf yok.</div>';
            return;
        }

        list.innerHTML = items.map((item) => `
            <div class="glass rounded-2xl p-4">
                <div class="text-xs opacity-60 mb-2">${item.name}</div>
                <input data-name="${item.name}" type="text" value="${escapeHtml(item.caption || '')}"
                       placeholder="Açıklama"
                       class="w-full px-4 py-3 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white/10 text-current placeholder:text-gray-400">
            </div>
        `).join('');
    } catch (err) {
        // silent
    }
}

async function saveCaptions() {
    const statusEl = document.getElementById('captions-status');
    const errorEl = document.getElementById('captions-error');
    const saveBtn = document.getElementById('captions-save');
    const inputs = Array.from(document.querySelectorAll('#captions-list input[data-name]'));

    statusEl.classList.add('hidden');
    errorEl.classList.add('hidden');

    if (inputs.length === 0) {
        errorEl.textContent = 'Düzenlenecek içerik yok.';
        errorEl.classList.remove('hidden');
        return;
    }

    const items = inputs.map((input) => ({
        name: input.getAttribute('data-name'),
        caption: input.value || ''
    }));

    try {
        const res = await fetch('/captions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: 'erdem', items })
        });
        if (!res.ok) {
            throw new Error('save_failed');
        }
        statusEl.textContent = 'Açıklamalar kaydedildi.';
        statusEl.classList.remove('hidden');
        saveBtn.classList.add('hidden');
        await renderMemories();
    } catch (err) {
        errorEl.textContent = 'Açıklamalar kaydedilemedi.';
        errorEl.classList.remove('hidden');
    }
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', init);
