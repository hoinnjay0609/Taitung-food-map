// 台東在地美食資料庫 (已設定對應 images 資料夾的 food1.jpg ~ food9.jpg)
const taitungFoods = [
  {
    id: 1,
    name: "榕樹下米苔目",
    category: "市區經典",
    area: "台東市區・中華路一段",
    price: "$100 - $200",
    hours: "10:00 - 14:30 / 15:30 - 20:30",
    rating: "3.7",
    tags: ["排隊名店", "柴魚香氣", "古早味"],
    summary: "傳承數十年的台東指標性早餐與午餐，Q彈米苔目淋上濃郁肉燥與滿滿會跳舞的柴魚片。",
    detail: "選用在地純米製作的米苔目，口感滑順帶勁。湯頭以大骨熬製並灑上大量台東成功鎮出產的柴魚片，推薦搭配滷蛋、丸子與店內特製辣椒醬，是體驗台東慢活早晨的最佳起點。",
    image: "images/food1.jpg",
    color1: "#e76f51",
    color2: "#f4a261",
    iconText: "🍜"
  },
  {
    id: 2,
    name: "藍蜻蜓速食專賣店",
    category: "市區經典",
    area: "台東市區・大同路",
    price: "$100 - $200",
    hours: "10:30 - 23:00 (週一公休)",
    rating: "3.9",
    tags: ["台東丹丹", "現炸雞腿", "在地回憶"],
    summary: "台東人從小吃到大的本土速食傳奇，外皮酥脆多汁的傳統台式醃漬炸雞全餐。",
    detail: "不同於美式連鎖速食，藍蜻蜓以獨門醬汁醃漬雞肉，炸出金黃薄脆的外皮，咬下瞬間肉汁滿溢。點一份「藍蜻蜓全餐」包含炸雞腿、雞翅、雞塊、薯條與飲料，一次滿足所有經典。",
    image: "images/food2.jpg",
    color1: "#0077b6",
    color2: "#00b4d8",
    iconText: "🍗"
  },
  {
    id: 3,
    name: "林家臭豆腐",
    category: "夜市小吃",
    area: "台東市區・正氣路",
    price: "$60 - $200",
    hours: "12:00 - 21:30",
    rating: "3.6",
    tags: ["九層塔香氣", "外酥內嫩", "正氣路必吃"],
    summary: "正氣路美食戰區人氣王，炸至金黃酥脆的豆腐搭配特製醬汁、泡菜與新鮮九層塔。",
    detail: "林家臭豆腐最大的靈魂在於除了台式酸甜泡菜外，更豪邁加入新鮮九層塔提味，與淋上蒜蓉醬汁的酥脆臭豆腐一同入口，香氣層次豐富且不油膩。",
    image: "images/food3.jpg",
    color1: "#d62828",
    color2: "#f77f00",
    iconText: "🥢"
  },
  {
    id: 4,
    name: "池上飯包文化故事館 (悟饕)",
    category: "縱谷米食",
    area: "池上鄉・忠孝路",
    price: "$95 - $135",
    hours: "10:30 - 20:00",
    rating: "3.9",
    tags: ["池上冠軍米", "木盒便當", "懷舊火車"],
    summary: "使用純淨新武呂溪灌溉的池上米，裝入散發淡雅木香的傳統經木片便當盒中。",
    detail: "池上米粒粒分明、冷了依然Q彈甘甜。經典招牌飯包內含卜肉、香腸、滷蛋、醬瓜與梅子，還可以坐在館外的復古藍皮火車車廂內享用，體驗花東縱谷的鐵道便當文化。",
    image: "images/food4.jpg",
    color1: "#2a9d8f",
    color2: "#8ab17d",
    iconText: "🍱"
  },
  {
    id: 5,
    name: "東河包子",
    category: "海岸風味",
    area: "東河鄉・台11線",
    price: "$25 - $40",
    hours: "06:00 - 18:00",
    rating: "3.8",
    tags: ["台11線中繼站", "老麵發酵", "衝浪客最愛"],
    summary: "沿著太平洋海岸線旅行必停的補給站，手工老麵外皮鬆軟有彈性，肉餡鮮甜多汁。",
    detail: "位於台11線東河橋旁，是單車環島與衝浪旅人最愛的能量補給點。招牌鮮肉包採用溫體豬後腿肉搭配青蔥，筍丁包與紅豆包也各有擁護者。",
    image: "images/food5.jpg",
    color1: "#264653",
    color2: "#2a9d8f",
    iconText: "🥟"
  },
  {
    id: 6,
    name: "寶桑湯圓",
    category: "冰品甜點",
    area: "台東市區・正氣路",
    price: "$45 - $60",
    hours: "13:30 - 22:00",
    rating: "3.6",
    tags: ["手工湯圓", "古早味糖水", "冷熱皆宜"],
    summary: "一甲子手工搓揉的軟糯白湯圓，搭配慢火熬煮的紅豆、綠豆、花生與脆圓。",
    detail: "無論夏天點一碗清涼剉冰，或是冬天來碗暖心熱甜湯，手工現煮的小湯圓遇冰後更顯Q彈，搭配濃郁卻不死甜的古早味黑糖水，是台東飯後甜點的不二之選。",
    image: "images/food6.jpg",
    color1: "#b56576",
    color2: "#eaac8b",
    iconText: "🍧"
  },
  {
    id: 7,
    name: "卑南豬血湯",
    category: "市區經典",
    area: "台東市區・更生北路",
    price: "$50 - $160",
    hours: "10:00 - 17:30 (週一公休)",
    rating: "3.7",
    tags: ["滑嫩無腥味", "酸菜胡椒香", "米腸絕配"],
    summary: "大塊厚實且口感如豆腐般滑嫩的豬血，融入酸菜、韭菜與大骨熬製的清甜湯頭。",
    detail: "打破一般人對豬血乾硬的印象，這裡的豬血處理得極為乾淨滑嫩，湯頭加上微辣白胡椒與脆口酸菜十分開胃，建議一定要加點一份糯米腸與涼拌韭菜。",
    image: "images/food7.jpg",
    color1: "#6d597a",
    color2: "#b56576",
    iconText: "🍲"
  },
  {
    id: 8,
    name: "王記 鬼頭刀專賣店",
    category: "海岸風味",
    area: "成功鎮",
    price: "$150 - $350",
    hours: "10:00 - 18:30",
    rating: "4.6",
    tags: ["黑潮漁獲", "現撈直送", "魚丸湯"],
    summary: "緊鄰黑潮流域的成功新港漁港，秋冬旗魚油脂豐厚、春夏鬼頭刀鮮美彈牙。",
    detail: "台東成功鎮是台灣重要的鏢旗魚重鎮，每日下午漁船入港拍賣，餐廳直接取得最新鮮的漁獲。厚切旗魚腹肉生魚片入口即化，搭配現打旗魚丸湯鮮甜無比。",
    image: "images/food8.jpg",
    color1: "#023e8a",
    color2: "#0096c7",
    iconText: "🐟"
  },
  {
    id: 9,
    name: "初鹿牧場鮮乳霜淇淋 & 紅烏龍茶點",
    category: "縱谷米食",
    area: "卑南鄉・初鹿 ",
    price: "$100 - $200",
    hours: "08:00 - 17:00",
    rating: "4.1",
    tags: ["100%生乳", "鹿野紅烏龍", "親子休閒"],
    summary: "濃醇香的初鹿鮮乳製成綿密霜淇淋，搭配台東鹿野獨創的琥珀色紅烏龍茶。",
    detail: "結合花東縱谷的酪農與茶葉特色，使用無添加生乳製作的鮮奶霜淇淋奶香濃郁，再配上一杯帶有熟果蜜香的鹿野紅烏龍冷泡茶，最適合在縱谷草原吹風享受。",
    image: "images/food9.jpg",
    color1: "#588157",
    color2: "#a3b18a",
    iconText: "🍦"
  }
];

