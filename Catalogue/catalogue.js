document.addEventListener('DOMContentLoaded', function () {
  const departments = [
    { id: 'all', name: '所有貨品', count: 24, dark: true },
    { id: 'material', name: '材料', count: 3 },
    { id: 'tool', name: '工具', count: 3 },
    { id: 'safety', name: '安全用品', count: 12, active: true },
    { id: 'equipment', name: '設備', count: 6 }
  ];

  const categories = [
    { id: 'PPE', name: '個人防護裝備(PPE)', count: 3 },
    { id: 'isolation', name: '圍封與隔離設施', count: 3 },
    { id: 'symbol', name: '安全標示', count: 3 },
    { id: 'urgent', name: '急救與緊急應變裝備', count: 3 },
    { id: 'fire', name: '防火及滅火設備', count: 3 },
    { id: 'high', name: '高空作業安全', count: 3 },
    { id: 'green', name: '環境保護用品', count: 3 }
    
  ];

  const productData = {
    PPE: [
      { sku: 'HL-WH-001', internalSku: 'INT-HL-0001', supplierSku: 'SUP-HL-A001', title: '安全帽（白色 ABS）', brand: '3M', supplier: '港安供應有限公司', trade: '鋼筋 / 電工 / 泥水', scenario: '戶外 / 高空 / 日常工地', season: '全季 / 夏天透氣型', size: '標準可調', color: '白', material: 'ABS', certification: 'CE / EN 397', tags: ['防衝擊', '耐用', '可調節'], moq: 10, safetyStock: 20, leadTime: '3-5 日', costPrice: 'HK$45', salePrice: 'HK$68', status: '上架', qty: '項', desc: '白色 ABS 安全帽，適合一般工地頭部防護。', detailedDesc: '輕量化設計，具可調頭圍與基本透氣結構，適合日常施工、戶外巡查和高空作業使用。', meta: '安全帽', images: ['https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1623060743105-55dbd4099df2?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'HL-BL-001', internalSku: 'INT-HL-0002', supplierSku: 'SUP-HL-B002', title: '安全帽｜藍鋼系列', brand: 'Honeywell', supplier: '華威工業用品', trade: '電工 / 維修 / 機電', scenario: '室內 / 低噪音 / 一般工序', season: '全季', size: 'M/L', color: '藍', material: 'ABS', certification: 'ANSI Z89.1', tags: ['耐衝擊', '可重複使用'], moq: 12, safetyStock: 18, leadTime: '5-7 日', costPrice: 'HK$52', salePrice: 'HK$78', status: '上架', qty: '頂', desc: '藍色工程安全帽，適合機電及維修工種。', detailedDesc: '外殼堅固，適合室內外混合場景。頭帶可調整，便於長時間佩戴。', meta: '安全帽', images: ['https://images.unsplash.com/photo-1623060743105-55dbd4099df2?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'HL-YL-003', internalSku: 'INT-HL-0003', supplierSku: 'SUP-HL-Y003', title: '安全帽｜黃盾標準款', brand: 'Ansell', supplier: '新城安全器材', trade: '泥水 / 鋼筋 / 搬運', scenario: '戶外 / 高溫 / 粉塵環境', season: '夏天透氣型', size: '通用尺碼', color: '黃', material: 'ABS', certification: 'GB / CE', tags: ['透氣', '耐衝擊'], moq: 10, safetyStock: 15, leadTime: '4-6 日', costPrice: 'HK$49', salePrice: 'HK$72', status: '上架', qty: '頂', desc: '黃色工地頭部防護，配合日常施工使用。', detailedDesc: '適合長時間工作，外殼耐衝擊，內襯舒適，適合高溫與粉塵場景。', meta: '安全帽', images: ['https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1623060743105-55dbd4099df2?auto=format&fit=crop&w=1200&q=80'] }
    ],
    isolation: [
      { sku: 'EP-GL-001', internalSku: 'INT-EP-1001', supplierSku: 'SUP-EP-A100', title: '防霧護目鏡', brand: '3M', supplier: '港安供應有限公司', trade: '電工 / 焊接 / 油漆', scenario: '室內 / 戶外 / 粉塵環境', season: '全季', size: 'One Size', color: '透明', material: 'PC', certification: 'CE / EN 166', tags: ['防霧', '防飛濺', '耐衝擊'], moq: 20, safetyStock: 30, leadTime: '3-5 日', costPrice: 'HK$28', salePrice: 'HK$48', status: '上架', qty: '副', desc: '透明防霧鏡片，適合一般防護。', detailedDesc: '鏡面清晰，邊框貼合度高，適合防飛濺、粉塵與短時佩戴。', meta: '眼面防護', images: ['https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'EP-FS-002', internalSku: 'INT-EP-1002', supplierSku: 'SUP-EP-B200', title: '全罩面屏', brand: 'Honeywell', supplier: '華威工業用品', trade: '油漆 / 清潔 / 電工', scenario: '室內 / 高噪音 / 粉塵環境', season: '全季', size: '通用', color: '透明', material: 'PC', certification: 'ANSI / CE', tags: ['防飛濺', '可重複使用'], moq: 10, safetyStock: 12, leadTime: '5-7 日', costPrice: 'HK$35', salePrice: 'HK$58', status: '上架', qty: '件', desc: '防飛濺透明面罩，適合前額及臉部保護。', detailedDesc: '面屏可覆蓋臉部前方範圍，方便與口罩或眼鏡同時使用。', meta: '眼面防護', images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'EP-WD-003', internalSku: 'INT-EP-1003', supplierSku: 'SUP-EP-C300', title: '焊接護目面罩', brand: 'Ansell', supplier: '新城安全器材', trade: '焊接', scenario: '戶外 / 高溫 / 焊接火花', season: '全季', size: '標準', color: '黑', material: 'ABS / PC', certification: 'EN 175', tags: ['耐高溫', '耐衝擊'], moq: 8, safetyStock: 10, leadTime: '4-6 日', costPrice: 'HK$68', salePrice: 'HK$98', status: '上架', qty: '個', desc: '深色防強光設計，適合焊接工作。', detailedDesc: '內置翻面式結構，針對焊接火花與強光環境，能提供較高臉部遮蔽。', meta: '眼面防護', images: ['https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=80'] }
    ],
    symbol: [
      { sku: 'RP-MS-001', internalSku: 'INT-RP-2001', supplierSku: 'SUP-RP-A001', title: '一次性防塵口罩', brand: '3M', supplier: '港安供應有限公司', trade: '泥水 / 打磨 / 油漆', scenario: '粉塵環境 / 室內', season: '夏天透氣型', size: 'N95', color: '白', material: '不織布', certification: 'N95 / CE', tags: ['防塵', '透氣', '一次性'], moq: 50, safetyStock: 100, leadTime: '2-4 日', costPrice: 'HK$6', salePrice: 'HK$10', status: '上架', qty: '盒', desc: 'P2 級別，20 個裝。', detailedDesc: '適合短期粉塵防護，輕便好戴，適合一般工地及室內打磨。', meta: '呼吸防護', images: ['https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1583912086296-be5e8e6b2875?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'RP-RS-002', internalSku: 'INT-RP-2002', supplierSku: 'SUP-RP-B002', title: '半面式呼吸器', brand: 'Honeywell', supplier: '華威工業用品', trade: '油漆 / 化工 / 焊接', scenario: '高粉塵 / 高氣味環境', season: '全季', size: 'M/L', color: '灰', material: '乳膠 / PC', certification: 'CE / EN 140', tags: ['可更換濾芯', '可重複使用'], moq: 6, safetyStock: 10, leadTime: '5-7 日', costPrice: 'HK$120', salePrice: 'HK$168', status: '上架', qty: '個', desc: '可更換濾芯設計。', detailedDesc: '半面式罩體適合長時間佩戴，可搭配不同濾棉或濾盒使用。', meta: '呼吸防護', images: ['https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1583912086296-be5e8e6b2875?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'RP-FL-003', internalSku: 'INT-RP-2003', supplierSku: 'SUP-RP-C003', title: '濾盒組件', brand: 'Ansell', supplier: '新城安全器材', trade: '油漆 / 化學 / 打磨', scenario: '粉塵 / 有機氣體', season: '全季', size: '通用', color: '黑', material: 'ABS', certification: 'CE', tags: ['濾芯', '替代品', '相容配件'], moq: 12, safetyStock: 18, leadTime: '4-6 日', costPrice: 'HK$36', salePrice: 'HK$52', status: '上架', qty: '對', desc: '適用粉塵與有機氣體。', detailedDesc: '適用相容半面式呼吸器，可作替換或補充配件使用。', meta: '呼吸防護', images: ['https://images.unsplash.com/photo-1583912086296-be5e8e6b2875?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80'] }
    ],
    urgent: [
      { sku: 'HR-EP-001', internalSku: 'INT-HR-3001', supplierSku: 'SUP-HR-A001', title: '矽膠耳塞', brand: '3M', supplier: '港安供應有限公司', trade: '電工 / 鋼筋 / 工地通用', scenario: '高噪音 / 戶外', season: '全季', size: '通用', color: '橙', material: '矽膠', certification: 'CE / ANSI', tags: ['防噪音', '可重複使用'], moq: 100, safetyStock: 200, leadTime: '2-4 日', costPrice: 'HK$1.8', salePrice: 'HK$4.5', status: '上架', qty: '對', desc: '柔軟貼耳，高降噪。', detailedDesc: '可重複使用，適合長時間高噪音環境，配戴舒適。', meta: '聽力防護', images: ['https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'HR-MF-002', internalSku: 'INT-HR-3002', supplierSku: 'SUP-HR-B002', title: '降噪耳罩', brand: 'Honeywell', supplier: '華威工業用品', trade: '打樁 / 鋼筋 / 機電', scenario: '高噪音 / 室外', season: '全季', size: '標準', color: '黑', material: 'ABS / 泡棉', certification: 'ANSI S3.19', tags: ['降噪', '耐用'], moq: 10, safetyStock: 15, leadTime: '5-7 日', costPrice: 'HK$78', salePrice: 'HK$108', status: '上架', qty: '副', desc: '適合高噪音環境。', detailedDesc: '耳罩配合柔軟耳墊，適合機械噪音較高的工地。', meta: '聽力防護', images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'HR-HM-003', internalSku: 'INT-HR-3003', supplierSku: 'SUP-HR-C003', title: '安全帽掛耳罩', brand: 'Ansell', supplier: '新城安全器材', trade: '鋼筋 / 機電 / 打樁', scenario: '高噪音 / 高空', season: '全季', size: '通用', color: '黑', material: 'ABS', certification: 'CE', tags: ['相容配件', '可拆卸'], moq: 8, safetyStock: 12, leadTime: '4-6 日', costPrice: 'HK$62', salePrice: 'HK$88', status: '上架', qty: '副', desc: '可直接安裝於頭盔。', detailedDesc: '可與安全帽相容使用，安裝方便，適合需要快速穿戴的工序。', meta: '聽力防護', images: ['https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&w=1200&q=80'] }
    ],
    fire: [
      { sku: 'GL-CU-001', internalSku: 'INT-GL-4001', supplierSku: 'SUP-GL-A001', title: '耐切割手套', brand: '3M', supplier: '港安供應有限公司', trade: '鋼筋 / 玻璃 / 搬運', scenario: '室內 / 戶外 / 粉塵', season: '全季', size: 'L', color: '灰黑', material: '尼龍 / 丁腈', certification: 'CE / ANSI', tags: ['防滑', '耐切割', '透氣'], moq: 20, safetyStock: 40, leadTime: '3-5 日', costPrice: 'HK$18', salePrice: 'HK$32', status: '上架', qty: '雙', desc: 'Level 5, Size L。', detailedDesc: '適合搬運、切割及一般工地操作，掌心加強，抓握穩定。', meta: '手部防護', images: ['https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1604147495798-57beb5d6af73?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'GL-RB-002', internalSku: 'INT-GL-4002', supplierSku: 'SUP-GL-B002', title: '防滑橡膠手套', brand: 'Honeywell', supplier: '華威工業用品', trade: '泥水 / 清潔 / 搬運', scenario: '潮濕 / 戶外', season: '夏天透氣型', size: 'M/L', color: '黃', material: '乳膠', certification: 'ISO', tags: ['防滑', '防水', '可重複使用'], moq: 30, safetyStock: 60, leadTime: '4-6 日', costPrice: 'HK$9', salePrice: 'HK$18', status: '上架', qty: '雙', desc: '加厚掌面，防滑抓握。', detailedDesc: '適合潮濕及清潔工序，手掌與指尖防滑設計明顯。', meta: '手部防護', images: ['https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1604147495798-57beb5d6af73?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'GL-HV-003', internalSku: 'INT-GL-4003', supplierSku: 'SUP-GL-C003', title: '耐熱工作手套', brand: 'Ansell', supplier: '新城安全器材', trade: '焊接 / 熱工 / 油漆', scenario: '高溫 / 焊接', season: '全季', size: 'L', color: '棕', material: '牛皮', certification: 'CE / EN 388', tags: ['耐熱', '耐磨', '防燙'], moq: 12, safetyStock: 20, leadTime: '5-7 日', costPrice: 'HK$26', salePrice: 'HK$45', status: '上架', qty: '雙', desc: '適合高溫焊接工序。', detailedDesc: '手背加厚，適合高熱環境與焊接火花接觸較多的工作。', meta: '手部防護', images: ['https://images.unsplash.com/photo-1604147495798-57beb5d6af73?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=1200&q=80'] }
    ],
    high: [
      { sku: 'FT-BT-001', internalSku: 'INT-FT-5001', supplierSku: 'SUP-FT-A001', title: '鋼頭安全鞋', brand: '3M', supplier: '港安供應有限公司', trade: '鋼筋 / 電工 / 泥水', scenario: '戶外 / 高空 / 粉塵', season: '全季', size: '40-44', color: '黑', material: '皮革 / 橡膠', certification: 'S3 / CE', tags: ['防滑', '耐衝擊', '防穿刺'], moq: 6, safetyStock: 12, leadTime: '5-7 日', costPrice: 'HK$180', salePrice: 'HK$248', status: '上架', qty: '對', desc: '防滑鞋底，黑色。', detailedDesc: '鞋頭鋼包頭設計，鞋底防滑耐磨，適合工地日常穿著。', meta: '足部防護', images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'FT-CV-002', internalSku: 'INT-FT-5002', supplierSku: 'SUP-FT-B002', title: '防滑鞋套', brand: 'Honeywell', supplier: '華威工業用品', trade: '清潔 / 泥水', scenario: '雨天 / 戶外', season: '雨季', size: '通用', color: '黑', material: '橡膠', certification: 'ISO', tags: ['防滑', '臨時使用'], moq: 20, safetyStock: 30, leadTime: '3-5 日', costPrice: 'HK$22', salePrice: 'HK$38', status: '上架', qty: '對', desc: '雨天地盤臨時使用。', detailedDesc: '可套在既有鞋款外層，減少濕滑地面打滑機會。', meta: '足部防護', images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'FT-WB-003', internalSku: 'INT-FT-5003', supplierSku: 'SUP-FT-C003', title: '防水工作靴', brand: 'Ansell', supplier: '新城安全器材', trade: '泥水 / 戶外 / 清潔', scenario: '雨天 / 泥濘 / 戶外', season: '冬天保暖型', size: '41-45', color: '深棕', material: '牛皮 / 橡膠', certification: 'CE', tags: ['防水', '保暖', '耐磨'], moq: 6, safetyStock: 10, leadTime: '5-7 日', costPrice: 'HK$210', salePrice: 'HK$298', status: '上架', qty: '對', desc: '耐泥水與濕滑地面。', detailedDesc: '加厚鞋底及鞋筒結構，適合雨季及長時間戶外工作。', meta: '足部防護', images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80'] }
    ],
    green: [
      { sku: 'BD-VS-001', internalSku: 'INT-BD-6001', supplierSku: 'SUP-BD-A001', title: '反光背心', brand: '3M', supplier: '港安供應有限公司', trade: '鋼筋 / 夜間施工 / 倉務', scenario: '戶外 / 低光 / 夜間', season: '全季 / 夏天透氣型', size: 'Free Size', color: '黃', material: '網布', certification: 'CE', tags: ['高可視', '透氣'], moq: 20, safetyStock: 40, leadTime: '2-4 日', costPrice: 'HK$18', salePrice: 'HK$35', status: '上架', qty: '件', desc: '高可視度黃色款。', detailedDesc: '適合夜間及低光環境，透氣網布設計，穿著舒適。', meta: '身體防護', images: ['https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'BD-RN-002', internalSku: 'INT-BD-6002', supplierSku: 'SUP-BD-B002', title: '防水雨衣套裝', brand: 'Honeywell', supplier: '華威工業用品', trade: '戶外 / 清潔 / 泥水', scenario: '雨天 / 戶外', season: '雨季 / 冬天保暖型', size: 'L/XL', color: '藍', material: 'PVC', certification: 'ISO', tags: ['防水', '防風'], moq: 10, safetyStock: 15, leadTime: '4-6 日', costPrice: 'HK$55', salePrice: 'HK$88', status: '上架', qty: '套', desc: '輕量防風防水。', detailedDesc: '外層防水材質，適合雨天施工及戶外巡查。', meta: '身體防護', images: ['https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&w=1200&q=80'] },
      { sku: 'BD-CT-003', internalSku: 'INT-BD-6003', supplierSku: 'SUP-BD-C003', title: '防護連身衣', brand: 'Ansell', supplier: '新城安全器材', trade: '油漆 / 打磨 / 清潔', scenario: '粉塵 / 污染環境', season: '全季', size: 'M/L', color: '白', material: '不織布', certification: 'CE', tags: ['防塵', '一次性'], moq: 50, safetyStock: 80, leadTime: '3-5 日', costPrice: 'HK$12', salePrice: 'HK$22', status: '上架', qty: '件', desc: '防塵抗污一次性設計。', detailedDesc: '適合噴塗、打磨和清潔工序，能減少衣物污染。', meta: '身體防護', images: ['https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=1200&q=80'] }
    ]
  };
  
      const materialItems = [
        { sku: 'MT-CM-001', internalSku: 'INT-MT-8001', supplierSku: 'SUP-MT-A001', title: '水泥（50kg）', brand: '本地牌', supplier: '建材供應有限公司', trade: '泥水 / 結構', scenario: '戶外 / 工地', season: '全季', size: '50kg', color: '灰', material: '水泥', certification: 'GB', tags: ['結構', '基礎材料'], moq: 20, safetyStock: 50, leadTime: '2-4 日', costPrice: 'HK$38', salePrice: 'HK$52', status: '上架', qty: '包', desc: '一般建築用途。', detailedDesc: '適合一般施工、批盪及基礎工程使用。', meta: '材料', images: ['https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80'] },
        { sku: 'MT-SD-002', internalSku: 'INT-MT-8002', supplierSku: 'SUP-MT-B002', title: '建築砂', brand: '本地牌', supplier: '建材供應有限公司', trade: '泥水', scenario: '戶外 / 工地', season: '全季', size: '細砂', color: '黃灰', material: '砂', certification: 'GB', tags: ['填充', '批盪'], moq: 30, safetyStock: 60, leadTime: '2-4 日', costPrice: 'HK$32', salePrice: 'HK$45', status: '上架', qty: '袋', desc: '篩選細砂。', detailedDesc: '用於砂漿、批盪及一般建築填充用途。', meta: '材料', images: ['https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=1200&q=80'] },
        { sku: 'MT-ST-003', internalSku: 'INT-MT-8003', supplierSku: 'SUP-MT-C003', title: '鋼筋束', brand: '本地牌', supplier: '建材供應有限公司', trade: '鋼筋 / 結構', scenario: '戶外 / 工地', season: '全季', size: '12mm', color: '金屬色', material: '鋼', certification: 'ISO', tags: ['承重', '結構'], moq: 10, safetyStock: 20, leadTime: '3-5 日', costPrice: 'HK$290', salePrice: 'HK$360', status: '上架', qty: '束', desc: '高強度結構鋼筋。', detailedDesc: '適合結構工程使用，按規格批次供應。', meta: '材料', images: ['https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80'] }
      ];

      const toolItems = [
        { sku: 'TL-HM-001', internalSku: 'INT-TL-9001', supplierSku: 'SUP-TL-A001', title: '鋼柄鐵鎚', brand: '本地牌', supplier: '工具供應有限公司', trade: '泥水 / 維修', scenario: '室內 / 戶外', season: '全季', size: '16oz', color: '銀黑', material: '鋼 / 木柄', certification: '無', tags: ['耐用', '敲擊'], moq: 10, safetyStock: 15, leadTime: '2-4 日', costPrice: 'HK$28', salePrice: 'HK$46', status: '上架', qty: '把', desc: '防滑手柄。', detailedDesc: '適合日常敲擊及維修工作，手柄握感穩定。', meta: '工具', images: ['https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80'] },
        { sku: 'TL-DR-002', internalSku: 'INT-TL-9002', supplierSku: 'SUP-TL-B002', title: '充電電鑽', brand: 'Honeywell', supplier: '工具供應有限公司', trade: '電工 / 木工 / 維修', scenario: '室內 / 戶外', season: '全季', size: '雙電池', color: '黑黃', material: 'ABS / 金屬', certification: 'CE', tags: ['充電', '可攜'], moq: 4, safetyStock: 8, leadTime: '4-6 日', costPrice: 'HK$420', salePrice: 'HK$590', status: '上架', qty: '部', desc: '雙電池套裝。', detailedDesc: '適合一般安裝、維修及木工鑽孔操作。', meta: '工具', images: ['https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80'] },
        { sku: 'TL-WR-003', internalSku: 'INT-TL-9003', supplierSku: 'SUP-TL-C003', title: '活動扳手', brand: 'Ansell', supplier: '工具供應有限公司', trade: '電工 / 維修', scenario: '室內 / 戶外', season: '全季', size: '24mm', color: '銀', material: '碳鋼', certification: '無', tags: ['可調節', '維修'], moq: 10, safetyStock: 12, leadTime: '2-4 日', costPrice: 'HK$32', salePrice: 'HK$52', status: '上架', qty: '把', desc: '工地維修常用。', detailedDesc: '可調式開口，適合多種螺母尺寸。', meta: '工具', images: ['https://images.unsplash.com/photo-1581147036324-c1c79d7c35c8?auto=format&fit=crop&w=1200&q=80'] }
      ];

      const equipmentItems = [
        { sku: 'EQ-LD-001', internalSku: 'INT-EQ-10001', supplierSku: 'SUP-EQ-A001', title: '鋁合金梯', brand: '本地牌', supplier: '設備供應有限公司', trade: '高空 / 維修', scenario: '高空 / 室內外', season: '全季', size: '2m', color: '銀', material: '鋁合金', certification: 'CE', tags: ['可折疊', '輕便'], moq: 2, safetyStock: 4, leadTime: '5-7 日', costPrice: 'HK$380', salePrice: 'HK$520', status: '上架', qty: '把', desc: '折疊式登高設備。', detailedDesc: '適合日常檢修與室內外高位作業。', meta: '設備', images: ['https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80'] },
        { sku: 'EQ-LT-002', internalSku: 'INT-EQ-10002', supplierSku: 'SUP-EQ-B002', title: '施工照明燈', brand: 'Honeywell', supplier: '設備供應有限公司', trade: '夜間施工 / 電工', scenario: '戶外 / 低光', season: '全季', size: '100W', color: '黑黃', material: '金屬 / PC', certification: 'CE', tags: ['高亮度', '戶外'], moq: 4, safetyStock: 6, leadTime: '4-6 日', costPrice: 'HK$260', salePrice: 'HK$360', status: '上架', qty: '部', desc: '高亮度戶外型。', detailedDesc: '適合夜間施工或低光環境補光使用。', meta: '設備', images: ['https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80'] },
        { sku: 'EQ-FN-003', internalSku: 'INT-EQ-10003', supplierSku: 'SUP-EQ-C003', title: '工業風扇', brand: 'Ansell', supplier: '設備供應有限公司', trade: '泥水 / 室內裝修', scenario: '室內 / 高溫', season: '夏天透氣型', size: '18吋', color: '黑', material: '金屬 / ABS', certification: 'ISO', tags: ['通風', '降溫'], moq: 2, safetyStock: 4, leadTime: '4-6 日', costPrice: 'HK$320', salePrice: 'HK$450', status: '上架', qty: '部', desc: '大型通風散熱。', detailedDesc: '適合夏季工地及密閉空間通風降溫。', meta: '設備', images: ['https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80'] }
      ];

      const allSafetyProducts = categories.flatMap(category => productData[category.id]);

  let activeDepartment = 'safety';
  let activeCategory = 'PPE';
  let searchTerm = '';

  const departmentMenu = document.getElementById('departmentMenu');
  const groupMenu = document.getElementById('groupMenu');
  const productsWrap = document.getElementById('products');
  const searchInput = document.getElementById('searchInput');

  function flatProducts() {
    return Object.values(productData).flat();
  }

  function getItems() {
    if (activeDepartment === 'all') return flatProducts();
    if (activeDepartment === 'material') return productData.PPE || [];
    if (activeDepartment === 'tool') return productData.fire || [];
    if (activeDepartment === 'equipment') return productData.high || [];
    if (activeDepartment === 'safety') return productData[activeCategory] || [];
    return flatProducts();
    function productDetails(product) {
        return `<div class="product-details">
          <div class="row"><span class="label">品牌：</span><span>${product.brand || '-'}</span></div>
          <div class="row"><span class="label">工種：</span><span>${product.trade || '-'}</span></div>
          <div class="row"><span class="label">場景：</span><span>${product.scenario || '-'}</span></div>
          <div class="row"><span class="label">季節：</span><span>${product.season || '-'}</span></div>
          <div class="row"><span class="label">規格：</span><span>${product.size || '-'}</span></div>
          <div class="row"><span class="label">顏色：</span><span>${product.color || '-'}</span></div>
          <div class="row"><span class="label">材質：</span><span>${product.material || '-'}</span></div>
          <div class="row"><span class="label">認證：</span><span>${product.certification || '-'}</span></div>
          <div class="row"><span class="label">標籤：</span><span>${(product.tags || []).join('、') || '-'}</span></div>
          <div class="row"><span class="label">內部SKU：</span><span>${product.internalSku || '-'}</span></div>
          <div class="row"><span class="label">供應商編號：</span><span>${product.supplierSku || '-'}</span></div>
          <div class="row"><span class="label">供應商：</span><span>${product.supplier || '-'}</span></div>
          <div class="row"><span class="label">成本 / 售價：</span><span>${product.costPrice || '-'} / ${product.salePrice || '-'}</span></div>
          <div class="row"><span class="label">MOQ：</span><span>${product.moq || '-'}</span></div>
          <div class="row"><span class="label">安全庫存：</span><span>${product.safetyStock || '-'}</span></div>
          <div class="row"><span class="label">交期：</span><span>${product.leadTime || '-'}</span></div>
          <div class="row"><span class="label">狀態：</span><span>${product.status || '-'}</span></div>
          <div class="row"><span class="label">描述：</span><span>${product.desc || '-'}</span></div>
          <div class="row"><span class="label">詳細：</span><span>${product.detailedDesc || '-'}</span></div>
          <div class="row"><span class="label">替代 / 配件：</span><span>${product.compatible || '-'}</span></div>
        </div>`;
      }

      function productCard(product) {
        return `<article class="product" data-sku="${product.sku}" data-title="${product.title}" data-desc="${product.desc}" data-meta="${product.meta}">
          <div class="product-image">
            <span class="sku">${product.sku}</span>
            <span class="stock">有貨</span>
            <img alt="${product.title}" src="${product.images && product.images[0] ? product.images[0] : product.image}" width="1200" height="1200" loading="lazy">
            <div class="action-row">
              <div class="stepper"><span class="qty-minus">−</span><span class="qty-value">1</span><span class="qty-plus">＋</span></div>
              <div class="add-btn">加入購物車</div>
            </div>
          </div>
          <div class="title-line">
            <h4>${product.title}</h4>
            <div class="qty">數量：${product.qty}</div>
          </div>
          <div class="desc">${product.desc}</div>
          <div class="meta">${product.meta}</div>
          <button type="button" class="toggle-info-btn">顯示更多資料</button>
          ${productDetails(product)}
        </article>`;
      }
  }

  function renderDepartments() {
    departmentMenu.innerHTML = departments.map(item => `
      <a href="#" class="menu-item ${item.dark ? 'dark-folder' : ''} ${item.id === activeDepartment ? 'active' : ''}" data-department="${item.id}">
        <span>${item.name}</span><span class="count">${item.count}</span>
      </a>`
    ).join('');

    departmentMenu.querySelectorAll('[data-department]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        activeDepartment = el.dataset.department;
        if (activeDepartment === 'safety') activeCategory = 'PPE';
        renderAll();
      });
    });
  }

  function renderGroups() {
    const visible = activeDepartment === 'safety' ? categories : [];
    groupMenu.innerHTML = visible.map(item => `
      <a href="#" class="sub-item ${item.id === activeCategory ? 'active' : ''}" data-category="${item.id}">
        <span>${item.name}</span><span class="count">${item.count}</span>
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
    const hay = [product.sku, product.title, product.desc, product.meta, product.brand, product.trade, product.scenario, product.season, product.size, product.color, product.material, product.certification, ...(product.tags || []), product.internalSku, product.supplierSku, product.supplier, product.status, product.detailedDesc].join(' ').toLowerCase();
    return hay.includes(term.toLowerCase());
  }

  function detailRows(product) {
    return `
      <div class="detail-list">
        <div><strong>品牌：</strong>${product.brand || '-'}</div>
        <div><strong>工程：</strong>${product.trade || '-'}</div>
        <div><strong>場景：</strong>${product.scenario || '-'}</div>
        <div><strong>季節：</strong>${product.season || '-'}</div>
        <div><strong>規格：</strong>${product.size || '-'}</div>
        <div><strong>顏色：</strong>${product.color || '-'}</div>
        <div><strong>材質：</strong>${product.material || '-'}</div>
        <div><strong>認證：</strong>${product.certification || '-'}</div>
        <div><strong>標籤：</strong>${(product.tags || []).join('、') || '-'}</div>
        <div><strong>內部SKU：</strong>${product.internalSku || '-'}</div>
        <div><strong>供應商編號：</strong>${product.supplierSku || '-'}</div>
        <div><strong>供應商：</strong>${product.supplier || '-'}</div>
        <div><strong>成本 / 售價：</strong>${product.costPrice || '-'} / ${product.salePrice || '-'}</div>
        <div><strong>MOQ：</strong>${product.moq ?? '-'}</div>
        <div><strong>安全庫存：</strong>${product.safetyStock ?? '-'}</div>
        <div><strong>交期：</strong>${product.leadTime || '-'}</div>
        <div><strong>狀態：</strong>${product.status || '-'}</div>
        <div><strong>描述：</strong>${product.desc || '-'}</div>
        <div><strong>詳細：</strong>${product.detailedDesc || '-'}</div>
        <div><strong>替代 / 配件：</strong>-</div>
      </div>
    `;
  }

  function productCard(product) {
    return `
      <article class="product" data-sku="${product.sku}">
        <div class="product-image">
          <span class="sku">${product.sku}</span>
          <span class="stock">有貨</span>
          <img alt="${product.title}" src="${product.images[0]}" loading="lazy">
          <div class="action-row">
            <div class="stepper">
              <span class="qty-minus">−</span>
              <span class="qty-value">1</span>
              <span class="qty-plus">＋</span>
            </div>
            <div class="add-btn">加入購物車</div>
          </div>
        </div>

        <div class="title-line">
          <h4>${product.title}</h4>
          <div class="qty">數量：${product.qty}</div>
        </div>

        <div class="desc">${product.desc}</div>
        <div class="meta">${product.meta}</div>

        <button type="button" class="toggle-info-btn">顯示更多資料</button>

        <div class="product-details" style="display:none;">
          ${detailRows(product)}
        </div>
      </article>
    `;
  }

    function renderProducts() {
    const items = getItems().filter(p => matches(p, searchTerm));
    if (!items.length) {
        productsWrap.innerHTML = `<div class="no-results">找不到符合「${searchTerm}」的貨品。</div>`;
        return;
    }

    productsWrap.innerHTML = items.map(productCard).join('');

    productsWrap.querySelectorAll('.product').forEach(card => {
    const valueEl = card.querySelector('.qty-value');
    const minus = card.querySelector('.qty-minus');
    const plus = card.querySelector('.qty-plus');
    const toggleBtn = card.querySelector('.toggle-info-btn');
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
      toggleBtn.textContent = isOpen ? '顯示更多資料' : '收起資料';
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
  .product {
    position: relative;
    overflow: visible;
  }

  .toggle-info-btn {
    width: 100%;
    margin-top: 8px;
    height: 34px;
    border: 0;
    border-radius: 12px;
    background: #eef2f4;
    color: #111;
    font-weight: 800;
    font-size: 12px;
    cursor: pointer;
  }

  .product-details {
    position: absolute;
    left: 0;
    right: 0;
    top: calc(100% + 8px);
    z-index: 30;
    background: #fff;
    border-radius: 16px;
    padding: 12px 14px;
    box-shadow: 0 8px 20px rgba(0,0,0,.10);
    border: 1px solid rgba(0,0,0,.08);
    font-size: 14px;
    line-height: 1.55;
  }

  .detail-list div {
    margin-bottom: 4px;
  }

  .detail-list strong {
    font-weight: 900;
  }
`;
document.head.appendChild(style);
  renderAll();
});