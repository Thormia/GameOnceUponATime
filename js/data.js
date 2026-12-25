// ===== DỮ LIỆU GAME: Ngày Xửa Ngày Xưa =====
const DAYS_TOTAL = 40;
// Bốn mùa, mỗi mùa 10 ngày
const SEASONS = [
  { id: 'spring', name: 'Xuân', from: 1, to: 10 },
  { id: 'summer', name: 'Hạ', from: 11, to: 20 },
  { id: 'autumn', name: 'Thu', from: 21, to: 30 },
  { id: 'winter', name: 'Đông', from: 31, to: 40 },
];
function seasonOfDay(d) { return SEASONS.find(x => d >= x.from && d <= x.to) || SEASONS[3]; }
const WEEKDAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
const FESTIVALS = { 7: 'Lễ hội hoa xuân', 17: 'Đêm hội đèn lồng', 27: 'Lễ hội mùa gặt', 37: 'Lễ hội tuyết' };
function festivalOf(d) { return FESTIVALS[d] || null; }
const MERCHANT_DAYS = [7, 14, 21, 28, 35];
const METEOR_DAYS = [15, 34];

const STAT_NAMES = { duyen: 'Duyên', tri: 'Trí', suc: 'Sức' };

const ITEMS = {
  hoa_hong: { name: 'Hoa hồng đỏ', price: 20, desc: 'Một bông hồng đỏ thắm.' },
  ruy_bang: { name: 'Ruy băng lụa', price: 25, desc: 'Dải lụa mềm để buộc tóc.' },
  sach_tho: { name: 'Tập thơ', price: 30, desc: 'Thơ tình của một thi sĩ lang thang.' },
  keo: { name: 'Kẹo mạch nha', price: 8, desc: 'Ngọt lịm, trẻ con nào cũng mê.' },
  guong: { name: 'Gương bạc nhỏ', price: 40, desc: 'Một chiếc gương cầm tay chạm hoa.' },
  thit_kho: { name: 'Thịt khô', price: 15, desc: 'Thịt nai phơi khô, dai và thơm.' },
  tra: { name: 'Trà hoa cúc', price: 12, desc: 'Một gói trà thơm dịu.' },
  but_long: { name: 'Bút lông ngỗng', price: 18, desc: 'Để viết thư hay viết truyện.' },
  dao_nho: { name: 'Dao găm nhỏ', price: 45, desc: 'Lưỡi sáng loáng, chuôi khảm ốc.' },
  banh_tao: { name: 'Bánh táo', price: 10, desc: 'Bánh táo nóng hổi của tiệm Bánh Mật.' },
  banh_kem: { name: 'Bánh kem dâu', price: 25, desc: 'Bánh kem phủ dâu rừng.' },
  day_bac: { name: 'Dây bạc', price: 35, desc: 'Sợi bạc mảnh, phù thủy dùng làm bùa.' },
  nen_thom: { name: 'Nến thơm', price: 20, desc: 'Mùi oải hương và gỗ trầm.' },
  thuoc_luc: { name: 'Thuốc tăng lực', price: 25, desc: 'Uống vào hồi 50 thể lực.', use: true },
  hoa_dai: { name: 'Hoa dại', price: 0, sell: 3, desc: 'Một nắm hoa ven đồi.' },
  nam: { name: 'Nấm rừng', price: 0, sell: 6, desc: 'Nấm thơm (hy vọng là không độc).' },
  mat_ong: { name: 'Mật ong rừng', price: 0, sell: 12, desc: 'Mật vàng óng lấy từ hốc cây.' },
  ca: { name: 'Cá hồ', price: 0, sell: 10, desc: 'Một con cá rô béo.' },
  ngoc_trai: { name: 'Ngọc trai', price: 0, sell: 40, desc: 'Viên ngọc trắng ánh hồng.' },
  long_vu: { name: 'Lông chim trĩ', price: 0, sell: 8, desc: 'Lông vũ sặc sỡ.' },
  hoa_hong_xanh: { name: 'Hoa hồng xanh', price: 150, desc: 'Loài hoa chỉ lái buôn phương xa mới có.' },
  hop_nhac: { name: 'Hộp nhạc', price: 120, desc: 'Mở nắp ra là nghe một khúc valse.' },
  // Đồ cũ ReMarket: rẻ hơn, mỗi cô gái phản ứng khác nhau với đồ đã qua tay người khác
  hop_nhac_cu: { name: 'Hộp nhạc cũ', price: 48, used: 'hop_nhac', desc: 'Đồ cũ ReMarket. Vẫn chơi valse, chỉ lệch đúng một nốt.' },
  guong_cu: { name: 'Gương bạc cũ', price: 16, used: 'guong', desc: 'Đồ cũ ReMarket. Mặt gương hơi mờ, như đang nhớ một khuôn mặt khác.' },
  sach_tho_cu: { name: 'Tập thơ cũ', price: 11, used: 'sach_tho', desc: 'Đồ cũ ReMarket. Ai đó đã gạch chân những câu buồn nhất.' },
  ruy_bang_cu: { name: 'Ruy băng lụa cũ', price: 9, used: 'ruy_bang', desc: 'Đồ cũ ReMarket. Còn thơm mùi tóc của chủ trước.' },
  dao_nho_cu: { name: 'Dao găm cũ', price: 18, used: 'dao_nho', desc: 'Đồ cũ ReMarket. Đã mài lại, lưỡi vẫn sắc.' },
  but_long_cu: { name: 'Bút lông ngỗng cũ', price: 6, used: 'but_long', desc: 'Đồ cũ ReMarket. Ngòi đã quen một nét chữ nghiêng.' },
  nen_thom_cu: { name: 'Nến thơm dùng dở', price: 7, used: 'nen_thom', desc: 'Đồ cũ ReMarket. Cháy được một nửa, vẫn còn thơm.' },
  hoa_hong_kho: { name: 'Hoa hồng ép khô', price: 7, used: 'hoa_hong', desc: 'Đồ cũ ReMarket. Ép trong một cuốn sách ai đó đã bán đi.' },
  thit_kho_cu: { name: 'Thịt khô để lâu', price: 6, used: 'thit_kho', desc: 'Đồ cũ ReMarket. Hơi dai hơn bình thường. Nhiều.' },
  // Kỳ vật thời không (chỉ để sưu tầm, không tặng được, không ảnh hưởng cốt truyện)
  tai_nghe: { name: 'Tai nghe không dây', price: 30, curio: true, desc: 'Kỳ vật thời không. Đeo vào chẳng nghe thấy gì. Phù thủy X bảo ở đây "không có sóng".' },
  giao_trinh: { name: 'Giáo trình Giải tích 1', price: 25, curio: true, desc: 'Kỳ vật thời không. Đầy ghi chú bút chì. Tên chủ cũ bị tẩy mất, chỉ còn chữ "X".' },
  quat_mini: { name: 'Quạt mini', price: 20, curio: true, desc: 'Kỳ vật thời không. Một chiếc chong chóng nhỏ tự quay khi bấm nút. Phép thuật gì vậy?' },
  the_ktx: { name: 'Thẻ ký túc xá', price: 0, curio: true, desc: 'Kỳ vật thời không. Thẻ nhựa ghi "KTX", ảnh trên thẻ giống hệt phù thủy X, chỉ trẻ hơn và không đội mũ.' },
  // Kỷ vật (vật phẩm trái tim) - chỉ trao khi đã là người yêu
  mui_ten_vang: { name: 'Mũi tên lông vũ vàng', heart: 'ha', desc: 'Mũi tên của truyền thuyết thợ săn. Kỷ vật dành cho Khăn Đỏ.' },
  manh_sao: { name: 'Mảnh sao băng', heart: 'ngan', desc: 'Còn ấm và phát sáng. Kỷ vật dành cho Tóc Mây.' },
  nhan_gai: { name: 'Nhẫn gai hồng', heart: 'tuyet', desc: 'Nhẫn bạc quấn cành hồng. Kỷ vật dành cho Táo Ngọt.' },
  sach_phep: { name: 'Sách phép cổ', heart: 'suong', desc: 'Cuốn sách ghi cách giải "tim băng". Kỷ vật dành cho Mũ Nhọn.' },
  vo_oc: { name: 'Vỏ ốc biết hát', heart: 'thuy', desc: 'Áp vào tai nghe được tiếng hồ. Kỷ vật dành cho Vỏ Sò.' },
  banh_tim: { name: 'Bánh tim mật ong', heart: 'cuc', desc: 'Tự tay bạn nướng. Kỷ vật dành cho Bánh Mật.' },
  vuong_mien: { name: 'Vương miện hồng xanh', heart: 'kieu', desc: 'Vương miện kết từ hồng xanh. Kỷ vật dành cho Tóc Xoăn.' },
};

const SHOPS = {
  market: { name: 'Chợ làng', items: ['hoa_hong', 'ruy_bang', 'sach_tho', 'keo', 'guong', 'thit_kho', 'tra', 'but_long', 'dao_nho'] },
  bakery: { name: 'Tiệm bánh Hoa Cúc', items: ['banh_tao', 'banh_kem'] },
  witch: { name: 'Chòi phù thủy', items: ['day_bac', 'nen_thom', 'thuoc_luc', 'tra'] },
  merchant: { name: 'Lái buôn phương xa', items: ['hoa_hong_xanh', 'hop_nhac', 'guong'] },
  remarket: { name: 'ReMarket · Đồ cũ giữa các thời không', items: ['hoa_hong_kho', 'ruy_bang_cu', 'sach_tho_cu', 'but_long_cu', 'nen_thom_cu', 'thit_kho_cu', 'guong_cu', 'dao_nho_cu', 'hop_nhac_cu'] },
  curio: { name: 'Quầy thời không', items: ['tai_nghe', 'giao_trinh', 'quat_mini'] },
};

const RECIPES = [
  { out: 'nhan_gai', need: { hoa_hong: 1, day_bac: 1 }, stat: null, where: 'home', text: 'Quấn dây bạc quanh cành hồng thành chiếc nhẫn.' },
  { out: 'vuong_mien', need: { hoa_hong_xanh: 1, hoa_dai: 3 }, stat: ['duyen', 60], where: 'home', text: 'Kết hồng xanh và hoa dại thành vương miện. (Cần Duyên 60 để đủ khéo tay)' },
];

const DATE_PLACES = {
  doi: { name: 'Đồi hoa', region: 'doi', desc: 'Gió, hoa và bầu trời rộng.' },
  ho: { name: 'Hồ Gương', region: 'ho', desc: 'Chèo thuyền trên mặt hồ phẳng lặng.' },
  rung: { name: 'Rừng Cổ Thụ', region: 'rung', desc: 'Dạo đường mòn dưới tán cây.' },
  lang: { name: 'Quán trọ Ấm Áp', region: 'lang', desc: 'Ăn uống, nghe hát rong.' },
  dong: { name: 'Đồng lúa', region: 'dong', desc: 'Thả diều trên bờ ruộng.' },
  laudai: { name: 'Vườn lâu đài', region: 'laudai', desc: 'Chỉ vào được khi có giấy thông hành.' },
};

// Quan hệ giữa các cô gái: độ thân (0..1) + mô tả
const RELATIONS = [
  ['ha', 'cuc', 0.85, 'Bạn thân từ thuở nhỏ'],
  ['cuc', 'ngan', 0.6, 'Hàng xóm, hay đổi bánh lấy len'],
  ['ngan', 'thuy', 0.75, 'Hai người bạn kiệm lời, hay ngắm sao cùng nhau'],
  ['suong', 'tuyet', 0.5, 'Mũ Nhọn bán thảo dược cho Táo Ngọt, hai người không ưa nhau'],
  ['tuyet', 'kieu', 0.55, 'Chị em họ. Táo Ngọt từng bị đuổi khỏi lâu đài'],
  ['kieu', 'cuc', 0.5, 'Bánh Mật giao bánh vào lâu đài mỗi tuần'],
  ['ha', 'suong', 0.5, 'Khăn Đỏ hái thảo dược thuê cho Mũ Nhọn'],
  ['thuy', 'suong', 0.3, 'Mũ Nhọn từng chữa vết thương cho Vỏ Sò'],
  ['ha', 'tuyet', 0.25, 'Khăn Đỏ hay đi săn ngang vườn táo'],
  ['ngan', 'suong', 0.3, 'Cùng đọc sách ở thư viện'],
  ['kieu', 'ha', 0.2, 'Khăn Đỏ từng làm thợ săn cho lâu đài'],
  ['thuy', 'cuc', 0.35, 'Bánh Mật hay mang bánh vụn cho cá ở hồ'],
];
function relOf(a, b) {
  for (const r of RELATIONS) if ((r[0] === a && r[1] === b) || (r[0] === b && r[1] === a)) return r[2];
  return 0.08;
}