// 儲存於 LocalStorage 的美食口袋名單
let savedItinerary = JSON.parse(localStorage.getItem('taitung_food_plan')) || [];

// 產生卡片圖片 (優先顯示實際店家照片，若找不到檔案則自動退回漸層SVG插畫)
function createFoodSvg(item) {
  if (item.image) {
    return `<img src="${item.image}" alt="${item.name}" class="w-100 h-100 object-fit-cover">`;
  }
  return `
    <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="grad-${item.id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${item.color1};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${item.color2};stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill="url(#grad-${item.id})" />
      <circle cx="340" cy="40" r="70" fill="rgba(255,255,255,0.12)" />
      <circle cx="60" cy="190" r="90" fill="rgba(255,255,255,0.1)" />
      <text x="200" y="105" font-size="64" text-anchor="middle" dominant-baseline="middle">${item.iconText}</text>
      <text x="200" y="168" font-size="16" font-weight="bold" fill="rgba(255,255,255,0.92)" text-anchor="middle" letter-spacing="2">TAITUNG LOCAL FOOD</text>
    </svg>
  `;
}

// 渲染美食卡片列表
function renderFoodCards(filterCategory = "全部", searchKeyword = "") {
  const container = document.getElementById('food-grid');
  if (!container) return;

  const keyword = searchKeyword.trim().toLowerCase();
  const filtered = taitungFoods.filter(item => {
    const matchCategory = filterCategory === "全部" || item.category === filterCategory;
    const matchKeyword = !keyword ||
      item.name.toLowerCase().includes(keyword) ||
      item.area.toLowerCase().includes(keyword) ||
      item.summary.toLowerCase().includes(keyword) ||
      item.tags.some(t => t.toLowerCase().includes(keyword));
    return matchCategory && matchKeyword;
  });

  const countBadge = document.getElementById('result-count');
  if (countBadge) {
    countBadge.textContent = `共 ${filtered.length} 間精選美食`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center py-5">
        <div class="display-4 mb-3">🔍</div>
        <h4 class="text-muted">找不到符合條件的台東美食</h4>
        <p class="text-secondary">試試看切換其他分類或清除搜尋關鍵字！</p>
        <button class="btn btn-outline-primary rounded-pill mt-2" onclick="resetFilters()">顯示全部美食</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => {
    const isAdded = savedItinerary.includes(item.id);
    return `
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card food-card shadow-sm">
          <div class="card-img-wrapper">
            ${createFoodSvg(item)}
            <span class="badge bg-dark category-badge">${item.category}</span>
          </div>
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-start mb-1">
              <h5 class="card-title fw-bold mb-0">${item.name}</h5>
              <span class="badge bg-warning text-dark">★ ${item.rating}</span>
            </div>
            <p class="text-muted small mb-2"><i class="bi bi-geo-alt-fill text-danger"></i> ${item.area} ｜ <span class="text-success fw-semibold">${item.price}</span></p>
            <p class="card-text text-secondary small flex-grow-1">${item.summary}</p>
            <div class="mb-3">
              ${item.tags.map(tag => `<span class="badge bg-light text-dark border me-1">#${tag}</span>`).join('')}
            </div>
            <div class="d-flex gap-2 mt-auto">
              <button class="btn btn-outline-primary btn-sm flex-grow-1 rounded-pill" onclick="openDetailModal(${item.id})">
                <i class="bi bi-info-circle"></i> 店家詳情
              </button>
              <button class="btn ${isAdded ? 'btn-success' : 'btn-primary'} btn-sm rounded-pill px-3" onclick="toggleItinerary(${item.id})">
                <i class="bi ${isAdded ? 'bi-check-lg' : 'bi-bookmark-plus'}"></i> ${isAdded ? '已加入' : '收藏'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// 開啟店家詳情 Modal
function openDetailModal(id) {
  const item = taitungFoods.find(f => f.id === id);
  if (!item) return;

  document.getElementById('modalTitle').textContent = item.name;
  document.getElementById('modalCategory').textContent = item.category;
  document.getElementById('modalArea').textContent = item.area;
  document.getElementById('modalPrice').textContent = item.price;
  document.getElementById('modalHours').textContent = item.hours;
  document.getElementById('modalDetail').textContent = item.detail;
  document.getElementById('modalSvgBox').innerHTML = createFoodSvg(item);

  const modalActionBtn = document.getElementById('modalActionBtn');
  const isAdded = savedItinerary.includes(item.id);
  modalActionBtn.className = `btn ${isAdded ? 'btn-success' : 'btn-primary'} rounded-pill`;
  modalActionBtn.innerHTML = `<i class="bi ${isAdded ? 'bi-check-lg' : 'bi-bookmark-plus'}"></i> ${isAdded ? '已加入美食行程' : '加入我的美食行程'}`;
  modalActionBtn.onclick = () => {
    toggleItinerary(item.id);
    openDetailModal(item.id);
  };

  const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('foodDetailModal'));
  modal.show();
}

// 加入/移除美食行程 (LocalStorage 持久化)
function toggleItinerary(id) {
  if (savedItinerary.includes(id)) {
    savedItinerary = savedItinerary.filter(item => item !== id);
  } else {
    savedItinerary.push(id);
  }
  localStorage.setItem('taitung_food_plan', JSON.stringify(savedItinerary));
  updateItineraryUI();

  const activeBtn = document.querySelector('.filter-btn.active');
  const currentCat = activeBtn ? activeBtn.dataset.category : "全部";
  const currentSearch = document.getElementById('searchInput') ? document.getElementById('searchInput').value : "";
  renderFoodCards(currentCat, currentSearch);
}

// 更新 Offcanvas 行程清單畫面
function updateItineraryUI() {
  const badge = document.getElementById('itinerary-count');
  if (badge) badge.textContent = savedItinerary.length;

  const listContainer = document.getElementById('itinerary-list');
  if (!listContainer) return;

  if (savedItinerary.length === 0) {
    listContainer.innerHTML = `
      <div class="text-center text-muted py-5">
        <i class="bi bi-journal-plus display-4 d-block mb-3"></i>
        <p>目前還沒有收藏任何美食店家喔！<br>點擊卡片上的「收藏」來規劃你的台東美食地圖。</p>
      </div>
    `;
    return;
  }

  listContainer.innerHTML = savedItinerary.map((id, idx) => {
    const item = taitungFoods.find(f => f.id === id);
    if (!item) return '';
    return `
      <div class="card mb-2 border-0 shadow-sm bg-light">
        <div class="card-body py-2 px-3 d-flex justify-content-between align-items-center">
          <div>
            <span class="badge bg-primary rounded-pill me-1">第 ${idx + 1} 站</span>
            <strong class="text-dark">${item.name}</strong>
            <div class="small text-muted">${item.area} ｜ ${item.price}</div>
          </div>
          <button class="btn btn-sm btn-outline-danger rounded-circle" title="移除" onclick="toggleItinerary(${item.id})">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// 隨機抽一間今天吃什麼
function pickRandomFood() {
  const randomItem = taitungFoods[Math.floor(Math.random() * taitungFoods.length)];
  openDetailModal(randomItem.id);
}

// 重設篩選條件
function resetFilters() {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  const allBtn = document.querySelector('.filter-btn[data-category="全部"]');
  if (allBtn) allBtn.classList.add('active');
  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.value = "";
  renderFoodCards("全部", "");
}

// 清空行程
function clearItinerary() {
  savedItinerary = [];
  localStorage.setItem('taitung_food_plan', JSON.stringify(savedItinerary));
  updateItineraryUI();
  resetFilters();
}

// 初始化頁面事件
document.addEventListener('DOMContentLoaded', () => {
  renderFoodCards();
  updateItineraryUI();

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      const searchVal = document.getElementById('searchInput') ? document.getElementById('searchInput').value : "";
      renderFoodCards(e.target.dataset.category, searchVal);
    });
  });

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const activeBtn = document.querySelector('.filter-btn.active');
      const currentCat = activeBtn ? activeBtn.dataset.category : "全部";
      renderFoodCards(currentCat, e.target.value);
    });
  }
});