document.addEventListener('DOMContentLoaded', function () {
  // Inject Font Awesome for UI Icons dynamically
  if (!document.getElementById('font-awesome-css')) {
    const fontAwesomeLink = document.createElement('link');
    fontAwesomeLink.id = 'font-awesome-css';
    fontAwesomeLink.rel = 'stylesheet';
    fontAwesomeLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    document.head.appendChild(fontAwesomeLink);
  }

  const productData = {
    PPE: [
      { sku: 'HL-WH-001', title: '安全帽（白色 ABS）', brand: '3M', supplier: '港安供應有限公司', color: '白', material: 'ABS', certification: 'CE / EN 397', tags: ['防衝擊', '耐用'], salePrice: 'HK$68', suggestedPrice: '建議零售價 HK$68', reusable: '可重複使用', qty: '20頂', desc: '白色 ABS 安全帽，適合一般工地頭部防護。', images: ['https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'HL-BL-001', title: '安全帽｜藍鋼系列', brand: 'Honeywell', supplier: '華威工業用品', color: '藍', material: 'ABS', certification: 'ANSI Z89.1', tags: ['耐衝擊'], salePrice: 'HK$78', suggestedPrice: '建議零售價 HK$78', reusable: '可重複使用', qty: '18頂', desc: '藍色工程安全帽，適合機電及維修工種。', images: ['https://images.unsplash.com/photo-1623060743105-55dbd4099df2?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'HL-YL-003', title: '安全帽｜黃盾標準款', brand: 'Ansell', supplier: '新城安全器材', color: '黃', material: 'ABS', certification: 'GB / CE', tags: ['透氣', '耐衝擊'], salePrice: 'HK$72', suggestedPrice: '建議零售價 HK$72', reusable: '可重複使用', qty: '15頂', desc: '黃色工地頭部防護，配合日常施工使用。', images: ['https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80'] }
    ],
    isolation: [
      { sku: 'EP-GL-001', title: '防霧護目鏡', brand: '3M', supplier: '港安供應有限公司', color: '透明', material: 'PC', certification: 'CE / EN 166', tags: ['防霧', '防飛濺'], salePrice: 'HK$48', suggestedPrice: '建議零售價 HK$48', reusable: '可重複使用', qty: '30副', desc: '透明防霧鏡片，適合一般防護。', images: ['https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'EP-FS-002', title: '全罩面屏', brand: 'Honeywell', supplier: '華威工業用品', color: '透明', material: 'PC', certification: 'ANSI / CE', tags: ['防飛濺'], salePrice: 'HK$58', suggestedPrice: '建議零售價 HK$58', reusable: '可重複使用', qty: '12件', desc: '防飛濺透明面罩，適合前額及臉部保護。', images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'EP-WD-003', title: '焊接護目面罩', brand: 'Ansell', supplier: '新城安全器材', color: '黑', material: 'ABS / PC', certification: 'EN 175', tags: ['耐高溫'], salePrice: 'HK$98', suggestedPrice: '建議零售價 HK$98', reusable: '可重複使用', qty: '10個', desc: '深色防強光設計，適合焊接工作。', images: ['https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80'] }
    ],
    symbol: [
      { sku: 'RP-MS-001', title: '一次性防塵口罩', brand: '3M', supplier: '港安供應有限公司', color: '白', material: '不織布', certification: 'N95 / CE', tags: ['防塵', '一次性'], salePrice: 'HK$10', suggestedPrice: '建議零售價 HK$10', reusable: '一次性', qty: '100盒', desc: 'P2 級別，20 個裝，適合短期粉塵防護。', images: ['https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'RP-RS-002', title: '半面式呼吸器', brand: 'Honeywell', supplier: '華威工業用品', color: '灰', material: '乳膠 / PC', certification: 'CE / EN 140', tags: ['可更換濾芯'], salePrice: 'HK$168', suggestedPrice: '建議零售價 HK$168', reusable: '可重複使用', qty: '10個', desc: '可更換濾芯設計，適合長時間佩戴。', images: ['https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'RP-FL-003', title: '濾盒組件', brand: 'Ansell', supplier: '新城安全器材', color: '黑', material: 'ABS', certification: 'CE', tags: ['濾芯', '配件'], salePrice: 'HK$52', suggestedPrice: '建議零售價 HK$52', reusable: '可重複使用', qty: '18對', desc: '適用粉塵與有機氣體。', images: ['https://images.unsplash.com/photo-1583912086296-be5e8e6b2875?auto=format&fit=crop&w=1200&q=80'] }
    ],
    urgent: [
      { sku: 'HR-EP-001', title: '矽膠耳塞', brand: '3M', supplier: '港安供應有限公司', color: '橙', material: '矽膠', certification: 'CE / ANSI', tags: ['防噪音'], salePrice: 'HK$4.5', suggestedPrice: '建議零售價 HK$4.5', reusable: '可重複使用', qty: '200對', desc: '柔軟貼耳，高降噪。', images: ['https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'HR-MF-002', title: '降噪耳罩', brand: 'Honeywell', supplier: '華威工業用品', color: '黑', material: 'ABS / 泡棉', certification: 'ANSI S3.19', tags: ['降噪'], salePrice: 'HK$108', suggestedPrice: '建議零售價 HK$108', reusable: '可重複使用', qty: '15副', desc: '適合高噪音環境。', images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'HR-HM-003', title: '安全帽掛耳罩', brand: 'Ansell', supplier: '新城安全器材', color: '黑', material: 'ABS', certification: 'CE', tags: ['可拆卸'], salePrice: 'HK$88', suggestedPrice: '建議零售價 HK$88', reusable: '可重複使用', qty: '12副', desc: '可直接安裝於頭盔。', images: ['https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=80'] }
    ],
    fire: [
      { sku: 'GL-CU-001', title: '耐切割手套', brand: '3M', supplier: '港安供應有限公司', color: '灰黑', material: '尼龍 / 丁腈', certification: 'CE / ANSI', tags: ['耐切割'], salePrice: 'HK$32', suggestedPrice: '建議零售價 HK$32', reusable: '可重複使用', qty: '40雙', desc: 'Level 5 耐切割手套，適合搬運操作。', images: ['https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'GL-RB-002', title: '防滑橡膠手套', brand: 'Honeywell', supplier: '華威工業用品', color: '黃', material: '乳膠', certification: 'ISO', tags: ['防滑', '防水'], salePrice: 'HK$18', suggestedPrice: '建議零售價 HK$18', reusable: '可重複使用', qty: '60雙', desc: '加厚掌面，防滑抓握。', images: ['https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'GL-HV-003', title: '耐熱工作手套', brand: 'Ansell', supplier: '新城安全器材', color: '棕', material: '牛皮', certification: 'CE / EN 388', tags: ['耐熱'], salePrice: 'HK$45', suggestedPrice: '建議零售價 HK$45', reusable: '可重複使用', qty: '20雙', desc: '適合高溫焊接工序。', images: ['https://images.unsplash.com/photo-1604147495798-57beb5d6af73?auto=format&fit=crop&w=1200&q=80'] }
    ],
    high: [
      { sku: 'FT-BT-001', title: '鋼頭安全鞋', brand: '3M', supplier: '港安供應有限公司', color: '黑', material: '皮革 / 橡膠', certification: 'S3 / CE', tags: ['防滑', '防穿刺'], salePrice: 'HK$248', suggestedPrice: '建議零售價 HK$248', reusable: '可重複使用', qty: '12對', desc: '鞋頭鋼包頭設計，鞋底防滑耐磨。', images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'FT-CV-002', title: '防滑鞋套', brand: 'Honeywell', supplier: '華威工業用品', color: '黑', material: '橡膠', certification: 'ISO', tags: ['防滑'], salePrice: 'HK$38', suggestedPrice: '建議零售價 HK$38', reusable: '可重複使用', qty: '30對', desc: '雨天地盤臨時使用。', images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'FT-WB-003', title: '防水工作靴', brand: 'Ansell', supplier: '新城安全器材', color: '深棕', material: '牛皮 / 橡膠', certification: 'CE', tags: ['防水'], salePrice: 'HK$298', suggestedPrice: '建議零售價 HK$298', reusable: '可重複使用', qty: '10對', desc: '加厚鞋底及鞋筒，適合雨季作業。', images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80'] }
    ],
    green: [
      { sku: 'BD-VS-001', title: '反光背心', brand: '3M', supplier: '港安供應有限公司', color: '黃', material: '網布', certification: 'CE', tags: ['高可視'], salePrice: 'HK$35', suggestedPrice: '建議零售價 HK$35', reusable: '可重複使用', qty: '40件', desc: '高可視度黃色款，透氣網布設計。', images: ['https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'BD-RN-002', title: '防水雨衣套裝', brand: 'Honeywell', supplier: '華威工業用品', color: '藍', material: 'PVC', certification: 'ISO', tags: ['防水'], salePrice: 'HK$88', suggestedPrice: '建議零售價 HK$88', reusable: '可重複使用', qty: '15套', desc: '外層防水材質，適合雨天施工。', images: ['https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'BD-CT-003', title: '防護連身衣', brand: 'Ansell', supplier: '新城安全器材', color: '白', material: '不織布', certification: 'CE', tags: ['防塵'], salePrice: 'HK$22', suggestedPrice: '建議零售價 HK$22', reusable: '一次性', qty: '80件', desc: '適合噴塗、打磨和清潔工序。', images: ['https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&w=1200&q=80'] }
    ],
    material: [
      { sku: 'MT-CM-001', title: '水泥（50kg）', brand: '本地牌', supplier: '建材供應有限公司', color: '灰', material: '水泥', certification: 'GB', tags: ['基礎材料'], salePrice: 'HK$52', suggestedPrice: '建議零售價 HK$52', reusable: '一次性', qty: '50包', desc: '適合一般施工及基礎工程使用。', images: ['https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'MT-SD-002', title: '建築砂', brand: '本地牌', supplier: '建材供應有限公司', color: '黃灰', material: '砂', certification: 'GB', tags: ['批盪'], salePrice: 'HK$45', suggestedPrice: '建議零售價 HK$45', reusable: '一次性', qty: '60袋', desc: '用於砂漿、批盪及填充用途。', images: ['https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'MT-ST-003', title: '鋼筋束', brand: '本地牌', supplier: '建材供應有限公司', color: '金屬色', material: '鋼', certification: 'ISO', tags: ['結構'], salePrice: 'HK$360', suggestedPrice: '建議零售價 HK$360', reusable: '可重複使用', qty: '20束', desc: '適合結構工程使用。', images: ['https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80'] }
    ],
    tool: [
      { sku: 'TL-HM-001', title: '鋼柄鐵鎚', brand: '本地牌', supplier: '工具供應有限公司', color: '銀黑', material: '鋼 / 木柄', certification: '無', tags: ['耐用'], salePrice: 'HK$46', suggestedPrice: '建議零售價 HK$46', reusable: '可重複使用', qty: '15把', desc: '防滑手柄，適合日常敲擊維修。', images: ['https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'TL-DR-002', title: '充電電鑽', brand: 'Honeywell', supplier: '工具供應有限公司', color: '黑黃', material: 'ABS / 金屬', certification: 'CE', tags: ['充電'], salePrice: 'HK$590', suggestedPrice: '建議零售價 HK$590', reusable: '可重複使用', qty: '8部', desc: '雙電池套裝，適合安裝及鑽孔。', images: ['https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'TL-WR-003', title: '活動扳手', brand: 'Ansell', supplier: '工具供應有限公司', color: '銀', material: '碳鋼', certification: '無', tags: ['可調節'], salePrice: 'HK$52', suggestedPrice: '建議零售價 HK$52', reusable: '可重複使用', qty: '12把', desc: '可調式開口，適合多種螺母尺寸。', images: ['https://images.unsplash.com/photo-1581147036324-c1c79d7c35c8?auto=format&fit=crop&w=1200&q=80'] }
    ],
    equipment: [
      { sku: 'EQ-LD-001', title: '鋁合金梯', brand: '本地牌', supplier: '設備供應有限公司', color: '銀', material: '鋁合金', certification: 'CE', tags: ['輕便'], salePrice: 'HK$520', suggestedPrice: '建議零售價 HK$520', reusable: '可重複使用', qty: '4把', desc: '折疊式登高設備，適合檢修作業。', images: ['https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'EQ-LT-002', title: '施工照明燈', brand: 'Honeywell', supplier: '設備供應有限公司', color: '黑黃', material: '金屬 / PC', certification: 'CE', tags: ['高亮度'], salePrice: 'HK$360', suggestedPrice: '建議零售價 HK$360', reusable: '可重複使用', qty: '6部', desc: '高亮度戶外型，適合夜間施工補光。', images: ['https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'EQ-FN-003', title: '工業風扇', brand: 'Ansell', supplier: '設備供應有限公司', color: '黑', material: '金屬 / ABS', certification: 'ISO', tags: ['通風'], salePrice: 'HK$450', suggestedPrice: '建議零售價 HK$450', reusable: '可重複使用', qty: '4部', desc: '大型通風散熱，適合密閉空間降溫。', images: ['https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80'] }
    ]
  };

  const departments = [
    { id: 'all', name: '所有貨品', count: 24, icon: 'fa-boxes-stacked' },
    { id: 'material', name: '材料', count: 3, icon: 'fa-cubes' },
    { id: 'tool', name: '工具', count: 3, icon: 'fa-wrench' },
    { id: 'safety', name: '安全用品', count: 12, active: true, icon: 'fa-shield-halved' },
    { id: 'equipment', name: '設備', count: 6, icon: 'fa-truck-gear' }
  ];

  const categories = [
    { id: 'PPE', name: '個人防護裝備(PPE)', count: productData.PPE ? productData.PPE.length : 0 },
    { id: 'isolation', name: '圍封與隔離設施', count: productData.isolation ? productData.isolation.length : 0 },
    { id: 'symbol', name: '安全標示', count: productData.symbol ? productData.symbol.length : 0 },
    { id: 'urgent', name: '急救與緊急應變裝備', count: productData.urgent ? productData.urgent.length : 0 },
    { id: 'fire', name: '防火及滅火設備', count: productData.fire ? productData.fire.length : 0 },
    { id: 'high', name: '高空作業安全', count: productData.high ? productData.high.length : 0 },
    { id: 'green', name: '環境保護用品', count: productData.green ? productData.green.length : 0 }
  ];

  let activeDepartment = 'safety';
  let activeCategory = 'PPE';
  let searchTerm = '';

  const departmentMenu = document.getElementById('departmentTabs');
  const groupMenu = document.getElementById('groupMenu');
  const productsWrap = document.getElementById('products');
  const searchInput = document.getElementById('searchInput');

  function flatProducts() {
    return Object.values(productData).flat();
  }

  function getItems() {
    if (activeDepartment === 'all') return flatProducts();
    if (activeDepartment === 'material') return productData.material || [];
    if (activeDepartment === 'tool') return productData.tool || [];
    if (activeDepartment === 'equipment') return productData.equipment || [];
    if (activeDepartment === 'safety') return productData[activeCategory] || [];
    return flatProducts();
  }

  function renderDepartments() {
    departmentMenu.innerHTML = departments.map(item => `
      <a href="#" class="menu-item ${item.id === activeDepartment ? 'active' : ''}" data-department="${item.id}">
        <i class="fa-solid ${item.icon}"></i>
        <span>${item.name}</span>
        <span class="count">${item.count}</span>
      </a>
    `).join('');

    departmentMenu.querySelectorAll('[data-department]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        activeDepartment = el.dataset.department;
        if (activeDepartment === 'safety' && !productData[activeCategory]) activeCategory = 'PPE';
        renderAll();
      });
    });
  }

  function renderGroups() {
    const visible = activeDepartment === 'safety' ? categories : [];
    
    groupMenu.innerHTML = visible.map(item => `
      <a href="#" class="sub-item ${item.id === activeCategory ? 'active' : ''}" data-category="${item.id}">
        <span>${item.name}</span>
        <span class="count">${item.count}</span>
      </a>
    `).join('');

    groupMenu.querySelectorAll('[data-category]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        activeCategory = el.dataset.category;
        renderAll();
      });
    });
  }

  function matches(product, term) {
    if (!term) return true;
    const hay = [product.sku, product.title, product.desc, product.brand, product.supplier, product.color, product.material, product.certification, ...(product.tags || [])].join(' ').toLowerCase();
    return hay.includes(term.toLowerCase());
  }

  // Simplified and essential toggle list rows
  function detailRows(product) {
    return `
      <div class="detail-list">
        <div><strong>品牌：</strong>${product.brand || '-'}</div>
        <div><strong>供應商：</strong>${product.supplier || '-'}</div>
        <div><strong>材質 / 顏色：</strong>${product.material || '-'} (${product.color || '-'})</div>
        <div><strong>認證：</strong>${product.certification || '-'}</div>
        <div><strong>描述：</strong>${product.desc || '-'}</div>
      </div>
    `;
  }

  function productCard(product) {
    const reusableText = product.reusable || '一次性';
    const suggestedPrice = product.suggestedPrice || product.salePrice || '-';
    const chipClass = product.reusable === '可重複使用' ? 'chip-reusable' : 'chip-disposable';

    return `
      <article class="product" data-sku="${product.sku}">
        <div class="product-image">
          <span class="sku">${product.sku}</span>
          <span class="stock">有貨</span>
          <img alt="${product.title}" src="${product.images && product.images[0] ? product.images[0] : ''}" width="1200" height="1200" loading="lazy">
          <div class="action-row">
            <div class="stepper">
              <span class="qty-minus"><i class="fa-solid fa-minus"></i></span>
              <span class="qty-value">1</span>
              <span class="qty-plus"><i class="fa-solid fa-plus"></i></span>
            </div>
            <div class="add-btn"><i class="fa-solid fa-cart-shopping"></i> 加入購物車</div>
          </div>
        </div>

        <div class="title-line">
          <h4>${product.title}</h4>
          <div class="qty">庫存：${product.qty}</div>
        </div>

        <div class="card-row">
          <div class="card-chip ${chipClass}">${reusableText}</div>
          <div class="card-chip price-chip">${suggestedPrice}</div>
        </div>

        <button type="button" class="toggle-info-btn">
          <span>顯示更多資料</span>
          <i class="fa-solid fa-chevron-down toggle-icon"></i>
        </button>

        <div class="product-details" style="display:none;">
          ${detailRows(product)}
        </div>
      </article>
    `;
  }

  function renderProducts() {
    const items = getItems().filter(p => matches(p, searchTerm));
    if (!items.length) {
      productsWrap.innerHTML = `<div class="no-results"><i class="fa-solid fa-magnifying-glass"></i> 找不到符合「${searchTerm}」的貨品。</div>`;
      return;
    }

    productsWrap.innerHTML = items.map(productCard).join('');

    productsWrap.querySelectorAll('.product').forEach(card => {
      const valueEl = card.querySelector('.qty-value');
      const minus = card.querySelector('.qty-minus');
      const plus = card.querySelector('.qty-plus');
      const toggleBtn = card.querySelector('.toggle-info-btn');
      const toggleIcon = toggleBtn.querySelector('.toggle-icon');
      const toggleText = toggleBtn.querySelector('span');
      const detailBox = card.querySelector('.product-details');
      let qty = 1;

      minus.addEventListener('click', () => {
        qty = Math.max(0, qty - 1);
        valueEl.textContent = qty;
      });

      plus.addEventListener('click', () => {
        qty += 1;
        valueEl.textContent = qty;
      });

      toggleBtn.addEventListener('click', () => {
        const isOpen = detailBox.style.display === 'block';
        detailBox.style.display = isOpen ? 'none' : 'block';
        toggleText.textContent = isOpen ? '顯示更多資料' : '收起資料';
        if (toggleIcon) {
          toggleIcon.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
        }
      });
    });
  }

  function renderAll() {
    renderDepartments();
    renderGroups();
    renderProducts();
  }

  if (searchInput) {
    searchInput.addEventListener('input', e => {
      searchTerm = e.target.value.trim();
      renderProducts();
    });
  }

  const style = document.createElement('style');
  style.textContent = `
    #departmentTabs, #groupMenu {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 16px;
    }

    .menu-item, .sub-item {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 18px;
      border-radius: 9999px;
      border: 1.5px solid #dcdfe6;
      background-color: #ffffff;
      color: #555555;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 2px 4px rgba(0,0,0,0.02);
      user-select: none;
    }

    .menu-item:hover, .sub-item:hover {
      border-color: #00b9a5;
      color: #00b9a5;
      background-color: #f2fbf9;
      transform: translateY(-1px);
      box-shadow: 0 4px 8px rgba(0, 185, 165, 0.12);
    }

    .menu-item.active, .sub-item.active {
      border-color: #00b9a5;
      background-color: #e6f8f5;
      color: #008779;
      box-shadow: 0 2px 6px rgba(0, 185, 165, 0.2);
    }

    .menu-item i, .sub-item i {
      font-size: 14px;
      opacity: 0.85;
    }

    .menu-item .count, .sub-item .count {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: rgba(0, 0, 0, 0.05);
      border-radius: 9999px;
      padding: 2px 7px;
      font-size: 11px;
      color: currentColor;
      font-weight: 700;
      margin-left: 2px;
    }

    .menu-item.active .count, .sub-item.active .count {
      background: rgba(0, 185, 165, 0.15);
    }

    .product {
      position: relative;
      overflow: visible;
      border-radius: 16px;
      background: #ffffff;
      border: 1px solid #eef2f5;
      padding: 12px;
      transition: box-shadow 0.3s ease;
    }

    .product:hover {
      box-shadow: 0 8px 24px rgba(0,0,0,0.06);
    }

    .card-row {
      display: grid;
      grid-template-columns: 1.15fr 1.85fr;
      gap: 6px;
      margin: 8px 0 10px;
    }

    .card-chip {
      border-radius: 9999px;
      padding: 7px 10px;
      font-size: 12px;
      font-weight: 700;
      text-align: center;
      white-space: nowrap;
      line-height: 1.1;
      min-height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* Color Styling for 可重複使用 (Reusable) */
    .chip-reusable {
      background: #e8f5e9;
      color: #1b5e20;
      border: 1px solid #c8e6c9;
    }

    /* Color Styling for 一次性 (Disposable / Single-use) */
    .chip-disposable {
      background: #fff3e0;
      color: #e65100;
      border: 1px solid #ffe0b2;
    }

    .price-chip {
      background: #ffe9e9;
      color: #b12b2b;
      border: 1px solid #f2b4b4;
    }

    .toggle-info-btn {
      width: 100%;
      margin-top: 8px;
      height: 36px;
      border: 1.5px solid #e2e8f0;
      border-radius: 9999px;
      background: #f8fafc;
      color: #475569;
      font-weight: 700;
      font-size: 12px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: all 0.2s ease;
    }

    .toggle-info-btn:hover {
      background: #f1f5f9;
      border-color: #cbd5e1;
      color: #1e293b;
    }

    .toggle-icon {
      font-size: 10px;
      transition: transform 0.25s ease;
    }

    .product-details {
      position: absolute;
      left: 0;
      right: 0;
      top: calc(100% + 8px);
      z-index: 30;
      background: #fff;
      border-radius: 16px;
      padding: 12px 16px;
      box-shadow: 0 12px 28px rgba(0,0,0,.12);
      border: 1px solid rgba(0,0,0,.08);
      font-size: 13px;
      line-height: 1.6;
    }

    .detail-list div {
      margin-bottom: 4px;
      border-bottom: 1px dashed #f1f5f9;
      padding-bottom: 4px;
    }

    .detail-list div:last-child {
      border-bottom: none;
    }

    .detail-list strong {
      font-weight: 700;
      color: #334155;
    }

    .no-results {
      padding: 40px;
      text-align: center;
      color: #64748b;
      font-size: 16px;
      width: 100%;
    }
  `;
  document.head.appendChild(style);

  renderAll();
});