// ===== CÁC CÔ GÁI =====
const GIRLS = {
  ha: {
    name: 'Khăn Đỏ', full: 'Khăn Đỏ', type: 'Tsundere', role: 'Thợ săn ven rừng', talkative: 0.9,
    bio: 'Thợ săn trẻ quàng khăn đỏ. Ghét sói, ghét bị coi thường, ghét... thôi, cô ấy ghét nhiều thứ lắm.',
    art: { hair: '#8a3b22', hair2: '#5e2414', style: 'short', eyes: '#d98a1e', skin: '#f6d7bf', outfit: '#c22a2a', outfit2: '#7a1616', acc: 'hood' },
    places: { rung: 2, dong: 1, lang: 0, doi: -1, ho: 0, laudai: -1 },
    gifts: { love: ['thit_kho', 'dao_nho'], like: ['banh_tao', 'long_vu', 'mat_ong', 'ruy_bang'], dislike: ['guong', 'nen_thom', 'hoa_hong'] },
    need: ['suc', 30],
    talk: [
      { q: 'Hừ, lại là cậu. Đừng có đi theo tớ vào rừng, vướng chân lắm!', a: [['Tớ chỉ muốn chắc là cậu an toàn thôi.', 2], ['Ai thèm theo cậu.', 1], ['Ừ, vậy tớ về.', -1]] },
      { q: 'Cậu nghĩ con gái đi săn là kỳ cục lắm hả?', a: [['Không, tớ thấy cậu ngầu lắm.', 2], ['Hơi lạ, nhưng hợp với cậu.', 1], ['Con gái nên ở nhà làm bánh như Bánh Mật.', -1]] },
      { q: 'Bà tớ từng bị sói lừa. Từ đó tớ thề không để ai bị lừa nữa.', a: [['Bà cậu chắc tự hào về cậu lắm.', 2], ['Sói gì mà biết nói vậy?', 1], ['Chuyện cổ tích thôi mà.', -1]] },
      { q: 'Cái... cái khăn này hả? Tớ tự đan đấy. Xấu lắm phải không?', a: [['Đẹp mà. Màu đỏ rất hợp với cậu.', 2], ['Cũng được, hơi lệch vài mũi.', 1], ['Ừ, xấu thật.', -1]] },
      { q: 'Nếu gặp sói trong rừng, cậu sẽ làm gì?', a: [['Đứng chắn trước cậu.', 2], ['Hét thật to gọi cậu.', 1], ['Leo lên cây trốn.', -1]] },
      { q: 'Tớ... tớ nướng dư ít thịt. Không phải nướng cho cậu đâu! Ăn không?', a: [['Ngon quá! Cảm ơn Khăn Đỏ.', 2], ['Cậu nướng cho tớ thật à?', 1], ['Thôi, tớ không đói.', -1]] },
    ],
    react: {
      good: ['C-cái gì chứ... Nói vậy tớ cũng chẳng vui đâu! (mặt đỏ bừng)', 'Hừm. Cũng... cũng được đấy.'],
      ok: ['Ừ. Sao cũng được.', 'Cậu đúng là kỳ quặc.'],
      bad: ['Đồ ngốc! Đi đi!', 'Tớ hối hận vì đã nói chuyện với cậu.'],
    },
    greet: {
      low: ['Gì? Tớ bận.', 'Lại là cậu à. Nhanh lên.'],
      mid: ['Hừ, cậu đến muộn... à không, ai đợi cậu đâu!', 'Ồ, {P}. Tiện thể thì đứng đó một lát cũng được.'],
      high: ['{P}! ...Ý tớ là, ừ, chào.', 'Cậu tới rồi à. Tớ... có để phần cậu mẩu thịt nướng đấy.'],
      lover: ['Cậu đến trễ ba phút. Tớ đếm đấy! ...Vì tớ nhớ cậu, được chưa!', 'Nắm tay tớ đi. Nhanh lên, trước khi tớ đổi ý.'],
    },
    giftLine: {
      love: 'C-cho tớ thật hả? ...Tớ sẽ giữ nó. Không phải vì cậu tặng đâu!',
      like: 'Hừm, cũng dùng được. Cảm ơn... nhỏ thôi.',
      neutral: 'Ờ. Để đó đi.',
      dislike: 'Cậu nghĩ tớ là loại con gái thích cái này à?!',
    },
    dateStart: 'Tớ đi vì rảnh thôi đấy nhé! ...Đi nhanh lên!',
    dateEnd: { good: 'Hôm nay... cũng vui. Lần sau tớ sẽ rủ cậu. Có lẽ.', ok: 'Ờ, cũng được.', bad: 'Phí cả buổi chiều của tớ.' },
    confess: {
      ok: ['Cậu... cậu nói gì cơ?!', 'Đồ ngốc, tớ đợi câu này lâu lắm rồi đó! ...Đồng ý. Tớ đồng ý!'],
      fail: ['Hả?! Cậu đùa tớ à? Không đời nào!'],
      needText: 'Khăn Đỏ chỉ thích người khỏe mạnh đủ theo cô ấy vào rừng (Sức 30).',
    },
    herConfess: {
      lines: [['ha', 'angry', 'Này {P}! Tớ nghe hết rồi. Cậu với {X}...'], ['ha', 'sad', 'Tớ không có quyền gì để giận cả. Nhưng tớ giận!'], ['ha', 'blush', 'Vì... vì tớ thích cậu đấy, đồ ngốc! Thích từ lâu rồi! Cậu định thế nào đây?!']],
      linesNoX: [['ha', 'blush', 'Này {P}... đừng nhìn tớ. Nghe thôi.'], ['ha', 'blush', 'Tớ thích cậu. Nói xong rồi. Cậu định thế nào đây?!']],
      accept: 'Thật... thật không? Không được rút lại đâu đấy! (Khăn Đỏ quay mặt đi, nhưng tai đỏ như khăn)',
      reject: 'Hừ! Ai thèm chứ! Quên những gì tớ nói đi! (Khăn Đỏ chạy vào rừng)',
    },
    jealous: ['Nghe nói cậu đi với {X}. Vui không? Ờ, tớ chẳng quan tâm đâu. Hừ!', '{X} này {X} nọ... Cậu muốn đi đâu với ai thì kệ cậu!'],
    loverHurt: 'Cậu là người yêu tớ mà lại đi với {X}?! Tớ đã tin cậu...',
    heartLine: 'Mũi tên lông vũ vàng... trong truyện bà kể, chỉ người thợ săn được yêu thương mới tìm thấy nó. Cậu... đúng là đồ ngốc. (Khăn Đỏ ôm chặt bạn)',
    event: {
      name: 'Cuộc săn sói xám', cond: (S) => S.stats.suc >= 50 && S.time >= 13 * 60,
      hint: 'Khi đã là người yêu và Sức đạt 50, gặp Khăn Đỏ trong rừng vào buổi chiều.',
      lines: [
        ['n', '', 'Tiếng hú vang lên giữa rừng. Một con sói xám to lớn chặn đường hai người.'],
        ['ha', 'angry', 'Đứng sau tớ, {P}!'],
        ['p', '', '(Bạn kéo Khăn Đỏ ra sau lưng mình, nhặt một cành cây to.)'],
        ['ha', 'sad', 'Cậu... làm gì vậy? Tớ mới là thợ săn mà!'],
        ['n', '', 'Hai người đứng sát lưng nhau. Con sói gầm gừ một hồi rồi lùi vào bóng tối.'],
        ['ha', 'blush', 'Lần đầu tiên... có người đứng chắn trước tớ.'],
        ['ha', 'happy', 'Từ giờ cậu là đồng đội của tớ. Đồng đội cả đời. Hiểu chưa!'],
      ],
    },
    trueEnding: [
      'Mùa đông năm ấy, con sói xám không còn trở lại khu rừng.',
      'Người ta kể rằng ở bìa rừng có một căn nhà gỗ mới dựng, cửa treo chiếc khăn đỏ. Mỗi sáng, hai bóng người cùng vác cung đi săn, cãi nhau suốt đường đi, rồi về nhà nắm tay nhau.',
      '"Đồ ngốc," Khăn Đỏ nói mỗi tối, "nhớ khóa cửa đấy." Và lần nào cô cũng là người kiểm tra lại cửa, vì không muốn mất bạn thêm lần nào nữa.',
    ],
    budLine: 'Khăn Đỏ vẫn chưa chịu gọi bạn là "người yêu" trước mặt ai cả. Nhưng chiếc khăn đỏ thứ hai cô đan, cô đã quàng lên cổ bạn.',
    soulLine: 'Khăn Đỏ đấm vai bạn: "Cậu là đồng đội tốt nhất tớ từng có." Hai người cùng đi săn suốt những mùa sau, như hai người bạn không cần nói nhiều.',
    echoShadow: 'Ở bìa rừng, Khăn Đỏ đứng nhìn từ xa, kéo khăn đỏ che nửa mặt. "Hừ. Chúc mừng," cô nói khẽ, rồi quay vào rừng một mình.',
    fate: {
      lover: 'Khăn Đỏ vẫn là người yêu của bạn, dù cả hai còn ngượng ngùng chưa dám tính chuyện xa.',
      best: 'Khăn Đỏ trở thành thợ săn giỏi nhất vùng, và bạn là đồng đội duy nhất cô tin tưởng.',
      rejected: 'Khăn Đỏ không bao giờ nhắc lại lời tỏ tình hôm ấy. Cô đan một chiếc khăn mới, màu xám.',
      broken: 'Khăn Đỏ xé chiếc khăn đỏ làm đôi. Cô không chào bạn thêm lần nào nữa.',
      high: 'Khăn Đỏ vẫn hay "tình cờ" đi ngang nhà bạn mỗi sáng.',
      low: 'Khăn Đỏ tiếp tục những chuyến săn một mình trong rừng sâu.',
    },
  },

  ngan: {
    name: 'Tóc Mây', full: 'Tóc Mây', type: 'Ngơ ngác, tự xưng nữ thần (bakadere, kamidere)', role: 'Cô chăn cừu bên cối xay gió', talkative: 0.5,
    bio: 'Cô chăn cừu bên cối xay gió, tóc bạc như mây. Hay quên, hay đi lạc, hay vấp vào chính con cừu của mình, nhưng lúc nào cũng tuyên bố mình là "con gái của mây trời". Không ai tin. Lũ cừu thì tin.',
    art: { hair: '#e9e6f4', hair2: '#b9b2d6', style: 'long', eyes: '#8a63c9', skin: '#f8e3d4', outfit: '#7d8fc9', outfit2: '#4f5f9e', acc: 'star' },
    places: { doi: 2, dong: 1, ho: 1, lang: -1, rung: 0, laudai: 0 },
    gifts: { love: ['sach_tho', 'hop_nhac', 'but_long'], like: ['hoa_dai', 'tra', 'nen_thom', 'keo'], dislike: ['thit_kho', 'ca', 'dao_nho'] },
    need: ['tri', 30],
    talk: [
      { q: '(Tóc Mây đứng giữa đồng, dang rộng hai tay) Ta ra lệnh cho đám mây kia tránh ra! ...Nó không tránh. Chắc nó chưa nghe thấy.', a: [['Để mình hét cùng cậu cho to hơn.', 2], ['Hay là mây đang ngủ?', 1], ['Mây đâu có nghe lệnh ai.', -1]] },
      { q: 'Mình đặt tên cho từng con cừu. Con này là Bánh Bông Lan. Con kia cũng là Bánh Bông Lan. ...Ơ, sao lại có hai con Bánh Bông Lan?', a: [['Vậy con kia là Bánh Bông Lan Hai.', 2], ['Cậu quên mất rồi à?', 1], ['Đặt tên cho cừu làm gì?', -1]] },
      { q: 'Phàm nhân, ngươi được phép quỳ xuống chiêm ngưỡng ta. ...À không, ý mình là cậu ngồi xuống đây đi. Cỏ khô rồi.', a: [['(Ngồi xuống) Tuân lệnh, thưa nữ thần.', 2], ['Cậu lại đọc truyện nhiều quá rồi.', 1], ['Phàm nhân gì chứ, kỳ cục.', -1]] },
      { q: 'Cậu có hay mơ không? Đêm nào mình cũng mơ thấy mình bay trên mây. Mẹ mình đứng trên đó vẫy tay.', a: [['Kể mình nghe giấc mơ đó đi.', 2], ['Thỉnh thoảng thôi.', 1], ['Mơ thì cũng chỉ là mơ.', -1]] },
      { q: 'Mình đang viết một câu chuyện... nhưng không dám viết kết thúc.', a: [['Kết thúc có hậu nhé, mình muốn đọc.', 2], ['Cứ để nhân vật tự chọn.', 1], ['Viết làm gì, ai đọc đâu.', -1]] },
      { q: 'Hôm qua mình đi lạc trên đường từ cối xay gió về nhà. Đường mình đi mỗi ngày đấy. Lũ cừu phải dắt mình về.', a: [['Lần sau để mình dắt cậu về.', 2], ['Cừu khôn thật.', 1], ['Sao mà lạc được chứ?', -1]] },
    ],
    react: {
      good: ['Ta... à, mình cho phép cậu đứng cạnh mình thêm một lúc nữa. Đó là ân huệ đấy.', '(Tóc Mây cười. Một cơn gió nhẹ thổi tung mái tóc bạc, dù cây cối xung quanh vẫn đứng im)'],
      ok: ['Ừm... ơ, nãy cậu nói gì nhỉ? Mình quên mất rồi.', '(Tóc Mây gật đầu, mắt vẫn nhìn trời)'],
      bad: ['Phàm nhân không hiểu được đâu. (Tóc Mây quay ngoắt đi, rồi vấp phải một con cừu)', '...Mây đang kéo đến kìa. Không phải tại mình đâu.'],
    },
    greet: {
      low: ['...Chào. Ngươi... à, cậu là ai nhỉ?', '(Tóc Mây giật mình, suýt đánh rơi cuốn sổ) À... chào cậu.'],
      mid: ['Ồ, {P}! Mình nhớ tên cậu rồi đó. Lần này nhớ thật.', 'Sáng nay mây báo tin cậu sẽ đến. Mây không bao giờ nói dối ta... à, mình.'],
      high: ['{P}! Ta đã để dành cho ngươi... à không, mình để dành cho cậu một chỗ ngồi cạnh mình nè.', 'Hôm nay mình viết được ba trang. Cậu có xuất hiện trong đó, trong vai tín đồ số một.'],
      lover: ['Người duy nhất được nữ thần mây chọn. Là cậu đó. Cậu nên tự hào. ...Mình cũng tự hào.', 'Ngồi cạnh mình đi. Không cần nói gì cũng được. Mây sẽ nói thay.'],
    },
    giftLine: {
      love: 'Lễ vật này... ta chấp nhận! (Tóc Mây ôm chặt món quà) ...Cảm ơn cậu. Mình thích lắm, thật đấy.',
      like: 'Ừm, lễ vật đạt yêu cầu. Cảm ơn cậu nhé.',
      neutral: 'À... cảm ơn. Cái này dùng để làm gì nhỉ?',
      dislike: 'Ừm... thần linh không dùng thứ này đâu...',
    },
    dateStart: 'Đi chơi với cậu à? Được, ta cho phép! ...Mình mang theo sổ được không? Với lại cậu chỉ đường giúp mình nhé.',
    dateEnd: { good: 'Hôm nay là trang đẹp nhất trong cuốn sổ của mình. Ta ban phước cho cậu tối nay ngủ ngon.', ok: 'Cảm ơn cậu đã rủ mình. Lần sau mình sẽ không đi lạc nữa. Chắc vậy.', bad: 'Mình... hơi mệt. Mây đang kéo đến rồi, mình về trước nhé.' },
    confess: {
      ok: ['Cậu... thích mình? Phàm nhân mà dám thích nữ thần?', '...Mình cũng thích cậu. Từ trang đầu tiên. Không phải nữ thần thích đâu, là mình thích.'],
      fail: ['Xin lỗi... mình chưa sẵn sàng. Mình còn chưa biết tim mình đập nhanh là do phép thuật hay do bị ốm nữa.'],
      needText: 'Tóc Mây chỉ mở lòng với người hiểu những câu chuyện của cô (Trí 30).',
    },
    herConfess: {
      lines: [['n', '', 'Trời đầy sao. Tóc Mây ngồi ôm gối, cuốn sổ đặt trên đùi. Gió trên đồi hoa bỗng lặng hẳn, như đang nín thở.'], ['ngan', 'blush', 'Mình viết xong kết thúc rồi, {P}. Lần đầu tiên đấy. Cậu muốn nghe không?'], ['ngan', 'blush', '"Và cô chăn cừu, đứa con lai của mây trời, đã nói với chàng lữ khách rằng: tớ thích cậu." ...Đó là mình. Đó là cậu. Không phải nữ thần nói đâu. Là mình nói.']],
      accept: 'Vậy... câu chuyện này có hậu rồi. (Tóc Mây tựa đầu vào vai bạn. Đúng lúc ấy, một ngôi sao băng vụt qua bầu trời)',
      reject: 'Ừ... mình hiểu mà. Thần linh cũng có lúc không được ai đáp lời. (Tóc Mây gấp sổ lại. Đêm đó, đồi hoa có mưa)',
    },
    jealous: ['Mọi người kể cậu đi với {X}. Ta... mình không ghen đâu. Thần linh không biết ghen. (Một đám mây đen kéo tới, che đúng chỗ bạn đứng)', 'Mình vừa xé một trang truyện. Trang có cậu và {X}. Mình lỡ tay. Lỡ tay thật mà.'],
    loverHurt: 'Mình đã viết cậu là nhân vật chính... Hóa ra trong truyện của cậu, nữ thần cũng chỉ là nhân vật phụ. (Trời đổ mưa, chỉ trên đầu hai người)',
    heartLine: 'Mảnh sao băng... cậu nhặt được thật à? Nó còn ấm. Nó là một mảnh nhà của mẹ mình đấy. ...Vậy điều ước của mình thành sự thật rồi. Điều ước là cậu.',
    event: {
      name: 'Bản đồ sao', cond: (S) => false, // kích hoạt khi hẹn hò ở Đồi hoa sau 19h
      hint: 'Khi đã là người yêu, hẹn hò với Tóc Mây ở Đồi hoa sau 19 giờ.',
      lines: [
        ['n', '', 'Đêm trên đồi hoa. Tóc Mây trải một tấm vải, trên đó cô vẽ đầy những chòm sao.'],
        ['ngan', 'happy', 'Mình tự vẽ bản đồ sao. Chòm này mình đặt tên là "Lữ khách". ...Ơ, mình vẽ ngược rồi. Thôi kệ.'],
        ['ngan', 'normal', '{P}, mình kể cậu nghe một bí mật. Ai cũng tưởng mình bịa chuyện nữ thần. Nhưng mẹ mình là thần mây thật. Mẹ về trời năm mình bảy tuổi.'],
        ['n', '', 'Tóc Mây giơ tay lên. Những đám mây trên đầu chậm rãi tách ra, để lộ một khoảng trời đầy sao, đúng hình tấm bản đồ cô vừa vẽ.'],
        ['ngan', 'blush', 'Mình chỉ có một chút máu của mẹ thôi. Đủ để gọi gió, dọa mây, và làm lũ cừu nghe lời. Không đủ để bay lên tìm mẹ.'],
        ['p', '', '(Bạn nắm lấy tay cô) Vậy ở dưới này với mình nhé.'],
        ['ngan', 'blush', '...Ừ. Thần linh hay không, mình chọn ở dưới này. Đây là lần đầu tiên mình không muốn viết lại. Mình chỉ muốn sống thôi.'],
      ],
    },
    trueEnding: [
      'Một năm sau, cuốn truyện đầu tay của Tóc Mây được in ở kinh thành. Tên nó là "Lữ khách và cô con gái của mây".',
      'Người ta bảo truyện hay nhưng bịa quá: làm gì có cô gái nào ra lệnh được cho mây. Tóc Mây chỉ cười. Đêm ra mắt sách, cả kinh thành bất chợt có mưa sao băng.',
      'Trang cuối cuốn sách không có chữ "Hết". Chỉ có một dòng: "Còn tiếp, mỗi ngày, bên cậu. Mẹ ơi, con ở lại dưới này nhé."',
    ],
    budLine: 'Tóc Mây vẫn hay đỏ mặt khi bạn nắm tay, và vẫn hay đi lạc. Nhưng giờ đã có người dắt cô về, nên cô không vội tìm đường nữa.',
    soulLine: 'Tóc Mây phong bạn làm "tín đồ đầu tiên và duy nhất". Mỗi chương truyện cô viết xong đều gửi cho bạn trước tiên, kèm một lời ban phước viết sai chính tả.',
    echoShadow: 'Trên đồi hoa, Tóc Mây viết thêm một trang rồi xé đi. Đêm đó cả làng có mưa nhỏ, riêng mái nhà bạn vẫn khô ráo. "Thần linh không ghen," cô thì thầm với lũ cừu.',
    fate: {
      lover: 'Tóc Mây vẫn bên bạn, chậm rãi viết tiếp câu chuyện của hai người. Trời trên cối xay gió hiếm khi có mưa.',
      best: 'Tóc Mây tặng bạn cuốn truyện đầu tay: "Cho tín đồ đã tin ta, dù ta hay đi lạc".',
      rejected: 'Tóc Mây không còn lên đồi hoa vào ban đêm nữa. Năm ấy đồi hoa mưa nhiều hơn mọi năm.',
      broken: 'Tóc Mây đốt cuốn sổ cũ và bắt đầu một câu chuyện mới, không có bạn trong đó. Trời mưa ba ngày liền.',
      high: 'Tóc Mây thỉnh thoảng gửi cho bạn một bài thơ không ký tên. Hôm nào cũng có một đám mây nhỏ hình trái tim lơ lửng trên nhà bạn.',
      low: 'Tóc Mây vẫn đếm mây bên cối xay gió, một mình. Mây thì nghe lời cô, nhưng không trò chuyện với cô.',
    },
  },

  tuyet: {
    name: 'Táo Ngọt', full: 'Táo Ngọt', type: 'Yandere', role: 'Chủ vườn táo bìa rừng', talkative: 0.8,
    bio: 'Sống một mình trong vườn táo bìa rừng. Da trắng, môi đỏ, tóc đen như gỗ mun. Rất dịu dàng... với người cô ấy chọn.',
    art: { hair: '#17121c', hair2: '#2c2236', style: 'hime', eyes: '#b3122e', skin: '#fbefe9', outfit: '#2a3f8f', outfit2: '#e5c23a', acc: 'bow' },
    places: { rung: 2, ho: 1, doi: 0, lang: -1, dong: 0, laudai: -1 },
    gifts: { love: ['dao_nho', 'hoa_hong', 'ruy_bang'], like: ['banh_tao', 'nen_thom', 'keo', 'tra'], dislike: ['guong', 'hoa_hong_xanh'] },
    need: null,
    talk: [
      { q: 'Cậu đến rồi. Mình đã đếm từng bước chân của cậu từ đầu đường đấy.', a: [['Vậy mình sẽ đi chậm lại cho cậu đếm.', 2], ['Ơ... cậu tinh mắt thật.', 1], ['Nghe hơi đáng sợ đấy.', -1]] },
      { q: 'Cậu thích táo không? Mình hái quả đỏ nhất cho cậu nè.', a: [['Thích chứ, táo cậu trồng là ngọt nhất.', 2], ['Cảm ơn, để mình ăn sau.', 1], ['Ăn táo lạ thì... thôi mình xin.', -1]] },
      { q: 'Hôm qua cậu nói chuyện với ai vậy? Mình thấy cậu cười nhiều lắm.', a: [['Không ai quan trọng bằng cậu.', 2], ['Chỉ là người quen thôi.', 1], ['Chuyện đó đâu liên quan tới cậu.', -1]] },
      { q: 'Mẹ kế ngày xưa bảo chẳng ai thương mình cả. Bà ấy nói sai, phải không?', a: [['Sai. Có mình đây.', 2], ['Chắc chắn sẽ có người thương cậu.', 1], ['Đừng nghĩ nhiều quá.', -1]] },
      { q: 'Nếu một ngày mình biến mất, cậu có đi tìm mình không?', a: [['Tìm đến tận cùng khu rừng.', 2], ['Chắc là có...', 1], ['Cậu đừng nói gở.', -1]] },
      { q: 'Mình ghét gương. Gương toàn nói dối. Cậu không nói dối mình chứ?', a: [['Không bao giờ.', 2], ['Mình sẽ cố.', 1], ['Ai mà chẳng nói dối đôi lần.', -1]] },
    ],
    react: {
      good: ['Hi hi. Cậu là của mình mà, đúng không?', '(Táo Ngọt nắm vạt áo bạn, không chịu buông)'],
      ok: ['Vậy à. Mình sẽ nhớ câu đó.', 'Ừm. Mình tin cậu. Lần này thôi.'],
      bad: ['(Táo Ngọt nhìn bạn rất lâu, không chớp mắt)', 'Cậu không nên nói thế. Thật đấy.'],
    },
    greet: {
      low: ['Ai vậy? ...À, người mới đến làng.', 'Đừng đạp lên rễ cây táo.'],
      mid: ['{P}! Mình biết cậu sẽ đến mà.', 'Cậu đến muộn hơn hôm qua bảy phút.'],
      high: ['Mình đã lau sạch chiếc ghế cậu ngồi hôm trước. Không ai khác được ngồi vào đó.', 'Cuối cùng cậu cũng đến. Mình đợi... lâu lắm.'],
      lover: ['Người yêu của mình. Chỉ của mình thôi.', 'Hôm nay cậu chưa gặp ai khác chứ? Mình chỉ hỏi thôi mà.'],
    },
    giftLine: {
      love: 'Cậu tặng mình... Mình sẽ giữ nó bên gối. Mãi mãi.',
      like: 'Cảm ơn cậu. Mình sẽ cất vào hộp những thứ cậu cho.',
      neutral: 'Ừm. Cảm ơn.',
      dislike: '...Gương. Cậu muốn mình nhìn thấy cái gì trong đó?',
    },
    dateStart: 'Chỉ hai chúng ta thôi đúng không? Không ai khác nhé.',
    dateEnd: { good: 'Hôm nay cậu chỉ nhìn mình. Mình hạnh phúc lắm.', ok: 'Lần sau mình sẽ chuẩn bị tốt hơn.', bad: 'Cậu cứ nhìn đi đâu vậy? Cậu đang nghĩ đến ai?' },
    confess: {
      ok: ['Cậu nói thật chứ? Thật chứ? Thật chứ?', 'Vậy từ giờ cậu là của mình. Mình hứa sẽ không để ai cướp cậu đi.'],
      fail: ['Không... chưa phải lúc. Mình chưa chắc cậu chỉ nhìn mình.'],
      needText: '',
    },
    herConfess: {
      lines: [['tuyet', 'blush', '{P}, mình có chuyện muốn nói.'], ['tuyet', 'yan', 'Mình thích cậu. Thích đến mức mỗi đêm đều đứng ngoài cửa sổ nhà cậu, chỉ để nghe cậu thở.'], ['tuyet', 'blush', 'Cậu sẽ đồng ý chứ? Cậu... sẽ đồng ý mà, đúng không?']],
      accept: 'Hi hi... hi hi hi. Mình biết mà. Mình biết từ đầu mà. (Táo Ngọt ôm bạn rất chặt, chặt đến khó thở)',
      reject: 'Vậy à. (Táo Ngọt mỉm cười) Không sao. Cậu chỉ chưa hiểu thôi. Mình sẽ đợi. Mình giỏi đợi lắm.',
    },
    jealous: ['{X}... (Táo Ngọt chậm rãi đọc từng chữ của cái tên, như muốn khắc nó vào trí nhớ) Cậu đã ở cùng {X}.', 'Mình có trồng thêm một cây táo. Cho {X} đấy. Táo của mình... ngọt lắm.'],
    loverHurt: 'Cậu đi với {X}. Cậu đã hứa không nói dối mình. Cậu đã hứa.',
    heartLine: 'Nhẫn gai hồng... Gai đâm vào tay mình rồi này. Không sao, đau như vậy mới biết là thật. Mình sẽ không bao giờ tháo nó ra.',
    event: {
      name: 'Tiệc trà táo', cond: (S) => S.g.tuyet.obsession < 50 && Object.keys(S.g).every(k => k === 'tuyet' || S.g[k].status !== 'lover'),
      hint: 'Khi đã là người yêu, chỉ có một mình Táo Ngọt, và cô ấy đủ yên lòng (ám ảnh dưới 50).',
      lines: [
        ['n', '', 'Táo Ngọt bày một bàn trà nhỏ giữa vườn táo. Hai tách trà, một đĩa táo cắt hình con thỏ.'],
        ['tuyet', 'normal', 'Ngày xưa mẹ kế cho mình ăn một quả táo, rồi mình ngủ rất lâu. Lâu lắm.'],
        ['tuyet', 'sad', 'Từ đó mình sợ ngủ. Mình sợ tỉnh dậy thì mọi người đều bỏ đi rồi.'],
        ['p', '', 'Mình sẽ ở đây khi cậu tỉnh dậy. Mỗi sáng.'],
        ['tuyet', 'happy', '(Lần đầu tiên, nụ cười của Táo Ngọt không có chút u tối nào.) Vậy tối nay... mình sẽ ngủ ngon.'],
      ],
    },
    trueEnding: [
      'Vườn táo bìa rừng năm ấy sai trĩu quả. Người làng nói táo nhà Táo Ngọt ngọt hơn hẳn mọi năm.',
      'Táo Ngọt không còn đứng ngoài cửa sổ nhà ai vào ban đêm. Cô ngủ một giấc dài, yên lành, bên cạnh người đã hứa sẽ ở đó mỗi khi cô tỉnh giấc.',
      'Chiếc gương cũ trong nhà, cô đem chôn dưới gốc táo già nhất. "Mình không cần nó nữa," Táo Ngọt nói. "Mình đã có người nói thật với mình rồi."',
    ],
    budLine: 'Táo Ngọt vẫn đếm từng bước chân bạn, nhưng giờ cô đếm để biết bạn sắp về đến nhà, và để pha sẵn trà.',
    soulLine: 'Táo Ngọt nói bạn là "người bạn duy nhất không sợ mình". Cô gửi bạn một giỏ táo mỗi tuần. Bạn ăn hết, và vẫn sống.',
    echoShadow: 'Một quả táo đỏ được đặt trước cửa nhà mới của hai người, không ai biết ai để. Nhưng bạn biết.',
    fate: {
      lover: 'Táo Ngọt vẫn là người yêu của bạn, và vẫn đếm từng phút bạn đi vắng.',
      best: 'Táo Ngọt trở thành người bạn trung thành nhất của bạn. Theo đúng nghĩa đen.',
      rejected: 'Táo Ngọt vẫn đợi. Cô nói cô giỏi đợi lắm.',
      broken: 'Táo Ngọt nhổ hết những cây táo bạn từng khen ngọt.',
      high: 'Táo Ngọt vẫn để một quả táo trước cửa nhà bạn mỗi sáng.',
      low: 'Táo Ngọt vẫn sống một mình trong vườn táo, xa cách cả làng.',
      obsessed: 'Mỗi đêm, có tiếng bước chân nhẹ dừng lại dưới cửa sổ nhà bạn.',
    },
  },

  suong: {
    name: 'Mũ Nhọn', full: 'Mũ Nhọn', type: 'Kuudere', role: 'Phù thủy trong rừng sâu', talkative: 0.5,
    bio: 'Phù thủy trẻ sống trong chòi gỗ giữa rừng. Mắc lời nguyền "tim băng" từ nhỏ, nên không biểu lộ được cảm xúc. Hoặc cô ấy nói vậy.',
    art: { hair: '#a9d3e8', hair2: '#6fa6c4', style: 'bob', eyes: '#3fa7d6', skin: '#f4e6e0', outfit: '#3b2b55', outfit2: '#24183a', acc: 'witchhat' },
    places: { rung: 1, lang: 0, ho: 1, doi: 0, dong: -1, laudai: -1 },
    gifts: { love: ['nam', 'nen_thom', 'sach_tho'], like: ['tra', 'but_long', 'day_bac', 'mat_ong'], dislike: ['keo', 'banh_kem', 'ruy_bang'] },
    need: ['tri', 40],
    talk: [
      { q: 'Cậu đang cản ánh sáng. Lùi sang trái nửa bước.', a: [['(Lùi lại) Thế này được chưa?', 2], ['Tôi đứng đây cho mát.', 1], ['Cậu ra lệnh cho tôi à?', -1]] },
      { q: 'Nấm này ăn vào sẽ chết sau ba giờ. Cậu có hỏi gì không?', a: [['Cậu dùng nó làm thuốc gì?', 2], ['Đừng để tôi ăn nhầm là được.', 1], ['Cậu định đầu độc ai vậy?', -1]] },
      { q: 'Người làng gọi tôi là phù thủy băng. Tôi không quan tâm.', a: [['Tôi gọi cậu là Mũ Nhọn thôi.', 2], ['Họ không hiểu cậu.', 1], ['Thì cậu lạnh lùng thật mà.', -1]] },
      { q: 'Theo cậu, cảm xúc có đo được không?', a: [['Không đo được, nhưng cảm nhận được.', 2], ['Bằng nhịp tim chăng?', 1], ['Cảm xúc chỉ làm rối mọi thứ.', -1]] },
      { q: 'Tôi đang pha thuốc. Đưa tôi lọ màu xanh.', a: [['(Đưa đúng lọ xanh lam)', 2], ['(Đưa lọ xanh lá)', 1], ['Tự lấy đi.', -1]] },
      { q: '...Trà. Tôi pha dư. Uống hay không tùy cậu.', a: [['Uống chứ. Trà cậu pha thơm lắm.', 2], ['Có độc không đấy?', 1], ['Tôi không thích trà.', -1]] },
    ],
    react: {
      good: ['...Câu trả lời chấp nhận được.', '(Khóe môi Mũ Nhọn nhích lên 0,5 milimét)'],
      ok: ['Ừ.', 'Không sai. Không đúng hẳn.'],
      bad: ['Ghi nhận: cậu ngốc.', 'Cửa ở phía sau cậu.'],
    },
    greet: {
      low: ['Cậu cần gì.', '...'],
      mid: ['Cậu lại đến. Tôi đã tính trước. Đúng 73%.', 'Ngồi đi. Đừng chạm vào vạc.'],
      high: ['Cậu đến rồi. ...Không có gì. Chỉ là tôi đã đun sẵn nước.', 'Hôm nay tim tôi đập nhanh hơn 12 nhịp. Tôi đang nghiên cứu nguyên nhân.'],
      lover: ['Nguyên nhân tìm ra rồi. Là cậu. Ngồi cạnh tôi.', 'Tôi không nhớ cậu. Tôi chỉ đếm số giờ cậu đi vắng. Là 19.'],
    },
    giftLine: {
      love: '...Thứ này rất có giá trị. Với nghiên cứu. Và với tôi.',
      like: 'Dùng được. Cảm ơn.',
      neutral: 'Ừ.',
      dislike: 'Đường làm hỏng vị giác. Mang về đi.',
    },
    dateStart: 'Hẹn hò? Một thí nghiệm xã hội. Tôi đồng ý.',
    dateEnd: { good: 'Kết luận: tôi muốn lặp lại thí nghiệm này.', ok: 'Dữ liệu chưa đủ.', bad: 'Thí nghiệm thất bại.' },
    confess: {
      ok: ['...', 'Tôi đã tính đến khả năng này. 4%. Vậy mà nó xảy ra.', 'Câu trả lời của tôi là có. Lời nguyền tim băng... hình như đang tan.'],
      fail: ['Không. Dữ liệu chưa đủ. Tim băng chưa tan.'],
      needText: 'Mũ Nhọn chỉ để ý tới người đủ hiểu biết (Trí 40).',
    },
    herConfess: {
      lines: [['suong', 'cold', '{P}. Tôi đã quan sát cậu suốt mấy mùa nay. Tôi đã phân tích.'], ['suong', 'normal', 'Mỗi lần cậu đến, nhiệt độ cơ thể tôi tăng. Tim băng nứt ra một đường.'], ['suong', 'blush', 'Kết luận: tôi thích cậu. Đây không phải câu hỏi. Nhưng tôi vẫn cần câu trả lời.']],
      accept: 'Ghi nhận. (Mũ Nhọn quay đi. Lần đầu tiên bạn thấy vai cô ấy run lên)',
      reject: 'Ghi nhận. Không có gì thay đổi. (Ly thuốc trong tay Mũ Nhọn đóng băng thành đá)',
    },
    jealous: ['Có tin cậu đi với {X}. Không liên quan tới tôi. Chỉ là tôi lỡ làm vỡ ba cái lọ.', '{X}. Tôi đã ghi vào sổ.'],
    loverHurt: 'Cậu đi với {X}. Tim băng đóng lại rồi. Lần này sẽ không tan nữa.',
    heartLine: 'Sách phép cổ... Trong này có cách giải tim băng. Cậu tìm nó cho tôi? (Một giọt nước mắt lăn xuống, lần đầu tiên sau mười năm) ...Đây là nước mắt sao? Ấm thật.',
    event: {
      name: 'Phá giải tim băng', cond: (S) => S.stats.tri >= 70,
      hint: 'Khi đã là người yêu và Trí đạt 70, nói chuyện với Mũ Nhọn.',
      lines: [
        ['suong', 'normal', 'Tôi tìm ra rồi. Cách giải lời nguyền cần hai người, đọc cùng một câu thần chú.'],
        ['suong', 'cold', 'Câu thần chú rất dài. Phải là người thông minh mới đọc được. ...Như cậu.'],
        ['n', '', 'Hai người nắm tay nhau đọc câu thần chú. Căn chòi lạnh dần, rồi bỗng ấm hẳn lên.'],
        ['suong', 'happy', 'A... ha... ha ha. Tôi... đang cười? Đây là cảm giác cười sao?'],
        ['suong', 'blush', 'Đừng nhìn. ...Thôi, cứ nhìn đi. Chỉ cậu thôi.'],
      ],
    },
    trueEnding: [
      'Mùa xuân năm sau, chòi phù thủy giữa rừng trồng đầy hoa. Người làng không còn gọi Mũ Nhọn là phù thủy băng nữa.',
      'Cô vẫn ít nói, vẫn đo nhiệt độ cơ thể mỗi sáng. Nhưng giờ cô ghi thêm một dòng vào sổ: "Hôm nay hạnh phúc: 100%. Nguyên nhân: như cũ."',
      'Và đôi khi, chỉ đôi khi thôi, Mũ Nhọn bật cười vì một câu đùa nhạt của bạn. Tiếng cười vang khắp rừng như chuông gió.',
    ],
    budLine: 'Mũ Nhọn nói mối quan hệ của hai người "đang trong giai đoạn quan sát". Nhưng cô đã chuyển chiếc ghế thứ hai vào chòi, ngay cạnh ghế mình.',
    soulLine: 'Mũ Nhọn gọi bạn là "trợ lý nghiên cứu vĩnh viễn". Với cô, đó là danh hiệu cao quý nhất.',
    echoShadow: 'Trong chòi phù thủy, Mũ Nhọn ghi vào sổ: "Thí nghiệm kết thúc." Rồi cô ngồi rất lâu, nhìn trang giấy ướt dần.',
    fate: {
      lover: 'Mũ Nhọn vẫn ở bên bạn, đo đạc tình cảm của mình mỗi ngày với vẻ mặt nghiêm túc.',
      best: 'Mũ Nhọn nhận bạn làm trợ lý nghiên cứu suốt đời.',
      rejected: 'Tim băng của Mũ Nhọn khép lại. Cô không bao giờ nhắc đến ngày hôm đó.',
      broken: 'Cửa chòi phù thủy đóng lại với bạn. Một lớp băng mỏng phủ quanh khóa cửa.',
      high: 'Mũ Nhọn vẫn để phần bạn một tách trà, "do pha dư".',
      low: 'Mũ Nhọn tiếp tục nghiên cứu một mình giữa rừng sâu.',
    },
  },

  thuy: {
    name: 'Vỏ Sò', full: 'Vỏ Sò', type: 'Dandere', role: 'Cô gái bến hồ', talkative: 0.3,
    bio: 'Cô gái ít nói ở bến Hồ Gương. Có lời đồn rằng đêm trăng cô ấy hát dưới nước. Nói chuyện với cô ấy cần rất nhiều kiên nhẫn.',
    art: { hair: '#36b5a8', hair2: '#1f7f76', style: 'wavy', eyes: '#2a7fd1', skin: '#f3e1d6', outfit: '#8fdad6', outfit2: '#4aa9b0', acc: 'shell' },
    places: { ho: 2, doi: 1, dong: 0, rung: 0, lang: -1, laudai: -1 },
    gifts: { love: ['ngoc_trai', 'hop_nhac'], like: ['keo', 'hoa_dai', 'ruy_bang', 'banh_tao'], dislike: ['ca', 'thit_kho', 'dao_nho'] },
    need: null,
    talk: [
      { q: '...(Vỏ Sò nhìn bạn, rồi cúi xuống mặt nước)', a: [['(Ngồi xuống cạnh cô ấy, im lặng ngắm hồ)', 2], ['Chào Vỏ Sò! Hôm nay đẹp trời nhỉ!', 1], ['Sao cậu không nói gì vậy?', -1]] },
      { q: 'C-cậu... có nghe thấy tiếng hát dưới hồ... không?', a: [['Có. Hay lắm. Là cậu hát à?', 2], ['Hình như có...', 1], ['Chắc cậu nghe nhầm thôi.', -1]] },
      { q: 'Mình... nói chuyện vụng lắm. Xin lỗi...', a: [['Không sao, mình thích nghe cậu nói chậm.', 2], ['Cứ từ từ là được.', 1], ['Ừ, hơi khó hiểu thật.', -1]] },
      { q: 'Con cá này... tên là Bông. Nó là bạn mình.', a: [['Chào Bông! Rất vui được làm quen.', 2], ['Cá mà cũng có tên à?', 1], ['Trông ngon nhỉ.', -1]] },
      { q: 'Tóc Mây... là bạn duy nhất của mình. Trước khi gặp cậu.', a: [['Giờ cậu có thêm mình rồi.', 2], ['Tóc Mây tốt bụng lắm.', 1], ['Cậu nên kết bạn nhiều hơn.', -1]] },
      { q: 'Nếu... mình không phải người bình thường... cậu có sợ không?', a: [['Cậu là Vỏ Sò, vậy là đủ.', 2], ['Còn tùy...', 1], ['Cậu là ma à?!', -1]] },
    ],
    react: {
      good: ['(Vỏ Sò mỉm cười rất khẽ. Mặt hồ gợn sóng.)', 'C-cảm ơn... cậu.'],
      ok: ['...Ừm.', '(Vỏ Sò gật đầu)'],
      bad: ['(Vỏ Sò lặng lẽ quay đi, vai run run)', '...X-xin lỗi.'],
    },
    greet: {
      low: ['(Vỏ Sò giật mình, lùi lại một bước)', '...'],
      mid: ['...Chào {P}.', '(Vỏ Sò vẫy tay rất nhỏ)'],
      high: ['{P}... m-mình đợi cậu.', '(Vỏ Sò nhích sang, chừa chỗ cho bạn ngồi cạnh)'],
      lover: ['(Vỏ Sò nắm lấy ngón út của bạn) ...Ở lại lâu một chút nhé.', 'Hôm nay... mình hát cho cậu nghe được không?'],
    },
    giftLine: {
      love: '...!! (Vỏ Sò ôm món quà vào ngực, mắt long lanh) C-cảm ơn... nhiều lắm.',
      like: 'Cảm ơn cậu... mình thích.',
      neutral: '...Cảm ơn.',
      dislike: '(Vỏ Sò nhìn món quà, rồi nhìn đàn cá dưới hồ, mặt tái đi)',
    },
    dateStart: '...Đi cùng cậu? (gật đầu thật mạnh)',
    dateEnd: { good: 'Hôm nay... mình nói được nhiều lắm. Là nhờ cậu.', ok: '...Vui.', bad: '(Vỏ Sò cúi đầu chào rồi chạy về bến hồ)' },
    confess: {
      ok: ['...!', '(Vỏ Sò che mặt bằng hai tay. Rất lâu sau, cô gật đầu. Một lần. Rồi thêm lần nữa.)', 'M-mình cũng... thích cậu.'],
      fail: ['(Vỏ Sò hoảng hốt lắc đầu rồi lặn mất xuống hồ)'],
      needText: '',
    },
    herConfess: {
      lines: [['n', '', 'Sáng nay, dưới cửa nhà bạn có một lá thư thơm mùi nước hồ. Nét chữ run run.'], ['n', '', '"{P}. Mình không nói được thành lời. Nên mình viết. Mình thích cậu. Nếu cậu cũng vậy... hãy đến bến hồ. Vỏ Sò."'], ['thuy', 'blush', '(Ở bến hồ, Vỏ Sò đứng đợi, hai tay nắm chặt vạt áo.) ...C-cậu đọc rồi à?']],
      accept: '(Vỏ Sò bật khóc, rồi bật cười. Đàn cá quẫy nước tung tóe như vỗ tay.)',
      reject: '...Ừm. Mình hiểu. (Vỏ Sò bước xuống nước và biến mất. Mấy ngày sau không ai thấy cô ở bến hồ.)',
    },
    jealous: ['...{X}... (Vỏ Sò nói nhỏ đến mức gần như không nghe thấy) Cậu... vui chứ?', '(Vỏ Sò không nói gì. Cô chỉ nhìn bạn, rồi nhìn mặt hồ. Hôm nay cô không hát.)'],
    loverHurt: '...{X}. (Nước mắt Vỏ Sò rơi xuống hồ, mặt hồ lạnh đi.) Mình... về đây.',
    heartLine: 'Vỏ ốc biết hát... Đây là giọng của mẹ mình. Mình tưởng đã mất nó mãi mãi. (Lần đầu tiên, Vỏ Sò nói một câu dài mà không vấp) Cảm ơn cậu, người mình yêu nhất.',
    event: {
      name: 'Bài hát dưới trăng', cond: (S) => false, // kích hoạt khi hẹn hò ở hồ sau 17h và đã tặng >=3 quà
      hint: 'Khi đã là người yêu và đã tặng Vỏ Sò ít nhất 3 món quà, hẹn hò ở Hồ Gương sau 17 giờ.',
      lines: [
        ['n', '', 'Trăng lên. Vỏ Sò cởi giày, bước xuống làn nước nông.'],
        ['thuy', 'blush', 'M-mình... không phải người bình thường. Mẹ mình là người cá.'],
        ['n', '', 'Cô cất tiếng hát. Giọng hát trong vắt, lan khắp mặt hồ, đàn cá trồi lên lấp lánh như sao.'],
        ['thuy', 'happy', 'Bài này... chỉ hát cho người mình chọn. Mình chọn cậu.'],
      ],
    },
    trueEnding: [
      'Người ta nói Hồ Gương giờ có hai người hát. Một giọng trong như nước, một giọng hơi lạc tông nhưng rất chăm chỉ.',
      'Vỏ Sò vẫn ít nói. Cô không cần nói nhiều nữa, vì người bên cạnh luôn chờ cô nói hết câu, dù chậm thế nào.',
      'Mỗi đêm trăng tròn, hai người chèo thuyền ra giữa hồ. Đàn cá trồi lên, xếp thành hình trái tim.',
    ],
    budLine: 'Vỏ Sò đã có thể nói với bạn trọn một câu dài. Câu đó là: "Ngày mai cậu lại đến nhé."',
    soulLine: 'Vỏ Sò, Tóc Mây và bạn trở thành bộ ba ngắm sao mỗi tối. Vỏ Sò nói đó là lần đầu tiên cô có "những người bạn" chứ không chỉ "một người bạn".',
    echoShadow: 'Đêm đó có tiếng hát buồn vang lên từ Hồ Gương. Người làng nghe mà không biết vì sao mình rơi nước mắt.',
    fate: {
      lover: 'Vỏ Sò vẫn đợi bạn ở bến hồ mỗi chiều, nắm ngón út của bạn khi hai người ngồi cạnh nhau.',
      best: 'Vỏ Sò hát cho bạn nghe bài hát của người cá, bài hát chỉ dành cho bạn bè thân nhất.',
      rejected: 'Vỏ Sò lặn sâu xuống Hồ Gương. Thỉnh thoảng người ta vẫn nghe tiếng hát buồn.',
      broken: 'Mặt Hồ Gương đóng một lớp băng mỏng giữa mùa hạ.',
      high: 'Vỏ Sò vẫy tay chào bạn mỗi khi bạn đi ngang bến hồ.',
      low: 'Vỏ Sò vẫn ngồi một mình ở bến hồ, nói chuyện với cá.',
    },
  },

  cuc: {
    name: 'Bánh Mật', full: 'Bánh Mật', type: 'Deredere', role: 'Chủ tiệm bánh', talkative: 1.4,
    bio: 'Cô chủ nhỏ của tiệm bánh Hoa Cúc. Lúc nào cũng cười, thương hết mọi người, và cũng là cái loa của làng.',
    art: { hair: '#f2c14e', hair2: '#c8922a', style: 'twintail', eyes: '#8b5a2b', skin: '#f9dcc4', outfit: '#f39a6b', outfit2: '#fff4e0', acc: 'kerchief' },
    places: { lang: 2, dong: 1, doi: 1, ho: 0, rung: -1, laudai: 0 },
    gifts: { love: ['mat_ong', 'hoa_dai', 'hop_nhac'], like: ['keo', 'tra', 'ruy_bang', 'hoa_hong', 'banh_kem'], dislike: ['dao_nho', 'nam'] },
    need: null,
    talk: [
      { q: 'Chào buổi sáng {P}! Hôm nay mình nướng bánh táo, thơm không nè?', a: [['Thơm nhất làng luôn!', 2], ['Thơm, nhưng mình thích bánh mật hơn.', 1], ['Mình không thích đồ ngọt.', -1]] },
      { q: 'Cậu biết không, Khăn Đỏ ngoài lạnh trong ấm lắm đó! Đừng giận bạn ấy nha.', a: [['Mình hiểu mà, cậu thương bạn ghê.', 2], ['Ừ, mình sẽ cố.', 1], ['Khăn Đỏ dữ thấy sợ.', -1]] },
      { q: 'Ước mơ của mình là mở tiệm bánh ở kinh thành! Cậu thấy sao?', a: [['Tuyệt lắm! Mình sẽ là khách đầu tiên.', 2], ['Ở làng cũng tốt mà.', 1], ['Kinh thành cạnh tranh lắm.', -1]] },
      { q: 'Hôm nay mình làm cháy cả mẻ bánh... hì hì.', a: [['Không sao, mẻ mai sẽ ngon hơn.', 2], ['Cháy chút cũng giòn mà.', 1], ['Bất cẩn quá.', -1]] },
      { q: 'Nếu được một điều ước, cậu ước gì?', a: [['Được ăn bánh của cậu mỗi ngày.', 2], ['Có thật nhiều tiền.', 1], ['Điều ước là chuyện trẻ con.', -1]] },
      { q: 'Ôm một cái nào! ...Đùa thôi! Hay là... không đùa nhỉ?', a: [['(Ôm Bánh Mật một cái)', 2], ['Haha, cậu vui tính thật.', 1], ['Thôi, ngại lắm.', -1]] },
    ],
    react: {
      good: ['Hihi! Mình thích cậu nhất làng luôn!', '(Bánh Mật nhảy cẫng lên) Yay!'],
      ok: ['Hì hì, cũng được nè!', 'Ừa ừa!'],
      bad: ['Ơ... vậy à... (Bánh Mật vẫn cười, nhưng mắt thì không)', 'Hừm, cậu hôm nay khó tính ghê.'],
    },
    greet: {
      low: ['Chào cậu! Mua bánh không nè?', 'A, người mới! Mình là Bánh Mật!'],
      mid: ['{P}! Hôm nay mình để dành bánh cho cậu nè!', 'Cậu tới rồi! Ngồi đi ngồi đi!'],
      high: ['{P}~! Mình nhớ cậu quá trời luôn!', '(Bánh Mật chạy ra ôm chầm lấy bạn) Hì hì!'],
      lover: ['Người yêu của mình tới rồi! Cả tiệm ơi, người yêu mình tới rồi nè!', 'Mình nướng bánh hình trái tim nè. Cho cậu hết đó!'],
    },
    giftLine: {
      love: 'Trời ơi! Cho mình thật hả?! Cậu là nhất! (Bánh Mật ôm chặt bạn)',
      like: 'Wa, cảm ơn cậu nhiều nha!',
      neutral: 'Hì, cảm ơn nè!',
      dislike: 'Ơ... cái này... mình cảm ơn tấm lòng của cậu nha...',
    },
    dateStart: 'Đi chơi hả?! Đi chứ đi chứ! Để mình gói ít bánh!',
    dateEnd: { good: 'Hôm nay vui nhất trên đời! Mai đi tiếp nha!', ok: 'Vui ghê! Cảm ơn cậu nha!', bad: 'Ừm... chắc hôm nay cậu mệt hả? Không sao đâu!' },
    confess: {
      ok: ['Thật hả?! Thật hả thật hả?!', 'Mình cũng thích cậu! Thích nhiều như bột trong kho luôn! Yay!'],
      fail: ['Ơ... mình... xin lỗi nha. Mình chưa nghĩ tới chuyện đó...'],
      needText: '',
    },
    herConfess: {
      lines: [['cuc', 'blush', '{P}, cậu đợi mình chút nha!'], ['n', '', 'Bánh Mật chạy vào bếp, mang ra một chiếc bánh kem. Trên mặt bánh viết bằng mứt dâu: "Mình thích cậu".'], ['cuc', 'blush', 'Hì hì... mình không biết nói sao nên viết lên bánh luôn. Cậu... ăn không?']],
      accept: 'Yayyy! (Bánh Mật nhảy lên ôm bạn, kem dính đầy mặt cả hai) Mình sẽ nướng bánh cho cậu cả đời!',
      reject: 'Ơ... hì hì, mình hiểu mà! Mình vẫn là bạn tốt nhất của cậu nha! (Bánh Mật cười, nhưng giọng hơi run)',
    },
    jealous: ['Nghe nói cậu đi chơi với {X} hả? Hì hì... vui ghê ha. (Bánh Mật nhào bột mạnh tay hơn hẳn)', 'Cậu với {X} hợp nhau ghê ta... Mình vui cho cậu mà. Thật đó.'],
    loverHurt: '{X} hả... Mình tưởng... mình tưởng cậu chỉ thương mình thôi... (Lần đầu tiên Bánh Mật không cười)',
    heartLine: 'Bánh tim mật ong... cậu tự nướng hả?! Hơi cháy chút nè... nhưng đây là cái bánh ngon nhất mình từng ăn! (Bánh Mật vừa khóc vừa cười)',
    event: {
      name: 'Lò bánh nửa đêm', cond: (S) => S.bakeShifts >= 8,
      hint: 'Khi đã là người yêu và đã làm thêm ở tiệm bánh ít nhất 8 lần, nói chuyện với Bánh Mật.',
      lines: [
        ['cuc', 'happy', '{P}! Tối nay ở lại phụ mình nướng mẻ bánh đặc biệt nha!'],
        ['n', '', 'Gần nửa đêm, lò bánh đỏ rực. Hai người dính bột từ đầu đến chân.'],
        ['cuc', 'normal', 'Mẻ bánh này là để dự thi ở kinh thành đó. Mình sợ lắm...'],
        ['p', '', 'Có mình ở đây. Bánh của cậu là ngon nhất.'],
        ['cuc', 'blush', '(Bánh Mật tựa vào vai bạn) ...Nếu mình đi kinh thành, cậu đi cùng mình nha?'],
      ],
    },
    trueEnding: [
      'Tiệm bánh Hoa Cúc mở chi nhánh ở kinh thành. Bảng hiệu mới ghi: "Bánh của Bánh Mật và {P}".',
      'Khách nói bánh ở đây có vị lạ lắm: ngọt, nhưng không ngấy, như được nhào bằng tiếng cười.',
      'Mỗi sáng, Bánh Mật vẫn nướng một chiếc bánh hình trái tim, hơi cháy một chút, đặt riêng lên đĩa của bạn.',
    ],
    budLine: 'Bánh Mật kể cho cả làng nghe bạn là người yêu của cô. Thật ra cả làng đã biết từ trước khi cô kể.',
    soulLine: 'Bánh Mật gọi bạn là "bạn thân nhất thế giới", đến mức Khăn Đỏ cũng phải ghen tị.',
    echoShadow: 'Bánh Mật mang bánh cưới đến, cười rạng rỡ hơn ai hết. Chỉ có Khăn Đỏ thấy cô khóc sau lò bánh.',
    fate: {
      lover: 'Bánh Mật vẫn là người yêu của bạn, vẫn hét to điều đó giữa chợ mỗi sáng.',
      best: 'Bánh Mật đặt tên một loại bánh theo tên bạn. Nó bán chạy nhất tiệm.',
      rejected: 'Bánh Mật vẫn cười với bạn mỗi sáng. Nhưng chiếc bánh trái tim không bao giờ xuất hiện nữa.',
      broken: 'Tiệm bánh Hoa Cúc treo bảng "Không bán cho {P}". Cả làng biết chuyện.',
      high: 'Bánh Mật vẫn để phần bánh cho bạn mỗi sáng.',
      low: 'Bánh Mật lên kinh thành học làm bánh, vẫn vui vẻ như ngày nào.',
    },
  },

  kieu: {
    name: 'Tóc Xoăn', full: 'Công chúa Tóc Xoăn', type: 'Himedere', role: 'Công chúa lâu đài hồng', talkative: 1.0,
    bio: 'Công chúa của lâu đài trên đồi. Kiêu kỳ, đỏng đảnh, coi mọi người là thần dân. Cuối tuần hay cải trang trốn xuống làng.',
    art: { hair: '#f08cb4', hair2: '#c95f8c', style: 'curls', eyes: '#d94f8a', skin: '#fbe5da', outfit: '#e86aa0', outfit2: '#fff0f6', acc: 'crown' },
    places: { laudai: 2, ho: 1, doi: 1, lang: 0, rung: -1, dong: -1 },
    gifts: { love: ['hoa_hong_xanh', 'guong', 'hop_nhac'], like: ['hoa_hong', 'ruy_bang', 'banh_kem', 'nen_thom'], dislike: ['hoa_dai', 'ca', 'nam', 'thit_kho'] },
    need: ['duyen', 40],
    talk: [
      { q: 'Ngươi được phép chiêm ngưỡng ta. Thấy vinh hạnh chứ?', a: [['Vô cùng vinh hạnh, thưa công chúa.', 2], ['Ừm... cũng được.', 1], ['Cậu cũng là người thường thôi mà.', -1]] },
      { q: 'Hoa hồng trong vườn này, đóa nào xứng với ta nhất?', a: [['Không đóa nào đẹp bằng người.', 2], ['Đóa hồng trắng kia.', 1], ['Hoa dại ven đường thì hơn.', -1]] },
      { q: 'Phụ vương muốn gả ta cho hoàng tử nước láng giềng. Hắn nhạt nhẽo vô cùng.', a: [['Người xứng đáng được tự chọn hạnh phúc.', 2], ['Biết đâu anh ta tốt?', 1], ['Công chúa thì phải nghe lời vua.', -1]] },
      { q: 'Ta... ta không biết làm bánh. Là vì ta không cần biết!', a: [['Nếu muốn, ta có thể học cùng nhau.', 2], ['Đã có đầu bếp làm rồi.', 1], ['Thật vô dụng.', -1]] },
      { q: 'Quỳ xuống. Ta muốn thử phong tước cho ngươi.', a: [['(Quỳ xuống) Thần xin nhận.', 2], ['Quỳ một gối được không?', 1], ['Không đời nào.', -1]] },
      { q: 'Đôi lúc ta ước mình chỉ là một cô gái thường dân... Quên câu đó đi!', a: [['Dù là ai, cậu vẫn là Tóc Xoăn.', 2], ['Thường dân vất vả lắm đấy.', 1], ['Được, quên rồi.', -1]] },
    ],
    react: {
      good: ['Hô hô hô! Ngươi biết điều đấy!', 'Hừm... ta ban thưởng cho ngươi một nụ cười. Chỉ một thôi.'],
      ok: ['Tạm chấp nhận được.', 'Ngươi còn phải học nhiều.'],
      bad: ['Vô lễ! Lính đâu! ...À, lính không có ở đây.', 'Hừ! Ta không muốn nhìn mặt ngươi nữa!'],
    },
    greet: {
      low: ['Thường dân, tránh đường.', 'Ngươi là ai mà dám đứng trước mặt ta?'],
      mid: ['À, là ngươi. Ta cho phép ngươi ở lại.', 'Hôm nay ta có hứng. Ngươi được nói chuyện với ta.'],
      high: ['{P}! Ngươi đến chậm. Ta... ta không đợi đâu nhé!', 'Lại đây. Đứng gần ta hơn. Đó là mệnh lệnh.'],
      lover: ['Phò mã của ta! Ngươi đến đúng lúc, ta đang buồn chán.', 'Hôm nay ngươi được nắm tay ta. Cả ngày. Đó là ân điển.'],
    },
    giftLine: {
      love: 'Đây... đây là thứ xứng tầm với ta! Ngươi khá lắm! (Công chúa giấu nụ cười sau chiếc quạt)',
      like: 'Hừm. Tạm được. Ta nhận.',
      neutral: 'Ngươi nghĩ ta thiếu thứ này à?',
      dislike: 'Thứ quê mùa này mà dám dâng lên ta?!',
    },
    dateStart: 'Ngươi được vinh dự hộ tống ta. Đừng làm ta mất mặt!',
    dateEnd: { good: 'Hôm nay... ta vui. Ta cho phép ngươi hộ tống ta lần nữa.', ok: 'Chấp nhận được.', bad: 'Thật phí thời gian quý báu của ta!' },
    confess: {
      ok: ['Ngươi... dám...', 'Ngươi dám thổ lộ với ta?! ...Được! Ta chấp thuận! Từ nay ngươi là phò mã của ta!'],
      fail: ['Hỗn xược! Ngươi nghĩ mình xứng với ta sao?!'],
      needText: 'Công chúa chỉ để mắt tới người có phong thái (Duyên 40).',
    },
    herConfess: {
      lines: [['n', '', 'Một người lính hầu tìm đến, đưa cho bạn bức thư niêm phong sáp hồng: "Lệnh triệu kiến".'], ['kieu', 'angry', 'Ngươi đến rồi. Nghe cho kỹ, ta chỉ nói một lần.'], ['kieu', 'blush', 'Ta, Tóc Xoăn, ra lệnh cho ngươi làm phò mã của ta! ...Ngươi... ngươi không được từ chối đâu đấy!']],
      accept: 'Hô... hô hô hô! Tất nhiên rồi! Ai mà từ chối ta được chứ! (Công chúa quay đi lau nước mắt)',
      reject: 'Ngươi... DÁM?! Biến khỏi lâu đài của ta! (Tiếng cốc vỡ vang lên sau lưng bạn)',
    },
    jealous: ['Ta nghe thần dân bàn tán ngươi đi với {X}. Ngươi coi thường ta à?!', '{X}? Kẻ đó có gì hơn ta? Nói! Ta ra lệnh cho ngươi nói!'],
    loverHurt: 'Phò mã của ta đi với {X}?! Ta sẽ tống ngươi vào ngục! ...Không, ta sẽ không bao giờ gặp lại ngươi nữa!',
    heartLine: 'Vương miện hồng xanh... Ta có cả trăm vương miện bằng vàng. Nhưng đây là chiếc đầu tiên ai đó làm cho ta bằng tay. (Công chúa ôm bạn, không nói thêm gì)',
    event: {
      name: 'Dạ tiệc lâu đài', cond: (S) => S.stats.duyen >= 70 && S.stats.tri >= 40 && S.time >= 17 * 60,
      hint: 'Khi đã là người yêu, Duyên 70 và Trí 40, gặp công chúa sau 17 giờ.',
      lines: [
        ['n', '', 'Lâu đài mở dạ tiệc. Công chúa nắm tay bạn bước vào giữa đại sảnh, trước mặt cả triều đình.'],
        ['kieu', 'normal', 'Phụ vương, đây là người con chọn. Không phải hoàng tử nước nào cả.'],
        ['n', '', 'Nhà vua nhìn bạn từ đầu tới chân. Bạn cúi chào đúng lễ nghi, trả lời trôi chảy mọi câu hỏi.'],
        ['kieu', 'happy', 'Phụ vương gật đầu rồi! Ngài gật đầu rồi!'],
        ['kieu', 'blush', '...Cảm ơn ngươi. Không, cảm ơn... cậu. Đây là lần đầu tiên ta được tự chọn.'],
      ],
    },
    trueEnding: [
      'Lâu đài trên đồi tổ chức đám cưới linh đình nhất trăm năm. Cả làng được mời, kể cả lũ cừu nhà Tóc Mây.',
      'Công chúa Tóc Xoăn vẫn kiêu kỳ, vẫn ra lệnh cho mọi người. Nhưng mỗi tối, trong vườn hồng xanh, cô tháo vương miện vàng ra và đội chiếc vương miện hoa đã héo khô.',
      '"Ngươi là phò mã của ta," cô nói. Rồi khẽ hơn: "Và ta là của cậu."',
    ],
    budLine: 'Công chúa đã thông báo với cả lâu đài rằng bạn là "người được ta chiếu cố đặc biệt". Đó là cách cô nói "người yêu".',
    soulLine: 'Công chúa phong bạn làm "Hiệp sĩ cận vệ". Cô nói đó là chức vị cao nhất mà một thường dân có thể có. Rồi cô nói thêm, khẽ: "Và là người bạn duy nhất của ta."',
    echoShadow: 'Trên ban công lâu đài, công chúa Tóc Xoăn cầm chiếc quạt che mặt rất lâu. "Hừ. Ta không cần ngươi," cô nói, giọng run run.',
    fate: {
      lover: 'Công chúa vẫn gọi bạn là "phò mã tương lai", dù nhà vua chưa gật đầu.',
      best: 'Công chúa phong bạn làm hiệp sĩ cận vệ, người bạn duy nhất của cô trong lâu đài.',
      rejected: 'Công chúa nhận lời cầu hôn của hoàng tử nước láng giềng. Cô không mời bạn dự cưới.',
      broken: 'Bạn bị cấm bước vào lâu đài vĩnh viễn.',
      high: 'Công chúa thỉnh thoảng cải trang xuống làng, chỉ để "tình cờ" gặp bạn.',
      low: 'Công chúa Tóc Xoăn vẫn ngự trên lâu đài, xa vời như vì sao.',
    },
  },
};
const GIRL_IDS = Object.keys(GIRLS);

