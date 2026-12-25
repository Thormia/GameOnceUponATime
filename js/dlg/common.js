// ===== Thoại mở rộng: phần dùng chung (nạp sau data.js) =====
// Mỗi nhân vật có một file riêng trong js/dlg/, gọi addDialogue() để nối thêm vào các bảng thoại gốc.
function addDialogue(id, d) {
  const G = GIRLS[id];
  if (d.talk) G.talk.push(...d.talk);
  if (d.lover) LOVER_TALK[id].push(...d.lover);
  if (d.season) for (const s in d.season) SEASON_TALK[id][s].push(...d.season[s]);
  if (d.greet) for (const t in d.greet) G.greet[t].push(...d.greet[t]);
  if (d.react) for (const t in d.react) G.react[t].push(...d.react[t]);
  if (d.village) VILLAGE_TALK[id].push(...d.village);
  if (d.bye) for (const t in d.bye) BYE_LINES[id][t].push(...d.bye[t]);
  if (d.giftLove) G.gifts.love.push(...d.giftLove);
  if (d.giftLike) G.gifts.like.push(...d.giftLike);
  if (d.giftDislike) G.gifts.dislike.push(...d.giftDislike);
  if (d.craft) CRAFT_REACT[id] = d.craft;
}
const CRAFT_REACT = {}; // câu phản ứng khi nhận đồ tự tay làm

// ---------- Đồ chế tác mới ----------
Object.assign(ITEMS, {
  vong_hoa: { name: 'Vòng hoa dại', price: 0, sell: 12, crafted: true, desc: 'Tự tay kết từ hoa dại trên đồi.' },
  tra_mat: { name: 'Trà mật ong', price: 0, sell: 20, crafted: true, desc: 'Trà hoa cúc pha mật ong rừng, ấm cả bụng.' },
  sup_nam: { name: 'Súp nấm cá', price: 0, sell: 22, crafted: true, desc: 'Nấm rừng hầm với cá hồ. Thơm nức.' },
  vong_ngoc: { name: 'Vòng cổ ngọc trai', price: 0, sell: 70, crafted: true, desc: 'Một viên ngọc trai treo trên sợi bạc mảnh.' },
  quat_long: { name: 'Quạt lông trĩ', price: 0, sell: 35, crafted: true, desc: 'Lông chim trĩ xòe ra như đuôi công, buộc ruy băng lụa.' },
  keo_mat: { name: 'Kẹo mật ong', price: 0, sell: 15, crafted: true, desc: 'Kẹo mạch nha tráng mật ong, dẻo và vàng óng.' },
  nen_hoa: { name: 'Nến hoa ép', price: 0, sell: 28, crafted: true, desc: 'Nến thơm có những cánh hoa dại ép bên trong.' },
  tui_thom: { name: 'Túi thơm', price: 0, sell: 18, crafted: true, desc: 'Túi vải nhỏ đựng hoa khô, buộc ruy băng.' },
  thiep_tay: { name: 'Thiệp tự làm', price: 0, sell: 8, crafted: true, desc: 'Một tấm thiệp viết bằng bút lông, dán hoa dại.' },
  ten_tri: { name: 'Mũi tên lông trĩ', price: 0, sell: 25, crafted: true, desc: 'Mũi tên gắn lông trĩ, cân bằng hoàn hảo.' },
  ca_nuong: { name: 'Cá nướng lá', price: 0, sell: 16, crafted: true, desc: 'Hai con cá hồ gói lá, nướng thơm lừng.' },
  bua_meo: { name: 'Bùa mèo đen', price: 0, sell: 30, crafted: true, desc: 'Lông mèo đen quấn sợi bạc. Nghe nói xua được xui xẻo.' },
  long_meo: { name: 'Sợi lông mèo đen', price: 0, sell: 2, desc: 'Mèo Mun rũ lại. Mượt và hơi ấm.' },
});
RECIPES.push(
  { out: 'vong_hoa', need: { hoa_dai: 3 }, stat: null, repeat: true, text: 'Kết những bông hoa dại thành một chiếc vòng.' },
  { out: 'thiep_tay', need: { but_long: 1, hoa_dai: 1 }, stat: null, repeat: true, text: 'Ép hoa dại lên tấm thiệp, nắn nót từng dòng chữ.' },
  { out: 'tui_thom', need: { hoa_dai: 2, ruy_bang: 1 }, stat: null, repeat: true, text: 'Phơi khô hoa dại, khâu vào túi vải rồi thắt ruy băng.' },
  { out: 'tra_mat', need: { tra: 1, mat_ong: 1 }, stat: null, repeat: true, text: 'Pha trà hoa cúc với một thìa mật ong rừng.' },
  { out: 'keo_mat', need: { keo: 2, mat_ong: 1 }, stat: null, repeat: true, text: 'Đun chảy kẹo mạch nha, tráng một lớp mật ong.' },
  { out: 'ca_nuong', need: { ca: 2 }, stat: null, repeat: true, text: 'Gói cá trong lá chuối rồi nướng trên bếp than.' },
  { out: 'sup_nam', need: { nam: 2, ca: 1 }, stat: ['tri', 25], repeat: true, text: 'Hầm nấm rừng với cá hồ theo công thức của bà.' },
  { out: 'nen_hoa', need: { nen_thom: 1, hoa_dai: 2 }, stat: ['duyen', 25], repeat: true, text: 'Ép từng cánh hoa dại vào thân nến còn ấm.' },
  { out: 'ten_tri', need: { long_vu: 2, dao_nho: 1 }, stat: ['suc', 30], repeat: true, text: 'Vót thân tên, gắn lông trĩ cho cân.' },
  { out: 'quat_long', need: { long_vu: 3, ruy_bang: 1 }, stat: ['duyen', 35], repeat: true, text: 'Xếp lông trĩ thành nan quạt, buộc ruy băng lụa.' },
  { out: 'vong_ngoc', need: { ngoc_trai: 1, day_bac: 1 }, stat: ['duyen', 40], repeat: true, text: 'Xỏ viên ngọc trai vào sợi bạc mảnh.' },
  { out: 'bua_meo', need: { long_meo: 1, day_bac: 1 }, stat: ['tri', 35], repeat: true, text: 'Quấn sợi lông mèo đen bằng dây bạc, buộc thành bùa.' },
);

