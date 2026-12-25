// ===== Vật phẩm mới, món thích và ghét của từng cô, kèm lý do =====
Object.assign(ITEMS, {
  // Chợ làng
  cuon_len: { name: 'Cuộn len đỏ', price: 12, desc: 'Len lông cừu nhuộm đỏ thẫm, mềm và ấm.' },
  gang_tay: { name: 'Găng tay da', price: 30, desc: 'Găng tay da thuộc, ngón tay khâu chắc chắn.' },
  luoc_go: { name: 'Lược gỗ chạm hoa', price: 22, desc: 'Lược gỗ đào, sống lược chạm hình hoa nhỏ.' },
  so_tay: { name: 'Sổ tay bìa da', price: 25, desc: 'Một cuốn sổ trắng tinh, bìa da khâu tay.' },
  muc_tim: { name: 'Lọ mực tím', price: 15, desc: 'Mực tím pha bột bạc, viết lên lấp lánh.' },
  hat_giong: { name: 'Gói hạt giống hoa', price: 10, desc: 'Hạt giống hoa hỗn hợp. Gieo xuống là có cả một khoảng vườn.' },
  chuong_gio: { name: 'Chuông gió vỏ sò', price: 28, desc: 'Những mảnh vỏ sò mỏng va vào nhau, kêu leng keng.' },
  // Tiệm bánh
  banh_quy: { name: 'Bánh quy bơ', price: 6, desc: 'Giòn, thơm bơ, in hình trái tim.' },
  banh_gung: { name: 'Bánh gừng hình người', price: 12, desc: 'Bánh gừng cay nhẹ, vẽ mặt cười bằng đường.' },
  // Chòi phù thủy
  tinh_dau: { name: 'Tinh dầu oải hương', price: 22, desc: 'Một lọ nhỏ. Nhỏ vài giọt lên gối là dễ ngủ.' },
  pha_le: { name: 'Quả cầu pha lê nhỏ', price: 60, desc: 'Nhìn lâu sẽ thấy khói tím cuộn bên trong.' },
  la_bua: { name: 'Lá bùa bình an', price: 18, desc: 'Giấy vàng viết chữ cổ. Nghe nói giữ người đi xa trở về.' },
  // Lái buôn phương xa
  khan_lua: { name: 'Khăn lụa phương Đông', price: 80, desc: 'Lụa mỏng như sương, thêu chim hạc bằng chỉ vàng.' },
  nuoc_hoa: { name: 'Nước hoa hoa hồng', price: 90, desc: 'Chai pha lê, mùi hồng đậm và kiêu sa.' },
  ban_do_sao: { name: 'Bản đồ sao cổ', price: 95, desc: 'Giấy da vẽ các chòm sao, có cả những chòm không ai còn nhớ tên.' },
  kinh_vien_vong: { name: 'Ống nhòm ngắm sao', price: 110, desc: 'Ống đồng có thể kéo dài. Nhìn rõ cả miệng hố trên mặt trăng.' },
  // Nhặt được ngoài trời
  dau_rung: { name: 'Dâu rừng', price: 0, sell: 4, desc: 'Một nắm dâu đỏ mọng, hơi chua.' },
  hat_de: { name: 'Hạt dẻ', price: 0, sell: 5, desc: 'Hạt dẻ nâu bóng, nướng lên là thơm cả nhà.' },
  qua_thong: { name: 'Quả thông', price: 0, sell: 2, desc: 'Quả thông khô, vảy xòe đều như bông hoa gỗ.' },
  la_phong: { name: 'Lá phong đỏ', price: 0, sell: 2, desc: 'Chiếc lá đỏ rực, năm cánh xòe như bàn tay.' },
  co_bon_la: { name: 'Cỏ bốn lá', price: 0, sell: 15, desc: 'Hiếm lắm mới gặp. Người ta bảo nó mang lại may mắn.' },
  vo_so_trang: { name: 'Vỏ sò trắng', price: 0, sell: 6, desc: 'Vỏ sò trắng ngà, bên trong ánh hồng.' },
  bong_tuyet: { name: 'Hoa tuyết', price: 0, sell: 8, desc: 'Loài hoa trắng nhỏ chỉ nở dưới tuyết.' },
});
SHOPS.market.items.push('cuon_len', 'gang_tay', 'luoc_go', 'so_tay', 'muc_tim', 'hat_giong', 'chuong_gio');
SHOPS.bakery.items.push('banh_quy', 'banh_gung');
SHOPS.witch.items.push('tinh_dau', 'pha_le', 'la_bua');
SHOPS.merchant.items.push('khan_lua', 'nuoc_hoa', 'ban_do_sao', 'kinh_vien_vong');
// Đồ nhặt được thêm theo mùa: [món, vùng, số lượng mỗi sáng]
const EXTRA_PICKUPS = {
  spring: [['co_bon_la', 'hill', 1], ['dau_rung', 'meadow', 2]],
  summer: [['dau_rung', 'forest', 3], ['dau_rung', 'meadow', 2], ['co_bon_la', 'hill', 1]],
  autumn: [['hat_de', 'forest', 4], ['la_phong', 'forest', 4], ['qua_thong', 'forest', 2]],
  winter: [['qua_thong', 'forest', 4], ['bong_tuyet', 'hill', 3], ['bong_tuyet', 'meadow', 1]],
};
Object.assign(ITEM_ICON, {
  cuon_len: '🧶', gang_tay: '🧤', luoc_go: '🪮', so_tay: '📓', muc_tim: '🖋️', hat_giong: '🌱', chuong_gio: '🎐',
  banh_quy: '🍪', banh_gung: '🍪', tinh_dau: '💜', pha_le: '🔮', la_bua: '🧧', khan_lua: '🧣', nuoc_hoa: '🌸',
  ban_do_sao: '🗺️', kinh_vien_vong: '🔭', dau_rung: '🍓', hat_de: '🌰', qua_thong: '🌲', la_phong: '🍁',
  co_bon_la: '🍀', vo_so_trang: '🐚', bong_tuyet: '❄️',
});