// ===== Lịch trình (phút trong ngày). days: thứ trong tuần 0..6 (bỏ trống = mọi ngày) =====
const SCHEDULE = {
  ha: [{ f: 360, t: 660, p: 'rung_san' }, { f: 660, t: 780, p: 'tiem' }, { f: 780, t: 1080, p: 'rung_san' }, { f: 1080, t: 1260, p: 'quan' }],
  ngan: [{ f: 360, t: 720, p: 'coixay' }, { f: 720, t: 960, p: 'thuvien' }, { f: 960, t: 1140, p: 'dong' }, { f: 1200, t: 1440, p: 'doihoa' }],
  tuyet: [{ f: 360, t: 720, p: 'vuon' }, { f: 720, t: 900, p: 'cho', days: [0, 2, 4] }, { f: 720, t: 900, p: 'vuon', days: [1, 3, 5, 6] }, { f: 900, t: 1140, p: 'vuon' }, { f: 1140, t: 1320, p: 'hodem' }],
  suong: [{ f: 480, t: 960, p: 'choi' }, { f: 960, t: 1080, p: 'thuvien' }, { f: 1080, t: 1320, p: 'vongnam' }],
  thuy: [{ f: 360, t: 600, p: 'ben' }, { f: 600, t: 840, p: 'hodong' }, { f: 900, t: 1200, p: 'ben' }, { f: 1200, t: 1380, p: 'doihoa', days: [2, 5, 6] }],
  cuc: [{ f: 360, t: 840, p: 'tiem' }, { f: 840, t: 1020, p: 'cho' }, { f: 1020, t: 1320, p: 'quan' }],
  kieu: [{ f: 540, t: 1020, p: 'vuonld' }, { f: 1020, t: 1200, p: 'quangtruong', days: [5, 6] }, { f: 1020, t: 1200, p: 'vuonld', days: [0, 1, 2, 3, 4] }],
};
// Vị trí đứng (ô) của từng cô ở từng địa điểm
const GIRL_POS = {
  ha: { rung_san: [12, 41], tiem: [49, 28], quan: [59, 28] },
  ngan: { coixay: [89, 27], thuvien: [62, 28], dong: [79, 34], doihoa: [86, 62] },
  tuyet: { vuon: [22, 49], cho: [53, 39], hodem: [42, 54] },
  suong: { choi: [13, 22], thuvien: [67, 28], vongnam: [15, 41] },
  thuy: { ben: [54, 50], hodong: [64, 54], doihoa: [82, 63] },
  cuc: { tiem: [44, 28], cho: [48, 36], quan: [54, 28] },
  kieu: { vuonld: [50, 10], quangtruong: [55, 38] },
};
const FESTIVAL_POS = { ha: [48, 39], ngan: [56, 40], tuyet: [45, 37], suong: [58, 37], thuy: [54, 41], cuc: [50, 40], kieu: [52, 35] };

// ===== Táo Ngọt: lời thoại cho tuyến bạn bè =====
const TUYET_FRIEND = {
  clear: [
    ['tuyet', 'normal', '...Như một người bạn.'],
    ['tuyet', 'yan', '(Táo Ngọt im lặng rất lâu. Ngón tay cô siết chặt quả táo đến mức móng tay hằn vào vỏ.)'],
    ['tuyet', 'sad', 'Không ai từng nói thật với mình như vậy. Mẹ kế luôn mỉm cười rồi đưa táo cho mình.'],
    ['tuyet', 'normal', 'Cậu thì không mỉm cười. Cậu nói thẳng. ...Vậy mình sẽ tin cậu. Mình sẽ làm bạn của cậu. Một người bạn tốt.'],
  ],
  rejectSoft: [
    ['tuyet', 'sad', 'Làm bạn... ừm. Bạn thì vẫn được gặp nhau, đúng không? Vẫn được uống trà cùng nhau?'],
    ['tuyet', 'normal', 'Vậy thì được. Mình sẽ không đứng ngoài cửa sổ nhà cậu nữa. Mình hứa. ...Mình sẽ cố.'],
  ],
  tell: [
    ['tuyet', 'yan', '{X}. (Táo Ngọt lặp lại cái tên, rất chậm)'],
    ['tuyet', 'sad', 'Nếu người khác kể chuyện này cho mình, chắc mình sẽ ghét người đó lắm. Ghét cả {X} nữa.'],
    ['tuyet', 'normal', 'Nhưng cậu tự nói. Cậu đi tận tới đây chỉ để nói với mình. ...Vậy mình sẽ cố mừng cho cậu. Thật đấy.'],
  ],
  tea: {
    kieu: {
      intro: 'Bạn rủ Công chúa Tóc Xoăn tới vườn táo. Táo Ngọt bày thêm một tách trà thứ ba, tay hơi run.',
      lines: [
        ['kieu', 'angry', 'Ta tới đây chỉ vì ngươi nài nỉ thôi đấy, {P}. Ta với con bé này... đã lâu không nói chuyện.'],
        ['tuyet', 'normal', 'Từ hôm mình bị đuổi khỏi lâu đài. Chị họ vẫn thích trà hoa hồng chứ?'],
        ['kieu', 'blush', '...Ngươi còn nhớ? (Công chúa xoay tách trà rất lâu) Hôm đó ta không cản được mẹ kế. Ta xin lỗi.'],
        ['tuyet', 'sad', 'Mình tưởng cả lâu đài đều muốn mình ngủ mãi.'],
        ['kieu', 'angry', 'Ngốc! Ta đã khóc cả tuần! ...Thứ Bảy này lại pha trà cho ta. Đây là lệnh của công chúa.'],
        ['tuyet', 'happy', '(Táo Ngọt bật cười, một tiếng cười trong trẻo bạn chưa từng nghe.) Vâng, thưa công chúa.'],
      ],
    },
    cuc: {
      intro: 'Bạn rủ Bánh Mật tới vườn táo. Cô ấy mang theo cả một giỏ bánh, còn Táo Ngọt bày thêm một tách trà thứ ba.',
      lines: [
        ['cuc', 'happy', 'Oa, vườn táo đẹp quá! Mình mang bánh táo làm từ táo của cậu nè, Táo Ngọt!'],
        ['tuyet', 'normal', 'Bánh Mật. Cậu cười với {P} nhiều quá đấy.'],
        ['cuc', 'happy', 'Thì mình cũng cười với cậu nè! Cười thật to luôn! (Bánh Mật nhe răng cười, dính cả vụn bánh)'],
        ['tuyet', 'blush', '...Cậu cười với mình?'],
        ['cuc', 'happy', 'Ừ! Từ mai mình ghé mua táo mỗi sáng nha. Mình cần người nếm thử bánh mới, mà cậu biết táo ngon nhất làng.'],
        ['tuyet', 'happy', 'Mỗi sáng... Vậy mình sẽ để dành quả đỏ nhất. Cho cậu, Bánh Mật.'],
      ],
    },
  },
};

// ===== KẾT CỤC =====
const SPECIAL_ENDINGS = {
  apple: {
    name: 'Giấc ngủ dưới gốc táo', bad: true,
    text: [
      'Đêm giao thừa, có tiếng gõ cửa. Táo Ngọt đứng đó, tay cầm một giỏ táo đỏ au.',
      '"Cậu mệt rồi," cô nói dịu dàng. "Ăn một quả đi. Rồi ngủ. Ngủ thật lâu. Ở đó không có ai khác, chỉ có mình thôi."',
      'Sáng hôm sau, làng không ai thấy bạn nữa. Chỉ có vườn táo bìa rừng mọc thêm một cây non. Táo Ngọt ngồi cạnh nó mỗi ngày, hát ru rất khẽ.',
      '(Ám ảnh của Táo Ngọt đã vượt quá giới hạn.)',
    ],
  },
  sandcastle: {
    name: 'Lâu đài cát', bad: true,
    text: [
      'Đêm giao thừa, các cô gái đứng trước cửa nhà bạn. Không ai cười.',
      '"Chúng tôi nói chuyện với nhau rồi," một người lên tiếng. Rồi lần lượt từng người quay đi.',
      'Bạn đã xây những lời hứa như lâu đài cát. Con sóng tin đồn chỉ cần một đêm là cuốn sạch.',
      'Bạn rời làng trên con đường mây, một mình, với một năm ký ức không ai muốn giữ.',
    ],
  },
  crossroad: {
    name: 'Ngã ba đường',
    text: [
      'Đêm giao thừa, con đường mây hiện ra. Nó chỉ dẫn được hai người.',
      'Bạn đã trao trọn trái tim cho nhiều hơn một người, và may mắn thay, chưa ai biết. Nhưng con đường không cho phép đi chung với cả hai.',
      'Bạn phải chọn.',
    ],
  },
  twopaths: {
    name: 'Kẻ đi giữa hai dòng',
    text: [
      'Bạn có hơn một người yêu, và chẳng mối tình nào đủ sâu để giữ chân bạn.',
      'Đêm giao thừa, con đường mây hiện ra. Bạn đứng giữa ngã ba rất lâu, rồi đi tiếp một mình, vì không biết phải quay về phía nào.',
      'Có lẽ ở một câu chuyện khác, bạn sẽ học được cách chọn.',
    ],
  },
  friends_all: {
    name: 'Người bạn của muôn nhà',
    text: [
      'Không có đám cưới nào trong năm ấy. Nhưng trong buổi lễ tiễn bạn, cả bảy cô gái đều có mặt.',
      'Khăn Đỏ dúi vào tay bạn chiếc khăn đỏ. Tóc Mây tặng cuốn sổ. Táo Ngọt tặng giỏ táo (không độc). Mũ Nhọn tặng lọ thuốc. Vỏ Sò hát. Bánh Mật khóc to nhất. Công chúa ra lệnh cho bạn phải quay lại.',
      'Bạn quyết định không đi theo con đường mây nữa. Ngôi làng cổ tích có thêm một cư dân, và bảy người bạn thân.',
    ],
  },
  remarket: {
    name: 'Lữ khách thời không', hidden: true,
    text: [
      'Đêm giao thừa, con đường mây hiện ra. Nhưng bạn không bước lên. Bạn đi về phía nam, xuyên qua vườn táo, tới nơi ánh neon hồng tím vẫn còn sáng.',
      'Phù thủy X đã đứng đợi sẵn trước quầy. "Bốn mùa, cậu không hẹn hò ai, không tỏ tình với ai. Cậu chỉ mua, bán, mặc cả, và ngồi nghe ta kể chuyện về đồ cũ."',
      '"Ta cần một người cộng sự. Một người hiểu rằng món đồ cũ nào cũng đang đợi chủ mới. Chợ đồ cũ giữa các thời không đang thiếu người chạy đơn. Đi cùng ta chứ?"',
      'Bạn gật đầu. Cóc Hết Tiền nhảy phốc lên vai bạn. Lần đầu tiên, mí mắt nó không còn sụp xuống nữa.',
    ],
    after: [
      'Cổng thời không mở ra. Ở phía bên kia có tiếng xe máy, tiếng chuông ký túc xá, và một tấm biển quen thuộc: "ReMarket – Chợ đồ cũ Hòa Lạc".',
      'Câu chuyện cổ tích của bạn không khép lại bằng một đám cưới, mà bằng đơn hàng đầu tiên của một người buôn đồ cũ giữa các thời không.',
    ],
  },
  lonely: {
    name: 'Lữ khách cô đơn',
    text: [
      'Bốn mùa trôi qua như một giấc mơ trưa. Bạn đã gặp nhiều người, nhưng chưa thật sự quen ai.',
      'Đêm giao thừa, con đường mây hiện ra. Bạn bước đi. Phía sau, ngôi làng cổ tích mờ dần như chưa từng tồn tại.',
      'Có lẽ, lần sau, bạn sẽ dừng chân lâu hơn ở một khu vườn nào đó.',
    ],
  },
  harvest: {
    name: 'Mùa gặt bình yên',
    text: [
      'Một năm khép lại dưới tuyết trắng. Bạn không có người yêu, nhưng có những người bạn vẫy tay chào mỗi sáng.',
      'Bạn quyết định ở lại thêm một mùa gặt nữa. Có lẽ là hai. Ngôi nhà của bà vẫn ấm, và câu chuyện của bạn vẫn còn những trang trống.',
    ],
  },
};
function endingName(id) {
  if (SPECIAL_ENDINGS[id]) return SPECIAL_ENDINGS[id].name;
  const [kind, g] = id.split('_');
  const n = GIRLS[g] ? GIRLS[g].name : '';
  return { true: 'Cổ tích của ' + n, echo: 'Khúc vĩ thanh: ' + n, bud: 'Tình đầu chớm nở: ' + n, soul: 'Tri kỷ: ' + n }[kind] || id;
}
const ALL_ENDINGS = [...GIRL_IDS.map(g => 'true_' + g), ...GIRL_IDS.map(g => 'echo_' + g), ...GIRL_IDS.map(g => 'bud_' + g), ...GIRL_IDS.map(g => 'soul_' + g), 'crossroad', 'twopaths', 'sandcastle', 'apple', 'friends_all', 'harvest', 'lonely', 'remarket'];

// ===== ReMarket: phản ứng của từng cô gái khi được tặng đồ cũ =====
const USED_REACT = {
  ha: { mod: 0, expr: 'normal', line: 'Đồ cũ à? Hừ, tớ đâu phải tiểu thư kén cá chọn canh. Dùng tốt là được.' },
  ngan: { mod: 2, expr: 'happy', line: 'Đồ cũ... Món này từng thuộc về ai nhỉ? Mình thích những đồ vật đã có sẵn một câu chuyện.' },
  tuyet: { mod: -6, expr: 'yan', line: 'Ai đã chạm vào nó trước cậu? ...Không sao. Mình sẽ lau sạch. Lau thật sạch dấu tay của người đó.' },
  suong: { mod: 0, expr: 'cold', line: 'Hàng ReMarket. Rẻ hơn một nửa, công năng còn chín phần. Lựa chọn hợp lý.' },
  thuy: { mod: 1, expr: 'blush', line: '(Vỏ Sò vuốt nhẹ món đồ) ...Nó cũ. Giống mấy viên sỏi dưới hồ. Mình thích đồ cũ.' },
  cuc: { mod: 1, expr: 'happy', line: 'Đồ cũ mà còn xinh ghê! Dùng lại đồ cũ là đáng yêu nhất luôn đó!' },
  kieu: { mod: -8, expr: 'angry', line: 'Đồ... đã qua tay kẻ khác?! Ngươi coi ta là ai, hả?! Ta là công chúa, không phải bãi đồ cũ!' },
};