// ---------- Mèo Mun: mèo đen của Mũ Nhọn, đi lang thang khắp làng ----------
const CAT_SCHEDULE = [
  { f: 360, t: 600, pos: [51, 37], place: 'lang', where: 'chợ làng, ngồi canh hàng cá' },
  { f: 600, t: 840, pos: [57, 51], place: 'ho', where: 'bến hồ, nhìn người ta câu cá' },
  { f: 840, t: 1080, pos: [65, 30], place: 'lang', where: 'bậc thềm thư viện, phơi nắng' },
  { f: 1080, t: 1320, pos: [16, 24], place: 'rung', where: 'trước chòi phù thủy' },
];
const CAT = {
  name: 'Mèo Mun',
  first: ['(Một con mèo đen ngồi chễm chệ, đuôi quấn quanh chân, đôi mắt vàng nhìn bạn không chớp)', 'Meo. Ngươi là kẻ mới đến làng. Ta biết. Ta biết hết mọi chuyện ở làng này.', '(Con mèo... vừa nói chuyện?)', 'Đừng há hốc mồm thế. Ta là mèo của phù thủy. Ở với Mũ Nhọn mười năm thì đá cũng biết nói.'],
  talk: [
    'Meo. Ngươi biết vì sao mèo ngủ mười sáu tiếng một ngày không? Vì thế giới chưa xứng đáng để bọn ta thức.',
    'Cá hồ mùa này béo lắm. Ta chỉ nói thế thôi. Không có ý gì đâu. Meo.',
    'Chủ của ta nói chuyện với người khác như đọc sổ sách. Nhưng ban đêm cô ấy kể chuyện cho ta nghe, giọng mềm lắm. Đừng nói ta kể.',
    'Ta đã sống chín kiếp. Kiếp này là kiếp ta thích nhất. Có lò sưởi, có cá, có một cô phù thủy hay quên khóa tủ thịt khô.',
    'Ngươi có mùi của bánh mật ong. Bánh Mật lại cho ngươi ăn thử đấy à? Cô bé đó cho mèo ăn vụn bánh. Ta quý cô bé.',
    'Táo Ngọt có một con quạ. Con quạ đó và ta không ưa nhau. Đừng hỏi vì sao. Chuyện của người lớn.',
    'Tóc Mây có lần ra lệnh cho ta ngồi xuống. Ta ngồi xuống. Không phải vì ta nghe lời đâu. Ta... mỏi chân. Meo.',
    'Đêm qua có người đứng dưới cửa sổ nhà ngươi. Ta thấy. Ta không nói là ai. Mèo không bán tin miễn phí.',
    'Công chúa hay lẻn ra quảng trường cuối tuần, đội mũ rộng vành như thế thì ai mà nhận ra. Ai cũng nhận ra.',
    'Vỏ Sò hát cho cá nghe. Ta từng ngồi nghe trộm. Bài hát hay đến mức ta quên cả bắt cá. Đáng tiếc.',
    'Khăn Đỏ ghét mèo. Nhưng tháng trước cô ấy chia cho ta nửa miếng thịt khô, rồi dặn "không được kể với ai". Giờ ta kể với ngươi. Mèo không giữ lời hứa với người ghét mèo.',
    'Ngươi hỏi ta về tình yêu à? Tình yêu là khi có người để dành cho ngươi đầu cá. Hết.',
    'Ta không phải mèo đen mang xui xẻo. Ta là mèo đen mang tin tức. Khác nhau lắm.',
    'Phù thủy X ở phía nam có một con cóc. Con cóc đó nghèo nhưng tốt bụng. Ta khinh nó vừa phải.',
    'Mỗi sáng ta đi một vòng làng để kiểm tra. Kiểm tra cái gì à? Kiểm tra xem làng còn đứng đó không. Vẫn còn. Tốt.',
    'Ngươi biết cối xay gió kêu kẽo kẹt vì sao không? Vì nó già. Ta cũng già. Nhưng ta không kêu.',
    'Có những đêm trên đồi hoa, mây tự rẽ ra mà không cần gió. Ta không giải thích được. Mèo không cần giải thích mọi thứ.',
    'Người ta bảo mèo vô tâm. Người ta sai. Mèo chỉ giỏi giấu tâm thôi. Giống chủ ta.',
    'Lời khuyên miễn phí, chỉ một lần: đừng tặng gương cho Táo Ngọt. Tin ta đi.',
    'Ta từng thử ăn táo nhà Táo Ngọt. Ta ngủ một giấc dài kỷ lục. Có thể là do táo. Có thể là do ta là mèo.',
    'Hôm nay ngươi trông mệt. Nằm xuống phơi nắng như ta đi. Thế giới vẫn quay, không cần ngươi đẩy.',
    'Bánh Mật gọi ta là "Mèo Mun cưng". Mũ Nhọn gọi ta là "Mèo Mun". Công chúa gọi ta là "con vật kia". Ta nhớ hết.',
    'Ta có thể kể ngươi nghe chuyện cả làng. Giá cả hợp lý: một con cá. Meo.',
    'Ngươi có biết ai đã nhặt chiếc lông vũ vàng rơi ở bìa rừng năm ngoái không? Không ai cả. Nó vẫn đang đợi người đủ khỏe.',
    'Chủ ta chưa bao giờ cười. Nếu có ngày cô ấy cười, ta sẽ biết ai là người làm được điều đó. Và ta sẽ cho người đó nằm chung đệm với ta. Vinh dự lớn đấy.',
    'Đêm mưa sao băng, đừng ngủ sớm. Ta chỉ nói vậy thôi.',
    'Tiếng chuông ở quầy thời không phía nam... nghe như tiếng chuông xe đạp ở một thế giới khác. Ta từng nhảy qua cổng đó một lần. Ở đó có mèo béo hơn ta. Ta không thích.',
    '(Mèo Mun nhìn bạn một lúc lâu, rồi quay đi liếm chân. Có vẻ hôm nay nó không muốn nói chuyện)',
  ],
  petGood: [
    '(Mèo Mun nheo mắt, rồi ủi đầu vào tay bạn. Tiếng gừ gừ rung lên như một cái lò sưởi nhỏ)',
    '(Nó lăn ra phơi bụng. Bạn biết đây là một cái bẫy. Nhưng lần này nó để yên cho bạn gãi)',
    'Gừ... gừ... Bên trái một chút. Đúng rồi. Ngươi có tương lai đấy, phàm nhân.',
    '(Mèo Mun leo lên đùi bạn, cuộn tròn lại và nhắm mắt. Bạn không dám nhúc nhích suốt mười phút)',
    'Meo. Tay ngươi ấm. Ta cho phép ngươi vuốt thêm ba lần nữa. Ba lần thôi.',
    '(Nó cọ má vào ống quần bạn, để lại vài sợi lông đen. Một dấu ấn của sự công nhận)',
  ],
  petBad: [
    '(Mèo Mun nhìn bàn tay bạn như nhìn một con cá ươn, rồi tát nhẹ một cái. Có móng)',
    'Không. Hôm nay ta không phục vụ. Meo.',
    '(Bạn vừa chạm vào, nó đã phóng lên mái nhà và nhìn xuống bạn đầy khinh bỉ)',
    'Ngươi vuốt ngược lông ta. Ngươi có biết ta mất bao lâu để chải chuốt không?',
    '(Mèo Mun cắn nhẹ ngón tay bạn, rồi liếm chỗ vừa cắn như để xin lỗi. Mèo thật khó hiểu)',
    '(Nó né tay bạn với một động tác uyển chuyển, rồi ngồi xuống liếm chân như chưa có chuyện gì xảy ra)',
  ],
  fishThanks: ['Cá! (Mèo Mun ngoạm lấy con cá, mắt sáng rực) Được. Ngươi xứng đáng nghe một bí mật.', 'Meo! Cá hồ, béo, tươi. Ngươi hiểu chuyện đấy. Nghe đây.', '(Mèo Mun ăn sạch con cá trong ba giây rồi liếm mép) Rồi. Ta kể.'],
  noSecret: 'Hôm nay làng yên ả quá, ta chẳng có gì để kể. Nhưng cá thì ta vẫn nhận. Meo.',
  gift: 'Ngươi cho ta ăn đủ năm lần rồi. Đây, quà của ta. (Mèo Mun rũ người, để lại một sợi lông đen óng mượt trên tay bạn) Giữ lấy. Mang nó theo thì bớt xui. Chủ ta biết cách làm bùa từ nó.',
  sleep: '(Mèo Mun không có ở đây. Giờ này chắc nó đang ngủ trên lò sưởi nhà phù thủy)',
};

