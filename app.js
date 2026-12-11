// =====================================================================
// ⚙️ TELEGRAM SETTINGS — បំពេញនៅទីនេះ (FILL IN HERE)
// =====================================================================
const TELEGRAM_CONFIG = {
    botToken: '9217942580:AAH7vHf44Mof_Yxl4XQOkY0C0Eo6RyMhKks',   // ឧ. '7123456789:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw' (ពី @BotFather)
    chatId: '-5535185477', // ឧ. '-1001234567890' (Group ID) ឬ '987654321'
    enabled: false                     // false = បិទការផ្ញើទៅ Telegram
};

// ==========================================
// 1. CATEGORIES & DEFAULT NIGHT MENU DATA
// ==========================================
const CATEGORIES = [
    { id: 'all', name: 'ទាំងអស់', icon: 'fa-border-all' },
    { id: 'snacks', name: 'មុខម្ហូបក្លែម', icon: 'fa-fire-flame-curved' },
    { id: 'food', name: 'អាហារពេលយប់', icon: 'fa-bowl-rice' },
    { id: 'beer', name: 'ស្រាបៀរ', icon: 'fa-beer-mug-empty' },
    { id: 'spirits', name: 'ស្រាក្រឡុក & ស្រាខ្លាំង', icon: 'fa-martini-glass-citrus' },
    { id: 'drinks', name: 'ភេសជ្ជៈ', icon: 'fa-bottle-water' }
];

const DEFAULT_MENU = [
    {
        id: 'm1',
        nameKm: 'ងាវលวกអំបិលម្ទេស',
        nameEn: 'Steamed Cockles with Chili Salt',
        category: 'snacks',
        price: 4.50,
        image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=600&q=80',
        desc: 'ងាវស្រស់ៗលวกជាមួយគល់ស្លឹកគ្រៃ ជ្រលក់ទឹកត្រីកោះកុងរសជាតិដើម',
        available: true
    },
    {
        id: 'm2',
        nameKm: 'ស្លាបមាន់បំពងទឹកត្រី',
        nameEn: 'Crispy Fish Sauce Chicken Wings',
        category: 'snacks',
        price: 5.00,
        image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80',
        desc: 'ស្លាបមាន់បំពងស្រួយឈ្ងុយ ប្រឡាក់ទឹកត្រីស្ករត្នោត និងខ្ទឹមសបំពង',
        available: true
    },
    {
        id: 'm3',
        nameKm: 'សាច់គោអាំងទឹកប្រហុក',
        nameEn: 'Grilled Beef with Prahok Dip',
        category: 'snacks',
        price: 6.50,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
        desc: 'សាច់គោជាប់ខ្លាញ់អាំងក្តៅៗ ញ៉ាំជាមួយទឹកប្រហុក និងបន្លែស្រស់',
        available: true
    },
    {
        id: 'm4',
        nameKm: 'ប្រហិតចៀនចម្រុះ',
        nameEn: 'Assorted Fried Meatballs Platter',
        category: 'snacks',
        price: 3.50,
        image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80',
        desc: 'ប្រហិតសាច់គោ ប្រហិតត្រី និងហតដកចៀនស្រួយ ជាមួយជ្រក់ល្ហុង',
        available: true
    },
    {
        id: 'm5',
        nameKm: 'មីឆាសាច់គោពងទា',
        nameEn: 'Stir-Fried Noodles with Beef & Egg',
        category: 'food',
        price: 4.00,
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80',
        desc: 'មីឆាក្តៅៗឈ្ងុយខ្ទឹមស ដាក់សាច់គោផុយ និងពងទាចៀនជ័រភ្នៅ',
        available: true
    },
    {
        id: 'm6',
        nameKm: 'បបរសាច់មាន់ពេលរាត្រី',
        nameEn: 'Late-Night Chicken Congee',
        category: 'food',
        price: 3.00,
        image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80',
        desc: 'បបរក្តៅៗជួយប៉ូវកម្លាំងពេលយប់ ជាមួយសាច់មាន់ហែក និងខ្ញីហាន់',
        available: true
    },
    {
        id: 'm7',
        nameKm: 'ស្រាបៀរថៃហ្គ័រ (១ ថાવ / ៣ លីត្រ)',
        nameEn: 'Tiger Beer Tower (3L)',
        category: 'beer',
        price: 12.00,
        image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=600&q=80',
        desc: 'ស្រាបៀរថៃហ្គ័រត្រជាក់ចិត្ត ១ថાવ សម្រាប់ជួបជុំមិត្តភក្តិ',
        available: true
    },
    {
        id: 'm8',
        nameKm: 'ស្រាបៀរអង្គរ (១ កំប៉ុង)',
        nameEn: 'Angkor Beer Can (330ml)',
        category: 'beer',
        price: 1.50,
        image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=600&q=80',
        desc: 'ស្រាបៀរអង្គរត្រជាក់ៗ ១កំប៉ុង',
        available: true
    },
    {
        id: 'm9',
        nameKm: 'ស្រាក្រឡុក ម៉ូជីតូ (Classic Mojito)',
        nameEn: 'Fresh Mint & Lime Mojito',
        category: 'spirits',
        price: 4.50,
        image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=600&q=80',
        desc: 'ស្រាក្រឡុករសជាតិជីអង្កាម និងក្រូចឆ្មារស្រស់ ស្រទន់ត្រជាក់',
        available: true
    },
    {
        id: 'm10',
        nameKm: 'វីស្គី Black Label (១ ដប)',
        nameEn: 'Johnnie Walker Black Label (700ml)',
        category: 'spirits',
        price: 38.00,
        image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=600&q=80',
        desc: 'ថែមជូនសូដា ៤កំប៉ុង និងទឹកកក ១ធុងធំឥតគិតថ្លៃ',
        available: true
    },
    {
        id: 'm11',
        nameKm: 'កូកាកូឡា / ភេសជ្ជៈកំប៉ុង',
        nameEn: 'Coca-Cola / Soft Drink Can',
        category: 'drinks',
        price: 1.25,
        image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80',
        desc: 'ភេសជ្ជៈកំប៉ុងត្រជាក់ៗ ជាមួយកែវទឹកកក',
        available: true
    }
];