// ===== NHÂN VẬT PHỤ (không phải đối tượng hẹn hò) =====
const NPCS = {
  x: {
    name: 'Phù thủy X', full: 'Phù thủy Tối Cao X',
    art: { hair: '#2a2240', hair2: '#ff2e93', style: 'long', eyes: '#00e5ff', skin: '#f6e2d6', outfit: '#181628', outfit2: '#ff2e93', acc: 'xhat' },
  },
};
const X_POS = [17, 64];
const REMARKET_URL = 'https://remarketvn.work/';

// ===== Lời thoại Phù thủy X (cốt truyện ẩn, không ảnh hưởng kết cục) =====
const X_INTRO = [
  ['n', '', 'Giữa khu rừng cổ tích, một khu chợ sáng rực ánh neon hồng tím hiện ra. Không ai trong làng nhớ nó có từ bao giờ.'],
  ['x', 'happy', 'Chào mừng đến ReMarket, khách lạ. Chợ đồ cũ giữa các thời không. Ta là X.'],
  ['p', '', 'X... là tên thật sao?'],
  ['x', 'normal', 'Ở đây món gì cũng có một quá khứ đã qua tay người khác. Cái tên cũng vậy. Cứ gọi ta là X.'],
  ['x', 'normal', 'Đồ ở đây rẻ hơn một nửa, nhưng mỗi món đều mang theo câu chuyện của chủ cũ. Có cô gái thích điều đó. Có cô thì... không. Chọn quà cho khéo nhé.'],
  ['x', 'happy', 'Muốn ký gửi đồ thì cứ mang tới. Ta không lấy một xu hoa hồng nào. Đó là luật của ReMarket, ở mọi thời không.'],
];
const X_GREET = [
  'Khách quen! Hôm nay lại đi săn đồ cũ à?',
  'Hàng mới về từ một thời không có tên là... "ký túc xá". Lạ nhỉ.',
  'Đừng nói với Mũ Nhọn là ta bán dao găm rẻ hơn chợ làng nhé.',
  'Đồ cũ không có lỗi. Chỉ là chưa gặp đúng chủ thôi.',
  'Ộp. ...À không, con cóc nói đấy.',
];
const X_STAGES = [
  [['x', 'normal', 'Ta à? Một phù thủy bán đồ cũ thôi.'],
   ['x', 'sad', 'Trước khi làm phù thủy, ta làm nghề... chạy đơn. Đi giao hàng cho người ta. Ở một nơi rất xa, xa hơn cả lâu đài trên đồi kia.'],
   ['p', '', 'Giao hàng bằng chổi bay sao?'],
   ['x', 'happy', 'Bằng xe đạp. Thôi, chuyện dài lắm. Mai ghé, ta kể tiếp.']],
  [['x', 'normal', 'Ở chỗ ta từng sống, người ta cũng mua bán đồ cũ cho nhau. Bàn học, nồi cơm, quạt mini, giáo trình...'],
   ['x', 'happy', 'Học trò mua đi bán lại, hẹn gặp xem hàng rồi mới trả tiền. Không ai mất một xu hoa hồng. Ta với mấy người bạn đã dựng nên cái chợ ấy.'],
   ['x', 'normal', 'Tên nó cũng là ReMarket. Trùng hợp nhỉ? ...Không, chẳng trùng hợp gì đâu.'],
   ['n', '', '(Quầy thời không đã mở. Ở đó bày những món đồ lạ chưa ai trong làng từng thấy.)']],
  [['x', 'sad', 'Một đêm, ta đi giao đơn ngang qua cánh đồng gần ký túc xá. Trời có mưa sao băng.'],
   ['x', 'blush', 'Ta lỡ ước một điều ngớ ngẩn: "Ước gì có một cái chợ đồ cũ cho cả những thế giới trong truyện cổ tích."'],
   ['x', 'normal', 'Tỉnh dậy thì đã nằm giữa khu rừng này, tay vẫn ôm thùng hàng. Trong thùng là một cái quạt mini.'],
   ['x', 'normal', '...Có những chuyện chỉ kể được khi trời tối. Lần sau ghé lúc đêm xuống nhé.']],
];
const X_REVEAL = [
  ['n', '', 'Biển hiệu neon chập chờn. Những cổng thời không nhỏ quanh chợ đồng loạt sáng lên, như một bầu trời sao thu nhỏ.'],
  ['x', 'normal', 'Cậu muốn biết bí mật của ta, đúng không? Được. Coi như phí ký gửi.'],
  ['n', '', 'Phù thủy X tháo mũ. Bà rút từ trong áo choàng ra một tấm thẻ nhựa đã mòn góc. Trên thẻ ghi: "Thẻ ký túc xá".'],
  ['x', 'happy', 'Đây là ta. Hồi còn là sinh viên, còn đi chạy đơn, còn thức trắng cùng bạn bè dựng chợ đồ cũ cho cả vùng Hòa Lạc.'],
  ['x', 'normal', 'Ở thế giới này, ta học được phép mở những cổng thời không nhỏ xíu. Chỉ đủ để chuyền một cái quạt, một cuốn sách, một chiếc hộp nhạc cũ từ thế giới này sang thế giới khác.'],
  ['x', 'blush', 'Nên giờ ta là người sáng lập ReMarket ở cả hai nơi: ở hiện tại của ta, và ở trong câu chuyện này. Người trung gian bán đồ cũ giữa các thời không.'],
  ['x', 'happy', 'Đồ cũ chẳng bao giờ thật sự cũ, khách ạ. Nó chỉ đang chờ người chủ tiếp theo. Giống như những câu chuyện vậy.'],
  ['x', 'normal', 'Giữ tấm thẻ này đi. Và đừng kể với ai nhé. Nhất là Mũ Nhọn. Con bé đó mà biết ta từng là sinh viên chạy đơn thì ta mất hết uy nghiêm.'],
  ['x', 'happy', 'À, nếu có ngày cậu quay về được thời không của mình, ghé ReMarket nhé: remarketvn.work. Nhớ là 0đ hoa hồng.'],
  ['n', '', '🐸 Bạn đã khám phá bí mật của Phù thủy X. (Bí mật này không ảnh hưởng tới câu chuyện hay các kết cục.)'],
];
const TOAD_LINES = [
  'Ộp. (Con cóc nhìn bạn bằng đôi mí mắt sụp, mệt mỏi như vừa hết tiền.)',
  'Ộp... đơn... hàng... (Hình như nó vừa nói "đơn hàng"?)',
  'Ộp. Ka. Tê. Xích. Ộp. (Nó cứ lặp đi lặp lại ba chữ cái, như tên một nơi nào đó.)',
  'Ộp. Hòa. Lạc. Ộp. (Con cóc ngáp một cái thật dài rồi ngủ gục.)',
  'Ộp! (Con cóc nháy mắt với bạn. Nó biết là bạn đã biết.)',
];

// ===== Câu hỏi trò chuyện bổ sung (mỗi cô 10 câu) =====
const EXTRA_TALK = {
  ha: [
    { q: 'Bánh Mật lại kể chuyện về cậu với tớ. Cậu làm gì mà nó cười suốt vậy?', a: [['Sao, cậu muốn tớ làm cậu cười như thế à?', 2], ['Tớ chỉ khen bánh ngon thôi.', 1], ['Chuyện đó đâu liên quan tới cậu.', -1]] },
    { q: 'Tớ đang tập bắn cung bằng tay trái. Đừng có cười!', a: [['Cậu tập chăm thế, chắc chắn sẽ giỏi.', 2], ['Để tớ đứng xa ra một chút.', 1], ['Ha ha, trượt rồi kìa!', -1]] },
    { q: 'Hôm nay trời đẹp. ...Không phải tớ muốn đi dạo với cậu đâu nhé!', a: [['Vậy tớ đi dạo cạnh cậu nhé, tình cờ thôi.', 2], ['Ừ, tớ biết mà.', 1], ['Vậy thôi, tớ đi một mình.', -1]] },
    { q: 'Cậu có sợ bóng tối không? Rừng ban đêm đáng sợ lắm đấy.', a: [['Có cậu đi cùng thì tớ không sợ.', 2], ['Hơi hơi.', 1], ['Chuyện nhỏ, tớ chẳng sợ gì.', -1]] },
  ],
  ngan: [
    { q: 'Cậu có tin trên mặt trăng có người sống không?', a: [['Có. Chắc họ cũng đang ngắm chúng ta.', 2], ['Có thể là thỏ.', 1], ['Không, trên đó chỉ có đá.', -1]] },
    { q: 'Lũ cừu hôm nay không chịu về chuồng. Chắc tụi nó cũng muốn ngắm hoàng hôn.', a: [['Vậy mình ngồi ngắm cùng tụi nó đi.', 2], ['Để mình lùa giúp cậu.', 1], ['Cừu thì biết gì hoàng hôn.', -1]] },
    { q: 'Mình vừa viết một câu thơ: "Gió đi qua đồng, để lại mùi nắng." Có kỳ không?', a: [['Đẹp lắm. Mình ngửi thấy cả mùi nắng.', 2], ['Hay, nhưng hơi ngắn.', 1], ['Gió thì làm gì có mùi.', -1]] },
    { q: 'Nếu một ngày phải rời làng, cậu sẽ mang theo điều gì?', a: [['Những câu chuyện cậu kể.', 2], ['Một bông hoa dại.', 1], ['Chẳng gì cả, đi cho nhẹ.', -1]] },
  ],
  tuyet: [
    { q: 'Mình vừa học làm mứt táo. Cậu sẽ ăn hết chứ? Hết sạch?', a: [['Hết sạch, không chừa một miếng.', 2], ['Mình ăn một nửa thôi nhé.', 1], ['Mình không thích mứt.', -1]] },
    { q: 'Có ai từng tặng hoa cho cậu chưa? Ai vậy?', a: [['Chưa ai cả. Mình chỉ muốn nhận từ cậu.', 2], ['Mẹ mình thôi.', 1], ['Nhiều người lắm.', -1]] },
    { q: 'Đêm qua mình mơ thấy cậu đi mất. Mình đã khóc. Cậu sẽ không đi chứ?', a: [['Mình vẫn ở đây mà.', 2], ['Chỉ là mơ thôi.', 1], ['Ai rồi cũng phải đi.', -1]] },
    { q: 'Mình nuôi một con quạ. Nó canh chừng mọi thứ cho mình. Kể cả cậu.', a: [['Vậy nhờ nó gửi lời chào của mình nhé.', 2], ['Con quạ... dễ thương đấy.', 1], ['Thế là theo dõi người ta rồi!', -1]] },
  ],
  suong: [
    { q: 'Mèo Mun nói cậu hay nhìn vào chòi mỗi khi đi ngang. Có việc gì?', a: [['Chỉ muốn xem cậu có ổn không.', 2], ['Tò mò thôi.', 1], ['Con mèo nói dối.', -1]] },
    { q: 'Giả thuyết: con người cần nhau để tồn tại. Cậu đồng ý chứ?', a: [['Đồng ý. Tôi đang kiểm chứng điều đó với cậu.', 2], ['Một phần.', 1], ['Một mình vẫn sống tốt.', -1]] },
    { q: 'Đây là thuốc ngủ ngon. Tôi pha thử. Cậu dùng không?', a: [['Cảm ơn, tôi sẽ uống trước khi ngủ.', 2], ['Có tác dụng phụ không?', 1], ['Thôi, tôi không dám.', -1]] },
    { q: 'Các vì sao cách chúng ta hàng nghìn năm ánh sáng. Cậu có thấy mình nhỏ bé không?', a: [['Nhỏ bé, nhưng đứng cạnh cậu thì không cô đơn.', 2], ['Hơi hơi.', 1], ['Không, tôi chẳng nghĩ mấy chuyện đó.', -1]] },
  ],
  thuy: [
    { q: '(Vỏ Sò đưa cho bạn một viên sỏi tròn nhẵn)', a: [['(Cất viên sỏi vào túi áo) Mình sẽ giữ nó.', 2], ['Viên sỏi đẹp ghê.', 1], ['Sỏi để làm gì?', -1]] },
    { q: 'Cậu... biết bơi không?', a: [['Không giỏi lắm. Cậu dạy mình nhé?', 2], ['Biết chút chút.', 1], ['Không, mình sợ nước.', -1]] },
    { q: 'Hôm nay... mình nói được với bà bán cá ba câu. Kỷ lục.', a: [['Giỏi quá! Mình tự hào về cậu.', 2], ['Tiến bộ rồi đó.', 1], ['Mới ba câu thôi à?', -1]] },
    { q: 'Mặt hồ giống gương. Nhưng gương thì không nói dối. Hồ thì có.', a: [['Hồ nói dối điều gì vậy?', 2], ['Nghe như một câu đố.', 1], ['Mình không hiểu.', -1]] },
  ],
  cuc: [
    { q: 'Mình đang nghĩ công thức bánh mới! Bánh vị... cậu! Hì hì, đùa đó!', a: [['Vị đó chắc ngọt lắm.', 2], ['Bánh vị gì cơ?', 1], ['Nghe kỳ quá.', -1]] },
    { q: 'Hôm nay có bà cụ không đủ tiền mua bánh, mình tặng luôn. Mình có ngốc không?', a: [['Không, cậu tốt bụng lắm.', 2], ['Hơi lỗ, nhưng ổn mà.', 1], ['Ngốc thật, buôn bán kiểu gì vậy.', -1]] },
    { q: 'Cậu thích mùa nào nhất? Mình thích mùa thu, vì có hạt dẻ!', a: [['Mùa hạ, vì có cậu.', 2], ['Mùa xuân.', 1], ['Mùa nào cũng như nhau.', -1]] },
    { q: 'Khăn Đỏ bảo mình nói nhiều quá. Cậu có thấy phiền không?', a: [['Không, nghe cậu nói là vui nhất.', 2], ['Một chút thôi.', 1], ['Có, hơi ồn thật.', -1]] },
  ],
  kieu: [
    { q: 'Hôm nay ta trốn học lễ nghi. Nếu ai hỏi, ngươi không thấy ta.', a: [['Thần không thấy gì cả, thưa công chúa.', 2], ['Trốn học là không tốt đâu.', 1], ['Để tôi đi mách lính gác.', -1]] },
    { q: 'Thường dân các ngươi ăn gì vào bữa sáng?', a: [['Bánh của Bánh Mật. Mai tôi mang cho cậu.', 2], ['Cơm với rau.', 1], ['Ăn gì kệ chúng tôi.', -1]] },
    { q: 'Ta có ba trăm chiếc váy. Nhưng chẳng chiếc nào để mặc đi chơi.', a: [['Vậy mặc chiếc nào cậu cũng đẹp.', 2], ['Ba trăm chiếc vẫn thiếu à?', 1], ['Thật xa xỉ.', -1]] },
    { q: 'Ngươi nghĩ ta có thể làm một cô gái bình thường trong một ngày không?', a: [['Được. Mai ta đi chợ như người thường nhé.', 2], ['Cứ thử xem.', 1], ['Không, cậu kiêu quá.', -1]] },
  ],
};
for (const id in EXTRA_TALK) GIRLS[id].talk.push(...EXTRA_TALK[id]);

// ===== Sinh nhật =====
const BIRTHDAYS = { tuyet: 4, ha: 9, ngan: 15, thuy: 18, cuc: 24, suong: 33, kieu: 37 };
const BDAY_LINE = {
  ha: 'S-sinh nhật tớ? Ai nói cho cậu biết?! ...Cảm ơn. Thật đấy.',
  ngan: 'Sinh nhật mình trùng đêm mưa sao băng. Năm nay có thêm cậu. Mình chẳng cần ước gì nữa.',
  tuyet: 'Cậu nhớ sinh nhật mình. Chỉ cậu thôi. Mình sẽ nhớ điều này... mãi mãi.',
  suong: 'Sinh nhật là một mốc thời gian vô nghĩa. ...Nhưng quà của cậu thì không vô nghĩa.',
  thuy: '(Vỏ Sò ôm món quà, mắt đỏ hoe) ...Lần đầu tiên... có người nhớ.',
  cuc: 'Waaa cậu nhớ sinh nhật mình! Hôm nay mình tặng bánh miễn phí cho cả làng, vì vui quá!',
  kieu: 'Đương nhiên ngươi phải nhớ sinh nhật ta! ...Nhưng món quà này là món ta thích nhất năm nay.',
};

// ===== Nhờ vả =====
const REQUESTS = {
  ha: { items: ['mat_ong', 'long_vu', 'thit_kho'], line: 'Này... nếu cậu tiện thì kiếm giùm tớ {I}. Không gấp đâu! Nhưng trong {D} ngày nhé.', thanks: 'Cậu kiếm được thật à? ...Hừ, cũng được việc đấy. Cảm ơn.' },
  ngan: { items: ['hoa_dai', 'but_long', 'tra'], line: 'Mình... muốn nhờ cậu một chuyện nhỏ. Cậu tìm giúp mình {I} được không? Trong {D} ngày thôi.', thanks: 'Cậu nhớ lời mình nhờ... Mình sẽ viết chuyện này vào sổ.' },
  tuyet: { items: ['hoa_hong', 'banh_tao', 'ruy_bang'], line: 'Mang cho mình {I} nhé. Chỉ cậu thôi. Mình đợi {D} ngày.', thanks: 'Cậu mang đến thật. Cậu không bao giờ làm mình thất vọng. Đừng bao giờ.' },
  suong: { items: ['nam', 'mat_ong', 'nen_thom'], line: 'Thí nghiệm cần {I}. Hạn: {D} ngày. Tôi nhờ cậu vì cậu đáng tin. Không có lý do nào khác.', thanks: 'Đúng loại, đúng hạn. Độ tin cậy của cậu: tăng.' },
  thuy: { items: ['keo', 'hoa_dai', 'ngoc_trai'], line: '(Vỏ Sò đưa một mẩu giấy nhỏ) "{I}... được không? {D} ngày."', thanks: '(Vỏ Sò cúi đầu thật sâu, rồi mỉm cười) ...C-cảm ơn cậu.' },
  cuc: { items: ['mat_ong', 'hoa_dai', 'keo'], line: 'Cứu mình với! Mình hết {I} để làm bánh rồi! Trong {D} ngày cậu kiếm giúp nha!', thanks: 'Cậu là vị cứu tinh của tiệm bánh! Ôm một cái nào!' },
  kieu: { items: ['hoa_hong', 'ruy_bang', 'guong'], line: 'Ta ra lệnh cho ngươi tìm {I} dâng lên ta. Hạn {D} ngày!', thanks: 'Tốt lắm. Ngươi làm việc chu đáo hơn cả ba mươi thị nữ của ta.' },
};

// ===== Các cô gái trò chuyện với nhau =====
const BANTER = {
  'ha|cuc': [['cuc', 'happy', 'Khăn Đỏ ơi! Là {P} đó! Người mình kể với cậu nè!'], ['ha', 'angry', 'Bánh Mật! Ai hỏi cậu đâu!'], ['cuc', 'happy', 'Hì hì, vậy mà tối qua ai hỏi mình "{P} thích bánh gì" ta~'], ['ha', 'blush', 'I-im đi! Tớ hỏi để... để biết đường tránh!']],
  'ngan|thuy': [['ngan', 'normal', 'Vỏ Sò, đây là {P}. Người mình hay kể đó.'], ['thuy', 'blush', '...(Vỏ Sò nấp sau lưng Tóc Mây, vẫy tay rất nhỏ)'], ['ngan', 'happy', 'Cậu ấy bảo cậu dễ thương. Vỏ Sò nói vậy đó, bằng tiếng của cá.'], ['thuy', 'blush', '...Tóc Mây!']],
  'ngan|cuc': [['cuc', 'happy', 'Tóc Mây! Mình đổi bánh táo lấy len của cậu nha!'], ['ngan', 'happy', 'Ừm... cuộn len mềm nhất mình để dành cho cậu đó.'], ['cuc', 'happy', '{P}, cậu biết không, Tóc Mây viết truyện hay lắm! Có cả nhân vật giống cậu luôn!'], ['ngan', 'blush', 'B-Bánh Mật! Đó là bí mật mà...']],
  'cuc|kieu': [['kieu', 'normal', 'Bánh Mật. Bánh tuần này của ngươi ngọt quá. Ta ăn hết ba cái mới biết.'], ['cuc', 'happy', 'Hì hì, vậy là công chúa thích rồi!'], ['kieu', 'blush', 'Ta không nói thế! ...Tuần sau làm thêm hai cái.'], ['cuc', 'happy', '{P} ơi, công chúa đang cải trang đó, cậu đừng nói với ai nha!']],
  'ha|kieu': [['kieu', 'angry', 'Thợ săn Khăn Đỏ! Ngươi bỏ việc ở lâu đài mà không xin phép ta!'], ['ha', 'angry', 'Tôi bỏ việc vì công chúa bắt tôi đi săn bướm cho người ngắm!'], ['kieu', 'blush', 'B-bướm thì sao! Bướm cũng là thú săn!'], ['ha', 'normal', '...{P}, cậu đừng có cười.']],
  'ha|tuyet': [['tuyet', 'normal', 'Khăn Đỏ. Cậu lại đi ngang vườn táo của mình.'], ['ha', 'normal', 'Đường săn đi qua đây. Tớ không hái quả nào đâu.'], ['tuyet', 'yan', 'Mình biết. Mình đếm rồi.'], ['ha', 'sad', '...{P}, đi thôi. Chỗ này lạnh gáy quá.']],
  'suong|tuyet': [['suong', 'cold', 'Táo Ngọt. Cậu lại mua thuốc ngủ. Liều gấp ba.'], ['tuyet', 'normal', 'Mình khó ngủ mà.'], ['suong', 'cold', 'Thuốc của tôi không dùng cho người khác. Ghi nhớ.'], ['tuyet', 'yan', 'Hi hi. Mình biết mà, Mũ Nhọn.']],
  'ha|suong': [['ha', 'normal', 'Mũ Nhọn, tớ mang thảo dược tới rồi. Ba bó.'], ['suong', 'cold', 'Hai bó rưỡi. Bó thứ ba thiếu một nửa.'], ['ha', 'angry', 'Tớ... tớ lấy nửa bó băng vết xước cho {P} thôi!'], ['suong', 'normal', '...Hợp lý. Tôi không trừ tiền.']],
  'tuyet|cuc': [['cuc', 'happy', 'Chào Táo Ngọt! Hôm nay mình mua táo của cậu làm bánh nha!'], ['tuyet', 'normal', '...Cậu cười với {P} nhiều quá đấy, Bánh Mật.'], ['cuc', 'sad', 'Ơ... mình cười với mọi người mà...'], ['tuyet', 'happy', 'Ừ. Mình biết. Táo của cậu đây. Quả đỏ nhất đấy.']],
};

// ================== THOẠI BỔ SUNG (đợt 2) ==================
const MORE_TALK = {
  ha: [
    { q: 'Cậu nghĩ con sói xám có biết hối hận không?', a: [['Biết đâu nó cũng chỉ đang đói và cô đơn.', 2], ['Sói thì làm gì biết hối hận.', 1], ['Ai quan tâm chuyện của con sói.', -1]] },
    { q: 'Tớ vừa sửa xong cây cung cũ của ông. Nhìn được không?', a: [['Đẹp lắm. Cậu khéo tay thật đấy.', 2], ['Trông chắc chắn đấy.', 1], ['Mua cây mới cho rồi.', -1]] },
    { q: 'Nếu cậu là con thú trong rừng, cậu muốn làm con gì?', a: [['Con cáo nhỏ chạy theo cậu đi săn.', 2], ['Con gấu, ngủ cả mùa đông.', 1], ['Con sói.', -1]] },
    { q: 'Hừ, sao cậu cứ nhìn cái khăn của tớ mãi thế?', a: [['Vì nó đẹp. Và người quàng nó cũng vậy.', 2], ['Tớ đang nghĩ cách đan một cái như thế.', 1], ['Nó bạc màu rồi kìa.', -1]] },
    { q: 'Tớ bị trầy tay lúc leo cây. Không đau! Đừng có lo!', a: [['(Lấy khăn tay băng lại cho cậu ấy)', 2], ['Lần sau cẩn thận nhé.', 1], ['Ừ, tớ không lo đâu.', -1]] },
    { q: 'Bánh Mật bảo tớ nên cười nhiều hơn. Cậu nghĩ sao?', a: [['Cậu cười hay không thì tớ vẫn thích nói chuyện với cậu.', 2], ['Cười một cái thử xem nào.', 1], ['Ừ, mặt cậu lúc nào cũng cau có.', -1]] },
  ],
  ngan: [
    { q: 'Nếu những đám mây có thể nói, cậu nghĩ chúng sẽ kể chuyện gì?', a: [['Chuyện về những nơi xa chúng từng bay qua.', 2], ['Chắc kể chuyện thời tiết.', 1], ['Mây không biết nói đâu.', -1]] },
    { q: 'Con cừu này tên là Tiến Sĩ. Nó khôn nhất đàn. Hôm qua mình đi lạc, nó dắt mình về tận cửa.', a: [['Tiến Sĩ trông thông thái thật đấy.', 2], ['Cừu mà dắt người à?', 1], ['Đi lạc mãi thế?', -1]] },
    { q: 'Cậu có hay mơ không? Mình mơ mỗi đêm, toàn những giấc mơ có màu.', a: [['Kể mình nghe giấc mơ đẹp nhất của cậu đi.', 2], ['Thỉnh thoảng thôi.', 1], ['Mình ngủ là ngủ, chẳng mơ gì.', -1]] },
    { q: 'Chỗ đông phàm nhân ồn ào quá. Ta... mình phải nắm tay áo cậu, kẻo lại đi lạc.', a: [['Cứ nắm đi, mình dẫn đường cho.', 2], ['Từ từ rồi sẽ quen thôi.', 1], ['Phàm nhân gì chứ.', -1]] },
    { q: 'Cuốn sách cậu thích nhất là gì?', a: [['Cuốn mà cậu sắp viết xong.', 2], ['Một cuốn truyện phiêu lưu.', 1], ['Mình không đọc sách.', -1]] },
    { q: 'Mùi cỏ khô sau mưa... mình muốn nhốt nó vào một cái lọ.', a: [['Ý hay. Mình sẽ đi tìm lọ cho cậu.', 2], ['Chắc khó lắm.', 1], ['Mùi thì nhốt kiểu gì được.', -1]] },
  ],
  tuyet: [
    { q: 'Cậu có biết táo có bao nhiêu hạt không? Mình đếm rồi. Mình đếm mọi thứ.', a: [['Vậy cậu đếm giúp mình số ngày mình quen nhau nhé.', 2], ['Chắc năm hay sáu hạt?', 1], ['Đếm mấy thứ đó làm gì?', -1]] },
    { q: 'Mình đã khâu một con búp bê giống cậu. Cậu muốn xem không?', a: [['Muốn chứ. Chắc cậu khâu khéo lắm.', 2], ['Ừm... được thôi.', 1], ['Không, cảm ơn.', -1]] },
    { q: 'Người ta bảo mình kỳ lạ. Cậu có thấy vậy không?', a: [['Cậu đặc biệt, không phải kỳ lạ.', 2], ['Ai cũng có chút kỳ lạ mà.', 1], ['Ừ, hơi hơi.', -1]] },
    { q: 'Cậu sẽ ăn tối ở đâu hôm nay? Với ai?', a: [['Nếu cậu mời thì ở đây, với cậu.', 2], ['Chắc ở nhà một mình.', 1], ['Bí mật.', -1]] },
    { q: 'Hôm nay mình buộc tóc bằng dải ruy băng mới. Cậu nhận ra không?', a: [['Nhận ra ngay. Màu đỏ hợp với cậu lắm.', 2], ['À, có vẻ khác khác.', 1], ['Không để ý.', -1]] },
    { q: 'Mình thích những thứ không bao giờ thay đổi. Cậu sẽ không thay đổi chứ?', a: [['Với cậu thì không.', 2], ['Ai cũng thay đổi chút ít.', 1], ['Thay đổi mới là cuộc sống.', -1]] },
  ],
  suong: [
    { q: 'Mèo Mun hôm nay không chịu ăn. Theo cậu là do đâu?', a: [['Có lẽ nó nhớ cậu khi cậu mải pha thuốc.', 2], ['Chắc nó kén ăn.', 1], ['Mèo thì kệ nó.', -1]] },
    { q: 'Thuốc này đổi màu theo cảm xúc người cầm. Thử đi.', a: [['(Cầm lọ thuốc, nó chuyển sang màu hồng)', 2], ['(Cầm lọ thuốc, nó giữ màu xanh)', 1], ['Thôi, tôi không muốn bị đọc vị.', -1]] },
    { q: 'Tôi không biết nấu ăn. Mọi thứ tôi nấu đều biến thành thuốc.', a: [['Vậy để tôi nấu cho cậu.', 2], ['Thuốc ăn được không?', 1], ['Thật vô dụng.', -1]] },
    { q: 'Cậu là người thứ ba trong năm nay bước vào chòi mà không run.', a: [['Vì tôi biết cậu không đáng sợ.', 2], ['Hai người kia là ai?', 1], ['Tôi có run mà, cậu không thấy thôi.', -1]] },
    { q: 'Tôi đọc được rằng nắm tay làm giảm lo âu. Tôi cần dữ liệu.', a: [['(Đưa tay ra) Cứ lấy dữ liệu đi.', 2], ['Cậu đang lo âu à?', 1], ['Đọc trong sách là đủ rồi.', -1]] },
    { q: 'Mưa làm hỏng thảo dược phơi ngoài sân. Tôi không buồn. Chỉ là... tiếc.', a: [['Mai tôi đi hái lại cùng cậu.', 2], ['Lần sau che lại nhé.', 1], ['Chuyện nhỏ thôi mà.', -1]] },
  ],
  thuy: [
    { q: '...Cậu thích màu gì? (Vỏ Sò hỏi rất nhỏ)', a: [['Màu xanh của hồ. Giống tóc cậu.', 2], ['Màu đỏ.', 1], ['Sao lại hỏi vậy?', -1]] },
    { q: 'Bông... hôm nay đẻ trứng rồi. Mình sắp làm bà ngoại cá.', a: [['Chúc mừng bà ngoại cá!', 2], ['Ồ, nhiều trứng không?', 1], ['Rồi sao nữa?', -1]] },
    { q: 'Mình viết thư cho cậu... nhưng chưa dám đưa. (Vỏ Sò giấu lá thư sau lưng)', a: [['Khi nào cậu sẵn sàng thì đưa mình nhé.', 2], ['Cho mình xem đi mà.', 1], ['(Giật lấy lá thư)', -1]] },
    { q: 'Những ngày mưa... mặt hồ có nhiều vòng tròn. Mình thích đếm chúng.', a: [['Vậy hôm nào mưa mình đếm cùng cậu.', 2], ['Chắc đếm không xuể đâu.', 1], ['Mưa thì nên ở nhà.', -1]] },
    { q: 'Cậu... có thấy mình làm phiền cậu không?', a: [['Không bao giờ.', 2], ['Không đâu, đừng lo.', 1], ['Thỉnh thoảng.', -1]] },
    { q: '(Vỏ Sò ngân nga một giai điệu rất khẽ, rồi đỏ mặt dừng lại)', a: [['Hát tiếp đi. Mình nghe mà.', 2], ['Bài gì vậy?', 1], ['Sao tự nhiên hát?', -1]] },
  ],
  cuc: [
    { q: 'Cậu đoán xem hôm nay mình bán được bao nhiêu cái bánh? Gợi ý: nhiều lắm!', a: [['Một trăm cái! Cậu giỏi nhất!', 2], ['Hai mươi cái?', 1], ['Không biết, không quan tâm.', -1]] },
    { q: 'Mình định đặt tên bánh mới theo tên một người. Cậu nghĩ nên đặt tên ai?', a: [['Tên cậu. Bánh ngon thì phải mang tên người làm.', 2], ['Tên Khăn Đỏ đi.', 1], ['Đặt tên bánh nghe sến quá.', -1]] },
    { q: 'Ôi, mình làm rơi cả rổ trứng rồi! Huhu...', a: [['(Giúp cô ấy dọn dẹp) Không sao, có mình đây.', 2], ['May mà chưa vỡ hết.', 1], ['Hậu đậu quá.', -1]] },
    { q: 'Cậu có biết bí quyết làm bánh ngon là gì không? Là thương người ăn bánh đó!', a: [['Vậy bánh của cậu ngon vì cậu thương cả làng.', 2], ['Mình tưởng là bơ.', 1], ['Nghe sến quá.', -1]] },
    { q: 'Mai là chợ phiên! Cậu đi chợ với mình không? Đi đi mà!', a: [['Đi chứ! Mình xách giỏ cho.', 2], ['Để xem đã.', 1], ['Chợ đông lắm, thôi.', -1]] },
    { q: 'Đôi khi mình cười cả ngày nên tối về mỏi má lắm. Hì hì.', a: [['Với mình thì cậu không cần cố cười đâu.', 2], ['Cười nhiều thì trẻ lâu mà.', 1], ['Vậy đừng cười nữa.', -1]] },
  ],
  kieu: [
    { q: 'Thị nữ nói ngươi đã đứng trước cổng lâu đài rất lâu hôm qua. Ngươi chờ ai?', a: [['Chờ được gặp người.', 2], ['Tôi chỉ đi ngang qua.', 1], ['Thị nữ nhìn nhầm rồi.', -1]] },
    { q: 'Ta học đàn hạc mười năm. Ngươi có muốn nghe không? Không có lựa chọn "không".', a: [['Thần rất muốn nghe.', 2], ['Vậy là phải nghe rồi.', 1], ['Có thể chọn "không" không?', -1]] },
    { q: 'Hôm nay vương miện của ta nặng quá. Ngươi cầm giúp ta một lát.', a: [['(Cẩn thận đỡ lấy vương miện) Thần sẽ giữ nó an toàn.', 2], ['Nặng thật đấy.', 1], ['Tự cầm đi.', -1]] },
    { q: 'Phụ vương bảo ta phải biết thương dân. Ngươi là dân. Vậy ta... phải thương ngươi?', a: [['Thần sẽ cố xứng đáng với điều đó.', 2], ['Logic hay đấy.', 1], ['Không cần đâu.', -1]] },
    { q: 'Ngươi có biết ta ghét điều gì nhất không? Bị coi như món đồ trang trí.', a: [['Cậu là người, không phải đồ trang trí.', 2], ['Ai dám coi người như vậy?', 1], ['Nhưng cậu đẹp như món đồ trang trí mà.', -1]] },
    { q: 'Dạ tiệc tối qua chán chết. Ai cũng chỉ khen váy của ta.', a: [['Lần sau tôi sẽ khen nụ cười của cậu.', 2], ['Váy đẹp thật mà.', 1], ['Thì cậu mặc đẹp nên họ khen thôi.', -1]] },
  ],
};
for (const id in MORE_TALK) GIRLS[id].talk.push(...MORE_TALK[id]);