// ---------- Công chúa cải trang: không nhắc tới vương miện ----------
const KIEU_DISGUISE = {
  look: 'Một cô gái đội mũ rộng vành, quấn khăn che kín mái tóc. Vài lọn tóc hồng xoăn tít vẫn lòi ra ngoài. Cô đeo kính tròn, mặc váy vải thô, nhưng dáng đứng hất cằm thì không giấu được ai.',
  meet: [
    'Gì? Tôi... tôi chỉ là một cô gái thường dân đi dạo thôi! Tóc xoăn này là... là tóc giả! Ai cũng đội tóc giả mà!',
    'Ngươi... à không, cậu nhìn gì? Tôi là con gái nhà bán vải. Đúng. Nhà bán vải.',
    'Suỵt! Đừng nói to! Ta... tôi chỉ đang đi chợ như bao người bình thường khác!',
  ],
  greet: {
    low: ['Tôi là dân thường. Dân thường thì chào hỏi thế nào nhỉ? ...Chào.', 'Ngươi... cậu lại đến à. Tôi không phải người cậu nghĩ đâu.', '(Cô gái kéo vành mũ xuống thấp hơn) Đừng nhìn mặt tôi lâu quá.'],
    mid: ['{P}! Suỵt, gọi tôi là "Hồng". Hôm nay tôi là Hồng, con nhà bán vải.', 'Hôm nay tôi tự mua kẹo bằng tiền của mình. Người bán kẹo không cúi chào tôi. Lạ ghê. Vui ghê.', 'Cái váy vải thô này ngứa quá. Nhưng không có ai bắt tôi đứng thẳng lưng cả. Đáng.'],
    high: ['{P}! May quá, tôi đang lạc. Quảng trường này có ba con đường mà con đường nào cũng giống nhau.', 'Tôi đợi cậu nãy giờ. Không phải đợi! Tôi chỉ... tình cờ đứng đây hai tiếng.', 'Hôm nay tôi trốn được hai lính gác. Họ đang lùng sục quanh tiệm bánh. Ha!'],
    lover: ['Người yêu của tôi đây rồi. Ở đây tôi được nắm tay cậu giữa chợ mà không ai bàn tán. Vì không ai biết tôi là ai.', 'Hôm nay tôi không phải công chúa. Chỉ là một cô gái hẹn người yêu ở quảng trường. Nghe bình thường quá. Tôi thích lắm.', 'Cậu nhận ra tôi từ xa đúng không? Đừng nói dối. Tôi thấy cậu cười.'],
  },
  talk: [
    { q: 'Dân thường trả tiền thế nào? Ta... tôi đưa cả túi vàng cho ông bán kẹo mà ông ấy suýt ngất.', a: [['Để mình chỉ cậu đếm xu nhé.', 2], ['Chắc ông ấy vui lắm.', 1], ['Cậu lộ hết rồi còn gì.', -1]] },
    { q: 'Cậu thấy bộ cải trang của tôi thế nào? Không ai nhận ra đâu, đúng không?', a: [['Hoàn hảo. Mình chỉ nhận ra vì mình hay nhìn cậu.', 2], ['Ừm... cũng ổn.', 1], ['Cả chợ biết cậu là ai rồi.', -1]] },
    { q: 'Ở lâu đài, bữa sáng có mười hai món. Ở đây người ta ăn bánh mì đứng ngoài đường. Ngon kỳ lạ.', a: [['Lần sau mình dẫn cậu đi ăn bánh mì nữa.', 2], ['Bánh mì thì ở đâu chẳng giống nhau.', 1], ['Cậu nên về ăn mười hai món đi.', -1]] },
    { q: 'Tôi đặt tên giả là "Hồng". Có đáng yêu không? Hay "Hồng Hạc" nghe sang hơn?', a: [['"Hồng" là đẹp nhất, giống cậu.', 2], ['"Hồng Hạc" cũng được.', 1], ['Tên nào cũng lộ.', -1]] },
    { q: 'Hôm nay có bà cụ bảo tôi giống công chúa. Tôi bảo "Công chúa xấu hơn tôi nhiều". Tôi vừa tự chê mình đấy.', a: [['Bà cụ có mắt nhìn người thật.', 2], ['Câu trả lời khôn đấy.', 1], ['Cậu nói dối dở tệ.', -1]] },
    { q: 'Cậu có biết cách mặc cả không? Tôi muốn thử. Tôi chưa bao giờ phải xin giảm giá thứ gì.', a: [['Mình dạy cậu. Bí quyết là phải giả vờ bỏ đi.', 2], ['Cứ trả giá một nửa.', 1], ['Cậu giàu thế còn mặc cả làm gì.', -1]] },
    { q: 'Lũ trẻ ở quảng trường rủ tôi chơi nhảy dây. Tôi nhảy giỏi nhất. Tôi được tập múa từ năm ba tuổi mà.', a: [['Lần sau cho mình chơi cùng nhé.', 2], ['Cậu thắng bọn trẻ con à?', 1], ['Thắng trẻ con có gì vui.', -1]] },
    { q: 'Nếu tôi là cô gái bán vải thật, cậu có còn đứng nói chuyện với tôi thế này không?', a: [['Có. Mình nói chuyện với cậu, không phải với tước hiệu.', 2], ['Chắc là có.', 1], ['Không, mình bận lắm.', -1]] },
    { q: 'Ở đây không ai cúi chào tôi. Lúc đầu tôi tức. Giờ thì... nhẹ nhõm lạ.', a: [['Ở đây cậu được làm chính mình.', 2], ['Quen dần là được.', 1], ['Thì cậu đâu có gì đặc biệt.', -1]] },
    { q: 'Một gã say rượu vừa huýt sáo trêu tôi. Tôi suýt gọi lính. Rồi nhớ ra mình đang cải trang.', a: [['Lần sau có mình đứng cạnh, không ai dám.', 2], ['Cậu bình tĩnh giỏi đấy.', 1], ['Ai bảo cậu ra đường.', -1]] },
    { q: 'Cậu có muốn ăn kẹo bông không? Tôi mời. Bằng tiền tôi tự... à, tiền của nhà bán vải.', a: [['Muốn chứ. Mình chia đôi nhé.', 2], ['Cảm ơn cậu.', 1], ['Mình không ăn đồ ngọt.', -1]] },
    { q: 'Hôm nay tôi học được một câu chửi của dân chợ. Tôi không dám nói lại. Nhưng tôi đã học được.', a: [['Giữ bí mật đó nhé, công... à, Hồng.', 2], ['Câu gì thế?', 1], ['Công chúa mà học chửi à.', -1]] },
    { q: 'Mỗi tuần chỉ có hai buổi chiều tôi được làm người thường. Cậu có thấy tiếc cho tôi không?', a: [['Vậy hai buổi đó mình sẽ dành cho cậu.', 2], ['Có một chút.', 1], ['Làm công chúa sướng hơn mà.', -1]] },
  ],
  swap: ['(Cô gái đội mũ rộng vành chỉnh lại khăn trùm tóc) Đừng nhìn tôi như thế. Tôi chỉ là dân thường.', 'Hôm nay tôi là "Hồng", con nhà bán vải. Nhớ đấy.', 'Ở đây không ai biết tôi là ai. Tuyệt thật.'],
};