// ==========================================
// 2. SAFE STORAGE HELPERS & APPLICATION STATE
// ==========================================
function loadStorageJson(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
        console.error(`Storage read error for ${key}:`, err);
        return fallback;
    }
}

function saveStorageJson(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
        console.error(`Storage write error for ${key}:`, err);
    }
}

let menuItems = loadStorageJson('nightpub_menu', DEFAULT_MENU);
let shopSettings = loadStorageJson('nightpub_settings', {
    shopName: 'រាត្រីសួស្តី Night Pub',
    shopSubtitle: 'ម្ហូបក្លែមពិសេស & ភេសជ្ជៈត្រជាក់ៗ (17:00 - 03:00)',
    announcement: 'ប្រូម៉ូសិនពិសេស! កម្ម៉ង់ស្រាបៀរ ១ថાવ ថែមជូនសណ្តែកដីលីង ១ចានភ្លាមៗ!',
    exchangeRate: 4100,
    adminPin: '1234'
});
let orderHistory = loadStorageJson('nightpub_orders', []);

let cart = [];
let activeCategory = 'all';
let currentTable = localStorage.getItem('nightpub_table') || '05';
let isAdminLoggedIn = false;

// =========================================================================
// TELEGRAM INTEGRATION (2 PARTS: Receipt formatter + Sender)
// Bot Token & Chat ID come from TELEGRAM_CONFIG at the top of this file.
// =========================================================================

/**
 * PART 1: TelegramReceiptModule
 * Formats orders into Khmer receipts separating FOOD and DRINKS/ALCOHOL.
 */
const TelegramReceiptModule = (function() {
    function isDrinkOrAlcoholCategory(category) {
        return ['beer', 'spirits', 'drinks'].includes(category);
    }

    function formatOrderReceipt(orderData, settings = shopSettings) {
        const exchangeRate = Number(settings.exchangeRate) || 4100;
        const shopName = settings.shopName || 'Night Pub';
        const items = Array.isArray(orderData.items) ? orderData.items : [];

        const foodItems = items.filter(item => !isDrinkOrAlcoholCategory(item.category));
        const drinkItems = items.filter(item => isDrinkOrAlcoholCategory(item.category));

        const totalUsd = typeof orderData.totalUsd === 'number'
            ? orderData.totalUsd
            : items.reduce((sum, item) => sum + (Number(item.price) * Number(item.qty)), 0);
        const totalKhr = orderData.totalKhr || Math.round(totalUsd * exchangeRate).toLocaleString();

        const lines = [
            `🍻 ការកុម្ម៉ង់ថ្មី - ${shopName}`,
            `━━━━━━━━━━━━━━━`,
            `🪑 តុលេខ (Table): ${orderData.table || '01'}`,
            `🧾 លេខវិក្កយបត្រ: #${orderData.id || 'ORD-0000'}`,
            `⏰ ម៉ោង: ${orderData.time || ''}`,
            `━━━━━━━━━━━━━━━`
        ];

        function pushItemLines(list) {
            list.forEach((item, idx) => {
                const unitPrice = Number(item.price) || 0;
                const qty = Number(item.qty) || 1;
                const subtotalUsd = unitPrice * qty;
                const subtotalKhr = Math.round(subtotalUsd * exchangeRate).toLocaleString();
                lines.push(`${idx + 1}. ${item.nameKm} x${qty} ($${unitPrice.toFixed(2)}/មុខ)`);
                lines.push(`   ↳ តម្លៃមុខនេះ: $${subtotalUsd.toFixed(2)} (${subtotalKhr} ៛)`);
            });
            lines.push(``);
        }

        if (foodItems.length > 0) {
            lines.push(`🍽 មុខម្ហូប (FOOD):`);
            pushItemLines(foodItems);
        }

        if (drinkItems.length > 0) {
            lines.push(`🍺 ភេសជ្ជៈ & ស្រា (DRINKS / ALCOHOL):`);
            pushItemLines(drinkItems);
        }

        if (orderData.note && String(orderData.note).trim() !== '') {
            lines.push(`📝 ចំណាំរបស់អតិថិជន: ${String(orderData.note).trim()}`);
            lines.push(``);
        }

        lines.push(`━━━━━━━━━━━━━━━`);
        lines.push(`💰 សរុបរួម (USD): $${totalUsd.toFixed(2)}`);
        lines.push(`💵 សរុបរួម (KHR): ${totalKhr} ៛`);

        return lines.join('\n');
    }

    function formatTestMessage(settings = shopSettings) {
        const now = new Date();
        const stamp = now.toLocaleTimeString('km-KH', { hour: '2-digit', minute: '2-digit' });
        return [
            `🔔 សាកល្បងការតភ្ជាប់ Telegram Bot ជោគជ័យ!`,
            `━━━━━━━━━━━━━━━`,
            `🏪 ហាង៖ ${settings.shopName || 'Night Pub'}`,
            `💱 អត្រាប្តូរប្រាក់៖ $1 = ${Number(settings.exchangeRate || 4100).toLocaleString()} ៛`,
            `⏰ ម៉ោងតេស្ត៖ ${stamp}`,
            `✅ ប្រព័ន្ធផ្ញើវិក្កយបត្រមុខម្ហូប & ស្រា ដំណើរការធម្មតា!`
        ].join('\n');
    }

    return { formatOrderReceipt, formatTestMessage };
})();

/**
 * PART 2: TelegramSenderModule
 * Sends messages through Telegram Bot API using TELEGRAM_CONFIG.
 */