// Câu hỏi chỉ dành cho người yêu
const LOVER_TALK = {
  ha: [
    { q: 'Này... người yêu thì phải làm gì nhỉ? Tớ chưa yêu ai bao giờ.', a: [['Cứ là chính cậu thôi. Thế là đủ.', 2], ['Nắm tay, đi dạo, ăn bánh?', 1], ['Tớ cũng không biết.', -1]] },
    { q: 'Cậu không được kể với ai là tớ đã khóc lúc cậu tặng quà đâu đấy!', a: [['Đó là bí mật của riêng hai đứa mình.', 2], ['Cậu có khóc à? Tớ không thấy.', 1], ['Tớ kể với Bánh Mật rồi.', -1]] },
    { q: 'Nếu một ngày tớ đi săn mà không về... cậu sẽ làm gì?', a: [['Tớ sẽ vào rừng đưa cậu về. Bằng mọi giá.', 2], ['Đừng nói gở thế.', 1], ['Thì tớ buồn một thời gian.', -1]] },
  ],
  ngan: [
    { q: 'Trong truyện của mình, cậu muốn cái kết thế nào cho hai đứa?', a: [['Không cần kết. Cứ viết mãi thôi.', 2], ['Một đám cưới trên đồi hoa.', 1], ['Tùy cậu.', -1]] },
    { q: 'Mình đã học thuộc nhịp thở của cậu khi cậu ngủ gật bên cối xay gió.', a: [['Vậy lần sau mình sẽ ngủ gật lâu hơn.', 2], ['Mình ngáy không?', 1], ['Hơi kỳ đấy.', -1]] },
    { q: 'Cậu có thấy mình nói nhiều hơn từ khi yêu cậu không?', a: [['Có. Và mình thích nghe từng chữ.', 2], ['Một chút.', 1], ['Không để ý.', -1]] },
  ],
  tuyet: [
    { q: 'Từ giờ cậu chỉ ăn táo của mình thôi nhé. Táo ở chợ không sạch.', a: [['Ừ, táo của cậu là ngon nhất.', 2], ['Thỉnh thoảng ăn táo chợ cũng được mà.', 1], ['Mình thích ăn gì thì ăn chứ.', -1]] },
    { q: 'Mình đã khắc tên hai đứa lên thân cây táo già nhất. Khắc sâu lắm.', a: [['Vậy cây táo sẽ nhớ hai đứa mãi mãi.', 2], ['Cây có đau không?', 1], ['Làm vậy hại cây đấy.', -1]] },
    { q: 'Cậu ngủ có ngon không? Đêm qua mình thấy đèn phòng cậu tắt lúc 23 giờ 14 phút.', a: [['Ngon lắm. Mơ thấy cậu.', 2], ['Sao cậu biết?!', 1], ['Đừng theo dõi mình nữa.', -1]] },
  ],
  suong: [
    { q: 'Theo nghiên cứu, người yêu nhau nên gọi nhau bằng tên thân mật. Đề xuất của cậu?', a: [['Bông Tuyết Nhỏ.', 2], ['Cứ gọi Mũ Nhọn là được.', 1], ['Phù thủy.', -1]] },
    { q: 'Tôi đã thử cười trước gương. Kết quả: đáng sợ. Cậu có muốn xem không?', a: [['Muốn. Nụ cười nào của cậu cũng đẹp.', 2], ['Cười thử xem nào.', 1], ['Thôi, tôi tin cậu.', -1]] },
    { q: 'Tim băng tan rồi, giờ tôi hay thấy... ấm. Đó có phải là bệnh không?', a: [['Không phải bệnh. Là hạnh phúc đấy.', 2], ['Để tôi đo nhiệt độ cho cậu.', 1], ['Chắc cậu bị sốt.', -1]] },
  ],
  thuy: [
    { q: 'Mình... muốn dạy cậu bài hát của người cá. Chỉ người thương mới được học.', a: [['Mình sẽ học thuộc từng nốt.', 2], ['Có khó không?', 1], ['Mình hát dở lắm.', -1]] },
    { q: '(Vỏ Sò tựa đầu vào vai bạn, không nói gì cả)', a: [['(Ngồi yên, để cô ấy tựa đến khi nào muốn)', 2], ['Cậu mệt à?', 1], ['Mình phải đi rồi.', -1]] },
    { q: 'Hôm nay mình nói chuyện với Tóc Mây về cậu... suốt hai tiếng.', a: [['Hai tiếng! Cậu nói được nhiều thế cơ à?', 2], ['Nói xấu mình à?', 1], ['Ngại quá.', -1]] },
  ],
  cuc: [
    { q: 'Cả làng biết hai đứa mình yêu nhau rồi. Là tại mình kể. Hì hì. Cậu giận không?', a: [['Không giận. Mình còn muốn kể thêm nữa cơ.', 2], ['Hơi ngại thôi.', 1], ['Có, sao cậu kể lung tung thế.', -1]] },
    { q: 'Sau này mình mở tiệm ở kinh thành, cậu làm thu ngân nhé? Lương trả bằng bánh!', a: [['Đồng ý! Mình còn đòi tăng lương bằng nụ hôn.', 2], ['Lương bằng bánh thì béo mất.', 1], ['Mình không giỏi tính toán.', -1]] },
    { q: 'Mình thử làm bánh hình mặt cậu. Hơi méo... nhưng mình ăn hết rồi.', a: [['Cậu ăn cả mặt mình rồi à! Vậy mai làm cái nữa nhé.', 2], ['Méo nhiều không?', 1], ['Nghe hơi rợn.', -1]] },
  ],
  kieu: [
    { q: 'Phò mã, hôm nay ngươi phải gọi ta bằng tên. Không có "công chúa". Ra lệnh đấy.', a: [['Tóc Xoăn.', 2], ['Công... à, Tóc Xoăn.', 1], ['Thôi, gọi công chúa quen rồi.', -1]] },
    { q: 'Ta đã từ chối lời cầu hôn của hoàng tử nước láng giềng. Ngươi biết vì sao chứ?', a: [['Vì cậu đã có một người để chọn.', 2], ['Vì anh ta nhạt nhẽo?', 1], ['Không biết.', -1]] },
    { q: 'Nếu ta không còn là công chúa nữa, ngươi vẫn ở bên ta chứ?', a: [['Mình yêu cậu, không phải chiếc vương miện.', 2], ['Tất nhiên rồi.', 1], ['Thì còn gì vui nữa.', -1]] },
  ],
};

// Câu phản hồi thêm
const MORE_REACT = {
  ha: { good: ['Hừ... cậu nói gì mà làm tớ nóng hết cả mặt.', 'Tớ sẽ nhớ câu này. Để mắng cậu sau!'], ok: ['Ờ, cũng được.', 'Tạm chấp nhận.'], bad: ['Cậu đúng là đồ ngốc số một.', 'Hừ! Tớ không thèm nói chuyện nữa!'] },
  ngan: { good: ['Ta sẽ chép câu đó vào trang đẹp nhất! ...Mình, mình sẽ chép.', '(Tóc Mây cười, gió thổi tung mái tóc bạc)'], ok: ['Ừm, cũng có thể.', 'Mình sẽ nghĩ thêm về điều đó.'], bad: ['(Tóc Mây im lặng nhìn mây trôi)', 'Có lẽ... mình nên đi đếm cừu.'] },
  tuyet: { good: ['Cậu nói đúng điều mình muốn nghe. Luôn luôn.', 'Mình sẽ ghi nhớ. Từng chữ một.'], ok: ['Ừm. Lần sau nói hay hơn nhé.', 'Cũng được.'], bad: ['Mình không thích câu đó. Đừng nói lại nhé.', '(Tay Táo Ngọt siết chặt quả táo đến nứt vỏ)'] },
  suong: { good: ['Dữ liệu tích cực. Rất tích cực.', '(Mũ Nhọn kéo vành mũ che mặt)'], ok: ['Chấp nhận được.', 'Trung tính.'], bad: ['Sai số quá lớn.', 'Tôi đã dự đoán cậu sẽ nói vậy. Đáng tiếc.'] },
  thuy: { good: ['(Vỏ Sò che miệng cười, tai đỏ ửng)', '...Mình vui lắm.'], ok: ['...Ừ.', '(Vỏ Sò khẽ gật đầu)'], bad: ['(Vỏ Sò cúi đầu, nghịch vạt áo)', '...Mình xin lỗi.'] },
  cuc: { good: ['Cậu dễ thương quá trời luôn!', 'Hì hì, mình muốn kể câu này cho cả làng nghe!'], ok: ['Ừa, cũng đúng!', 'Hì, được đó!'], bad: ['Ơ... ừ thôi, không sao!', 'Hôm nay cậu hơi khó tính đó nha.'] },
  kieu: { good: ['Hô hô! Ngươi xứng đáng được ban thưởng!', 'Câu trả lời này... ta sẽ cho khắc lên tường lâu đài.'], ok: ['Tàm tạm.', 'Ngươi có thể làm tốt hơn.'], bad: ['Láo xược!', 'Ngươi làm ta mất hứng rồi đấy.'] },
};
for (const id in MORE_REACT) for (const k of ['good', 'ok', 'bad']) GIRLS[id].react[k].push(...MORE_REACT[id][k]);

// Lời chào theo hoàn cảnh
const SITUATION_GREET = {
  ha: { morning: 'Dậy sớm đấy. Tớ đi săn từ lúc trời chưa sáng rồi.', night: 'Khuya rồi mà còn lang thang. Muốn bị sói tha à?', rain: 'Mưa thế này mà cậu còn ra ngoài? Đồ ngốc... lại đây trú với tớ.' },
  ngan: { morning: 'Buổi sáng... mây còn ngái ngủ. Giống mình.', night: 'Đêm nay trời có nhiều sao. Cậu đếm cùng mình không?', rain: 'Mưa rơi như ai đó đang gõ phím đàn. ...Không phải tại mình đâu nhé. Hôm nay mình vui mà.' },
  tuyet: { morning: 'Chào buổi sáng. Cậu dậy lúc sáu giờ hai phút. Mình biết mà.', night: 'Đêm rồi. Ở đây với mình thêm một chút nhé.', rain: 'Mưa à. Mưa xóa hết dấu chân. Trừ dấu chân của cậu, mình vẫn nhớ.' },
  suong: { morning: 'Buổi sáng. Thời điểm thích hợp để hái sương trên lá.', night: 'Ban đêm, thảo dược có dược tính cao nhất. Và tôi tỉnh táo nhất.', rain: 'Độ ẩm 94%. Cậu nên mặc thêm áo.' },
  thuy: { morning: '...Chào buổi sáng. (Vỏ Sò ngáp một cái thật nhỏ)', night: '(Mặt hồ phản chiếu ánh trăng. Vỏ Sò ngồi lặng im, mắt lấp lánh)', rain: '(Vỏ Sò đứng dưới mưa, vui vẻ như cá gặp nước)' },
  cuc: { morning: 'Chào buổi sáng! Mẻ bánh đầu tiên vừa ra lò, thơm chưa nè!', night: 'Ơ, khuya rồi! Cậu ăn tối chưa? Mình còn bánh nè!', rain: 'Mưa rồi mưa rồi! Mưa thì bánh nóng bán chạy lắm, hì hì!' },
  kieu: { morning: 'Sáng sớm đã gặp ngươi. Hôm nay sẽ là một ngày may mắn... với ngươi.', night: 'Đêm khuya rồi. Ta... ta chưa buồn ngủ. Ngươi ở lại hầu chuyện.', rain: 'Mưa làm hỏng kiểu tóc của ta! ...Ngươi không được nhìn!' },
};

// Các cô kể về nhau
const CHATTER = {
  ha: { cuc: 'Bánh Mật lại đem bánh dư cho tớ. Nó cứ tưởng tớ không biết nó lo cho tớ.', suong: 'Mũ Nhọn trả tiền thảo dược sòng phẳng lắm. Mỗi tội không bao giờ cười.', tuyet: 'Tránh xa vườn táo vào buổi tối. Đừng hỏi tại sao.', kieu: 'Công chúa từng thuê tớ săn bướm. Bướm! Cậu tin nổi không?' },
  ngan: { thuy: 'Vỏ Sò hát hay lắm. Nhưng cô ấy chỉ hát khi nghĩ không ai nghe.', cuc: 'Bánh Mật đổi bánh lấy len của mình. Mình được lợi hơn nhiều. Nhưng thần linh không cần tính toán, nên mình tha cho bạn ấy.', suong: 'Mũ Nhọn đọc sách nhanh gấp ba mình. Nhưng cô ấy không bao giờ đọc truyện cổ tích.' },
  tuyet: { kieu: 'Tóc Xoăn là em họ mình. Ngày xưa mình cũng từng sống trong lâu đài. Ngày xưa thôi.', suong: 'Mũ Nhọn không bán cho mình thuốc ngủ liều cao nữa. Hừm.', ha: 'Khăn Đỏ hay đi ngang vườn táo. Mình đếm rồi: mười bốn lần tuần này.', cuc: 'Bánh Mật cười với ai cũng như nhau. Mình không thích thế.' },
  suong: { ha: 'Khăn Đỏ hái thảo dược giỏi. Thường thiếu một nửa bó, nhưng giỏi.', tuyet: 'Táo Ngọt là khách hàng đáng lo ngại nhất của tôi.', thuy: 'Tôi từng chữa vết thương ở vây... ý tôi là ở chân, cho Vỏ Sò.', x: 'Có một bà phù thủy ở chợ phía nam. Bà ta bán dao găm rẻ hơn chợ làng. Đáng ngờ.' },
  thuy: { ngan: '...Tóc Mây là bạn đầu tiên của mình. Cậu là thứ hai.', cuc: 'Bánh Mật hay mang bánh vụn cho cá. Bông béo lên rồi.', suong: '...Mũ Nhọn tốt bụng hơn vẻ ngoài.' },
  cuc: { ha: 'Khăn Đỏ ngoài lạnh trong ấm lắm đó! Tối nào bạn ấy cũng ghé tiệm, bảo là "tiện đường".', ngan: 'Tóc Mây viết truyện hay lắm, mà không cho ai đọc hết! Mình mới đọc lén được ba trang. Mà lạ ghê, hôm nào bạn ấy buồn là y như rằng trời mưa!', kieu: 'Công chúa đặt bánh mỗi tuần, mà lần nào cũng bảo "không ngon lắm" rồi ăn hết sạch!', thuy: 'Vỏ Sò dễ thương ghê, nhưng mình nói chuyện với bạn ấy cứ như nói với cá vậy, hì hì.' },
  kieu: { tuyet: 'Táo Ngọt... là chị họ của ta. Phụ vương không cho ta nhắc đến chị ấy.', cuc: 'Bánh của Bánh Mật... tàm tạm. Ta chỉ ăn vì lịch sự thôi.', ha: 'Khăn Đỏ là thợ săn giỏi nhất ta từng thuê. Nhưng cô ta vô lễ vô cùng.' },
};

// Lời tạm biệt
const BYE_LINES = {
  ha: { normal: ['Ừ, đi đi. Không ai giữ cậu đâu.', 'Về cẩn thận. ...Tớ nói vậy thôi, không phải lo đâu!'], lover: ['Mai... mai gặp lại nhé. Đến sớm vào đấy!', 'Đi đi, trước khi tớ đổi ý giữ cậu lại.'] },
  ngan: { normal: ['Tạm biệt. Mình sẽ viết tiếp chuyện hôm nay.', 'Gió đang thổi về phía nhà cậu. Về theo gió nhé.'], lover: ['Mình sẽ đếm sao đến khi gặp lại cậu.', 'Đi đi... nhưng mang theo một nửa câu chuyện của mình nhé.'] },
  tuyet: { normal: ['Tạm biệt. Mình sẽ nhìn theo cậu đến khi khuất bóng.', 'Đi đường an toàn. Mình sẽ biết nếu cậu không an toàn.'], lover: ['Mai cậu đến lúc mấy giờ? Mình sẽ đợi từ trước đó một tiếng.', 'Đừng gặp ai trên đường về nhé. Hứa đi.'] },
  suong: { normal: ['Tạm biệt. Đóng cửa nhẹ tay.', 'Ghi nhận thời gian rời đi.'], lover: ['...Về sớm thế. Ghi nhận: tôi không vui. Một chút.', 'Mai gặp. Tôi sẽ pha sẵn trà.'] },
  thuy: { normal: ['(Vỏ Sò vẫy tay rất nhỏ)', '...Tạm biệt.'], lover: ['(Vỏ Sò nắm ngón út của bạn thêm một giây rồi mới buông)', '...Mai. Nhé?'] },
  cuc: { normal: ['Bye bye! Mai ghé ăn bánh nha!', 'Đi cẩn thận nha! Nhớ quay lại đó!'], lover: ['Mình nhớ cậu từ bây giờ luôn rồi nè!', 'Mai gặp lại! Mình sẽ nướng bánh trái tim chờ cậu!'] },
  kieu: { normal: ['Ngươi được phép lui.', 'Đi đi. Ta cho phép ngươi quay lại vào ngày mai.'], lover: ['Phò mã... đi sớm về sớm. Đó là mệnh lệnh.', 'Ngươi phải mơ thấy ta đêm nay. Ta ra lệnh.'] },
};

// Phản ứng riêng với từng nơi hẹn hò
const DATE_PLACE_LINE = {
  ha: { rung: 'Rừng là nhà của tớ. Đi sát vào, đừng để lạc.', dong: 'Đồng lúa thoáng đấy. Có thể thả diều... không phải tớ muốn thả đâu!', lang: 'Quán trọ ồn ào thật. Nhưng thịt nướng ở đây ngon.', doi: 'Hoa với lá... đẹp thì đẹp, nhưng chẳng có gì để săn cả.', ho: 'Câu cá cũng là một kiểu săn. Tớ chấp nhận.', laudai: 'Lâu đài à. Lần cuối tớ đến đây là để săn bướm. Đừng hỏi.' },
  ngan: { doi: 'Đồi hoa... nơi mình hay ngồi viết. Giờ có thêm cậu.', dong: 'Cối xay gió kẽo kẹt như đang hát. Mình thích ở đây.', ho: 'Mặt hồ như một trang giấy trắng. Đẹp quá.', rung: 'Rừng có nhiều câu chuyện cổ lắm. Nhưng hơi tối.', lang: 'Đông người quá... mình nắm tay áo cậu được không?', laudai: 'Lâu đài giống trong truyện cổ tích ghê.' },
  tuyet: { rung: 'Rừng yên tĩnh. Không ai làm phiền hai đứa mình.', ho: 'Mặt hồ phản chiếu cả hai đứa. Chỉ hai đứa thôi.', doi: 'Nhiều hoa quá. Mình chỉ cần một bông, cậu hái cho mình nhé.', dong: 'Đồng lúa rộng quá. Dễ lạc mất nhau. Nắm tay mình đi.', lang: 'Ở đây đông người. Mình không thích họ nhìn cậu.', laudai: 'Lâu đài... nơi mình từng sống. Mình không muốn ở đây lâu.' },
  suong: { rung: 'Môi trường quen thuộc. Tôi sẽ chỉ cho cậu ba loại nấm có thể ăn được.', ho: 'Nước hồ có độ trong cao. Tôi thích những thứ trong suốt.', doi: 'Hoa ở đây có giá trị dược liệu trung bình. Nhưng... đẹp.', dong: 'Phấn hoa lúa làm tôi hắt hơi. Hắt xì. Không sao.', lang: 'Mật độ người cao. Tôi sẽ đứng sau lưng cậu.', laudai: 'Kiến trúc thừa thãi. Nhưng vườn hồng đáng nghiên cứu.' },
  thuy: { ho: '(Mắt Vỏ Sò sáng rỡ) ...Hồ của mình!', doi: 'Gió ở đây... thơm. Giống bài hát.', dong: 'Lúa... vàng như nắng.', rung: '...Hơi tối. Mình đi sát cậu nhé.', lang: '(Vỏ Sò nấp sau lưng bạn suốt cả buổi)', laudai: '...To quá. Mình thấy mình bé xíu.' },
  cuc: { lang: 'Quán trọ! Mình quen hết mọi người ở đây luôn!', dong: 'Đồng lúa! Lúa này mai sẽ thành bột làm bánh đó!', doi: 'Đồi hoa đẹp quá! Mình hái hoa về trang trí bánh nha!', ho: 'Hồ đẹp ghê! Mình mang bánh vụn cho cá nè!', rung: 'Rừng hơi tối... cậu đi trước nha, hì hì.', laudai: 'Lâu đài! Mình hay giao bánh ở cổng sau đó!' },
  kieu: { laudai: 'Vườn hồng của ta. Ngươi là người đầu tiên ta mời vào với tư cách khách.', ho: 'Hồ Gương... tên hay. Nhưng ta đẹp hơn hình phản chiếu.', doi: 'Hoa dại cũng có lúc dễ nhìn. Chỉ lúc này thôi.', lang: 'Quán trọ của thường dân! Ta... ta muốn thử món nướng.', rung: 'Rừng rậm bẩn giày của ta! Ngươi phải cõng ta qua vũng nước.', dong: 'Bùn! Khắp nơi đều là bùn!' },
};