// ---------- Mèo Mun và Phù thủy X: đôi bạn thân giữa các thời không ----------
CAT_SCHEDULE.push({ f: 1320, t: 1440, pos: [13, 66], place: 'remarket', where: 'ReMarket, ngồi uống trà với Phù thủy X' });
CAT.talk = CAT.talk.filter(l => !l.startsWith('Phù thủy X ở phía nam có một con cóc'));
const CAT_X = {
  // câu mèo nhắc tới X, chỉ xuất hiện khi bạn đã gặp X
  talk: [
    'Phù thủy X à? (Mèo Mun liếm chân rất lâu) ...Không quen. Chỉ biết sơ sơ. Kiểu biết từ hai trăm năm trước ấy.',
    'Con cóc của X nghèo nhưng tốt bụng. Ta khinh nó vừa phải. Nó là bạn của bạn ta, nên ta chỉ khinh vừa phải thôi.',
    'Ban đêm ta không ngủ trên lò sưởi đâu. Ta đi uống trà. Với ai thì mèo không khai.',
    'X pha trà dở tệ. Ta vẫn uống. Bạn bè là thế.',
    'Hồi trước ta nhảy qua cổng thời không không phải vì tò mò. Ta đi tìm một người bạn. Tìm thấy rồi. Ở phía nam, sau mấy cái đèn màu hồng.',
  ],
  // lần đầu bắt gặp hai đứa ngồi cùng nhau ở ReMarket
  reveal: [
    ['n', '', 'Dưới ánh đèn neon, Mèo Mun ngồi chễm chệ trên quầy ReMarket, trước mặt là một tách trà bốc khói. Phù thủy X ngồi đối diện, gác chân lên ghế.'],
    ['x', 'happy', 'Ồ, khách quen. Cậu bắt gặp bọn ta rồi. Giới thiệu nhé: đây là bạn thân nhất của ta. Ở mọi thời không.'],
    ['Mèo Mun', '', 'Meo. "Bạn thân nhất" là cách nói phóng đại. Ta chỉ đến đây vì trà miễn phí.'],
    ['x', 'normal', 'Ba trăm năm trước, ở một thế giới khác, con mèo này cứu ta khỏi một đám cháy. Từ đó ta đi đâu, nó theo đó. Nó thì bảo là ta theo nó.'],
    ['Mèo Mun', '', 'Đúng là ngươi theo ta. Ta đến làng này trước. Ngươi đến sau, mở cái chợ ồn ào này ngay cạnh khu rừng yên tĩnh của ta.'],
    ['x', 'happy', 'Thế mà đêm nào cũng sang uống trà. (X nháy mắt) Mũ Nhọn không biết chuyện này đâu. Giữ bí mật giùm nhé.'],
    ['Mèo Mun', '', 'Chủ ta mà biết ta uống trà với phù thủy khác, cô ấy sẽ ghi vào sổ kỷ luật. Lần thứ một trăm hai mươi mốt. Ngươi không nói, ta cho ngươi biết một tin mật miễn phí. Lần duy nhất.'],
  ],
  night: [
    '(Mèo Mun và Phù thủy X đang cãi nhau xem cá hồ hay cá biển ngon hơn. Cả hai cùng quay sang nhìn bạn, chờ bạn phân xử)',
    'Meo. Đêm nay X kể lại chuyện ba trăm năm trước. Lần thứ bốn mươi. Lần nào ta cũng cứu nó oai hơn lần trước.',
    '(Mèo Mun nằm cuộn tròn trong chiếc mũ phù thủy của X, chỉ thò mỗi cái đuôi ra ngoài)',
    'Con cóc của X vừa thua ta ba ván cờ. Nó không có tiền trả. Đúng như cái tên.',
  ],
  // X kể về Mèo Mun khi được hỏi
  xAsk: [
    'Con mèo đen của Mũ Nhọn à? (X cười) Ta biết nó. Lâu lắm rồi. Lâu hơn cả Mũ Nhọn biết nó.',
    'Nó đã sống chín kiếp. Ta có mặt ở ba kiếp trong số đó. Kiếp nào nó cũng chê trà ta pha.',
    'Đêm nào nó cũng sang đây sau khi chủ nó ngủ. Đừng nói với Mũ Nhọn. Con bé sẽ buồn, vì nghĩ con mèo có bạn khác.',
    'Nếu cậu đối tốt với con mèo đó, ta sẽ biết. Nó kể với ta mọi thứ. Kể cả chuyện cậu hay cho nó ăn cá ươn.',
    'Có một bí mật: Mèo Mun mới là kẻ chỉ đường cho ta đến làng này. Nó bảo ở đây có một cô bé phù thủy cô đơn cần người bầu bạn. Nó đến ở với cô bé. Ta thì mở chợ bên cạnh để tiện ghé chơi.',
  ],
};