const TelegramSenderModule = (function() {
    const dispatchLogs = [];

    function validate(requireEnabled = true) {
        const token = String(TELEGRAM_CONFIG.botToken || '').trim();
        const chatId = String(TELEGRAM_CONFIG.chatId || '').trim();

        if (requireEnabled && TELEGRAM_CONFIG.enabled === false) {
            return { valid: false, reason: 'disabled', message: 'មុខងារផ្ញើ Telegram ត្រូវបានបិទ (Disabled)' };
        }
        if (!token || !chatId || token.startsWith('PASTE_') || chatId.startsWith('PASTE_')) {
            return { valid: false, reason: 'missing_credentials', message: 'សូមបំពេញ Bot Token និង Chat ID នៅក្នុងឯកសារ app.js' };
        }
        if (!token.includes(':')) {
            return { valid: false, reason: 'invalid_token_format', message: 'ទម្រង់ Bot Token មិនត្រឹមត្រូវ (ត្រូវមានសញ្ញា ":")' };
        }
        return { valid: true, reason: 'ok', message: 'ការកំណត់ Telegram ត្រឹមត្រូវ', token, chatId };
    }

    function recordLog(status, detail) {
        const timestamp = new Date().toLocaleTimeString('km-KH', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const entry = { timestamp, status, detail };
        dispatchLogs.unshift(entry);
        if (dispatchLogs.length > 25) dispatchLogs.pop();
        console.log(`[Telegram ${status}] ${timestamp}: ${detail}`);
        return entry;
    }

    async function sendMessage(text, options = {}) {
        const requireEnabled = options.requireEnabled !== undefined ? options.requireEnabled : true;
        const validation = validate(requireEnabled);

        if (!validation.valid) {
            recordLog('skipped', validation.message);
            return { ok: false, reason: validation.reason, message: validation.message };
        }

        try {
            const endpoint = `https://api.telegram.org/bot${validation.token}/sendMessage`;
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chat_id: validation.chatId, text: text })
            });

            if (!response.ok) {
                const errText = `HTTP ${response.status}`;
                recordLog('error', `បរាជ័យ (${errText})`);
                return { ok: false, reason: 'http_error', message: `Telegram HTTP Error: ${errText}` };
            }

            const data = await response.json();
            if (data && data.ok === true) {
                recordLog('sent', 'បានផ្ញើសារចូល Telegram ជោគជ័យ');
                return { ok: true, reason: 'sent', message: 'បានផ្ញើសារទៅ Telegram ដោយជោគជ័យ!' };
            }

            const apiDesc = (data && data.description) ? data.description : 'Telegram API rejected message';
            recordLog('error', apiDesc);
            return { ok: false, reason: 'api_error', message: apiDesc };
        } catch (err) {
            console.error('TelegramSenderModule dispatch error:', err);
            recordLog('network_error', 'បញ្ហាបណ្តាញអ៊ីនធឺណិត');
            return { ok: false, reason: 'network_error', message: 'មិនអាចភ្ជាប់ទៅកាន់ Telegram API បានទេ (Network Error)' };
        }
    }

    async function sendOrderReceipt(orderData) {
        const receiptText = TelegramReceiptModule.formatOrderReceipt(orderData, shopSettings);
        const result = await sendMessage(receiptText, { requireEnabled: true });
        return { ...result, receiptText };
    }

    // Tip: run `TelegramSenderModule.sendTestNotification()` in the browser console to test.
    async function sendTestNotification() {
        const testText = TelegramReceiptModule.formatTestMessage(shopSettings);
        return await sendMessage(testText, { requireEnabled: false });
    }

    function getLogs() {
        return [...dispatchLogs];
    }

    return { sendMessage, sendOrderReceipt, sendTestNotification, getLogs };
})();

// ==========================================
// 3. INITIALIZATION & AUTO TABLE FROM QR/URL
// ==========================================
function applyAutoTableFromUrl() {
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const tableParam = urlParams.get('table');
        if (tableParam && tableParam.trim() !== '') {
            currentTable = tableParam.trim();
            localStorage.setItem('nightpub_table', currentTable);
            showToast(`ស្កេនជោគជ័យ! ចាប់លេខតុអូតូ: តុលេខ ${currentTable}`, 'success');
        }
    } catch (err) {
        console.error('URL table detection error:', err);
    }
}

window.onload = function() {
    applyAutoTableFromUrl();
    applyShopSettings();
    renderCategoryTabs();
    renderMenu();
    renderQuickTables();
    renderQrQuickTables();
    updateTableDisplay();
    updateCartUI();
};

function applyShopSettings() {
    document.getElementById('header-shop-name').textContent = shopSettings.shopName;
    document.getElementById('header-shop-subtitle').textContent = shopSettings.shopSubtitle;
    document.getElementById('announcement-text').textContent = shopSettings.announcement;
    document.getElementById('display-exchange-rate').textContent = `$1 = ${Number(shopSettings.exchangeRate).toLocaleString()} ៛`;

    document.getElementById('setting-shop-name').value = shopSettings.shopName;
    document.getElementById('setting-shop-subtitle').value = shopSettings.shopSubtitle;
    document.getElementById('setting-announcement').value = shopSettings.announcement;
    document.getElementById('setting-exchange-rate').value = shopSettings.exchangeRate;
    document.getElementById('setting-admin-pin').value = shopSettings.adminPin;
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    const colors = type === 'error'
        ? 'bg-red-950/95 border-red-500/50 text-red-200'
        : type === 'info'
        ? 'bg-sky-950/95 border-sky-500/50 text-sky-200'
        : 'bg-emerald-950/95 border-emerald-500/50 text-emerald-200';
    const icon = type === 'error' ? 'fa-circle-exclamation text-red-400' : type === 'info' ? 'fa-circle-info text-sky-400' : 'fa-circle-check text-emerald-400';

    toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl border backdrop-blur-md shadow-xl text-xs sm:text-sm font-medium transition-all duration-300 ${colors}`;
    toast.innerHTML = `<i class="fa-solid ${icon} text-base shrink-0"></i><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-10px)';
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