// ================== BỐN MÙA ==================
const SEASON_INFO = {
  spring: { name: 'Mùa Xuân', icon: '🌸', intro: 'Mùa xuân về trên làng Cổ Tích. Hoa anh đào nở trắng hồng ven đường, đàn cừu con chập chững trên đồng cỏ non, và gió thì thơm như ai vừa mở một lọ mật.' },
  summer: { name: 'Mùa Hạ', icon: '☀', intro: 'Mùa hạ đến. Ve sầu râm ran, nắng vàng như mật trên những cánh đồng lúa xanh. Đêm về, đom đóm bay như những ngôi sao lạc xuống thấp.' },
  autumn: { name: 'Mùa Thu', icon: '🍁', intro: 'Mùa thu nhuộm đỏ khu rừng. Lúa chín vàng, táo chín đỏ, gió mang theo mùi hạt dẻ nướng. Cả làng chuẩn bị cho mùa gặt.' },
  winter: { name: 'Mùa Đông', icon: '❄', intro: 'Mùa đông phủ tuyết trắng xóa. Mặt hồ đóng băng, mái nhà đội mũ tuyết, ống khói nào cũng tỏa khói ấm. Đêm giao thừa cuối năm, con đường mây sẽ hiện ra.' },
};
const SEASON_GREET = {
  ha: { spring: 'Mùa xuân rồi. Thú rừng ra khỏi hang, tớ bận lắm. ...Nhưng vẫn có thời gian cho cậu. Một chút.', summer: 'Nóng chết đi được. Tớ cởi khăn ra một lát. Đừng có nhìn!', autumn: 'Lá đỏ rụng đầy rừng. Giống màu khăn của tớ... cậu thấy không?', winter: 'Lạnh quá... à không, tớ không lạnh! Thợ săn không biết lạnh!' },
  ngan: { spring: 'Mùa xuân... lũ cừu con mới sinh. Mình đặt tên cho cả mười hai đứa rồi.', summer: 'Bầu trời mùa hạ cao quá. Mây cũng to hơn.', autumn: 'Mùa thu là mùa để viết. Gió hiu hiu, lá rơi như dấu chấm câu.', winter: 'Tuyết rơi không có tiếng. Mình thích những thứ im lặng như vậy.' },
  tuyet: { spring: 'Mùa xuân, cây táo ra hoa. Mình đếm được ba nghìn hai trăm mười bông.', summer: 'Nắng làm da mình đỏ lên. Cậu thích mình đỏ hay trắng hơn?', autumn: 'Mùa thu. Mùa táo chín. Mùa của mình.', winter: 'Tuyết trắng như da mình. Ngày xưa ai cũng bảo vậy.' },
  suong: { spring: 'Mùa xuân. Thảo dược mọc lại. Năng suất nghiên cứu tăng 40%.', summer: 'Nhiệt độ cao làm thuốc bay hơi. Tôi không thích mùa hè. Trừ những lúc có cậu.', autumn: 'Mùa thu. Nấm rừng nhiều nhất năm. Tôi hạnh phúc. Ở mức độ phù thủy.', winter: 'Mùa đông. Ở đây tôi không cần giả vờ ấm áp.' },
  thuy: { spring: '(Vỏ Sò chỉ vào đàn cá con mới nở, mắt sáng rỡ)', summer: 'Mùa hè... nước ấm. Mình thích lắm.', autumn: '(Lá thu trôi đầy mặt hồ. Vỏ Sò vớt từng chiếc lên, xếp thành hàng)', winter: '...Mặt hồ đóng băng rồi. Mình... nhớ nước.' },
  cuc: { spring: 'Mùa xuân rồi! Mình làm bánh hoa anh đào nè! Màu hồng xinh chưa!', summer: 'Nóng quá nóng quá! Mình làm kem dâu mát lạnh nè!', autumn: 'Mùa gặt! Bột mới thơm lắm luôn! Bánh mùa thu là ngon nhất!', winter: 'Lạnh ghê! Vào tiệm sưởi ấm đi, mình có sô-cô-la nóng!' },
  kieu: { spring: 'Mùa xuân! Vườn hồng của ta nở rộ. Ngươi được phép ngắm. Hoa, không phải ta.', summer: 'Nắng làm hỏng làn da quý giá của ta! Che dù cho ta!', autumn: 'Dạ tiệc mùa thu sắp đến. Ta cần người đi cùng. Không phải ngươi! ...Có thể là ngươi.', winter: 'Tuyết! Ta muốn ném tuyết! Công chúa không được ném tuyết. Ngươi ném hộ ta.' },
};
const SEASON_TALK = {
  ha: {
    spring: [{ q: 'Mấy con nai con mới ra đời. Cậu muốn đi xem không? Phải im lặng đấy.', a: [['Tớ sẽ nín thở suốt đường đi.', 2], ['Nai con chắc dễ thương lắm.', 1], ['Tớ ngại đi rừng.', -1]] },
      { q: 'Bánh Mật bắt tớ đội vòng hoa xuân. Trông tớ có ngốc không?', a: [['Không ngốc. Xinh lắm.', 2], ['Hơi lạ, nhưng hợp.', 1], ['Có, trông ngốc thật.', -1]] }],
    summer: [{ q: 'Đêm hè nhiều muỗi quá. Cậu có bị đốt không?', a: [['Có, nhưng ngồi với cậu thì đáng.', 2], ['Tớ có thuốc của Mũ Nhọn.', 1], ['Muỗi chỉ đốt người ngốc thôi.', -1]] },
      { q: 'Tớ bắt cá bằng tay ở suối đấy. Cậu có tin không?', a: [['Tin. Cậu làm được mọi thứ.', 2], ['Thật à? Dạy tớ với.', 1], ['Chém gió.', -1]] }],
    autumn: [{ q: 'Mùa thu là mùa săn. Năm nay tớ muốn săn được con hươu đầu đàn.', a: [['Tớ tin cậu sẽ làm được.', 2], ['Cẩn thận đấy.', 1], ['Tội con hươu.', -1]] },
      { q: 'Hạt dẻ nướng đây. Nóng lắm, thổi đi đã.', a: [['(Thổi nguội rồi chia đôi cho cậu ấy)', 2], ['Cảm ơn nhé!', 1], ['Tớ không thích hạt dẻ.', -1]] }],
    winter: [{ q: 'Tuyết phủ hết dấu chân thú rồi. Mùa đông thợ săn thất nghiệp.', a: [['Vậy mùa đông cậu dành thời gian cho tớ nhé.', 2], ['Nghỉ ngơi cũng tốt mà.', 1], ['Thì đi làm việc khác.', -1]] },
      { q: 'Tay tớ lạnh cóng... không phải tớ muốn cậu nắm đâu!', a: [['(Nắm tay cậu ấy, ủ ấm)', 2], ['Để tớ đưa găng tay cho.', 1], ['Ừ, tớ biết.', -1]] }],
  },
  ngan: {
    spring: [{ q: 'Cậu có biết hoa nào nở đầu tiên trong năm không?', a: [['Hoa nào nở khi cậu cười.', 2], ['Hoa mai?', 1], ['Không quan tâm lắm.', -1]] },
      { q: 'Mình muốn trồng một cây ước nguyện. Cậu sẽ ước gì?', a: [['Ước năm nay cậu viết xong truyện.', 2], ['Ước có nhiều tiền.', 1], ['Cây làm sao biết ước.', -1]] }],
    summer: [{ q: 'Đêm hè, đom đóm bay như sao rơi xuống thấp. Cậu thấy không?', a: [['Thấy. Như bầu trời đang đến gần cậu.', 2], ['Đẹp thật.', 1], ['Chỉ là con bọ thôi.', -1]] },
      { q: 'Mình cắt lông cừu mùa hè. Tụi nó trông trần trụi và ngơ ngác ghê.', a: [['Vậy mình đan áo trả lại tụi nó nhé.', 2], ['Chắc tụi nó mát.', 1], ['Buồn cười thật.', -1]] }],
    autumn: [{ q: 'Mình nhặt chiếc lá đẹp nhất để kẹp vào sổ. Cậu muốn một chiếc không?', a: [['Muốn. Mình sẽ giữ nó cả năm.', 2], ['Cảm ơn cậu.', 1], ['Lá thì đầy đường mà.', -1]] },
      { q: 'Mùa thu làm mình buồn một chút. Không hiểu vì sao.', a: [['Buồn một chút cũng được. Mình ngồi đây với cậu.', 2], ['Chắc do trời se lạnh.', 1], ['Đừng buồn nữa.', -1]] }],
    winter: [{ q: 'Cậu có muốn nặn người tuyết không? Mình chưa nặn bao giờ.', a: [['Có! Mình nặn một người tuyết giống cậu.', 2], ['Được thôi.', 1], ['Lạnh tay lắm.', -1]] },
      { q: 'Hơi thở thành khói trắng... như những câu chữ chưa kịp viết.', a: [['Vậy mình thở cùng nhau, viết chung một câu.', 2], ['Cậu nói hay thật.', 1], ['Chỉ là hơi nước thôi.', -1]] }],
  },
  tuyet: {
    spring: [{ q: 'Hoa táo màu trắng hồng. Mình cài một bông lên tóc cậu nhé? Để ai cũng biết cậu là của vườn táo.', a: [['Ừ, cài đi.', 2], ['Hoa đẹp quá.', 1], ['Thôi, mình ngại.', -1]] },
      { q: 'Ong đến hút mật hoa táo. Mình ghét chúng. Chúng chạm vào hoa của mình.', a: [['Vậy để mình đuổi chúng đi cho cậu.', 2], ['Nhờ ong mà cây mới có quả đấy.', 1], ['Cậu hơi quá rồi.', -1]] }],
    summer: [{ q: 'Ngày hè dài quá. Dài hơn khi không có cậu.', a: [['Vậy mình ở lại đến tối.', 2], ['Ngày hè thì dài thật.', 1], ['Cậu nên tìm việc gì đó làm.', -1]] },
      { q: 'Mình làm nước táo ép lạnh. Chỉ một ly. Cho cậu.', a: [['Mình uống chung với cậu nhé.', 2], ['Cảm ơn, mát quá.', 1], ['Có bỏ gì vào không đấy?', -1]] }],
    autumn: [{ q: 'Táo chín rồi. Quả đỏ nhất mình để dành cho cậu. Cậu sẽ ăn ngay chứ?', a: [['Ăn ngay, trước mặt cậu.', 2], ['Để mình mang về ăn.', 1], ['Mình không đói.', -1]] },
      { q: 'Táo rụng nhiều quá. Như những lời hứa không ai giữ.', a: [['Lời hứa của mình thì không rụng.', 2], ['Táo rụng thì làm mứt.', 1], ['Nghe ghê quá.', -1]] }],
    winter: [{ q: 'Mùa đông người ta ít ra ngoài. Cậu cũng sẽ ở nhà... một mình chứ?', a: [['Mình sẽ đến thăm cậu mỗi ngày.', 2], ['Chắc vậy.', 1], ['Mình ở với bạn bè.', -1]] },
      { q: 'Ngày xưa mình ngủ trong quan tài kính suốt một mùa đông. Lạnh lắm. Cậu sẽ giữ ấm cho mình chứ?', a: [['Mình sẽ giữ ấm cho cậu.', 2], ['Quan tài kính?!', 1], ['Chuyện đó đáng sợ quá.', -1]] }],
  },
  suong: {
    spring: [{ q: 'Phấn hoa làm tôi hắt hơi. Hắt xì. Đây không phải cảm xúc. Là dị ứng.', a: [['(Đưa khăn tay cho cậu ấy) Giữ ấm nhé.', 2], ['Có thuốc chữa không?', 1], ['Phù thủy mà cũng dị ứng à?', -1]] },
      { q: 'Tôi trồng thử một luống hoa. Không vì lý do gì. Cậu nhìn xem.', a: [['Đẹp lắm. Cậu có khiếu làm vườn.', 2], ['Hoa gì vậy?', 1], ['Trồng hoa làm gì, không làm thuốc được.', -1]] }],
    summer: [{ q: 'Tôi pha được trà lạnh. Công thức mới. Thử đi.', a: [['Ngon. Cậu pha cho tôi cả mùa hè nhé.', 2], ['Hơi đắng.', 1], ['Tôi không uống đồ lạ.', -1]] },
      { q: 'Mùa hè ai cũng ra hồ bơi. Tôi không biết bơi. Đừng kể với ai.', a: [['Bí mật an toàn với tôi. Tôi sẽ dạy cậu.', 2], ['Tôi cũng bơi dở.', 1], ['Thật à? Buồn cười quá.', -1]] }],
    autumn: [{ q: 'Mùa thu là mùa hái nấm. Tôi cần một trợ lý. Cậu rảnh không?', a: [['Rảnh. Luôn rảnh với cậu.', 2], ['Để tôi xem lịch.', 1], ['Tôi sợ nấm độc.', -1]] },
      { q: 'Lá đổi màu do diệp lục phân hủy. Nhưng người ta gọi đó là "đẹp". Tôi đang cố hiểu.', a: [['Đẹp vì nó thay đổi. Giống cậu.', 2], ['Thì nó đẹp thật mà.', 1], ['Đừng phân tích nữa.', -1]] }],
    winter: [{ q: 'Tuyết là nước đóng băng. Tim tôi từng như vậy. Giờ thì... không chắc nữa.', a: [['Tôi sẽ là mùa xuân của cậu.', 2], ['Băng nào rồi cũng tan.', 1], ['Vậy cũng tốt mà.', -1]] },
      { q: 'Mùa đông Mèo Mun nằm trong lòng tôi suốt. Ấm. Tôi... thích ấm.', a: [['Cậu thích ấm thì tôi sẽ ở gần.', 2], ['Mèo thì ấm thật.', 1], ['Phù thủy băng mà thích ấm?', -1]] }],
  },
  thuy: {
    spring: [{ q: 'Bông... có con rồi. Mười bảy đứa. Cậu đặt tên giúp mình một đứa nhé?', a: [['Đặt là Vỏ Sò Nhỏ.', 2], ['Gọi là Đốm nhé.', 1], ['Cá đâu cần tên.', -1]] },
      { q: 'Mưa xuân... nhẹ như lời thì thầm. Cậu có nghe thấy không?', a: [['Nghe thấy. Giống giọng cậu.', 2], ['Có, nhẹ thật.', 1], ['Mình chỉ thấy ướt.', -1]] }],
    summer: [{ q: 'Mình... muốn bơi cùng cậu. Chỉ ở chỗ nông thôi.', a: [['Ừ. Mình sẽ không buông tay cậu.', 2], ['Để mình thử.', 1], ['Mình sợ nước lắm.', -1]] },
      { q: '(Vỏ Sò đưa cho bạn một vỏ sò nhỏ, bên trong có viết chữ "hè")', a: [['Mình sẽ giữ nó đến mùa hè năm sau.', 2], ['Cảm ơn cậu.', 1], ['Chữ gì đây?', -1]] }],
    autumn: [{ q: 'Lá thu trôi trên hồ như thuyền nhỏ. Mình thả thư theo chúng.', a: [['Thư gửi ai vậy?', 2], ['Ý hay đấy.', 1], ['Thư sẽ ướt mất.', -1]] },
      { q: 'Mùa thu... chim bay về phương nam. Cậu sẽ không bay đi chứ?', a: [['Không. Mình ở lại với cậu.', 2], ['Mình đâu phải chim.', 1], ['Ai biết được.', -1]] }],
    winter: [{ q: 'Mặt hồ đóng băng. Mình không hát dưới nước được nữa. Mình hát trên bờ cho cậu nghe nhé?', a: [['Mình sẽ nghe đến hết bài.', 2], ['Được thôi.', 1], ['Trời lạnh, về nhà đi.', -1]] },
      { q: '(Vỏ Sò run run trong gió lạnh)', a: [['(Quàng khăn của mình cho cậu ấy)', 2], ['Cậu lạnh à?', 1], ['Sao không mặc thêm áo?', -1]] }],
  },
  cuc: {
    spring: [{ q: 'Mình làm vòng hoa cho cả làng! Cậu muốn đội không?', a: [['Muốn! Cậu đội cho mình nhé.', 2], ['Vòng hoa đẹp ghê.', 1], ['Thôi, nhìn kỳ lắm.', -1]] },
      { q: 'Mùa xuân ai cũng đi hẹn hò hết á! Còn cậu thì sao, hì hì?', a: [['Mình đang hẹn hò... với tiệm bánh của cậu.', 2], ['Bí mật.', 1], ['Chẳng ai cả.', -1]] }],
    summer: [{ q: 'Kem dâu tan nhanh quá! Ăn nhanh lên kẻo chảy!', a: [['(Ăn một muỗng) Ngon nhất mùa hè!', 2], ['Lạnh buốt răng!', 1], ['Mình không ăn kem.', -1]] },
      { q: 'Mùa hè mình dậy từ 3 giờ sáng nhồi bột. Buồn ngủ ghê...', a: [['Mai mình dậy sớm phụ cậu.', 2], ['Vất vả quá.', 1], ['Thì ngủ sớm đi.', -1]] }],
    autumn: [{ q: 'Mùa gặt bội thu! Năm nay mình làm ổ bánh mì to nhất làng luôn!', a: [['Mình xin miếng đầu tiên!', 2], ['To cỡ nào?', 1], ['Ăn không hết đâu.', -1]] },
      { q: 'Hạt dẻ, bí đỏ, táo... mùa thu nhiều nguyên liệu quá mình không biết làm gì trước!', a: [['Làm bánh bí đỏ đi, mình nếm thử cho.', 2], ['Làm cái nào dễ trước.', 1], ['Làm gì cũng được.', -1]] }],
    winter: [{ q: 'Mình nướng bánh gừng hình người tuyết nè! Cái này giống cậu!', a: [['Vậy mình giữ lại, không ăn đâu.', 2], ['Giống thật!', 1], ['Mình đâu có tròn vậy.', -1]] },
      { q: 'Mùa đông khách ít, tiệm vắng... mình hơi buồn.', a: [['Mình sẽ ghé mỗi ngày.', 2], ['Mùa xuân sẽ đông lại thôi.', 1], ['Thì nghỉ bán mùa đông.', -1]] }],
  },
  kieu: {
    spring: [{ q: 'Phụ vương mở hội kén rể mùa xuân. Ngươi... không định tham gia sao?', a: [['Nếu cậu muốn, mình sẽ tham gia.', 2], ['Thường dân được tham gia à?', 1], ['Không, phiền lắm.', -1]] },
      { q: 'Ta trồng hồng xanh mười lần, chết cả mười. Ngươi có biết vì sao không?', a: [['Vì nó đợi cậu chăm bằng tay, không phải bằng lệnh.', 2], ['Đất không hợp?', 1], ['Vì cậu vụng.', -1]] }],
    summer: [{ q: 'Ta muốn ăn kem. Công chúa không được ăn ngoài đường. Ngươi mua cho ta, ta ăn trong bóng râm.', a: [['Một kem dâu cho công chúa, có ngay.', 2], ['Được thôi.', 1], ['Tự đi mua đi.', -1]] },
      { q: 'Mùa hè các tiểu thư khác đi nghỉ ở biển. Còn ta bị nhốt trong lâu đài học lễ nghi.', a: [['Vậy mình mang biển đến cho cậu. Hồ Gương nhé?', 2], ['Học lễ nghi cũng quan trọng.', 1], ['Sướng thế còn kêu.', -1]] }],
    autumn: [{ q: 'Lá vàng rơi đầy vườn. Ta ra lệnh cho lá ngừng rơi. Chúng không nghe.', a: [['Có những thứ đẹp vì không nghe lệnh ai.', 2], ['Lá đâu biết nghe.', 1], ['Ra lệnh cho lá thật ngốc.', -1]] },
      { q: 'Dạ tiệc mùa thu, ai cũng đeo mặt nạ. Ngươi sẽ nhận ra ta chứ?', a: [['Mình nhận ra cậu qua tiếng cười.', 2], ['Chắc nhận ra qua vương miện.', 1], ['Khó lắm.', -1]] }],
    winter: [{ q: 'Ta muốn làm người tuyết. Tay công chúa không được lạnh. Ngươi nặn, ta chỉ huy.', a: [['Tuân lệnh, chỉ huy!', 2], ['Được, nhưng cậu cũng phải chạm vào tuyết một lần.', 1], ['Tự nặn đi.', -1]] },
      { q: 'Sinh nhật ta rơi vào mùa đông. Năm nào cũng lạnh lẽo, dù yến tiệc linh đình.', a: [['Năm nay sẽ ấm hơn. Có mình mà.', 2], ['Yến tiệc vẫn vui mà.', 1], ['Mùa đông thì lạnh là phải.', -1]] }],
  },
};
// Lời mời khiêu vũ ở từng lễ hội (bổ sung cho câu mặc định)
const FESTIVAL_NARR = {
  7: 'Quảng trường rợp vòng hoa xuân. Các cô gái đội vòng hoa, tiếng sáo trúc réo rắt.',
  17: 'Hàng trăm đèn lồng giấy treo khắp quảng trường. Đom đóm bay lẫn vào ánh đèn.',
  27: 'Những bó lúa vàng chất cao quanh cây nêu. Mùi bánh mì mới nướng lan khắp làng.',
  37: 'Tuyết rơi lất phất. Cây thông giữa quảng trường lấp lánh nến và chuông bạc.',
};

// ================== THÔNG TIN MỞ DẦN QUA LỜI KỂ ==================
// Ấn tượng đầu tiên (chỉ ngoại hình, chưa biết gì về cô ấy)
const LOOK = {
  ha: 'Một cô gái quàng khăn đỏ, đeo cung sau lưng, nhìn bạn với ánh mắt cảnh giác.',
  ngan: 'Một cô gái tóc bạc như mây, ôm cuốn sổ nhỏ, đang dang tay ra lệnh cho bầu trời. Bầu trời có vẻ không để ý.',
  tuyet: 'Một cô gái da trắng như tuyết, môi đỏ như táo, đứng giữa vườn táo im lặng nhìn bạn.',
  suong: 'Một cô gái đội mũ phù thủy, mặt không chút cảm xúc, tay cầm lọ thuốc bốc khói.',
  thuy: 'Một cô gái tóc xanh ngọc ngồi bên mép nước. Thấy bạn, cô giật mình suýt rơi xuống hồ.',
  cuc: 'Một cô gái tóc vàng buộc hai bên, má dính bột, cười tươi như nắng.',
  kieu: 'Một cô gái đội vương miện, váy hồng lộng lẫy, hất cằm nhìn bạn từ trên xuống.',
};
// Chuyện đời từng cô: kể dần khi đủ thân (need = thiện cảm tối thiểu)
const LORE = {
  ha: [
    { need: 0, line: 'Tớ là thợ săn. Sống ở bìa rừng từ nhỏ. Thế thôi, hỏi gì nhiều.', fact: 'Thợ săn trẻ, sống ở bìa rừng từ nhỏ.' },
    { need: 15, line: 'Bà tớ từng bị sói lừa, suýt mất mạng. Từ hôm đó tớ cầm cung.', fact: 'Bà của cô ấy từng bị sói lừa. Vì vậy cô ấy trở thành thợ săn.' },
    { need: 30, line: 'Chiếc khăn đỏ này là bà đan cho tớ. Bà mất rồi. Tớ... không bao giờ tháo nó ra.', fact: 'Chiếc khăn đỏ là kỷ vật của người bà đã mất.' },
    { need: 50, line: 'Tớ từng làm thợ săn cho lâu đài. Công chúa bắt tớ đi săn bướm. Tớ bỏ việc ngay hôm đó.', fact: 'Từng làm thợ săn cho lâu đài, bỏ việc vì công chúa bắt đi săn bướm.', rel: 'ha|kieu' },
    { need: 70, line: 'Tớ hay cau có vì... tớ sợ. Sợ thân với ai rồi họ cũng bỏ đi như bà. Đừng nói với ai đấy.', fact: 'Cô ấy cau có vì sợ mất đi người mình thương.' },
  ],
  ngan: [
    { need: 0, line: 'Mình chăn cừu cho cối xay gió. Và viết truyện. Và... là nữ thần mây. Cậu không tin à? Chẳng ai tin cả.', fact: 'Cô chăn cừu thích viết truyện. Tự xưng là "nữ thần mây", không ai tin.' },
    { need: 15, line: 'Tóc mình bạc từ năm bảy tuổi, sau một đêm ngồi đếm sao đến sáng. Từ sáng hôm đó, lũ cừu bắt đầu nghe lời mình.', fact: 'Tóc bạc trắng từ năm bảy tuổi. Từ đó lũ cừu nghe lời cô một cách kỳ lạ.' },
    { need: 30, line: 'Bố mình đi theo đoàn lữ hành. Còn mẹ... mẹ về trời. Không phải mất đâu. Về trời thật. Mẹ hứa sẽ quay lại vào một đêm có sao băng.', fact: 'Bố theo đoàn lữ hành. Mẹ "về trời", hứa quay lại vào một đêm có sao băng.' },
    { need: 50, line: 'Cuốn sổ này có hai mươi ba câu chuyện. Chưa câu chuyện nào có kết. Vì những gì mình viết... đôi khi thành thật.', fact: 'Có 23 câu chuyện viết dở. Những gì cô viết đôi khi thành sự thật.' },
    { need: 70, line: 'Hồi nhỏ mình viết một truyện có kết: "và cơn mưa dừng lại mãi mãi". Mùa hè năm đó cả làng hạn hán. Từ đó mình không dám viết đoạn kết nữa.', fact: 'Từng viết một cái kết khiến cả làng hạn hán, nên không dám viết đoạn kết nữa.' },
    { need: 85, line: 'Mình xưng là nữ thần vì... nếu ai cũng cười, thì không ai sợ mình. Mình là con lai của thần mây đấy, {P}. Chỉ một chút thôi. Nhưng là thật.', fact: 'Thật sự mang một chút dòng máu thần mây. Tự xưng nữ thần để mọi người cười, thay vì sợ cô.' },
  ],
  tuyet: [
    { need: 0, line: 'Mình trồng táo. Vườn này là của mình. Chỉ của mình.', fact: 'Chủ vườn táo bìa rừng, sống một mình.' },
    { need: 15, line: 'Mình từng sống trong lâu đài. Rồi mẹ kế đuổi mình đi, vì chiếc gương nói mình đẹp hơn bà ấy.', fact: 'Từng sống trong lâu đài, bị mẹ kế đuổi đi vì một chiếc gương biết nói.' },
    { need: 30, line: 'Mẹ kế cho mình ăn một quả táo. Mình ngủ rất lâu. Khi tỉnh dậy, không còn ai ở bên.', fact: 'Từng ăn táo độc và ngủ rất lâu. Tỉnh dậy thì không còn ai bên cạnh.' },
    { need: 50, line: 'Công chúa ở lâu đài là em họ mình. Em ấy không nhớ mình nữa. Hoặc giả vờ không nhớ.', fact: 'Là chị họ của Công chúa Tóc Xoăn.', rel: 'tuyet|kieu' },
    { need: 70, line: 'Mình trồng táo để biến thứ từng làm hại mình thành thứ ngọt ngào. Cậu hiểu không?', fact: 'Trồng táo để biến thứ từng làm hại mình thành điều ngọt ngào.' },
  ],
  suong: [
    { need: 0, line: 'Phù thủy. Pha thuốc, bán thuốc. Không bán thuốc tình yêu, đừng hỏi.', fact: 'Phù thủy pha thuốc trong rừng sâu.' },
    { need: 15, line: 'Năm tám tuổi, tôi bị nguyền "tim băng". Từ đó tôi không cảm nhận được cảm xúc rõ ràng.', fact: 'Bị nguyền "tim băng" từ năm tám tuổi.' },
    { need: 30, line: 'Mèo Mun là sinh vật duy nhất không sợ tôi. Nó ở với tôi mười năm rồi.', fact: 'Mèo Mun ở với cô ấy mười năm, là bạn duy nhất không sợ cô ấy.' },
    { need: 50, line: 'Tôi đang tìm sách giải lời nguyền. Nghe nói có một cuốn trên giá cao nhất thư viện. Phải đủ hiểu biết mới tìm ra.', fact: 'Đang tìm sách giải lời nguyền, nghe nói nằm trên giá cao nhất thư viện.' },
    { need: 70, line: 'Tôi không ghét việc bị gọi là phù thủy băng. Tôi chỉ ghét việc mình không cãi lại được.', fact: 'Buồn vì bị gọi là phù thủy băng, dù không bao giờ nói ra.' },
  ],
  thuy: [
    { need: 0, line: '...Mình ở bến hồ. Nói chuyện với cá.', fact: 'Sống ở bến Hồ Gương, hay nói chuyện với cá.' },
    { need: 15, line: 'Con cá Bông... là bạn từ hồi nhỏ. Nó già lắm rồi.', fact: 'Con cá Bông là bạn từ thuở nhỏ.' },
    { need: 30, line: 'Mẹ mình... hát hay lắm. Rồi một ngày mẹ lặn xuống hồ và không lên nữa.', fact: 'Mẹ cô ấy hát rất hay, rồi một ngày lặn xuống hồ và không trở lại.' },
    { need: 50, line: 'Người ta đồn mình là người cá. Một nửa... là thật.', fact: 'Mang một nửa dòng máu người cá.' },
    { need: 70, line: 'Giọng hát của mẹ... nghe nói bị nhốt trong một vỏ ốc dưới đáy hồ. Mình chưa bao giờ tìm thấy.', fact: 'Giọng hát của mẹ bị nhốt trong một vỏ ốc dưới đáy hồ.' },
  ],
  cuc: [
    { need: 0, line: 'Mình là chủ tiệm bánh Hoa Cúc nè! Bánh ngon nhất làng, không ngon không lấy tiền!', fact: 'Chủ tiệm bánh Hoa Cúc.' },
    { need: 15, line: 'Tiệm này là của bà mình. Bà dạy mình nhào bột từ năm năm tuổi đó!', fact: 'Tiệm bánh do bà cô ấy truyền lại.' },
    { need: 30, line: 'Khăn Đỏ là bạn thân nhất của mình từ hồi hai đứa còn mặc tã luôn!', fact: 'Là bạn thân nhất từ nhỏ của Khăn Đỏ.', rel: 'ha|cuc' },
    { need: 50, line: 'Mình mơ mở tiệm ở kinh thành. Nhưng nếu mình đi, ai nướng bánh cho cả làng?', fact: 'Mơ mở tiệm ở kinh thành nhưng không nỡ rời làng.' },
    { need: 70, line: 'Mình cười suốt vì... hồi bà mất, mình khóc cả tháng. Bà dặn: "Con cười thì bánh mới ngọt."', fact: 'Luôn cười vì lời dặn của bà: cười thì bánh mới ngọt.' },
  ],
  kieu: [
    { need: 0, line: 'Ta là công chúa của lâu đài hồng. Ngươi không biết sao? Thật vô lễ.', fact: 'Công chúa của lâu đài hồng.' },
    { need: 15, line: 'Cuối tuần ta cải trang xuống làng. Không được nói với phụ vương.', fact: 'Cuối tuần hay cải trang xuống quảng trường làng.' },
    { need: 30, line: 'Phụ vương muốn gả ta cho hoàng tử nước láng giềng. Ta chưa từng được tự chọn điều gì.', fact: 'Bị ép hôn với hoàng tử nước láng giềng.' },
    { need: 50, line: 'Ta có một người chị họ... đã rời lâu đài từ lâu. Phụ vương cấm ta nhắc tới.', fact: 'Có một người chị họ đã rời lâu đài, bị cấm nhắc tên.' },
    { need: 70, line: 'Ta kiêu kỳ vì nếu ta không làm một công chúa hoàn hảo... ta chẳng còn là gì cả.', fact: 'Kiêu kỳ vì sợ mình chẳng là gì nếu không hoàn hảo.' },
  ],
};
// Khi chưa đủ thân để kể
const DEFLECT = {
  ha: ['Hỏi gì mà lắm thế? Thân lắm chưa mà hỏi!', 'Chuyện của tớ, cậu không cần biết. ...Chưa cần.'],
  ngan: ['...Bí mật của thần linh, phàm nhân chưa được biết. (Thật ra mình quên mất mình định nói gì rồi)', 'Câu chuyện ấy... để một ngày khác nhé.'],
  tuyet: ['Khi nào cậu chỉ nhìn mình, mình sẽ kể.', 'Bí mật của mình chỉ dành cho người của mình.'],
  suong: ['Thông tin cá nhân. Mức độ tin cậy chưa đủ.', 'Câu hỏi bị từ chối. Thử lại sau.'],
  thuy: ['(Vỏ Sò lắc đầu, cúi mặt xuống nước)', '...Chưa... được.'],
  cuc: ['Hì hì, bí mật! Thân hơn chút nữa mình kể cho!', 'Chuyện đó buồn lắm, để hôm khác nha!'],
  kieu: ['Ngươi chưa đủ tư cách để biết chuyện của ta!', 'Ta không kể chuyện riêng với thường dân.'],
};
// Tự nói ngày sinh nhật (thay vì người chơi biết sẵn)
const BDAY_TELL = {
  ha: 'À mà... ngày {D} là sinh nhật tớ. Không phải tớ đòi quà đâu nhé!',
  ngan: 'Sinh nhật mình là ngày {D}. Hôm đó thường có mưa sao băng. Mẹ bảo đó là quà mẹ gửi xuống.',
  tuyet: 'Ngày {D}. Sinh nhật mình. Cậu sẽ nhớ chứ? Nhất định phải nhớ.',
  suong: 'Dữ liệu cá nhân: sinh nhật ngày {D}. Tôi chia sẻ vì... không vì lý do gì.',
  thuy: '...Ngày {D}. Là... sinh nhật mình. (Vỏ Sò nói xong thì đỏ mặt)',
  cuc: 'Nè nè, ngày {D} là sinh nhật mình đó! Nhớ ghé tiệm nha!',
  kieu: 'Ngày {D} là sinh nhật ta. Cả vương quốc phải ghi nhớ. Kể cả ngươi.',
};
// Chuyện về ngôi làng (thoại thêm khi hỏi chuyện)
const VILLAGE_TALK = {
  ha: ['Con đường mây? Bà tớ bảo ai bước lên đó sẽ không bao giờ quay lại. Cậu... đừng đi một mình đấy.', 'Đêm rằm, sói trong rừng hú to lắm. Nhớ đóng cửa.'],
  ngan: ['Làng mình chỉ hiện ra trong một năm, rồi biến mất vào trang sách. Mình nghĩ vậy. Mình không chắc.', 'Cối xay gió này còn già hơn cả ông nội mình.', 'Bà cụ đầu làng kể ngày xưa có một nữ thần mây hay xuống đồng chơi với cừu. Bà bảo mình giống nữ thần đó lắm. Thấy chưa, mình nói rồi mà!'],
  tuyet: ['Lâu đài có một chiếc gương biết nói. Nó vẫn ở đó. Mình nghe thấy nó gọi tên mình vào những đêm trăng.', 'Rừng phía nam có một khu chợ phát sáng. Mình không thích ánh sáng đó.'],
  suong: ['Khu chợ neon phía nam xuất hiện cách đây ba năm. Chủ chợ là một phù thủy. Năng lượng phép của bà ta... lạ lắm.', 'Thư viện nhà nguyện có những cuốn sách tự đổi chữ khi không ai nhìn.'],
  thuy: ['...Dưới đáy hồ có một lâu đài nhỏ. Bằng vỏ sò.', 'Mùa đông hồ đóng băng... cá ngủ hết. Mình buồn.'],
  cuc: ['Lái buôn phương xa ghé làng mỗi tuần một lần đó! Có hôm bán cả hoa hồng xanh!', 'Lễ hội trong làng vui lắm, mùa nào cũng có! Nhớ mời ai đó nhảy nha!'],
  kieu: ['Lâu đài hồng được xây từ đá của một ngôi sao rơi. Đó là truyền thuyết. Ta tin.', 'Lính gác chỉ cho người có phong thái vào vườn. Ngươi... tạm được.'],
};

// ================== TÊN THẬT ==================
// Ban đầu chỉ biết biệt danh. Tên thật hiện ra khi cô ấy tự nói (đủ thân) hoặc khi người quen nhắc tới.
const REAL_NAMES = { ha: 'Fang', ngan: 'Yu', tuyet: 'Rosie', suong: 'Thormia', thuy: 'Minami', cuc: 'Koocie', kieu: 'Ghoenix' };
const NAME_REVEAL = {
  ha: 'Này. Đừng gọi tớ là "Khăn Đỏ" nữa, nghe như trẻ con ấy. Tên thật của tớ là Fang. ...Chỉ cậu được gọi thế thôi đấy.',
  ngan: 'Mọi người gọi mình là Tóc Mây... nhưng mình có tên thật. Là Yu. Mẹ đặt cho mình trước khi về trời. Ta... mình cho phép cậu gọi tên ấy. Chỉ mình cậu thôi.',
  tuyet: 'Cậu biết không, mình có một cái tên mà chỉ mẹ ruột mình gọi. Rosie. Giờ chỉ cậu được gọi. Chỉ cậu thôi.',
  suong: 'Xác nhận độ tin cậy: đủ. Tên thật của tôi là Thormia. "Mũ Nhọn" là tên dân làng đặt. Tôi chưa bao giờ thích nó.',
  thuy: '...M-mình... tên thật là... Minami. Mẹ đặt cho mình. Nghĩa là... sóng nước.',
  cuc: 'Hì hì, cậu cứ gọi mình là Bánh Mật mãi à? Tên thật của mình là Koocie đó! Bà đặt cho mình, vì mình thích bánh quy nhất!',
  kieu: 'Ngươi đã đủ tư cách để biết tên thật của ta. Ta là Ghoenix, công chúa của lâu đài hồng. Hãy gọi cho đúng!',
};
const NAME_MENTION = {
  ha: 'À, {T} ấy hả? Tên thật là {R}. Đừng nói tớ kể đấy.',
  ngan: '{T}... tên thật của bạn ấy là {R}. Một cái tên đẹp, phải không?',
  tuyet: '{T} tên thật là {R}. Mình biết tên thật của mọi người. Mọi người.',
  suong: 'Bổ sung dữ liệu: tên thật của {T} là {R}.',
  thuy: '...{T}... thật ra tên là {R}.',
  cuc: '{T} á? Tên thật là {R} đó! Mà đừng nói là mình kể nha, hì hì!',
  kieu: 'Kẻ mà các ngươi gọi là {T}? Tên thật là {R}. Ta biết hết.',
};
for (const id in GIRLS) {
  const G = GIRLS[id];
  G.nick = G.name;
  Object.defineProperty(G, 'name', { get() { return (typeof S !== 'undefined' && S && S.g && S.g[id] && S.g[id].nameKnown) ? REAL_NAMES[id] : G.nick; } });
}