// ---------- Vạc thuốc của Mũ Nhọn ----------
const CAULDRON = {
  warn: [['suong', 'cold', 'Không chạm. Vạc đang ở giai đoạn bảy của quy trình mười hai bước. Nhiệt độ: hai trăm độ. Tính khí: không ổn định.'], ['Mèo Mun', '', '(Mèo Mun trên xà nhà mở một mắt) Meo. Lần trước có người không nghe lời. Giờ hắn là một con ếch ở bờ hồ.']],
  outcomes: [
    { w: 30, key: 'hair', lines: [['n', '', 'Bạn vừa chạm ngón tay vào miệng vạc. Một cột khói tím phụt thẳng lên trần, phủ kín đầu bạn.'], ['suong', 'cold', 'Tác dụng phụ đã ghi nhận: tóc chuyển màu tím. Thời gian hiệu lực: đến hết ngày.'], ['suong', 'blush', '...Hợp với cậu. Đây là nhận xét khách quan.']], d: 1 },
    { w: 25, key: 'burn', lines: [['n', '', 'Thành vạc nóng hơn bạn tưởng. Bạn rụt tay lại, đầu ngón tay đỏ ửng.'], ['suong', 'normal', 'Tôi đã cảnh báo. ...Đưa tay đây.'], ['n', '', 'Mũ Nhọn cầm tay bạn, bôi một lớp thuốc mát lạnh, băng lại cẩn thận. Cô cúi đầu rất thấp, nhưng bạn vẫn thấy tai cô đỏ lên.']], d: 3, energy: -15 },
    { w: 20, key: 'meow', lines: [['n', '', 'Một giọt thuốc bắn lên môi bạn. Bạn định nói "xin lỗi", nhưng thứ phát ra lại là...'], ['p', '', 'Meo?'], ['Mèo Mun', '', '(Mèo Mun ngã lăn từ xà nhà xuống vì cười)'], ['suong', 'happy', 'Ph... phụt. (Mũ Nhọn quay mặt đi, vai run lên) ...Tôi không cười. Đây là... phản xạ hô hấp bất thường.']], d: 3 },
    { w: 15, key: 'boom', lines: [['n', '', 'BÙM! Chiếc vạc phát nổ một tiếng trầm đục. Khói xám tràn khắp chòi. Khi khói tan, cuốn sổ thí nghiệm trên bàn đã cháy sém mất ba trang.'], ['suong', 'cold', '...Ba tháng dữ liệu.'], ['suong', 'cold', 'Cậu có thể về. Ngay bây giờ.']], d: -6, leave: true },
    { w: 10, key: 'gold', lines: [['n', '', 'Bạn khuấy nhẹ chiếc muôi. Thuốc trong vạc đổi màu từ tím sang vàng óng, tỏa ra mùi mật ong ấm áp.'], ['suong', 'normal', 'Màu vàng. Đây là... (Mũ Nhọn lật vội cuốn sổ) Đây là kết quả tôi tìm suốt ba năm. Cậu vừa hoàn thành nó bằng một cái khuấy tay.'], ['suong', 'blush', 'Không khoa học chút nào. ...Cảm ơn cậu. Lọ đầu tiên là của cậu.']], d: 5, tri: 3, item: 'thuoc_luc' },
  ],
  again: 'Cậu đã chạm vào vạc một lần hôm nay rồi. Một lần là đủ cho cả hai chúng ta.',
};
// Các cô nói gì khi thấy tóc bạn hóa tím
const PURPLE_HAIR = {
  ha: 'Tóc cậu... TÍM?! Cậu lại vào chòi phù thủy chạm lung tung đúng không? Đồ ngốc. ...Trông cũng không tệ lắm.',
  ngan: 'Ồ! Tóc cậu màu của hoàng hôn! Ta... à, mình ban phước cho mái tóc này! Mình có thể sờ thử không?',
  tuyet: 'Tóc cậu màu tím. Ai đã làm vậy với cậu? (Táo Ngọt nhìn về phía khu rừng, nơi có chòi phù thủy) ...Mình chỉ hỏi thôi.',
  suong: 'Tóc vẫn còn tím. Tôi đã ghi lại diễn biến màu sắc mỗi giờ. Cậu đứng yên, tôi đo thêm một lần.',
  thuy: '...Tóc cậu... (Vỏ Sò che miệng, vai run run) X-xin lỗi... đẹp lắm... thật đó...',
  cuc: 'Wao, tóc cậu màu khoai môn! Trông ngon ghê! Mình phải làm bánh khoai môn tím mới được!',
  kieu: 'Ngươi nhuộm tóc tím mà không xin phép ta? ...Thôi, màu tím là màu của hoàng gia. Ta tạm cho phép.',
};