// ==========================================
// 4. CUSTOMER MENU RENDERING & FILTERING
// ==========================================
function renderCategoryTabs() {
    const container = document.getElementById('category-tabs');
    container.innerHTML = CATEGORIES.map(cat => {
        const isActive = activeCategory === cat.id;
        return `
            <button type="button" onclick="selectCategory('${cat.id}')"
                class="flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold whitespace-nowrap transition shrink-0 ${
                    isActive
                    ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/25'
                    : 'bg-night-800 text-zinc-300 hover:bg-night-700 border border-white/5'
                }">
                <i class="fa-solid ${cat.icon}"></i>
                <span>${cat.name}</span>
            </button>
        `;
    }).join('');
}

function selectCategory(catId) {
    activeCategory = catId;
    renderCategoryTabs();
    renderMenu();
}

function renderMenu() {
    const grid = document.getElementById('menu-grid');
    const emptyState = document.getElementById('empty-menu-state');
    const searchQuery = document.getElementById('search-input').value.toLowerCase().trim();

    const filtered = menuItems.filter(item => {
        const matchesCat = activeCategory === 'all' || item.category === activeCategory;
        const matchesSearch = !searchQuery ||
            item.nameKm.toLowerCase().includes(searchQuery) ||
            (item.nameEn && item.nameEn.toLowerCase().includes(searchQuery)) ||
            (item.desc && item.desc.toLowerCase().includes(searchQuery));
        return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    const fallbackImg = 'https://placehold.co/600x400/1c1c22/f59e0b?text=Night+Pub+Menu';

    grid.innerHTML = filtered.map(item => {
        const cartItem = cart.find(c => c.id === item.id);
        const qty = cartItem ? cartItem.qty : 0;
        const khrPrice = Math.round(item.price * shopSettings.exchangeRate).toLocaleString();
        const isDrink = ['beer', 'spirits', 'drinks'].includes(item.category);

        return `
            <div class="glass-card rounded-3xl overflow-hidden flex flex-col justify-between transition hover:border-amber-500/30 ${!item.available ? 'opacity-60' : ''}">
                <div>
                    <div class="relative h-44 w-full bg-night-800 overflow-hidden">
                        <img src="${item.image || fallbackImg}" alt="${item.nameKm}" onerror="this.src='${fallbackImg}'"
                            class="w-full h-full object-cover transition duration-500 hover:scale-105">
                        <div class="absolute inset-0 bg-gradient-to-t from-night-900 via-transparent to-transparent"></div>

                        <span class="absolute top-3 left-3 px-2.5 py-1 rounded-xl text-[11px] font-semibold backdrop-blur-md bg-black/60 text-amber-300 border border-white/10">
                            ${isDrink ? '<i class="fa-solid fa-wine-glass mr-1"></i>ភេសជ្ជៈ/ស្រា' : '<i class="fa-solid fa-utensils mr-1"></i>មុខម្ហូប'}
                        </span>

                        ${!item.available ? `
                            <div class="absolute inset-0 bg-black/70 flex items-center justify-center">
                                <span class="px-3 py-1.5 rounded-xl bg-red-500/90 text-white text-xs font-bold uppercase tracking-wider">អស់ពីស្តុក (Sold Out)</span>
                            </div>
                        ` : ''}
                    </div>

                    <div class="p-4 pb-2">
                        <h3 class="text-base sm:text-lg font-bold text-white leading-snug">${item.nameKm}</h3>
                        ${item.nameEn ? `<p class="text-xs text-zinc-400 font-medium">${item.nameEn}</p>` : ''}
                        ${item.desc ? `<p class="text-xs text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed">${item.desc}</p>` : ''}
                    </div>
                </div>

                <div class="p-4 pt-2 flex items-center justify-between gap-2 mt-auto">
                    <div>
                        <div class="text-lg font-extrabold text-amber-400">$${Number(item.price).toFixed(2)}</div>
                        <div class="text-[11px] text-zinc-400 font-medium">${khrPrice} ៛</div>
                    </div>

                    ${!item.available ? `
                        <button type="button" disabled class="px-4 py-2 rounded-xl bg-night-800 text-zinc-500 text-xs font-semibold cursor-not-allowed">មិនមានលក់</button>
                    ` : qty === 0 ? `
                        <button type="button" onclick="addToCart('${item.id}')" class="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-black font-bold text-xs sm:text-sm transition flex items-center gap-1.5 shadow-md shadow-amber-500/20">
                            <i class="fa-solid fa-plus"></i> កម្ម៉ង់
                        </button>
                    ` : `
                        <div class="flex items-center gap-2 bg-night-800 border border-amber-500/40 rounded-xl p-1">
                            <button type="button" onclick="updateCartQty('${item.id}', -1)" class="w-8 h-8 rounded-lg bg-night-700 hover:bg-night-600 text-white flex items-center justify-center transition">
                                <i class="fa-solid fa-minus text-xs"></i>
                            </button>
                            <span class="w-6 text-center font-bold text-sm text-amber-400">${qty}</span>
                            <button type="button" onclick="updateCartQty('${item.id}', 1)" class="w-8 h-8 rounded-lg bg-amber-500 hover:bg-amber-400 text-black flex items-center justify-center transition">
                                <i class="fa-solid fa-plus text-xs"></i>
                            </button>
                        </div>
                    `}
                </div>
            </div>
        `;
    }).join('');
}

// ==========================================
// 5. CART & TABLE SELECTION LOGIC
// ==========================================
function addToCart(itemId) {
    const item = menuItems.find(m => m.id === itemId);
    if (!item || !item.available) return;

    const existing = cart.find(c => c.id === itemId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    renderMenu();
    updateCartUI();
    showToast(`បានបន្ថែម "${item.nameKm}" ចូលកន្ត្រក`, 'success');
}

function updateCartQty(itemId, delta) {
    const index = cart.findIndex(c => c.id === itemId);
    if (index === -1) return;

    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    renderMenu();
    updateCartUI();
    if (!document.getElementById('cart-modal').classList.contains('hidden')) {
        renderCartModalItems();
    }
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalUsd = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const totalKhr = Math.round(totalUsd * shopSettings.exchangeRate).toLocaleString();

    const bar = document.getElementById('floating-cart-bar');
    if (totalCount > 0 && !isAdminLoggedIn) {
        bar.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
    } else {
        bar.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
    }

    document.getElementById('cart-total-count').textContent = totalCount;
    document.getElementById('cart-bar-total-usd').textContent = `$${totalUsd.toFixed(2)}`;
    document.getElementById('cart-bar-total-khr').textContent = `${totalKhr} ៛`;
    document.getElementById('cart-bar-table').textContent = `តុលេខ: ${currentTable}`;
}

function openCartModal() {
    if (cart.length === 0) return;
    document.getElementById('checkout-table-number').value = currentTable;
    renderCartModalItems();
    document.getElementById('cart-modal').classList.remove('hidden');
}

function closeCartModal() {
    document.getElementById('cart-modal').classList.add('hidden');
}

function renderCartModalItems() {
    const container = document.getElementById('cart-items-container');
    if (cart.length === 0) {
        closeCartModal();
        return;
    }

    let totalUsd = 0;
    container.innerHTML = cart.map(item => {
        const sub = item.price * item.qty;
        totalUsd += sub;
        return `
            <div class="flex items-center justify-between gap-3 bg-night-800/80 p-3 rounded-2xl border border-white/5">
                <div class="flex-1 min-w-0">
                    <h4 class="text-sm font-bold text-white truncate">${item.nameKm}</h4>
                    <p class="text-xs text-amber-400 font-semibold">$${item.price.toFixed(2)} x ${item.qty} = $${sub.toFixed(2)}</p>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                    <button type="button" onclick="updateCartQty('${item.id}', -1)" class="w-7 h-7 rounded-lg bg-night-700 text-white flex items-center justify-center"><i class="fa-solid fa-minus text-xs"></i></button>
                    <span class="w-5 text-center text-sm font-bold">${item.qty}</span>
                    <button type="button" onclick="updateCartQty('${item.id}', 1)" class="w-7 h-7 rounded-lg bg-amber-500 text-black flex items-center justify-center"><i class="fa-solid fa-plus text-xs"></i></button>
                </div>
            </div>
        `;
    }).join('');

    const totalKhr = Math.round(totalUsd * shopSettings.exchangeRate).toLocaleString();
    document.getElementById('modal-total-usd').textContent = `$${totalUsd.toFixed(2)}`;
    document.getElementById('modal-total-khr').textContent = `${totalKhr} ៛`;
}

function appendNote(text) {
    const input = document.getElementById('checkout-note');
    input.value = input.value ? `${input.value}, ${text}` : text;
}

function renderQuickTables() {
    const grid = document.getElementById('quick-table-grid');
    let html = '';
    for (let i = 1; i <= 12; i++) {
        const num = i < 10 ? `0${i}` : `${i}`;
        html += `<button type="button" onclick="selectTable('${num}')" class="py-2.5 rounded-xl bg-night-800 hover:bg-amber-500 hover:text-black font-bold text-sm border border-white/10 transition">${num}</button>`;
    }
    grid.innerHTML = html;
}

function openTableModal() {
    document.getElementById('table-modal').classList.remove('hidden');
}

function closeTableModal() {
    document.getElementById('table-modal').classList.add('hidden');
}

function selectTable(num) {
    currentTable = num;
    localStorage.setItem('nightpub_table', num);
    updateTableDisplay();
    closeTableModal();
    showToast(`បានប្តូរទៅតុលេខ ${num}`, 'info');
}

function saveCustomTable() {
    const val = document.getElementById('custom-table-input').value.trim();
    if (val) {
        selectTable(val);
        document.getElementById('custom-table-input').value = '';
    }
}

function updateTableDisplay() {
    document.getElementById('current-table-badge').textContent = `តុលេខ: ${currentTable}`;
    document.getElementById('cart-bar-table').textContent = `តុលេខ: ${currentTable}`;
}

// ==========================================
// 6. ORDER SUBMISSION & TELEGRAM BOT API
// ==========================================
async function placeOrder() {
    if (cart.length === 0) return;

    const tableNum = document.getElementById('checkout-table-number').value.trim() || currentTable;
    const note = document.getElementById('checkout-note').value.trim();
    currentTable = tableNum;
    localStorage.setItem('nightpub_table', tableNum);
    updateTableDisplay();

    const btn = document.getElementById('submit-order-btn');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> កំពុងបញ្ជូនការកុម្ម៉ង់...';

    const now = new Date();
    const timeStr = now.toLocaleTimeString('km-KH', { hour: '2-digit', minute: '2-digit' });
    const dateStr = now.toLocaleDateString('en-GB');
    const orderId = 'ORD-' + Math.floor(1000 + Math.random() * 9000);

    const totalUsd = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const totalKhr = Math.round(totalUsd * shopSettings.exchangeRate).toLocaleString();

    const newOrder = {
        id: orderId,
        table: tableNum,
        items: cart.map(c => ({ ...c })),
        note,
        totalUsd,
        totalKhr,
        time: `${timeStr} (${dateStr})`,
        telegramText: '',
        sentToTelegram: false
    };

    const dispatchResult = await TelegramSenderModule.sendOrderReceipt(newOrder);
    newOrder.telegramText = dispatchResult.receiptText || TelegramReceiptModule.formatOrderReceipt(newOrder, shopSettings);

    let tgStatusMessage = 'បានបង្កើតវិក្កយបត្រ (មិនទាន់បំពេញ Bot Token / Chat ID ក្នុង app.js)';
    if (dispatchResult.ok) {
        newOrder.sentToTelegram = true;
        tgStatusMessage = '✅ បានលោតសារចូល Telegram Bot របស់ហាងដោយជោគជ័យ!';
    } else if (dispatchResult.reason === 'disabled') {
        tgStatusMessage = '⏸️ ការផ្ញើទៅ Telegram ត្រូវបានបិទក្នុង app.js';
    } else if (dispatchResult.reason !== 'missing_credentials') {
        tgStatusMessage = `⚠️ ${dispatchResult.message}`;
    }

    orderHistory.unshift(newOrder);
    saveStorageJson('nightpub_orders', orderHistory);

    cart = [];
    document.getElementById('checkout-note').value = '';
    renderMenu();
    updateCartUI();
    closeCartModal();

    btn.disabled = false;
    btn.innerHTML = '<i class="fa-brands fa-telegram text-lg"></i> បញ្ជាទិញឥឡូវនេះ (Order Now)';

    document.getElementById('receipt-tg-status').textContent = tgStatusMessage;
    document.getElementById('receipt-preview-text').textContent = newOrder.telegramText;
    document.getElementById('receipt-modal').classList.remove('hidden');
}

function closeReceiptModal() {
    document.getElementById('receipt-modal').classList.add('hidden');
}

// ==========================================
// 7. ADMIN AUTH & TAB SWITCHING
// ==========================================
function handleAdminButtonClick() {
    if (isAdminLoggedIn) {
        const adminView = document.getElementById('admin-view');
        if (adminView.classList.contains('hidden')) {
            switchToAdminView();
        } else {
            switchToCustomerView();
        }
    } else {
        document.getElementById('admin-pin-input').value = '';
        document.getElementById('admin-login-modal').classList.remove('hidden');
        setTimeout(() => document.getElementById('admin-pin-input').focus(), 100);
    }
}

function closeAdminLoginModal() {
    document.getElementById('admin-login-modal').classList.add('hidden');
}

function verifyAdminPin(e) {
    e.preventDefault();
    const entered = document.getElementById('admin-pin-input').value.trim();
    if (entered === shopSettings.adminPin) {
        isAdminLoggedIn = true;
        closeAdminLoginModal();
        document.getElementById('admin-lock-icon').className = 'fa-solid fa-unlock text-amber-400';
        switchToAdminView();
        showToast('ស្វាគមន៍មកកាន់ផ្ទាំងគ្រប់គ្រង Admin!', 'success');
    } else {
        showToast('លេខសម្ងាត់ PIN មិនត្រឹមត្រូវទេ!', 'error');
        document.getElementById('admin-pin-input').value = '';
    }
}

function switchToAdminView() {
    document.getElementById('customer-view').classList.add('hidden');
    document.getElementById('admin-view').classList.remove('hidden');
    updateCartUI();
    renderAdminMenuList();
    renderAdminOrdersList();
}

function switchToCustomerView() {
    document.getElementById('admin-view').classList.add('hidden');
    document.getElementById('customer-view').classList.remove('hidden');
    renderMenu();
    updateCartUI();
}

function logoutAdmin() {
    isAdminLoggedIn = false;
    document.getElementById('admin-lock-icon').className = 'fa-solid fa-lock';
    switchToCustomerView();
    showToast('បានចាកចេញពីផ្ទាំង Admin', 'info');
}

function switchAdminTab(tabName) {
    ['menu', 'qr', 'orders', 'settings'].forEach(t => {
        document.getElementById(`admin-panel-${t}`).classList.add('hidden');
        const btn = document.getElementById(`admin-tab-${t}`);
        btn.classList.remove('bg-amber-500', 'text-black');
        btn.classList.add('bg-night-800', 'text-zinc-300');
    });

    document.getElementById(`admin-panel-${tabName}`).classList.remove('hidden');
    const activeBtn = document.getElementById(`admin-tab-${tabName}`);
    activeBtn.classList.remove('bg-night-800', 'text-zinc-300');
    activeBtn.classList.add('bg-amber-500', 'text-black');

    if (tabName === 'orders') renderAdminOrdersList();
    if (tabName === 'menu') renderAdminMenuList();
    if (tabName === 'qr') generateTableQRCode();
}

// ==========================================
// 8. QR CODE GENERATOR PER TABLE
// ==========================================
let qrInstance = null;

function renderQrQuickTables() {
    const container = document.getElementById('qr-quick-tables');
    if (!container) return;
    const tables = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', 'VIP-1', 'VIP-2'];
    container.innerHTML = tables.map(t => `
        <button type="button" onclick="setQrTableInput('${t}')" class="px-3 py-1.5 rounded-xl bg-night-800 hover:bg-amber-500 hover:text-black text-xs font-bold border border-white/10 transition">
            ${t}
        </button>
    `).join('');
}

function setQrTableInput(tableVal) {
    document.getElementById('qr-table-input').value = tableVal;
    generateTableQRCode();
}

function buildTableUrl(tableVal) {
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    return `${baseUrl}?table=${encodeURIComponent(tableVal)}`;
}

function generateTableQRCode() {
    const rawVal = document.getElementById('qr-table-input').value.trim() || '01';
    const targetUrl = buildTableUrl(rawVal);
    document.getElementById('qr-generated-url').value = targetUrl;
    document.getElementById('qr-card-label').textContent = `តុលេខ: ${rawVal}`;

    const container = document.getElementById('qrcode-canvas-container');
    container.innerHTML = '';

    if (typeof QRCode !== 'undefined') {
        qrInstance = new QRCode(container, {
            text: targetUrl,
            width: 176,
            height: 176,
            colorDark: '#09090b',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.H
        });
    }
}

function copyQrLink() {
    const input = document.getElementById('qr-generated-url');
    input.select();
    input.setSelectionRange(0, 99999);
    document.execCommand('copy');
    showToast('បានចម្លងតំណភ្ជាប់ QR Code រួចរាល់!', 'success');
}

function downloadQrCode() {
    const rawVal = document.getElementById('qr-table-input').value.trim() || '01';
    const container = document.getElementById('qrcode-canvas-container');
    const img = container.querySelector('img');
    const canvas = container.querySelector('canvas');

    let dataUrl = '';
    if (img && img.src) {
        dataUrl = img.src;
    } else if (canvas) {
        dataUrl = canvas.toDataURL('image/png');
    }

    if (!dataUrl) {
        showToast('មិនអាចទាញយករូប QR បានទេ', 'error');
        return;
    }

    const link = document.createElement('a');
    link.download = `QR-Table-${rawVal}.png`;
    link.href = dataUrl;
    link.click();
    showToast(`បានទាញយក QR Code សម្រាប់តុលេខ ${rawVal}`, 'success');
}

function simulateScanQr() {
    const rawVal = document.getElementById('qr-table-input').value.trim() || '01';
    currentTable = rawVal;
    localStorage.setItem('nightpub_table', currentTable);
    updateTableDisplay();
    switchToCustomerView();
    showToast(`បានចាប់លេខតុអូតូ: តុលេខ ${currentTable}`, 'success');
}

// ==========================================
// 9. ADMIN MENU CRUD OPERATIONS
// ==========================================
function renderAdminMenuList() {
    const container = document.getElementById('admin-menu-list');
    document.getElementById('admin-menu-count').textContent = menuItems.length;
    const fallbackImg = 'https://placehold.co/150x150/1c1c22/f59e0b?text=Menu';

    container.innerHTML = menuItems.map(item => {
        const catObj = CATEGORIES.find(c => c.id === item.category);
        return `
            <div class="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                    <img src="${item.image || fallbackImg}" alt="${item.nameKm}" onerror="this.src='${fallbackImg}'" class="w-14 h-14 rounded-2xl object-cover bg-night-800 shrink-0">
                    <div>
                        <div class="flex items-center gap-2">
                            <h4 class="font-bold text-white text-sm sm:text-base">${item.nameKm}</h4>
                            <span class="text-[10px] px-2 py-0.5 rounded-full ${item.available ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}">
                                ${item.available ? 'មានលក់' : 'អស់ស្តុក'}
                            </span>
                        </div>
                        <p class="text-xs text-zinc-400">${catObj ? catObj.name : item.category} • <span class="text-amber-400 font-bold">$${Number(item.price).toFixed(2)}</span></p>
                    </div>
                </div>

                <div class="flex items-center gap-2 self-end sm:self-center">
                    <button type="button" onclick="toggleItemStock('${item.id}')" class="px-3 py-1.5 rounded-xl bg-night-800 hover:bg-night-700 text-xs text-zinc-300 border border-white/10 transition" title="ប្តូរស្ថានភាពស្តុក">
                        <i class="fa-solid fa-rotate mr-1"></i> ស្តុក
                    </button>
                    <button type="button" onclick="editMenuItem('${item.id}')" class="px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-400 text-xs font-medium border border-sky-500/30 transition">
                        <i class="fa-solid fa-pen"></i> កែប្រែ
                    </button>
                    <button type="button" onclick="deleteMenuItem('${item.id}')" class="px-3 py-1.5 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-400 text-xs font-medium border border-red-500/30 transition">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function saveMenuItem(e) {
    e.preventDefault();
    const id = document.getElementById('item-id').value;
    const newItem = {
        id: id || 'item_' + Date.now(),
        nameKm: document.getElementById('item-name-km').value.trim(),
        nameEn: document.getElementById('item-name-en').value.trim(),
        category: document.getElementById('item-category').value,
        price: parseFloat(document.getElementById('item-price').value),
        image: document.getElementById('item-image').value.trim(),
        available: document.getElementById('item-available').value === 'true',
        desc: document.getElementById('item-desc').value.trim()
    };

    if (id) {
        const idx = menuItems.findIndex(m => m.id === id);
        if (idx !== -1) menuItems[idx] = newItem;
        showToast('បានកែប្រែមុខម្ហូបដោយជោគជ័យ!', 'success');
    } else {
        menuItems.unshift(newItem);
        showToast('បានបន្ថែមមុខម្ហូបថ្មីដោយជោគជ័យ!', 'success');
    }

    saveStorageJson('nightpub_menu', menuItems);
    resetMenuForm();
    renderAdminMenuList();
    renderMenu();
}

function editMenuItem(id) {
    const item = menuItems.find(m => m.id === id);
    if (!item) return;

    document.getElementById('item-id').value = item.id;
    document.getElementById('item-name-km').value = item.nameKm;
    document.getElementById('item-name-en').value = item.nameEn || '';
    document.getElementById('item-category').value = item.category;
    document.getElementById('item-price').value = item.price;
    document.getElementById('item-image').value = item.image || '';
    document.getElementById('item-available').value = item.available ? 'true' : 'false';
    document.getElementById('item-desc').value = item.desc || '';

    document.getElementById('form-menu-title').innerHTML = '<i class="fa-solid fa-pen-to-square text-sky-400"></i> កំពុងកែប្រែមុខម្ហូប';
    document.getElementById('form-submit-text').textContent = 'រក្សាទុកការកែប្រែ';
    document.getElementById('cancel-edit-btn').classList.remove('hidden');
    document.getElementById('menu-item-form').scrollIntoView({ behavior: 'smooth' });
}

function resetMenuForm() {
    document.getElementById('menu-item-form').reset();
    document.getElementById('item-id').value = '';
    document.getElementById('form-menu-title').innerHTML = '<i class="fa-solid fa-circle-plus text-amber-400"></i> បន្ថែមមុខម្ហូប ឬភេសជ្ជៈថ្មី';
    document.getElementById('form-submit-text').textContent = 'រក្សាទុកមុខម្ហូប';
    document.getElementById('cancel-edit-btn').classList.add('hidden');
}

function toggleItemStock(id) {
    const item = menuItems.find(m => m.id === id);
    if (item) {
        item.available = !item.available;
        saveStorageJson('nightpub_menu', menuItems);
        renderAdminMenuList();
        renderMenu();
        showToast(`បានប្តូរស្ថានភាព "${item.nameKm}" ទៅជា ${item.available ? 'មានលក់' : 'អស់ស្តុក'}`, 'info');
    }
}

function deleteMenuItem(id) {
    menuItems = menuItems.filter(m => m.id !== id);
    saveStorageJson('nightpub_menu', menuItems);
    renderAdminMenuList();
    renderMenu();
    showToast('បានលុបមុខម្ហូបរួចរាល់', 'info');
}

function resetDefaultMenu() {
    menuItems = [...DEFAULT_MENU];
    saveStorageJson('nightpub_menu', menuItems);
    renderAdminMenuList();
    renderMenu();
    showToast('បានស្តារម៉ឺនុយដើមឡើងវិញ!', 'success');
}

// ==========================================
// 10. ADMIN SHOP SETTINGS HANDLER
// ==========================================
function saveShopSettings(e) {
    e.preventDefault();
    shopSettings = {
        shopName: document.getElementById('setting-shop-name').value.trim(),
        shopSubtitle: document.getElementById('setting-shop-subtitle').value.trim(),
        announcement: document.getElementById('setting-announcement').value.trim(),
        exchangeRate: Number(document.getElementById('setting-exchange-rate').value) || 4100,
        adminPin: document.getElementById('setting-admin-pin').value.trim() || '1234'
    };
    saveStorageJson('nightpub_settings', shopSettings);
    applyShopSettings();
    renderMenu();
    showToast('បានរក្សាទុកការកំណត់ហាង និងលេខសម្ងាត់ថ្មី!', 'success');
}

// ==========================================
// 11. ADMIN ORDER HISTORY WITH IMAGES & TOTALS
// ==========================================
function renderAdminOrdersList() {
    const container = document.getElementById('admin-orders-list');
    document.getElementById('admin-order-count').textContent = orderHistory.length;
    const fallbackImg = 'https://placehold.co/150x150/1c1c22/f59e0b?text=Menu';

    if (orderHistory.length === 0) {
        container.innerHTML = `<p class="text-sm text-zinc-400 text-center py-8">មិនទាន់មានប្រវត្តិការកុម្ម៉ង់នៅឡើយទេ</p>`;
        return;
    }

    container.innerHTML = orderHistory.map((ord, idx) => {
        const computedUsd = ord.items.reduce((sum, i) => sum + (Number(i.price) * Number(i.qty)), 0);
        const displayUsd = typeof ord.totalUsd === 'number' ? ord.totalUsd : computedUsd;
        const displayKhr = ord.totalKhr || Math.round(displayUsd * shopSettings.exchangeRate).toLocaleString();

        return `
            <div class="bg-night-900 border border-white/10 rounded-2xl p-4 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-400 font-bold text-xs">តុលេខ: ${ord.table}</span>
                        <span class="text-xs font-mono text-zinc-400">#${ord.id}</span>
                        <span class="text-xs text-zinc-500">• ${ord.time}</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <div class="text-right mr-1">
                            <div class="text-sm font-extrabold text-emerald-400">$${Number(displayUsd).toFixed(2)}</div>
                            <div class="text-[11px] text-zinc-400">${displayKhr} ៛</div>
                        </div>
                        <button type="button" onclick="resendOrderToTelegram(${idx})" class="px-2.5 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-400 text-xs font-medium border border-sky-500/30">
                            <i class="fa-brands fa-telegram mr-1"></i> ផ្ញើម្តងទៀត
                        </button>
                    </div>
                </div>

                <div class="divide-y divide-white/5">
                    ${ord.items.map(i => {
                        const itemSubUsd = Number(i.price) * Number(i.qty);
                        const itemSubKhr = Math.round(itemSubUsd * shopSettings.exchangeRate).toLocaleString();
                        const menuMatch = menuItems.find(m => m.id === i.id);
                        const imgSrc = i.image || (menuMatch && menuMatch.image) || fallbackImg;
                        return `
                            <div class="py-2.5 flex items-center justify-between gap-3">
                                <div class="flex items-center gap-3 min-w-0">
                                    <img src="${imgSrc}" alt="${i.nameKm}" onerror="this.src='${fallbackImg}'" class="w-12 h-12 rounded-xl object-cover bg-night-800 border border-white/10 shrink-0">
                                    <div class="min-w-0">
                                        <div class="text-sm font-bold text-white truncate">${i.nameKm}</div>
                                        <div class="text-xs text-zinc-400">
                                            តម្លៃរាយ: <span class="text-zinc-200">$${Number(i.price).toFixed(2)}</span>
                                            <span class="mx-1">•</span>
                                            ចំនួន: <span class="text-amber-400 font-bold">x${i.qty}</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="text-right shrink-0">
                                    <div class="text-sm font-bold text-amber-400">$${itemSubUsd.toFixed(2)}</div>
                                    <div class="text-[11px] text-zinc-400">${itemSubKhr} ៛</div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>

                ${ord.note ? `<div class="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2">📝 ចំណាំ: ${ord.note}</div>` : ''}
            </div>
        `;
    }).join('');
}

async function resendOrderToTelegram(index) {
    const ord = orderHistory[index];
    if (!ord) return;
    const payloadText = ord.telegramText || TelegramReceiptModule.formatOrderReceipt(ord, shopSettings);
    const result = await TelegramSenderModule.sendMessage(payloadText, { requireEnabled: false });
    if (result.ok) {
        ord.sentToTelegram = true;
        saveStorageJson('nightpub_orders', orderHistory);
        showToast(`បានផ្ញើវិក្កយបត្រ #${ord.id} ទៅ Telegram ម្តងទៀត!`, 'success');
    } else {
        showToast(`ការផ្ញើបរាជ័យ៖ ${result.message}`, 'error');
    }
}

function clearOrderHistory() {
    orderHistory = [];
    saveStorageJson('nightpub_orders', orderHistory);
    renderAdminOrdersList();
    showToast('បានលុបប្រវត្តិការកុម្ម៉ង់ទាំងអស់', 'info');
}