// ================== Phù thủy X: tư vấn món đồ được nhờ ==================
const ITEM_SOURCES = {
  mat_ong: 'Tổ mật vàng óng hay nằm dưới gốc cây trong rừng. Để ý chỗ nào lấp lánh mà nhặt.',
  long_vu: 'Lông chim trĩ hay rơi rải rác trong rừng. Đi săn ở bãi săn cũng có thể được.',
  thit_kho: 'Chợ làng có bán. Hoặc tự đi săn trong rừng mà lấy.',
  hoa_dai: 'Hoa dại mọc khắp Đồi hoa, thỉnh thoảng cả trên bãi cỏ quanh làng. Mùa đông thì không có.',
  but_long: 'Sạp chợ làng có bán, từ 7 giờ đến 18 giờ.',
  tra: 'Chợ làng hoặc chòi phù thủy trong rừng đều có bán.',
  hoa_hong: 'Sạp chợ làng có bán hoa hồng đỏ.',
  banh_tao: 'Tiệm bánh trong làng, mở từ 6 giờ đến 14 giờ.',
  ruy_bang: 'Sạp chợ làng có bán. Hàng cũ ở chỗ ta thì không tính đâu, người ta muốn đồ mới.',
  nam: 'Nấm mọc rải rác trong rừng, mùa thu nhiều nhất. Cứ đi dạo mà nhặt.',
  nen_thom: 'Chòi phù thủy trong rừng có bán. Con mèo đen trông quầy khi chủ đi vắng.',
  keo: 'Sạp chợ làng có bán, rẻ lắm.',
  ngoc_trai: 'Câu cá ở đầu bến Hồ Gương. Trời mưa hay tuyết thì dễ được hơn.',
  guong: 'Sạp chợ làng có bán. Lái buôn phương xa cũng có.',
};
const X_REQ_LINES = {
  ask: ['Muốn biết thì trả phí tư vấn. Một nửa túi tiền của cậu. Thông tin cũng là hàng hóa mà.', 'Ta biết món đó ở đâu. Nhưng ở ReMarket, không có gì là miễn phí, trừ hoa hồng.'],
  supply: ['Lấy hộ luôn à? Ta phải mở một cổng thời không nhỏ để chuyển hàng. Phí: toàn bộ túi tiền của cậu.', 'Đồ thì ở đâu cũng có. Nhưng đồ có ngay lúc cần thì đắt lắm.'],
  poor: 'Túi cậu chưa tới 60 xu. Cổng thời không không mở cho người rỗng túi. Đi làm thêm rồi quay lại nhé.',
  done: ['(Một cổng xoáy hồng tím nhỏ mở ra trên quầy. Phù thủy X thò tay vào, rút ra món đồ còn mới tinh.)', 'Hàng mới, chưa qua tay ai. Cầm lấy, rồi mang tới cho cô bé ấy.'],
};

// ================== Nhắc hạn & lỡ hẹn nhờ vả ==================
const REQ_REMIND = {
  ha: { expr: 'angry', line: 'Này... hôm nay là hạn rồi đấy. {I} ấy. Không phải tớ cần lắm đâu! Chỉ là... cậu còn nhớ chứ?' },
  ngan: { expr: 'normal', line: 'À... {I} mình nhờ hôm trước... nếu cậu bận thì thôi cũng được. Thật đấy.' },
  tuyet: { expr: 'yan', line: 'Hôm nay là ngày cuối. Mình đã đếm từng ngày. Cậu sẽ mang {I} tới chứ? Cậu hứa rồi mà.' },
  suong: { expr: 'cold', line: 'Nhắc lịch: hạn giao {I} là hôm nay. Thí nghiệm đang chờ. Tôi cũng đang chờ. Thí nghiệm thôi.' },
  thuy: { expr: 'sad', line: '...{I}... à, không, không có gì! X-xin lỗi... mình không có ý giục cậu đâu...' },
  cuc: { expr: 'happy', line: 'Ơ ơ, {I} của mình đâu rồiii? Hôm nay hết hạn rồi đó! Mình đợi cậu nha, đợi đó nha~' },
  kieu: { expr: 'angry', line: 'Hôm nay là hạn chót cho mệnh lệnh của ta. {I}. Ta mong ngươi không làm ta thất vọng.' },
};
const REQ_MISSED = {
  ha: { d: -6, expr: 'angry', line: 'Hừ. Tớ biết ngay mà. Hôm qua là hạn, và cậu không tới. Lần sau đừng có hứa nếu không làm được!' },
  ngan: { d: -3, expr: 'sad', line: 'Không sao đâu... mình cũng không trông đợi nhiều. Mình quen rồi. (Tóc Mây cười, nhưng mắt thì buồn)' },
  tuyet: { d: -2, obs: 12, expr: 'yan', line: 'Hôm qua cậu không đến. Cậu đã ở đâu? Với ai? ...Không sao. Lần sau mình sẽ tự đi tìm cậu.' },
  suong: { d: -4, expr: 'cold', line: 'Ghi nhận: hạn giao hàng bị lỡ. Độ tin cậy của cậu: giảm 12%. Tôi không buồn. Tôi chỉ đang cập nhật số liệu.' },
  thuy: { d: -2, expr: 'sad', line: '...(Vỏ Sò nhìn bạn rất lâu, rồi cúi đầu) ...Không sao. Mình... tự tìm được mà.' },
  cuc: { d: 0, expr: 'happy', line: 'A, {P}! Hôm qua mình đợi mãi không thấy cậu, nên mình tự đi chợ mua luôn rồi! Không sao không sao, hì hì!' },
  kieu: { d: -8, expr: 'angry', line: 'Ngươi DÁM không hoàn thành mệnh lệnh của ta?! Cả lâu đài đã chờ! ...Ta đã chờ!' },
};
const REQ_LATE = {
  ha: 'Giờ mới mang tới? ...Hừ, thôi được, tớ nhận. Lần sau đúng hẹn vào!',
  ngan: 'Cậu vẫn nhớ... Muộn một chút cũng được mà. Cảm ơn cậu.',
  tuyet: 'Cậu mang tới rồi. Muộn một ngày. Mình sẽ nhớ cả hai điều đó.',
  suong: 'Giao muộn. Chất lượng đạt. Cập nhật độ tin cậy: hồi phục một nửa.',
  thuy: '(Vỏ Sò ôm món đồ, mỉm cười rất khẽ) ...Không muộn đâu.',
  cuc: 'Ơ, cậu vẫn mang tới hả? Cậu dễ thương quá trời! Mình để dành làm mẻ bánh mai nha!',
  kieu: 'Muộn. Nhưng ta... tha thứ cho ngươi lần này. Chỉ lần này thôi.',
};

// ================== THOẠI BỔ SUNG (đợt 3) ==================
const TALK_MORE3 = {
  ha: [
    { q: 'Cậu có biết cách đặt bẫy thỏ không? ...Tớ không dạy đâu. Trừ khi cậu năn nỉ.', a: [['Năn nỉ đấy. Dạy tớ đi mà.', 2], ['Tớ tự học cũng được.', 1], ['Bẫy thỏ tội nghiệp lắm.', -1]] },
    { q: 'Hôm qua tớ thấy cậu đi ngang bìa rừng. Cậu đi đâu thế?', a: [['Đi tìm cậu đấy.', 2], ['Đi dạo thôi.', 1], ['Không phải việc của cậu.', -1]] },
    { q: 'Tớ ghét nhất là bị người ta thương hại. Cậu hiểu không?', a: [['Tớ không thương hại. Tớ ngưỡng mộ cậu.', 2], ['Tớ hiểu.', 1], ['Ai thương hại gì đâu.', -1]] },
    { q: 'Nếu không làm thợ săn... chắc tớ sẽ làm thợ may. Đừng cười!', a: [['Cậu đan khăn đẹp thế, làm thợ may chắc giỏi lắm.', 2], ['Bất ngờ đấy.', 1], ['Ha ha, không hợp chút nào.', -1]] },
  ],
  ngan: [
    { q: 'Nếu cậu là một mùa, cậu nghĩ mình là mùa nào?', a: [['Mùa xuân, vì mỗi lần gặp cậu mình lại thấy mới.', 2], ['Mùa hạ.', 1], ['Mình không nghĩ mấy chuyện đó.', -1]] },
    { q: 'Mình hay quên ăn khi đang viết. Lũ cừu phải kéo áo mình.', a: [['Mai mình mang cơm trưa cho cậu nhé.', 2], ['Lũ cừu ngoan ghê.', 1], ['Quên ăn thì đói thôi.', -1]] },
    { q: 'Nếu một ngày mình bay lên trời thật, cậu có đi theo không? ...Mình hỏi chơi thôi. Mình bay không nổi đâu.', a: [['Mình sẽ níu tay cậu lại.', 2], ['Có thang không?', 1], ['Người thì sao bay được.', -1]] },
    { q: 'Mình vẽ bản đồ làng, nhưng thêm vào những nơi không có thật. Cậu muốn xem không?', a: [['Muốn! Dẫn mình tới những nơi đó nhé.', 2], ['Hay đấy.', 1], ['Vẽ nơi không có thật để làm gì?', -1]] },
  ],
  tuyet: [
    { q: 'Cậu có biết mình đã đứng đây bao lâu không? Từ lúc mặt trời mọc.', a: [['Lần sau mình sẽ đến sớm hơn.', 2], ['Cậu không mỏi chân à?', 1], ['Sao phải đứng lâu thế?', -1]] },
    { q: 'Nếu có ai làm cậu buồn, cậu sẽ kể cho mình chứ? Mình sẽ... nói chuyện với họ.', a: [['Có cậu ở đây, mình không buồn nữa.', 2], ['Chắc là có.', 1], ['Thôi, cậu đừng làm gì họ.', -1]] },
    { q: 'Mình làm một chiếc vòng cổ bằng hạt táo. Đeo vào đi. Đừng tháo ra nhé.', a: [['(Đeo vòng) Mình sẽ giữ nó.', 2], ['Đẹp quá, cảm ơn cậu.', 1], ['Mình không quen đeo vòng.', -1]] },
    { q: 'Người ta nói mình đáng sợ. Cậu có sợ mình không?', a: [['Không. Mình chỉ thấy cậu cô đơn.', 2], ['Đôi khi một chút.', 1], ['Có, hơi hơi.', -1]] },
  ],
  suong: [
    { q: 'Tôi đã thử pha thuốc làm người ta cười. Kết quả: con mèo cười. Tôi thì không.', a: [['Để tôi thử làm cậu cười, không cần thuốc.', 2], ['Mèo cười trông thế nào?', 1], ['Phí công thật.', -1]] },
    { q: 'Cậu đến đây nhiều hơn mức cần thiết để mua thuốc. Giải thích.', a: [['Tôi đến để gặp cậu.', 2], ['Tôi thích mùi thảo dược ở đây.', 1], ['Tình cờ thôi.', -1]] },
    { q: 'Sách viết rằng tình bạn có bảy giai đoạn. Theo cậu chúng ta đang ở giai đoạn mấy?', a: [['Giai đoạn mà tôi muốn ở lại lâu nhất.', 2], ['Giai đoạn ba?', 1], ['Sách vở vớ vẩn.', -1]] },
    { q: 'Ban đêm rừng có tiếng hú. Tôi không sợ. Mèo Mun sợ. Nên cậu ở lại một lát.', a: [['Ừ, tôi ở lại với hai người.', 2], ['Được thôi.', 1], ['Tôi phải về rồi.', -1]] },
  ],
  thuy: [
    { q: '(Vỏ Sò vẽ một trái tim trên cát, rồi vội xóa đi)', a: [['(Vẽ lại một trái tim bên cạnh)', 2], ['Cậu vẽ gì vậy?', 1], ['(Giả vờ không thấy)', -1]] },
    { q: 'Mình... muốn hỏi cậu một câu... nhưng quên mất rồi.', a: [['Không sao, khi nào nhớ thì hỏi mình nhé.', 2], ['Câu gì vậy?', 1], ['Vậy thôi.', -1]] },
    { q: 'Cá Bông hôm nay... không chịu ăn. Mình lo quá.', a: [['Mình ngồi đây với cậu, chờ Bông đói nhé.', 2], ['Chắc nó no thôi.', 1], ['Cá thì có sao đâu.', -1]] },
    { q: 'Nếu... mình hát dở, cậu có nói thật không?', a: [['Mình nói thật: cậu hát hay nhất mình từng nghe.', 2], ['Ừ, mình sẽ nói thật.', 1], ['Chắc là không.', -1]] },
  ],
  cuc: [
    { q: 'Mình thử làm bánh không đường cho bác thợ rèn. Nhạt thếch, huhu.', a: [['Thêm quế với táo nướng xem, ngọt tự nhiên đấy.', 2], ['Bác ấy chắc vẫn vui.', 1], ['Bánh không đường thì ai ăn.', -1]] },
    { q: 'Cậu có muốn học làm bánh với mình không? Mình dạy miễn phí!', a: [['Muốn! Mình làm học trò đầu tiên của cậu.', 2], ['Để khi khác nhé.', 1], ['Mình vụng lắm.', -1]] },
    { q: 'Hôm nay có cậu bé lấy trộm bánh. Mình đuổi theo... rồi cho thêm hai cái. Hì hì.', a: [['Cậu tốt bụng quá đi.', 2], ['Lần sau nhớ trông tiệm cẩn thận.', 1], ['Vậy là lỗ rồi.', -1]] },
    { q: 'Nếu được đi bất cứ đâu, cậu sẽ đi đâu? Mình muốn tới nơi có nhiều loại bột lạ!', a: [['Đi cùng cậu thì đâu cũng được.', 2], ['Kinh thành.', 1], ['Mình chỉ thích ở nhà.', -1]] },
  ],
  kieu: [
    { q: 'Hôm nay ta học múa quạt. Ngươi có muốn xem không? Câu trả lời đúng là "có".', a: [['Có, thưa công chúa.', 2], ['Có... chắc vậy.', 1], ['Không, cảm ơn.', -1]] },
    { q: 'Các thị nữ sợ ta. Còn ngươi thì không. Vì sao?', a: [['Vì tôi thấy cậu dễ thương hơn đáng sợ.', 2], ['Tôi đâu có làm việc cho cậu.', 1], ['Vì cậu chẳng đáng sợ chút nào.', -1]] },
    { q: 'Ta muốn ăn bánh của dân thường mà không bị ai nhìn. Ngươi che cho ta.', a: [['(Đứng chắn) Ăn đi, không ai thấy đâu.', 2], ['Cứ ăn thôi, ai nói gì đâu.', 1], ['Ăn thì cứ ăn, che làm gì.', -1]] },
    { q: 'Nếu ta ra lệnh cho ngươi ở lại làng mãi mãi, ngươi có tuân lệnh không?', a: [['Không cần ra lệnh. Tôi muốn ở lại.', 2], ['Còn tùy...', 1], ['Không ai ra lệnh được cho tôi.', -1]] },
  ],
};
for (const id in TALK_MORE3) GIRLS[id].talk.push(...TALK_MORE3[id]);

// Lời cảm ơn riêng cho từng món quà yêu thích
const GIFT_SPECIFIC = {
  ha: { thit_kho: 'Thịt nai khô! Đúng loại tớ thích, dai và thơm. ...Cậu để ý tớ thích gì từ bao giờ thế?', dao_nho: 'Lưỡi dao này... cân lắm. Tốt hơn con dao cũ của bà để lại. Tớ sẽ giữ cả hai.' },
  ngan: { sach_tho: 'Tập thơ... trang nào cũng có một câu mình muốn chép lại. Tối nay mình sẽ đọc dưới sao.', hop_nhac: 'Hộp nhạc... giai điệu này giống bài mẹ hát ru mình, trước khi mẹ về trời.', but_long: 'Bút lông ngỗng! Giờ mình có thể viết đoạn kết bằng cây bút cậu tặng.' },
  tuyet: { dao_nho: 'Một con dao. Để mình gọt táo cho cậu. Chỉ cho cậu thôi. Hi hi.', hoa_hong: 'Hoa hồng đỏ. Đỏ như táo. Mình sẽ ép nó vào cuốn nhật ký viết về cậu.', ruy_bang: 'Ruy băng... mình sẽ buộc tóc bằng nó mỗi ngày, để ai nhìn thấy cũng biết là của cậu.' },
  suong: { nam: 'Loại nấm này chỉ mọc dưới gốc sồi già. Cậu tìm ở đâu? ...Ghi nhận: cậu đáng tin cậy.', nen_thom: 'Oải hương. Mùi này giúp tôi ngủ. Tôi sẽ thắp nó... và nghĩ tới người tặng. Chỉ một chút.', sach_tho: 'Thơ. Ngôn ngữ phi logic. Nhưng câu thứ ba trang mười hai... tôi đã đọc lại bốn lần.' },
  thuy: { ngoc_trai: '(Vỏ Sò áp viên ngọc lên má) ...Ngọc trai sinh ra từ nỗi đau của con trai. Mình sẽ giữ nó thật kỹ.', hop_nhac: '(Vỏ Sò mở hộp nhạc, nhắm mắt nghe, rồi khẽ hát theo)' },
  cuc: { mat_ong: 'Mật ong rừng! Mẻ bánh mật ngày mai sẽ là mẻ ngon nhất làng, nhờ cậu đó!', hoa_dai: 'Hoa dại! Mình sẽ cắm lên quầy bánh, ai vào cũng sẽ hỏi "ai tặng vậy?", hì hì!', hop_nhac: 'Hộp nhạc! Mình sẽ để trong tiệm, nhào bột theo nhịp valse luôn!' },
  kieu: { hoa_hong_xanh: 'Hồng xanh... loài hoa ta trồng mười lần chết cả mười. Ngươi tìm ở đâu ra? (Công chúa ôm bó hoa, quên cả giữ vẻ kiêu kỳ)', guong: 'Một chiếc gương. Trong đó ta thấy... ta đang cười. Hừ, chỉ là ánh sáng thôi!', hop_nhac: 'Hộp nhạc. Ta có hàng trăm cái. Nhưng cái này... là ngươi tặng.' },
};
// Bình luận theo nơi đang đứng
const LOC_TALK = {
  ha: { rung_san: 'Suỵt. Cậu làm con hươu chạy mất rồi kìa. ...Thôi, không sao.', tiem: 'Tớ ghé tiệm vì đói thôi. Không phải vì muốn gặp ai đâu.', quan: 'Quán trọ ồn ào. Nhưng thịt nướng ngon. Ngồi xuống đi.' },
  ngan: { coixay: 'Nghe tiếng cối xay kẽo kẹt không? Mình gọi nó là "bài hát của gió".', thuvien: 'Thư viện yên tĩnh. Ở đây mình nói chuyện với cậu mà không ai nghe thấy.', dong: 'Lúa nghiêng theo gió... như đang cúi chào cậu.', doihoa: 'Đêm trên đồi hoa, sao gần tới mức tưởng với tay là chạm được.' },
  tuyet: { vuon: 'Đây là cây táo già nhất vườn. Mình từng ngủ dưới gốc nó suốt một năm.', cho: 'Chợ đông người quá. Cậu đi sát vào mình.', hodem: 'Ban đêm mặt hồ đen như gương. Mình không thích gương. Nhưng thích đứng đây với cậu.' },
  suong: { choi: 'Đừng chạm vào vạc thuốc. Lần trước con quạ chạm vào, giờ nó nói được ba thứ tiếng.', thuvien: 'Tôi đọc hết khu sách phép rồi. Giờ đang đọc khu truyện tình. Vì nghiên cứu.', vongnam: 'Vòng nấm. Người ta bảo bước vào sẽ lạc sang xứ tiên. Tôi đã thử. Không có gì. Đáng tiếc.' },
  thuy: { ben: 'Từ bến này nhìn ra, hồ trông như không có bờ bên kia.', hodong: '...Bờ đông ít người. Mình thích chỗ ít người.', doihoa: '(Vỏ Sò ngồi cạnh Tóc Mây ngước nhìn sao, chân đung đưa)' },
  cuc: { tiem: 'Vào đi vào đi! Bánh vừa ra lò, còn nóng hổi nè!', cho: 'Đi chợ với mình không? Mình cần mua bột, đường, trứng, và... một người xách giỏ, hì hì.', quan: 'Tối nào mình cũng phụ quán trọ bưng bê. Ở đây vui lắm!' },
  kieu: { vuonld: 'Vườn hồng của ta. Đừng giẫm lên luống hoa. Ta sẽ biết.', quangtruong: 'Suỵt! Ta đang cải trang. Gọi ta là... một cô gái bình thường.' },
};
// Phản ứng với tình trạng của người chơi
const STATE_LINES = {
  ha: { again: 'Lại là cậu? Hôm nay cậu bám theo tớ đấy à?', tired: 'Mặt cậu xanh lè kìa. Đi ngủ đi, đồ ngốc.', late: 'Khuya rồi. Về đi, tớ... tớ tiễn cậu một đoạn.' },
  ngan: { again: 'Lại gặp cậu... hôm nay là ngày may mắn.', tired: 'Cậu trông mệt quá. Ngồi xuống nghỉ một lát đi.', late: 'Muộn rồi... nhưng sao đêm nay đẹp quá, mình chưa muốn về.' },
  tuyet: { again: 'Cậu quay lại. Cậu không rời mình được, đúng không? Hi hi.', tired: 'Cậu mệt rồi. Ngủ ở đây cũng được. Mình sẽ canh cho cậu.', late: 'Đêm khuya rồi. Cậu không nên đi đâu nữa. Ở đây với mình.' },
  suong: { again: 'Lần gặp thứ hai trong ngày. Tần suất bất thường. Tôi không phàn nàn.', tired: 'Thể trạng cậu: kém. Uống cái này. Không độc. Lần này thì không.', late: 'Đã khuya. Người thường nên ngủ. Tôi không phải người thường.' },
  thuy: { again: '...! (Vỏ Sò vẫy tay hơi mạnh hơn bình thường)', tired: '...Cậu mệt à? (Vỏ Sò đưa cho bạn một ngụm nước mát)', late: '...Khuya rồi. Cậu về cẩn thận...' },
  cuc: { again: 'Lại là cậu! Hôm nay mình gặp cậu hai lần rồi, may mắn ghê!', tired: 'Trời ơi cậu mệt lắm hả? Ăn cái bánh này lấy sức nè!', late: 'Khuya rồi mà! Về ngủ đi kẻo mai dậy không nổi đó!' },
  kieu: { again: 'Ngươi lại đến. Ta cho phép điều này. Lần này thôi.', tired: 'Ngươi trông thảm hại quá. Ta ra lệnh cho ngươi đi nghỉ.', late: 'Đêm khuya rồi mà ngươi còn ở đây? ...Ta cũng vậy. Không ai được biết.' },
};
// Nhắc lại buổi hẹn hôm qua
const DATE_RECALL = {
  ha: 'Hôm qua... cũng vui. Đừng có kể với Bánh Mật đấy!',
  ngan: 'Mình đã viết lại buổi đi chơi hôm qua. Ba trang liền.',
  tuyet: 'Hôm qua mình không ngủ được. Cứ nghĩ mãi về buổi đi chơi. Cả đêm.',
  suong: 'Dữ liệu buổi hẹn hôm qua: đã phân tích. Kết luận: muốn lặp lại.',
  thuy: '(Vỏ Sò đỏ mặt khi nhìn thấy bạn) ...Hôm qua... cảm ơn cậu.',
  cuc: 'Hôm qua vui quá trời! Mình kể cho cả tiệm nghe luôn rồi, hì hì!',
  kieu: 'Buổi hộ tống hôm qua... ta chấp nhận được. Ngươi có thể xin thêm lần nữa.',
};

// ================== THOẠI BỔ SUNG (đợt 4) ==================
// Nhận xét khi chỉ số người chơi đạt 50
const STAT_COMMENT = {
  ha: { duyen: 'Dạo này cậu ăn nói... dễ nghe hơn. Không phải tớ khen đâu!', tri: 'Nghe nói cậu đọc hết nửa thư viện rồi. Đồ mọt sách.', suc: 'Cậu khỏe hơn trước nhiều đấy. Đủ sức theo tớ vào rừng sâu rồi.' },
  ngan: { duyen: 'Giọng cậu hát ở quán trọ hay lắm. Mình đứng nghe ngoài cửa sổ đấy.', tri: 'Cậu đọc nhiều sách thế... mình có thể nói chuyện văn chương với cậu cả ngày.', suc: 'Cậu khỏe thật. Lũ cừu cũng không dám húc cậu nữa.' },
  tuyet: { duyen: 'Dạo này nhiều người nhìn cậu quá. Mình không thích. Đừng duyên dáng với ai khác.', tri: 'Cậu thông minh hơn rồi. Nhưng đừng thông minh tới mức rời xa mình nhé.', suc: 'Tay cậu khỏe thật. Đủ để giữ mình thật chặt.' },
  suong: { duyen: 'Chỉ số giao tiếp của cậu tăng đáng kể. Tôi đã ghi nhận.', tri: 'Cậu đọc được cả chú thích cổ ngữ rồi. Ấn tượng. Gần bằng tôi.', suc: 'Thể lực tốt. Cậu có thể khiêng giúp tôi cái vạc. Nó nặng bốn mươi cân.' },
  thuy: { duyen: '...Cậu nói chuyện hay hơn rồi. Mình... thích nghe.', tri: 'Cậu biết nhiều thứ quá... mình thấy mình nhỏ bé.', suc: '...Cậu bơi qua hồ được chưa? Mình nghĩ... giờ cậu làm được rồi.' },
  cuc: { duyen: 'Cả chợ khen cậu ăn nói dễ thương đó! Mình tự hào ghê!', tri: 'Cậu giỏi ghê! Giúp mình tính sổ sách tiệm bánh với!', suc: 'Cậu khỏe quá! Nhồi bột giúp mình đi, bột hôm nay cứng lắm!' },
  kieu: { duyen: 'Phong thái của ngươi... gần đạt chuẩn quý tộc rồi đấy.', tri: 'Ngươi đọc nhiều sách hơn cả các học sĩ trong lâu đài. Ta... ngạc nhiên.', suc: 'Ngươi khỏe thế này, làm hiệp sĩ cận vệ cho ta được rồi.' },
};
// Cột mốc tình yêu
const MILESTONE = {
  ha: { 90: 'Này... dạo này tớ hay nghĩ về cậu trước khi ngủ. Chỉ nói một lần thôi đấy.', 100: 'Tớ... tớ thương cậu. Rất nhiều. Đừng bắt tớ nói lại!' },
  ngan: { 90: 'Mình đã viết xong chương có cậu. Mình không muốn chương đó kết thúc.', 100: 'Cậu là câu chuyện đẹp nhất mình từng có. Ta... không, mình không cần làm nữ thần nữa. Mình chỉ cần sống câu chuyện này.' },
  tuyet: { 90: 'Mình ngủ ngon hơn từ khi có cậu. Lần đầu tiên sau nhiều năm.', 100: 'Mình không cần đếm bước chân cậu nữa. Mình tin cậu sẽ luôn quay về.' },
  suong: { 90: 'Nhiệt độ cơ thể tôi tăng mỗi khi cậu đến. Giờ tôi đã biết lý do. Đó là... hạnh phúc.', 100: 'Tim băng tan hẳn rồi. Tôi thương cậu. Đây là kết luận cuối cùng của nghiên cứu.' },
  thuy: { 90: '(Vỏ Sò nắm tay bạn, tay không còn run nữa) ...Mình không sợ nữa.', 100: 'Mình thương cậu. (Một câu trọn vẹn, không vấp một chữ nào)' },
  cuc: { 90: 'Mình cười nhiều hơn mỗi ngày, và lần này không phải vì lời dặn của bà. Mà vì cậu!', 100: 'Mình thương cậu nhất trên đời! Nhiều hơn cả bột, đường và bánh táo cộng lại!' },
  kieu: { 90: 'Ta chưa từng muốn ai ở cạnh lâu như vậy. Đó... là một lời khen.', 100: 'Không phải công chúa, không phải mệnh lệnh. Chỉ là ta: ta thương ngươi.' },
};
// Rủ rê vào ngày lễ hội (ban ngày)
const FEST_TALK = {
  7: { ha: 'Tối nay có hội hoa xuân. Bánh Mật bắt tớ đội vòng hoa. Cậu... có đi không?', ngan: 'Hội hoa xuân tối nay... mình sẽ đi, nếu có người đi cùng.', tuyet: 'Tối nay hội hoa. Cậu sẽ nhảy với ai? Với mình, đúng không?', suong: 'Hội hoa xuân: mật độ phấn hoa cao. Tôi vẫn sẽ đi. Lý do: không xác định.', thuy: '...Tối nay có hội... mình chưa từng nhảy bao giờ.', cuc: 'Tối nay hội hoa xuân! Mình bán bánh hoa anh đào ở quảng trường, nhớ ghé nha!', kieu: 'Tối nay ta sẽ cải trang dự hội hoa xuân. Ngươi phải nhận ra ta.' },
  17: { ha: 'Đêm hội đèn lồng... năm nào tớ cũng thả một chiếc cho bà.', ngan: 'Mỗi chiếc đèn lồng là một điều ước. Tối nay mình sẽ thả một chiếc cho cậu.', tuyet: 'Đèn lồng đỏ đẹp lắm. Đỏ như táo. Tối nay đứng cạnh mình nhé.', suong: 'Tôi đã làm một chiếc đèn lồng không bao giờ tắt. Tối nay sẽ thử nghiệm.', thuy: '...Đèn lồng thả xuống hồ... phản chiếu như sao dưới nước. Mình thích lắm.', cuc: 'Đêm hội đèn lồng! Mình làm bánh hình ông trăng nè!', kieu: 'Đêm nay lâu đài thả một nghìn đèn lồng. Nhưng ta muốn xem ở quảng trường hơn.' },
  27: { ha: 'Hội mùa gặt có thi bắn cung. Năm nay tớ sẽ thắng. Cậu đến xem đấy!', ngan: 'Hội mùa gặt... lũ cừu được đeo nơ. Mình buộc nơ cho cả mười hai đứa rồi.', tuyet: 'Tối nay ai cũng ăn bánh làm từ táo vườn mình. Mình sẽ đếm xem cậu ăn mấy cái.', suong: 'Lễ hội mùa gặt. Dân làng sẽ uống rượu táo. Tôi đã chuẩn bị thuốc giải rượu.', thuy: '...Hội mùa gặt... đông lắm. Cậu đứng gần mình nhé.', cuc: 'Hội mùa gặt là hội lớn nhất năm của tiệm bánh! Mình sẽ nướng ổ bánh mì to nhất làng!', kieu: 'Phụ vương sẽ xuống làng dự hội mùa gặt. Ngươi... phải cư xử cho đúng mực.' },
  37: { ha: 'Hội tuyết có ném tuyết tập thể. Tớ sẽ nhắm vào cậu đầu tiên. Chuẩn bị đi!', ngan: 'Tối nay hội tuyết... sao mùa đông sáng nhất năm.', tuyet: 'Tuyết trắng, đèn nến, và cậu. Tối nay sẽ hoàn hảo.', suong: 'Lễ hội tuyết. Mùa của tôi. Tối nay tôi sẽ... thử khiêu vũ. Đừng cười.', thuy: '...Hồ đóng băng... tối nay người ta trượt băng trên đó. Mình... muốn thử.', cuc: 'Hội tuyết! Mình nướng bánh gừng cho cả làng nè!', kieu: 'Hôm nay là hội tuyết. Và cũng là một ngày đặc biệt của ta. Ngươi biết phải làm gì rồi chứ?' },
};
// Lời chê riêng cho quà ghét
const GIFT_DISLIKE_SPECIFIC = {
  ha: { guong: 'Gương?! Cậu nghĩ tớ ngồi soi gương cả ngày à?!', nen_thom: 'Nến thơm... mùi này làm thú rừng chạy hết. Cậu muốn tớ đói à?', hoa_hong: 'Hoa hồng... gai đâm vào tay tớ rồi đây này. Hừ.' },
  ngan: { thit_kho: 'Thịt khô... ừm... lũ cừu đang nhìn mình bằng ánh mắt lạ lắm.', ca: '(Tóc Mây nhìn con cá, con cá nhìn Tóc Mây) ...Mình nên làm gì với bạn này?', dao_nho: 'Dao... mình sợ đồ sắc lắm.' },
  tuyet: { guong: 'Gương. Cậu muốn mình nhìn thấy cái gì trong đó? Bà ta à?', hoa_hong_xanh: 'Hoa hồng xanh. Màu của lâu đài. Mình không muốn nhớ lại.' },
  suong: { keo: 'Kẹo. Đường làm hỏng vị giác và làm hỏng thuốc. Mang về.', banh_kem: 'Bánh kem. Tám mươi phần trăm là đường. Tôi từ chối.', ruy_bang: 'Ruy băng. Không có công dụng phép thuật nào. Cậu muốn tôi buộc tóc à?' },
  thuy: { ca: '(Vỏ Sò ôm con cá chạy ra mép hồ thả đi, rồi quay lại nhìn bạn đầy trách móc)', thit_kho: '...Mình... không ăn thịt.', dao_nho: '(Vỏ Sò lùi lại một bước, mắt mở to)' },
  cuc: { dao_nho: 'Ơ... dao găm... mình dùng dao làm bánh là đủ rồi... cảm ơn nha...', nam: 'Nấm rừng... mình không biết loại nào ăn được, sợ lắm...' },
  kieu: { hoa_dai: 'Hoa dại? Cỏ ven đường mà ngươi dám dâng lên ta?!', ca: 'Một con cá. Còn sống. Trong phòng ngủ của công chúa. Ngươi đang đùa ta đấy à?', nam: 'Nấm? Ta là công chúa, không phải con sóc!', thit_kho: 'Thịt khô là đồ ăn của lính gác, không phải của công chúa!' },
};
// Những ngày cuối năm
const END_TALK = {
  ha: { low: 'Sắp hết năm rồi. Cậu sẽ đi à? ...Ờ, đi thì đi.', high: 'Nghe nói đêm giao thừa con đường mây sẽ mở... Cậu đừng có đi đấy. Tớ... không cho.', lover: 'Đêm giao thừa, nắm tay tớ thật chặt vào. Con đường mây mà đòi cướp cậu thì tớ bắn nó.' },
  ngan: { low: 'Năm sắp hết... mọi câu chuyện đều có hồi kết.', high: 'Nếu cậu đi theo con đường mây... mình sẽ viết tiếp câu chuyện một mình. Nhưng mình không muốn thế.', lover: 'Đêm giao thừa, mình muốn ngồi cạnh cậu trên đồi hoa. Để câu chuyện không bao giờ có chữ "Hết".' },
  tuyet: { low: 'Năm sắp hết. Mọi người đều sẽ đi. Như ngày xưa.', high: 'Cậu sẽ không đi, đúng không? Mình đã chuẩn bị một giỏ táo. Cho đêm giao thừa.', lover: 'Đêm giao thừa mình sẽ ở bên cậu. Cả đêm. Cả đời.' },
  suong: { low: 'Dự báo: con đường mây sắp mở. Xác suất cậu rời làng: chưa xác định.', high: 'Tôi đã tính toán. Nếu cậu đi, tim băng sẽ đóng lại. Đừng để kết quả đó xảy ra.', lover: 'Giao thừa. Tôi muốn ở cạnh cậu khi năm mới đến. Không phải giả thuyết. Là mong muốn.' },
  thuy: { low: '...Năm sắp hết rồi.', high: '...Cậu... sẽ ở lại chứ? (Vỏ Sò nắm vạt áo bạn, không chịu buông)', lover: 'Đêm giao thừa... mình sẽ hát bài của người cá cho cậu. Bài đó... dành cho cả đời.' },
  cuc: { low: 'Sắp giao thừa rồi! Mình sẽ nướng bánh tất niên cho cả làng nè!', high: 'Cậu ở lại đón năm mới với mình nha? Đi mà đi mà, mình nướng bánh cho cậu cả năm luôn!', lover: 'Giao thừa này mình không muốn ở tiệm. Mình chỉ muốn ở bên cậu thôi!' },
  kieu: { low: 'Năm sắp hết. Lâu đài sẽ mở yến tiệc giao thừa. Thường dân không được mời.', high: 'Ta... ra lệnh cho ngươi không được rời làng. Đây là mệnh lệnh nghiêm túc nhất của ta.', lover: 'Đêm giao thừa, ta muốn đứng cạnh ngươi khi pháo hoa nổ. Không phải trên ban công lâu đài. Ở đây.' },
};