// ---------- Quan hệ giữa các cô và Phù thủy X ----------
// chatter: cô ấy kể về X (chỉ khi bạn đã gặp X) · village: câu thỉnh thoảng nhắc tới chợ phía nam · x: X kể về cô ấy
const X_TIES = {
  ha: {
    chatter: 'Bà phù thủy ở chợ phía nam từng đưa tớ một chiếc khăn len cũ, màu đỏ, giống hệt chiếc bà tớ đan. Không lấy tiền. Tớ ghét mắc nợ người khác. ...Tớ vẫn chưa nghĩ ra cách trả.',
    village: ['Đêm đi săn về khuya, tớ hay thấy ánh đèn hồng tím ở phía nam rừng. Chợ đồ cũ gì đó. Đèn chói mắt, làm thú chạy hết.'],
    x: 'Con bé thợ săn à? Năm ngoái nó đứng trước sạp ta rất lâu, nhìn một chiếc khăn len đỏ cũ. Nó không hỏi giá. Ta cũng không bán. Ta đưa luôn. Có những món đồ cũ chỉ đang chờ đúng người.',
  },
  ngan: {
    chatter: 'Phù thủy X bảo tóc mình giống một người bà ấy từng quen, lâu lắm rồi. Mình hỏi là ai. Bà ấy chỉ cười rồi bảo "chưa đến lúc". Thần linh ghét nhất là chữ "chưa đến lúc"!',
    village: ['Ở chợ đồ cũ phía nam có một cuốn sách viết tay về các vị thần mây. Mình chưa đủ tiền mua. Bà chủ chợ bảo sẽ giữ nó cho mình.'],
    x: 'Cô bé tóc mây... Ba trăm năm trước, một vị thần mây nhờ ta giữ hộ một lá thư, dặn chỉ được trao khi con gái bà ấy viết xong câu chuyện đầu tiên có đoạn kết. Lá thư vẫn ở đây. Cô bé thì vẫn chưa viết xong.',
  },
  tuyet: {
    chatter: 'Bà phù thủy ở chợ phía nam đang giữ một thứ của mình. Một thứ mình đã ném xuống giếng. Bà ấy bảo sẽ giữ nó cho đến khi mình hết sợ. ...Mình không biết bao giờ mình hết sợ.',
    village: ['Có đêm mình thấy một bà phù thủy tóc tím thả gàu xuống cái giếng cũ sau lâu đài. Bà ấy kéo lên một thứ sáng lấp lánh. Mình biết đó là cái gì. Mình không đến lấy lại.'],
    x: 'Táo Ngọt à. Ta giữ một chiếc gương biết nói, vớt lên từ đáy giếng sau lâu đài. Nó không được bán. Nó chỉ nói thật thôi, nhưng sự thật đã làm con bé đau. Ta đợi ngày con bé đủ mạnh để nhìn vào nó lần nữa.',
  },
  suong: {
    chatter: 'Phù thủy X mua thuốc của tôi giá một, bán lại giá ba. Phi đạo đức. Tôi vẫn bán cho bà ta. Lý do: bà ta trả tiền đúng hạn, và luôn hỏi thăm sức khỏe Mèo Mun. Không hiểu vì sao.',
    village: ['Ở phía nam rừng có một khu chợ phát ra năng lượng phép thuật bất thường. Tôi đã đo. Kết quả: không thuộc thời không này. Tôi không đến gần. Mèo Mun thì có vẻ quen đường.'],
    x: 'Mũ Nhọn chế thuốc giỏi nhất cả ba thời không mà ta từng đi qua. Con bé không biết ta là khách mua nhiều nhất. Và con bé cũng không biết con mèo của mình đêm nào cũng... thôi, chuyện đó để con mèo tự kể.',
  },
  thuy: {
    chatter: '...Phù thủy X có một cái vỏ ốc. Trong đó có tiếng hát người cá ở một biển khác. Bà ấy cho mình nghe... không lấy tiền. M-mình muốn cảm ơn, nhưng chưa dám vào chợ.',
    village: ['...Ban đêm, từ bến hồ nhìn về phía nam, có những ánh đèn màu hồng và xanh. Như cá phát sáng dưới nước. Mình thích nhìn.'],
    x: 'Cô bé người cá hay đứng ngoài cổng chợ, không dám bước vào. Ta để sẵn một chiếc ghế ở đó, cạnh đèn neon màu xanh, cho con bé đỡ sợ. Một hôm con bé sẽ ngồi. Ta không vội.',
  },
  cuc: {
    chatter: 'Mình mua khuôn bánh cũ ở chợ của bà X đó! Có cái khuôn hình chữ nhật dẹt, bà X bảo là "điện thoại" ở thế giới khác. Mình nướng bánh hình đó, khách tranh nhau mua luôn! Hihi!',
    village: ['Mỗi sáng thứ Hai mình giao một rổ bánh xuống chợ đồ cũ phía nam! Bà chủ chợ trả bằng khuôn bánh cũ. Mình lời to luôn!'],
    x: 'Bánh Mật là khách hàng dễ thương nhất của ta. Mua khuôn cũ, trả bằng bánh mới. Giao dịch lời nhất trong ba trăm năm buôn bán của ta. Con cóc của ta béo lên trông thấy.',
  },
  kieu: {
    chatter: 'Có một sạp đồ cũ ở phía nam bán... tiểu thuyết tình cảm. Ta không đọc! Thị nữ của ta đọc. Ta chỉ đọc để... kiểm duyệt. Ba cuốn một tuần. Kiểm duyệt rất kỹ.',
    village: ['Bà chủ chợ đồ cũ phía nam dám nói giá với ta như với dân thường. Không cúi chào, không gọi "công chúa". ...Lần sau ta vẫn sẽ đến. Chỉ vì giá rẻ thôi.'],
    x: '"Hồng, con nhà bán vải" đến mua tiểu thuyết tình cảm mỗi Chủ nhật. Ta giả vờ không nhận ra. Con bé đọc nhanh lắm, tuần nào cũng hết ba cuốn, và luôn chọn cuốn có kết thúc có hậu.',
  },
};
for (const id in X_TIES) {
  CHATTER[id] = CHATTER[id] || {};
  CHATTER[id].x = X_TIES[id].chatter;
  VILLAGE_TALK[id].push(...X_TIES[id].village);
}