// Món thích, ghét mới. reasonLove / reasonHate: câu nói rõ lý do, hiện khi tặng và được ghi vào sổ tay
const PREFS_MORE = {
  ha: {
    love: ['gang_tay', 'cuon_len'], like: ['hat_de', 'dau_rung', 'qua_thong', 'la_bua', 'banh_quy'], dislike: ['nuoc_hoa', 'chuong_gio', 'khan_lua'],
    reasonLove: {
      gang_tay: 'Găng tay da... (Khăn Đỏ xỏ thử, nắm rồi mở bàn tay) Vừa khít. Kéo dây cung cả ngày mà tay không phồng nữa. ...Cậu để ý tay tớ hay bị phồng à?',
      cuon_len: 'Len đỏ. Đúng màu chiếc khăn bà đan. Bà dạy tớ đan bằng đúng loại len này. ...Tớ sẽ đan một cái. Cho ai thì chưa nói.',
    },
    reasonHate: {
      nuoc_hoa: 'Nước hoa?! Mùi này bay xa cả dặm, thú rừng ngửi thấy là chạy sạch. Cậu muốn tớ đi săn tay không à?',
      chuong_gio: 'Chuông gió... kêu leng keng thế này thì treo ở đâu? Ở nhà tớ, tiếng động lạ ban đêm nghĩa là có sói. Tớ sẽ mất ngủ cả tuần.',
    },
  },
  ngan: {
    love: ['ban_do_sao', 'so_tay', 'muc_tim', 'kinh_vien_vong'], like: ['hat_giong', 'chuong_gio', 'la_phong', 'co_bon_la', 'bong_tuyet'], dislike: ['la_bua', 'nuoc_hoa', 'gang_tay'],
    reasonLove: {
      ban_do_sao: 'Bản đồ sao cổ! Có cả những chòm không ai còn nhớ tên... (Tóc Mây dò ngón tay theo từng vì sao) Mẹ mình chắc đang ở một trong những chỗ này.',
      so_tay: 'Một cuốn sổ trắng... Ta tuyên bố cuốn này sẽ chứa câu chuyện đầu tiên có đoạn kết! ...Mình sẽ cố. Thật đấy.',
      kinh_vien_vong: 'Ống nhòm! Giờ ta có thể nhìn thẳng lên tận nhà mẹ! ...Mình đùa thôi. Nhưng đêm nay mình sẽ nhìn suốt.',
    },
    reasonHate: {
      la_bua: 'Bùa bình an của phàm nhân? Ta là con của mây cơ mà... (Tóc Mây cầm lá bùa, nó bỗng cháy xém một góc) ...Thấy chưa. Bùa với thần linh không hợp nhau đâu.',
      nuoc_hoa: 'Mùi nồng quá... (Một cơn gió thổi tới cuốn mùi nước hoa đi mất) Mây không thích mùi này. Mình cũng vậy.',
    },
  },
  tuyet: {
    love: ['tinh_dau', 'hat_giong', 'chuong_gio'], like: ['banh_quy', 'dau_rung', 'cuon_len', 'so_tay', 'bong_tuyet'], dislike: ['luoc_go', 'pha_le', 'banh_gung'],
    reasonLove: {
      tinh_dau: 'Oải hương... để ngủ. (Táo Ngọt áp lọ tinh dầu vào ngực) Cậu biết mình sợ ngủ. Cậu nhớ điều đó. Tối nay mình sẽ thử ngủ mà không sợ.',
      hat_giong: 'Hạt giống. Mình sẽ gieo quanh gốc táo già. Mùa sau sẽ có hoa. Hoa do cậu tặng, mọc trong vườn của mình. Mãi mãi ở đó.',
    },
    reasonHate: {
      luoc_go: '(Táo Ngọt đánh rơi chiếc lược, lùi lại) ...Ngày xưa bà ấy chải tóc cho mình bằng một chiếc lược. Rất dịu dàng. Rồi mình ngã xuống. Chiếc lược tẩm độc. Đừng đưa lược cho mình nữa.',
      pha_le: 'Quả cầu này nhìn được người ở trong. Giống chiếc gương ở lâu đài. Mình không muốn thứ gì nhìn mình như vậy nữa.',
    },
  },
  suong: {
    love: ['pha_le', 'muc_tim', 'kinh_vien_vong'], like: ['co_bon_la', 'qua_thong', 'so_tay', 'tinh_dau', 'la_phong'], dislike: ['chuong_gio', 'banh_gung', 'nuoc_hoa'],
    reasonLove: {
      pha_le: 'Pha lê tinh khiết, không bọt khí. Độ trong suốt: hoàn hảo. Tôi sẽ dùng nó để quan sát dòng chảy phép thuật. ...Đây là món quà tốt nhất tôi từng nhận. Tính đến hôm nay.',
      muc_tim: 'Mực tím pha bột bạc. Viết công thức phép thuật bằng loại mực này thì không bị phai theo thời gian. Cậu chọn rất chính xác.',
    },
    reasonHate: {
      chuong_gio: 'Chuông gió. Tần số dao động ngẫu nhiên. Khi tôi đang đọc thần chú, một tiếng leng keng sai lúc có thể làm nổ cả nồi thuốc. Không treo trong chòi được.',
      nuoc_hoa: 'Nước hoa. Mùi này sẽ ngấm vào mọi lọ thảo dược trong chòi. Ba tháng thuốc của tôi sẽ có mùi hoa hồng. Từ chối.',
    },
  },
  thuy: {
    love: ['vo_so_trang', 'chuong_gio', 'so_tay'], like: ['dau_rung', 'banh_quy', 'cuon_len', 'hat_giong', 'bong_tuyet'], dislike: ['gang_tay', 'nuoc_hoa', 'hat_de'],
    reasonLove: {
      chuong_gio: '(Vỏ Sò treo chuông gió lên, nhắm mắt nghe) ...Tiếng này giống tiếng nước nhỏ giọt dưới đáy hồ. Giống lúc mẹ hát. Cảm ơn cậu...',
      so_tay: 'Một cuốn sổ... M-mình sẽ chép lời bài hát vào đây. Những bài mình chưa dám hát cho ai nghe.',
    },
    reasonHate: {
      gang_tay: '...Da thú... (Vỏ Sò đặt đôi găng xuống thật nhẹ, như sợ làm đau nó) Mình... không đeo được thứ làm từ một sinh vật từng sống.',
      nuoc_hoa: '(Vỏ Sò hắt xì liền ba cái) ...Mùi nồng quá... Cá dưới hồ sẽ bỏ đi mất...',
    },
  },
  cuc: {
    love: ['hat_de', 'dau_rung', 'co_bon_la'], like: ['cuon_len', 'chuong_gio', 'hat_giong', 'luoc_go', 'la_phong'], dislike: ['pha_le', 'nuoc_hoa', 'banh_quy'],
    reasonLove: {
      hat_de: 'Hạt dẻ!! Mình sẽ làm bánh hạt dẻ nướng mật ong! Món bà mình làm mỗi mùa thu! Cậu chờ đó, mẻ đầu tiên là của cậu!',
      dau_rung: 'Dâu rừng chín mọng nè! Làm mứt dâu phết lên bánh kem là hết sảy! Cậu hái hả? Tay có bị gai cào không?',
    },
    reasonHate: {
      pha_le: 'Ơ... quả cầu phù thủy hả? Mình sợ nhìn vào lại thấy tương lai là... một mẻ bánh cháy khét! Thôi thôi, cậu cất đi!',
      banh_quy: 'Hihi, cái này là bánh quy tiệm mình làm mà! Cậu mua của mình rồi lại tặng mình à? Thôi, mình nhận, nhưng lần sau tặng cái khác nha!',
    },
  },
  kieu: {
    love: ['khan_lua', 'nuoc_hoa', 'luoc_go'], like: ['ban_do_sao', 'chuong_gio', 'kinh_vien_vong', 'banh_gung', 'muc_tim'], dislike: ['qua_thong', 'hat_de', 'gang_tay'],
    reasonLove: {
      khan_lua: 'Lụa phương Đông, thêu hạc chỉ vàng... (Công chúa quàng khăn lên vai, xoay một vòng) Hừm. Ngươi có con mắt tinh tường hơn ta tưởng.',
      nuoc_hoa: 'Nước hoa hồng. Mùi của vườn hồng nhà ta. (Công chúa xịt một chút lên cổ tay) Từ giờ ai ngửi thấy mùi này sẽ biết ta vừa đi qua.',
      luoc_go: 'Lược gỗ chạm hoa... Ngày bé, chị họ ta hay chải tóc cho ta bằng một chiếc lược y như thế này. (Công chúa siết chặt chiếc lược) ...Ta sẽ giữ nó.',
    },
    reasonHate: {
      gang_tay: 'Găng tay da thô ráp như của lính gác. Ngươi định cho ta đi bổ củi à?',
      hat_de: 'Hạt dẻ? Đồ ăn của sóc! Ngươi nghĩ ta sống trong hốc cây à?!',
    },
  },
};
for (const id in PREFS_MORE) {
  const P = PREFS_MORE[id], G = GIRLS[id];
  G.gifts.love.push(...P.love); G.gifts.like.push(...P.like); G.gifts.dislike.push(...P.dislike);
  GIFT_SPECIFIC[id] = Object.assign(GIFT_SPECIFIC[id] || {}, P.reasonLove);
  GIFT_DISLIKE_SPECIFIC[id] = Object.assign(GIFT_DISLIKE_SPECIFIC[id] || {}, P.reasonHate);
}