// ================== SINH NHẬT ==================
const BDAY_HINT = {
  ha: 'Hôm nay... à thì... là sinh nhật tớ. Không phải tớ đòi quà! Chỉ là cậu hỏi... à, cậu chưa hỏi. Thôi bỏ đi!',
  ngan: 'Hôm nay là sinh nhật mình. Mình chưa nói với ai... trừ lũ cừu. Giờ thì có cậu.',
  tuyet: 'Hôm nay mình tròn thêm một tuổi. Không ai nhớ cả. Năm nào cũng vậy. ...Giờ thì cậu biết rồi.',
  suong: 'Thông báo: hôm nay là ngày sinh của tôi. Không yêu cầu hành động gì. ...Tôi chỉ thông báo thôi.',
  thuy: '...H-hôm nay... là sinh nhật mình. (Vỏ Sò nói xong thì lặn ngay xuống nước)',
  cuc: 'Hôm nay sinh nhật mình đó! Mình tự làm bánh kem cho mình nè, hì hì. Năm nay có cậu nữa thì vui hơn!',
  kieu: 'Hôm nay là sinh nhật ta. Cả vương quốc phải ăn mừng. Ngươi cũng thế. Ta ra lệnh.',
};
const BDAY_GREET = {
  ha: { low: 'Hôm nay sinh nhật tớ. Ờ. Thế thôi.', high: 'Cậu nhớ hôm nay là ngày gì không? ...Nhớ thật à? Hừ, cũng được việc đấy.', lover: 'Hôm nay sinh nhật tớ. Tớ không muốn quà. Tớ muốn... cậu ở đây cả ngày. Được chưa!' },
  ngan: { low: 'Hôm nay... là sinh nhật mình.', high: 'Cậu đến đúng hôm sinh nhật mình. Mình sẽ viết ngày này bằng mực màu.', lover: 'Sinh nhật năm nay là sinh nhật đầu tiên mình không phải ước một mình.' },
  tuyet: { low: 'Hôm nay là sinh nhật mình. Cậu đến. Lạ thật.', high: 'Cậu nhớ. Cậu nhớ sinh nhật mình. Mình sẽ không bao giờ quên điều này.', lover: 'Sinh nhật mình. Ngày duy nhất trong năm mình muốn sống mãi. Vì có cậu.' },
  suong: { low: 'Ngày sinh. Không có gì đặc biệt.', high: 'Cậu đến vào ngày sinh của tôi. Tôi đã... dọn dẹp chòi từ sáng. Không vì lý do gì.', lover: 'Sinh nhật. Năm nay tôi muốn ăn bánh kem. Một miếng. Cùng cậu.' },
  thuy: { low: '...(Vỏ Sò đội một vòng hoa nhỏ trên đầu)', high: '...Cậu nhớ... sinh nhật mình à? (Mắt Vỏ Sò ngân ngấn nước)', lover: 'Hôm nay... mình muốn hát cho cậu nghe. Quà sinh nhật... cho chính mình.' },
  cuc: { low: 'Sinh nhật mình nè! Ăn bánh kem không? Miễn phí cho cả làng!', high: 'Cậu nhớ sinh nhật mình! Mình vui muốn khóc luôn á!', lover: 'Sinh nhật mình! Mình chỉ ước một điều thôi... mà điều đó đang đứng trước mặt mình nè!' },
  kieu: { low: 'Sinh nhật ta. Ngươi đã chuẩn bị lễ vật chưa?', high: 'Ngươi đến chúc mừng sinh nhật ta. Tốt. Ta sẽ nhớ điều này.', lover: 'Cả lâu đài mở yến tiệc cho ta. Nhưng ta trốn ra đây, vì ta muốn mừng sinh nhật cùng ngươi.' },
};
const BDAY_TALK_GOOD = {
  ha: 'Hôm nay cậu nói câu nào cũng... dễ nghe. Chắc tại sinh nhật thôi!',
  ngan: 'Câu này mình sẽ chép vào trang sinh nhật năm nay.',
  tuyet: 'Quà sinh nhật đẹp nhất là lời cậu nói. Mình giữ lại hết.',
  suong: 'Dữ liệu ngày sinh: tích cực vượt trội.',
  thuy: '(Vỏ Sò cười tươi nhất từ trước đến giờ)',
  cuc: 'Cậu làm sinh nhật mình vui gấp đôi luôn!',
  kieu: 'Lời chúc này xứng đáng với sinh nhật của ta.',
};
const BDAY_DATE = {
  ha: 'Sinh nhật mà được đi chơi... năm nay là năm đầu tiên. Cảm ơn. Nói một lần thôi đấy.',
  ngan: 'Mình sẽ nhớ sinh nhật này mãi. Một trang có cả mặt trời lẫn cậu.',
  tuyet: 'Sinh nhật đẹp nhất đời mình. Cậu đã cho mình một kỷ niệm không ai lấy đi được.',
  suong: 'Kết luận: sinh nhật có giá trị. Cần lặp lại hằng năm. Với cậu.',
  thuy: '...Sinh nhật này... mình không muốn nó kết thúc.',
  cuc: 'Sinh nhật vui nhất trên đời! Năm sau mình đi tiếp nha!',
  kieu: 'Yến tiệc trong lâu đài chẳng sánh được buổi đi chơi hôm nay. Đừng kể với ai.',
};
const BDAY_FORGOT = {
  ha: { d: -6, expr: 'angry', line: 'Hôm qua là sinh nhật tớ. Cậu biết mà, đúng không? ...Hừ. Không có gì. Tớ quen rồi.' },
  ngan: { d: -4, expr: 'sad', line: 'Hôm qua mình ngồi đợi trên đồi đến tối... Không sao. Mình không trách cậu đâu.' },
  tuyet: { d: -3, obs: 15, expr: 'yan', line: 'Hôm qua là sinh nhật mình. Cậu đã ở đâu? Mình đếm từng giây. Tám mươi sáu nghìn bốn trăm giây.' },
  suong: { d: -3, expr: 'cold', line: 'Ghi nhận: ngày sinh hôm qua không có sự kiện nào xảy ra. Đúng như dự đoán. ...Đúng như dự đoán.' },
  thuy: { d: -5, expr: 'sad', line: '...(Vỏ Sò không nhìn bạn. Vòng hoa sinh nhật hôm qua đã héo trên tóc cô)' },
  cuc: { d: -2, expr: 'happy', line: 'Hôm qua sinh nhật mình đó nha! Cậu quên hả? Không sao, mình để phần bánh kem cho cậu nè, hì hì!' },
  kieu: { d: -10, expr: 'angry', line: 'Ngươi DÁM quên sinh nhật của công chúa?! Cả vương quốc đều nhớ! Chỉ có ngươi...!' },
};

// ================== KỶ VẬT: tự nói điều mình mong ==================
const HEART_WISH = {
  ha: 'Cậu biết truyền thuyết mũi tên lông vũ vàng không? Nó rơi ra từ chim lửa lúc bình minh, chỉ người đủ khỏe mới tìm thấy. ...Ai tặng tớ mũi tên đó thì tớ sẽ tin người đó cả đời. Thế thôi.',
  ngan: 'Mình luôn mơ có một mảnh sao băng. Người ta bảo cứ ngắm sao trên đồi hoa sau ngày thứ mười, sẽ có sao rơi xuống. Nếu có ai nhặt cho mình...',
  tuyet: 'Mình muốn một chiếc nhẫn. Không phải vàng. Nhẫn bạc quấn cành hồng. Có gai, để biết là thật.',
  suong: 'Có một cuốn sách phép cổ giải được tim băng, trên giá cao nhất thư viện. Chỉ người đủ hiểu biết mới thấy. Nếu cậu tìm được... Không. Tôi không nhờ. Chỉ nói vậy.',
  thuy: '...Vỏ ốc có giọng hát của mẹ... nằm dưới đáy hồ. Người câu cá kiên nhẫn... có thể kéo nó lên. Mình ước... được nghe lại một lần.',
  cuc: 'Bà mình bảo, ai tự tay nướng bánh tim bằng mật ong rừng để tặng mình, thì đó là người thương mình thật lòng. Phải làm ở tiệm vài lần mới học được công thức đó!',
  kieu: 'Ta có cả trăm chiếc vương miện vàng. Thứ ta muốn là một vương miện kết bằng hồng xanh. Hồng xanh chỉ lái buôn phương xa mới có. Và phải khéo tay lắm mới kết được.',
};
const HEART_HOW = {
  ha: 'Đi săn ở bãi săn lúc bình minh (trước 9 giờ) khi Sức từ 40.',
  ngan: 'Ngắm sao trên tảng đá ở Đồi hoa từ ngày 10 trở đi.',
  tuyet: 'Tự chế tác ở nhà: Hoa hồng đỏ + Dây bạc.',
  suong: 'Đọc sách ở thư viện khi Trí từ 60.',
  thuy: 'Câu cá ở đầu bến Hồ Gương, kiên nhẫn.',
  cuc: 'Làm thêm ở tiệm bánh 5 lần, rồi nướng bánh tim bằng Mật ong rừng.',
  kieu: 'Mua Hồng xanh của lái buôn, chế tác ở nhà với 3 Hoa dại (cần Duyên 60).',
};
const X_HEART_LINES = [
  'Kỷ vật trong tim một cô gái à? Thông tin này đắt lắm. Toàn bộ số tiền tiết kiệm của cậu.',
  'Ta đã bán đồ qua bao nhiêu thời không, nên ta biết mỗi trái tim mong món gì. Ngồi xuống, ta kể.',
];
// Trường hợp đặc biệt: cô ấy tự đưa kỷ vật (hoặc nguyên liệu) kèm ẩn ý
const KEEPSAKE_GIFT = {
  ha: { give: { mui_ten_vang: 1 }, line: ['Tớ tìm được cái này lúc bình minh, khi đi săn cùng cậu hôm nọ. Cầm lấy.', 'Nhưng mũi tên này chỉ có ý nghĩa khi được người mình thương trao lại. ...Cậu hiểu ý tớ chứ, đồ ngốc?'] },
  ngan: { give: { manh_sao: 1 }, line: ['Đêm mưa sao băng, mình nhặt được nó. Mình đã giữ nó cho cậu.', 'Nếu một ngày cậu trao lại nó cho mình... mình sẽ coi đó là một lời hứa.'] },
  tuyet: { give: { hoa_hong: 1, day_bac: 1 }, line: ['Mình có một cành hồng và một sợi bạc. Mình không biết làm nhẫn.', 'Ai đó khéo tay chắc làm được nhỉ? Rồi ai đó... trao nó cho ai đó. Hi hi.'] },
  suong: { give: { sach_phep: 1 }, line: ['Tôi đã tìm ra cuốn sách. Nhưng theo logic phép thuật, lời nguyền chỉ được giải khi một người khác trao nó cho tôi.', 'Tôi đưa nó cho cậu. Phần còn lại... cậu hiểu chứ.'] },
  thuy: { give: { vo_oc: 1 }, line: ['M-mình tìm thấy nó dưới đáy hồ. Nhưng mình... không dám nghe một mình.', 'Nếu cậu đưa nó cho mình... mình sẽ đủ can đảm.'] },
  cuc: { give: { mat_ong: 1 }, line: ['Mình để dành hũ mật ong rừng ngon nhất cho cậu nè!', 'Nghe nói ai tự tay nướng bánh tim bằng mật này tặng người thương thì... hì hì, mình chỉ nói vậy thôi!'] },
  kieu: { give: { hoa_hong_xanh: 1 }, line: ['Trong vườn ta có một bông hồng xanh, bông duy nhất sống sót. Ta tặng ngươi.', 'Ta... không biết kết vương miện. Kẻ nào khéo tay thì chắc là biết.'] },
};
// Tặng đúng kỷ vật của cô ấy nhưng khi chưa là người yêu: cô ấy không nhận, mong được trao vào lúc khác ({I}: tên món)
const OWN_KEEPSAKE_EARLY = {
  ha: '{I}?! Cậu tìm được thật à? (Fang đẩy nó về tay bạn) Không. Giờ thì chưa được. Món này... phải được trao vào một lúc khác. Cậu giữ đi, đồ ngốc.',
  ngan: '{I}... (Yu chạm nhẹ vào nó, rồi rụt tay lại) Ta... à, mình chưa thể nhận. Lễ vật này phải được dâng kèm một lời hứa. Khi nào cậu sẵn sàng, hãy trao lại cho mình.',
  tuyet: '{I}. Cậu biết mình muốn nó. (Táo Ngọt mỉm cười, đẩy nó về phía bạn) Chưa phải bây giờ. Mình muốn được nhận nó khi cậu là của mình.',
  suong: '{I}. Xác nhận: đúng vật tôi cần. Nhưng điều kiện của câu thần chú chưa thỏa mãn. Cậu giữ nó. Khi nào... đủ điều kiện, cậu sẽ biết.',
  thuy: '(Vỏ Sò nhìn {I} rất lâu, mắt đỏ hoe) ...Mình chưa dám nhận. Cậu giữ hộ mình nhé... đến một ngày đặc biệt hơn.',
  cuc: 'Ơ... {I}?! (Bánh Mật đỏ bừng mặt) Không được, không được! Món này phải tặng vào lúc khác cơ! Cậu cất đi, đừng ăn vụng đấy nha!',
  kieu: '{I}? (Công chúa xòe quạt che mặt) Ngươi... ngươi định trao nó như một món quà tầm thường sao? Không. Hãy giữ lấy, và trao nó cho ta vào lúc xứng đáng.',
};
// Nhận kỷ vật của người khác như một món quà. rec: khi cô ấy thân với chủ nhân thật nên nhận ra ({O}: tên chủ nhân)
const KEEPSAKE_REACT = {
  ha: { plain: 'C-cái này quý lắm đúng không? Tặng tớ thật à? ...Hừ, tớ giữ hộ thôi đấy. Không phải vì thích đâu.', expr: 'blush', d: 7,
        rec: '{I}? Đây là thứ {O} ao ước mà. Cậu đưa nó cho tớ làm gì? ...Tớ cầm tạm. Nhưng cậu nghĩ cho kỹ đi, đồ ngốc.', recExpr: 'angry', dRec: 2 },
  ngan: { plain: 'Lễ vật quý giá thế này... ta chấp nhận! (Yu ôm {I} vào lòng) ...Mình sẽ đặt nó lên điện thờ. À, ý mình là trên bậu cửa sổ.', expr: 'happy', d: 7,
          rec: 'Ơ... {I}? Hình như {O} từng kể về món này... hay mình nhớ nhầm nhỉ? Thôi, thần linh nhận hết.', recExpr: 'normal', dRec: 4 },
  tuyet: { plain: '{I}... Cậu tặng mình thứ quý nhất cậu có. Vậy là cậu chọn mình. Mình sẽ cất nó thật kỹ. Không ai lấy được đâu.', expr: 'yan', d: 8,
           rec: '{I}. Của {O}, đúng không? Giờ nó là của mình. (Táo Ngọt mỉm cười, rất ngọt)', recExpr: 'yan', dRec: 5 },
  suong: { plain: 'Vật phẩm hiếm. Giá trị ước tính: rất cao. Tôi sẽ bảo quản ở nhiệt độ ổn định. ...Cảm ơn.', expr: 'blush', d: 6,
           rec: 'Phân tích: đây là món {O} mong muốn. Xác suất cậu tặng nhầm người: 87%. Tôi giữ tạm, chờ cậu sửa sai.', recExpr: 'cold', dRec: 1 },
  thuy: { plain: '(Vỏ Sò ôm {I} bằng cả hai tay, mắt rưng rưng) ...Cho mình? Thật sao? Mình chưa từng được ai tặng thứ quý thế này.', expr: 'blush', d: 8,
          rec: '...Cái này... {O} rất muốn có nó. Mình không nên nhận đâu. (Nhưng cô ấy vẫn ôm nó, không nỡ trả)', recExpr: 'sad', dRec: 3 },
  cuc: { plain: 'Oaaa! Đẹp quá trời! Mình sẽ bày nó ở quầy bánh cho cả làng ngắm luôn!', expr: 'happy', d: 7,
         rec: 'Ủa, đây chẳng phải là thứ {O} hay nhắc sao? Cậu tặng nhầm người rồi phải không? ...Thôi mình giữ giùm, khi nào cần thì ghé lấy nha!', recExpr: 'normal', dRec: 2 },
  kieu: { plain: 'Hừm. Cuối cùng cũng có kẻ biết thứ gì xứng với ta. Ta nhận. (Công chúa cố giấu nụ cười sau chiếc quạt)', expr: 'blush', d: 7,
          rec: 'Ngươi đem món {O} mơ ước đến dâng cho ta? Táo bạo đấy. Ta nhận. Từ giờ nó thuộc về hoàng gia.', recExpr: 'normal', dRec: 4 },
};
// Khi bị đòi lại kỷ vật đã tặng
const RECLAIM = {
  ha: { ask: 'Đòi lại quà?! ...Được thôi. Thi bắn cung với tớ. Cậu thắng thì lấy.', askExpr: 'angry',
        ok: 'Hừ... thắng thì lấy. Tớ giữ lời. Nhưng đừng có tặng lung tung nữa đấy.', fail: 'Bắn trượt xa thế mà đòi lấy lại? Tập thêm đi rồi hẵng quay lại.' },
  ngan: { ask: 'Đòi lại lễ vật đã dâng cho thần linh?! ...Được thôi. Nhưng mình để nó ở đâu rồi nhỉ...', askExpr: 'sad',
          ok: 'Đây. Ta trả lại. ...Mình không giận đâu. Chỉ có mây giận thôi.' },
  tuyet: { ask: 'Lấy lại? (Táo Ngọt siết chặt món đồ trong tay) Cậu muốn lấy lại... để tặng ai?', askExpr: 'yan',
           ok: '...Thôi. Cầm đi. Mình sẽ nhớ chuyện này. Nhớ rất lâu.', fail: 'Không. Cậu đã tặng nó cho mình. Thứ gì đã là của mình thì mãi là của mình.' },
  suong: { ask: 'Đòi lại vật phẩm đã chuyển giao. Theo nguyên tắc trao đổi ngang giá, cậu cần đưa tôi 80 xu. Hoặc một lập luận đủ thuyết phục.', askExpr: 'cold',
           ok: 'Giao dịch hoàn tất. Lần sau hãy cân nhắc trước khi tặng.', ok2: 'Lập luận hợp lý. Tôi không phản bác được. Trả lại.', fail: 'Vậy vật phẩm tiếp tục được lưu giữ tại đây.' },
  thuy: { ask: '...(Vỏ Sò cúi gằm mặt, ôm chặt món đồ)', askExpr: 'sad',
          ok: '(Vỏ Sò lặng lẽ đưa trả {I}, không nói một lời)' },
  cuc: { ask: 'Ơ, cậu cần lại {I} hả?', askExpr: 'normal',
         ok: 'Hì, mình biết mà! Cậu tặng nhầm đúng không? Nè, trả cậu! ...Nhưng lần sau tặng mình cái bánh bù nha!' },
  kieu: { ask: 'Đòi lại?! Đồ đã dâng lên hoàng gia mà ngươi dám đòi lại?!', askExpr: 'angry',
          ok: 'Hừ! Lấy đi! Ta... ta chẳng thèm. Nhưng lần sau phải tặng ta thứ tốt hơn đấy!', fail: 'Không bao giờ! Ăn nói vụng về thế mà đòi thuyết phục ta à?' },
};
// Khi người chơi trao lại kỷ vật mà chính cô ấy đã đưa
const KEEPSAKE_RETURN = {
  ha: 'Cậu... trao lại nó thật à? Đồ ngốc. Tớ biết cậu sẽ hiểu mà. (Fang quay đi, nhưng tay thì nắm chặt tay bạn)',
  ngan: 'Cậu trao lại cho mình... Vậy đây là lời hứa rồi nhé. Mình sẽ viết nó ở trang cuối, nơi không bao giờ bị xé.',
  tuyet: 'Cậu làm thật. Cậu làm chiếc nhẫn từ những thứ mình đưa. Giờ nó là của cả hai đứa. Mãi mãi.',
  suong: 'Cậu đã trao nó cho tôi. Điều kiện của câu thần chú: thỏa mãn. ...Cảm ơn. Lần này tôi nói bằng cả trái tim.',
  thuy: '(Vỏ Sò áp vỏ ốc vào tai, nước mắt rơi, rồi khẽ hát theo giọng mẹ) ...Có cậu ở đây, mình đủ can đảm rồi.',
  cuc: 'Bánh tim mật ong! Làm từ hũ mật mình đưa! Cậu hiểu ý mình thật hả?! Mình... mình khóc mất!',
  kieu: 'Bông hồng xanh của ta... thành vương miện. Ngươi hiểu ẩn ý của ta. Không ai trong lâu đài từng hiểu ta như vậy.',
};

// Giao đồ được nhờ đúng ngày sinh nhật
const REQ_BDAY_THANKS = {
  ha: 'Cậu mang nó tới... đúng hôm sinh nhật tớ. Cậu cố tình đúng không? ...Đây là món quà sinh nhật tuyệt nhất tớ từng nhận. Đừng có cười!',
  ngan: 'Đúng ngày sinh nhật... cậu mang tới điều mình mong. Như trong truyện vậy. Mình sẽ viết lại khoảnh khắc này bằng mực vàng.',
  tuyet: 'Hôm nay là sinh nhật mình, và cậu giữ lời hứa. Đúng ngày. Đúng món. Cậu là người duy nhất chưa bao giờ làm mình thất vọng.',
  suong: 'Giao hàng đúng hạn, đúng ngày sinh của tôi. Xác suất trùng hợp: thấp. Kết luận: cậu cố ý. ...Cảm ơn. Thật lòng.',
  thuy: '(Vỏ Sò ôm món đồ, rồi ôm luôn cả bạn) ...Sinh nhật... vui nhất... từ trước đến giờ.',
  cuc: 'Trời ơi đúng sinh nhật mình luôn! Cậu là món quà sinh nhật to nhất năm nay đó! Mình làm bánh kem ba tầng mời cậu nha!',
  kieu: 'Ngươi hoàn thành mệnh lệnh của ta, lại đúng ngày sinh nhật ta. Hôm nay ta ban cho ngươi... một cái ôm. Chỉ một thôi!',
};
const DANCE_INVITE = {
  ha: 'Đ-đừng có giẫm chân tớ đấy!', ngan: 'Mình... chưa từng nhảy trước đám đông. Cậu dẫn mình nhé.', tuyet: 'Cả làng đang nhìn. Tốt. Để họ biết cậu là của mình.',
  suong: 'Tôi đã học các bước nhảy trong sách. Lý thuyết thì hoàn hảo.', thuy: '(Vỏ Sò nắm tay bạn thật chặt, mặt đỏ bừng)', cuc: 'Yay! Nhảy thôi nhảy thôi!', kieu: 'Ngươi được vinh dự khiêu vũ cùng công chúa. Đừng làm ta mất mặt!',
};
const DANCE_AFTER = {
  ha: 'Tớ... không giẫm chân cậu lần nào. Cậu thấy chưa! ...Năm sau nhảy tiếp nhé.', ngan: 'Mình quên cả sợ đám đông. Vì mình chỉ nhìn thấy cậu.', tuyet: 'Giờ thì cả làng biết rồi. Cậu là của mình.',
  suong: 'Thực hành tốt hơn lý thuyết. Ghi nhận mới.', thuy: '...Mình nhảy được rồi. Với cậu.', cuc: 'Vui quá vui quá! Chân mình mỏi rồi mà vẫn muốn nhảy tiếp!', kieu: 'Ngươi nhảy không tệ. Ta cho phép ngươi mời ta lần nữa.',
};

// Khi người chơi biết tên thật qua người khác: lần gặp kế tiếp cô ấy bất ngờ ({X} = người đã kể)
const NAME_SURPRISE = {
  ha: { expr: 'angry', line: 'Khoan. Cậu vừa gọi tớ là Fang? Ai nói cho cậu biết?! ...{X} hả? Hừ, đồ nhiều chuyện. ...Thôi, cậu gọi vậy cũng được. Chỉ cậu thôi đấy.' },
  ngan: { expr: 'blush', line: 'Cậu... biết tên thật của mình? (Yu tròn mắt) {X} kể à? Phàm nhân dám tiết lộ tên của nữ thần! ...Mà thôi. Nghe cậu gọi tên mình lạ lắm. Nhưng không tệ chút nào.' },
  tuyet: { expr: 'yan', line: 'Rosie. Cậu gọi mình là Rosie. Mình chưa từng nói với cậu. {X} nói, đúng không? ...Mình sẽ nhớ chuyện {X} biết tên mình. Còn cậu thì... cứ gọi mãi nhé.' },
  suong: { expr: 'cold', line: 'Cậu gọi tôi là Thormia. Tôi chưa cung cấp dữ liệu này. Nguồn rò rỉ: {X}. ...Không sao. Tên tôi khi cậu gọi... không gây khó chịu.' },
  thuy: { expr: 'blush', line: '...!! (Minami giật mình suýt trượt xuống hồ) S-sao cậu biết... tên mình? ...{X} à? ...M-mình vui.' },
  cuc: { expr: 'happy', line: 'Ơ? Cậu biết tên thật của mình là Koocie hả?! {X} kể đúng không? Hì hì, bị lộ rồi! Từ giờ cứ gọi vậy nha!' },
  kieu: { expr: 'angry', line: 'Ngươi vừa gọi ta là... Ghoenix? Kẻ nào dám tiết lộ tên của công chúa? {X}?! ...Hừ, lần này ta tha. Vì ngươi gọi tên ta nghe cũng... được.' },
};
