// ===== Nhà riêng, ghen tuông theo tính cách, kỷ vật bị tặng nhầm, icon vật phẩm =====

// ---------- Vào nhà các cô gái ----------
// Cô ấy ở nhà khi không xuất hiện ở đâu trong làng (ngoài lịch trình). Thiện cảm từ 40 mới được mời vào.
const HOMES = {
  ha: {
    name: 'Nhà gỗ của Khăn Đỏ', place: 'rung',
    away: 'Cửa nhà gỗ khóa trái. Trên cửa treo một tấm biển viết nguệch ngoạc: "Đi săn. Đừng đợi."',
    late: '(Đèn trong nhà vẫn sáng. Giọng Khăn Đỏ vọng ra) Khuya rồi! Ai gõ cửa giờ này thì tớ bắn đấy!',
    refuse: 'Nhà tớ bừa lắm. Không cho ai vào đâu. ...Đứng ngoài nói chuyện thì được.',
    enter: ['(Khăn Đỏ mở cửa, nhìn bạn từ đầu đến chân) ...Vào đi. Đừng có nhìn lung tung.'],
    desc: 'Căn nhà gỗ một gian. Trên vách treo đầy cung tên, bẫy thú và da lông. Góc phòng có một chiếc ghế bập bênh phủ khăn đan màu đỏ, không ai ngồi.',
    chat: ['Ghế bập bênh đó là của bà. Đừng ngồi. ...Thôi, ngồi đi. Bà chắc cũng muốn có người ngồi.', 'Tớ chỉ có trà rễ cây thôi. Đắng lắm. Uống không?', 'Hôm nay tớ dọn nhà đấy. Không phải vì biết cậu đến. Tình cờ thôi.', 'Tớ hay ngồi lau cung bên lò sưởi đến khuya. Một mình cũng quen rồi.', 'Bức tranh trên tường là bà vẽ tớ hồi năm tuổi. Tớ khóc nhè trong đó. Đừng nhìn!', 'Cậu là người đầu tiên vào nhà tớ từ khi bà mất. Ờ. Không có gì to tát đâu.', 'Tớ biết đan, biết khâu, biết nấu súp. Đừng kể với ai. Mất hình tượng.', 'Nhà nhỏ thế này mà có hai người thì ấm hơn hẳn. ...Tớ nói lò sưởi đấy.'],
    look: [
      { t: 'Trên bàn có một chiếc găng tay đang đan dở. Chỉ có một chiếc, màu đỏ, cỡ tay... hình như không phải tay Khăn Đỏ.' },
      { t: 'Một bó mũi tên lông trĩ cắm trong ống, chiếc nào cũng được vót cẩn thận. Có vẻ cô ấy rất quý loại tên này.', gift: 'ten_tri' },
      { t: 'Trên bậu cửa sổ có ba quả thông được xếp thẳng hàng. Bên cạnh ghi: "Bà nhặt. Năm cuối."' },
      { t: 'Một nồi súp nấm còn ấm trên bếp. Mùi thơm khắp nhà. Hóa ra cô ấy nấu ăn giỏi.', gift: 'sup_nam' },
      { t: 'Dưới gối có một quyển sách hướng dẫn "Cách làm bạn với người khác". Trang đầu bị gấp góc.' },
      { t: 'Trên vách, một vết khắc chiều cao từ năm 5 tuổi đến năm 15 tuổi. Bên cạnh vết cuối cùng là chữ "Bà" khắc rất sâu.' },
    ],
    chore: 'Hai người chẻ củi chất đầy góc nhà. Khăn Đỏ chê bạn chẻ lệch, nhưng lén xếp củi của bạn lên trên cùng.',
  },
  ngan: {
    name: 'Cối xay gió (nhà Tóc Mây)', place: 'dong',
    away: 'Cửa cối xay gió mở toang. Bên trong không có ai, chỉ có một con cừu đang ăn dở trang giấy. Tóc Mây lại quên đóng cửa.',
    late: '(Trên tầng cao nhất của cối xay, đèn vẫn sáng. Tóc Mây thò đầu ra cửa sổ) Thần linh đang ngủ! ...Mình đang ngủ. Mai nhé.',
    refuse: 'Nơi ở của thần linh, phàm nhân chưa được vào. ...Thật ra trong đó bừa lắm. Mình chưa dọn.',
    enter: ['(Tóc Mây mở cửa, đầu tóc rối bù, tay còn cầm bút) Ơ, cậu à? Vào đi, vào đi. Coi chừng cái bậc thứ ba, nó hay sập.'],
    desc: 'Bên trong cối xay gió là một căn phòng tròn, vách dán kín giấy viết tay. Cầu thang xoắn dẫn lên tầng trên, nơi có một ô cửa sổ tròn nhìn thẳng lên trời.',
    chat: ['Mình ngủ ở tầng trên cùng. Gần trời nhất. Gần mẹ nhất.', 'Cối xay quay suốt đêm. Mình ngủ quen tiếng kẽo kẹt rồi. Không có nó mình mất ngủ.', 'Trà đây. Mình pha... ơ, mình quên cho lá trà vào. Đây là nước nóng.', 'Mấy tờ giấy trên tường là truyện mình viết. Truyện nào cũng chưa có kết.', 'Có đêm mình mở cửa sổ ra, mây bay vào phòng. Thật đấy. Lạnh lắm.', 'Ta thường ngồi đây ban phước cho cả làng. ...Mình ngồi đây ngắm làng thôi.', 'Con cừu dưới nhà tên là Tiến Sĩ. Nó hay lên đây ăn giấy. Mình mất ba chương truyện rồi.', 'Cậu là phàm nhân đầu tiên được vào tháp của thần linh. ...Tháp của mình. Cối xay thôi.'],
    look: [
      { t: 'Trên bàn có một bức thư chưa gửi, đề "Gửi mẹ, ở trên mây". Nét chữ run run.' },
      { t: 'Một chiếc vòng hoa dại khô treo trên đầu giường. Cô ấy có vẻ rất thích những thứ kết từ hoa.', gift: 'vong_hoa' },
      { t: 'Trên trần nhà, ai đó đã vẽ cả một bầu trời sao bằng sơn bạc. Có một chòm sao tên "Lữ khách".' },
      { t: 'Một chồng thiệp tự làm, tấm nào cũng có hoa ép. Cô ấy giữ hết những tấm thiệp từng nhận.', gift: 'thiep_tay' },
      { t: 'Cạnh cửa sổ có một chiếc chén bạc nhỏ, bên trong đọng nước mưa. Nước sáng lấp lánh như có sao trong đó.' },
      { t: 'Hai mươi ba cuốn sổ xếp thành chồng. Cuốn trên cùng đề: "Truyện số 24: Lữ khách". Trang cuối để trống.' },
    ],
    chore: 'Hai người nhặt lại những trang giấy bị gió thổi bay khắp cối xay. Tóc Mây đọc từng trang, quên mất là đang dọn.',
  },
  tuyet: {
    name: 'Nhà Táo Ngọt', place: 'rung',
    away: 'Không ai trả lời. Bên trong có tiếng ai đó khe khẽ hát ru. Hoặc chỉ là gió.',
    late: '(Cửa hé ra một khe nhỏ. Đôi mắt đỏ nhìn bạn) Khuya rồi. Cậu đến tìm mình à? ...Về đi. Mai mình sẽ đến tìm cậu.',
    refuse: 'Nhà mình à? (Táo Ngọt chặn ngay cửa) Chưa được. Khi nào cậu là của mình thì mới được vào.',
    enter: ['(Táo Ngọt mở cửa trước khi bạn kịp gõ) Mình biết cậu sẽ đến. Mình đã pha sẵn trà rồi.'],
    desc: 'Căn nhà nhỏ có cửa sổ hình trái tim, sạch sẽ đến mức không có một hạt bụi. Mọi thứ đều có đôi: hai tách trà, hai chiếc ghế, hai chiếc gối.',
    chat: ['Hai chiếc ghế. Mình luôn để sẵn hai chiếc. Từ trước khi gặp cậu.', 'Trà táo mình tự sấy. Cậu uống đi. Không có gì trong đó đâu. Hi hi.', 'Mình đã dọn nhà ba lần sáng nay. Phòng khi cậu đến.', 'Ban đêm mình ngồi ở cửa sổ này. Từ đây nhìn thấy được đường về nhà cậu.', 'Mình không có gương trong nhà. Không có chiếc nào cả.', 'Đây là nhà thứ hai mình từng có. Nhà thứ nhất là lâu đài. Mình thích nhà này hơn.', 'Cậu có muốn ở lại ăn tối không? Mình nấu món cậu thích. Mình biết cậu thích gì.', 'Con quạ Mãi Mãi đang ngủ trên xà nhà. Nó canh nhà cho mình. Canh cả cậu nữa.'],
    look: [
      { t: 'Trên giá có một hộp gỗ nhỏ khóa kín. Trên nắp khắc tên bạn.' },
      { t: 'Một cây nến hoa ép đặt trên bàn, cháy dở. Cô ấy có vẻ rất thích loại nến này.', gift: 'nen_hoa' },
      { t: 'Bảy chiếc mũ nhỏ xíu treo trên tường, chiếc nào cũng bạc màu. Bên dưới ghi bảy cái tên.' },
      { t: 'Trên bậu cửa có một quả táo đỏ, bóng loáng, không ai chạm vào. Bạn quyết định cũng không chạm vào.' },
      { t: 'Một chiếc vòng cổ ngọc trai cũ trong hộp nhung. Cô ấy nói đó là của mẹ ruột. Có vẻ cô ấy rất quý ngọc trai.', gift: 'vong_ngoc' },
      { t: 'Ở góc phòng, một con búp bê vải nhỏ ngồi trên ghế. Nó mặc áo giống hệt áo bạn.' },
    ],
    chore: 'Hai người hái táo rồi xếp vào sọt. Táo Ngọt đếm từng quả bạn hái, rồi khen bạn hái đẹp nhất.',
  },
  suong: {
    name: 'Chòi phù thủy', place: 'rung',
    away: 'Mèo Mun nằm trên quầy, mở một mắt nhìn bạn. "Chủ đi vắng. Ta không mời khách vào nhà khi chủ vắng. Luật của mèo."',
    late: '(Một giọng đều đều vọng ra từ trong chòi) Đã quá giờ tiếp khách. Mời quay lại vào ngày mai, sau sáu giờ sáng.',
    refuse: 'Bên trong chòi có hóa chất nguy hiểm. Người ngoài không được vào. Đây là quy định an toàn.',
    enter: ['(Mũ Nhọn mở cửa) Khách. Được phép vào. Không chạm vào lọ màu xanh. Không chạm vào lọ màu tím. Không chạm vào Mèo Mun khi nó ngủ.'],
    desc: 'Căn chòi tối và ấm, ngập mùi thảo dược. Hàng trăm lọ thủy tinh xếp kín vách, mỗi lọ dán một nhãn viết tay ngay ngắn. Trên bàn là một cuốn sổ dày ghi chép thí nghiệm.',
    chat: ['Ghế dành cho khách. Đã lau. Mời ngồi.', 'Trà thảo dược công thức số mười bốn. Tác dụng: thư giãn. Tác dụng phụ: không có. Đã thử trên Mèo Mun.', 'Tôi sống ở đây mười năm. Cậu là vị khách thứ ba. Hai người trước đến mua thuốc.', 'Lọ màu tím kia là thuốc tôi chế để làm tan băng trong tim. Chưa thành công.', 'Ban đêm tôi đọc sách cho Mèo Mun nghe. Nó ngủ sau trang thứ hai. Mọi lần.', 'Chòi này do tôi tự dựng. Mái hơi dột. Tôi đã tính toán, nhưng mưa không theo tính toán.', 'Cậu ngồi đây khiến nhiệt độ trong chòi tăng 0,5 độ. Không phàn nàn. Chỉ ghi nhận.', 'Tôi chưa từng mời ai ăn tối. Nếu tôi mời... cậu có ở lại không? Câu hỏi giả định.'],
    look: [
      { t: 'Một lọ nhỏ dán nhãn "Nước mắt. Năm 8 tuổi. Lần cuối". Bên trong khô cạn.' },
      { t: 'Trên giá có một hũ trà mật ong gần hết. Nhãn ghi: "Ấm. Cần thêm."', gift: 'tra_mat' },
      { t: 'Một bức chân dung nhỏ vẽ Mèo Mun, nét vẽ cẩn thận và dịu dàng hơn mọi thứ khác trong chòi.' },
      { t: 'Trong sổ thí nghiệm, một trang ghi tên bạn, kèm cột "nhiệt độ cơ thể khi gặp". Số liệu tăng dần.' },
      { t: 'Một chiếc bùa mèo đen treo trên cửa. Cô ấy nói đó là bùa duy nhất cô ấy tin.', gift: 'bua_meo' },
      { t: 'Chiếc mũ phù thủy dự phòng treo trên móc. Có ba ngăn bí mật. Một ngăn lòi ra một viên kẹo.' },
    ],
    chore: 'Hai người phân loại thảo dược vào lọ. Mũ Nhọn sửa lại nhãn bạn viết, nhưng giữ nguyên nét chữ của bạn trên một lọ.',
  },
  thuy: {
    name: 'Nhà bên hồ của Vỏ Sò', place: 'ho',
    away: 'Cửa nhà khép hờ, bên trong vắng tanh. Trên bậc cửa có một vỏ sò đặt ngay ngắn, như để dành cho ai đó.',
    late: '(Đèn trong nhà vụt tắt ngay khi bạn gõ cửa. Một lúc sau có tiếng thì thầm qua khe cửa) ...M-mai nhé...',
    refuse: '(Vỏ Sò hé cửa, chỉ lộ nửa khuôn mặt) ...Nhà mình... nhỏ lắm. M-mình chưa dám...',
    enter: ['(Vỏ Sò mở cửa, mặt đỏ bừng) ...V-vào đi. Mình vừa... vừa dọn xong.'],
    desc: 'Căn nhà nhỏ sát mép nước, sàn gỗ ẩm mùi hồ. Vách treo đầy vỏ sò, vỏ ốc và những chuỗi ngọc trai nhỏ. Một bể nước lớn ở góc phòng có cá vàng bơi lội.',
    chat: ['...Đây là trà rong hồ. Hơi mặn. M-mình thích.', 'Mỗi vỏ sò trên tường là một ngày mình vui. Có... nhiều hơn rồi. Từ khi có cậu.', 'Ban đêm mình mở cửa sổ ra để nghe tiếng nước. Như mẹ đang hát.', 'Bể cá đó... là nhà của Bông khi trời lạnh. Bông đang nhìn cậu kìa.', 'Mình chưa từng mời ai vào đây. C-cậu là người đầu tiên.', '...Ngồi im một chút nhé. Không cần nói gì cả. Mình thích như vậy.', 'Mình tập hát mỗi tối ở đây. Không ai nghe thấy. Trừ cá.', 'Nếu cậu buồn, cứ đến đây. Nghe tiếng nước là đỡ buồn. Mình thử rồi.'],
    look: [
      { t: 'Một chuỗi ngọc trai nhỏ treo cạnh gương, xâu dở. Có vẻ cô ấy rất thích đồ làm từ ngọc trai.', gift: 'vong_ngoc' },
      { t: 'Một bức tranh vẽ người phụ nữ tóc xanh ngọc ngồi dưới đáy hồ, xung quanh là cá phát sáng.' },
      { t: 'Trên bàn có một vòng hoa dại khô, cánh hoa ép phẳng giữa hai trang sách. Cô ấy có vẻ rất quý nó.', gift: 'vong_hoa' },
      { t: 'Một cuốn sổ nhỏ ghi lời bài hát. Trang cuối có một bài tên là "Cho người ở bến".' },
      { t: 'Dưới gầm giường có cả trăm chiếc thuyền giấy chưa thả. Chiếc nào cũng có một chữ viết bên trong.' },
      { t: 'Một túi thơm đựng hoa khô treo đầu giường, mùi thoang thoảng.', gift: 'tui_thom' },
    ],
    chore: 'Hai người lau bể cá và thay nước cho Bông. Vỏ Sò nói nhiều hơn hẳn mọi khi, toàn là chuyện về cá.',
  },
  cuc: {
    name: 'Gác trên tiệm bánh (nhà Bánh Mật)', place: 'lang',
    away: 'Gác trên tiệm bánh tối om. Bánh Mật đang bận ở ngoài. Mùi bánh vẫn còn thơm lừng cầu thang.',
    late: '(Giọng ngái ngủ vọng xuống) Ai đó? ...Mình phải dậy lúc bốn giờ sáng đó! Mai nha, mai mình cho cậu bánh!',
    refuse: 'Ơ, lên gác hả? Trên đó bừa lắm, toàn bột với khuôn bánh thôi! Để lần khác nha! Hihi!',
    enter: ['(Bánh Mật chạy xuống mở cửa, tóc còn dính bột) Lên đây, lên đây! Coi chừng mấy bao bột trên cầu thang nha!'],
    desc: 'Căn gác nhỏ ngay trên lò nướng, lúc nào cũng ấm. Khắp nơi là khuôn bánh, sổ công thức và những chiếc tạp dề treo hàng loạt. Cửa sổ nhìn xuống quảng trường làng.',
    chat: ['Nhà mình ở ngay trên lò, nên mùa đông ấm lắm! Mùa hè thì... hơi nóng! Hihi!', 'Ăn thử bánh mới đi! Mình chưa đặt tên! Cậu đặt giùm mình nha!', 'Ban đêm mình ngồi đây viết công thức. Mình có ba trăm công thức rồi đó!', 'Đây là ảnh bà mình. Bà dạy mình làm bánh từ năm năm tuổi. Bà cười giống mình lắm!', 'Mỗi sáng mình nhìn ra cửa sổ, đếm xem bao nhiêu người đi ngang tiệm. Mình thích nhìn người ta ăn bánh của mình.', 'Cậu là người đầu tiên lên gác mà không phải để khiêng bao bột! Hihi!', 'Mình ít khi kể với ai, nhưng có những đêm mình mệt lắm. Ngồi đây với cậu thì đỡ hơn nhiều.', 'Ước mơ của mình là có một căn gác ở kinh thành. Rộng hơn. Có thêm một chiếc ghế cho cậu!'],
    look: [
      { t: 'Một cuốn sổ công thức cũ, bìa sờn. Trang đầu ghi: "Bánh tim mật ong. Chỉ làm cho người thương."' },
      { t: 'Một hũ kẹo mật ong để trên bàn, đã vơi một nửa. Có vẻ cô ấy mê món này lắm.', gift: 'keo_mat' },
      { t: 'Trên tường dán đầy thư cảm ơn của khách. Có một lá viết bằng nét chữ kiêu kỳ, ký tên "Một người qua đường".' },
      { t: 'Bảy chiếc tạp dề, mỗi chiếc một màu, treo theo thứ tự cầu vồng.' },
      { t: 'Một vòng hoa dại héo khô treo trên cửa sổ. Bánh Mật nói đó là chiếc vòng hoa đầu tiên có người tặng cô.', gift: 'vong_hoa' },
      { t: 'Dưới gầm bàn có một hộp bánh vụn. Bên ngoài hộp ghi: "Cho Mèo Mun cưng".' },
    ],
    chore: 'Hai người rửa cả chồng khuôn bánh. Bánh Mật hát suốt, bạn lỡ hát theo, và cô ấy cười đến làm rơi một cái khuôn.',
  },
  kieu: {
    name: 'Lâu đài hồng', place: 'laudai',
    away: 'Lính gác báo rằng công chúa không có trong lâu đài. "Người đi... à không, người đang nghỉ ngơi. Không tiếp khách." Lính gác nhìn đi chỗ khác.',
    late: 'Lính gác chặn ngay cửa: "Đã quá giờ yết kiến. Mời quay lại ngày mai."',
    refuse: '(Công chúa xuất hiện trên ban công) Ngươi muốn vào lâu đài của ta? Ngươi tưởng ngươi là ai? ...Hừm. Thêm vài lần chầu nữa đi.',
    enter: ['(Lính gác mở cửa lớn. Công chúa đứng chờ ở chân cầu thang đá, quạt che nửa mặt) Ngươi được phép vào. Đi theo ta. Đừng giẫm lên thảm đỏ, đó là đường của ta.'],
    desc: 'Đại sảnh lâu đài rộng mênh mông, trần cao vút treo đèn chùm pha lê. Nhưng phòng riêng của công chúa lại nhỏ bất ngờ, đầy sách, gấu bông và một cây đàn piano phủ khăn ren.',
    chat: ['Đây là phòng riêng của ta. Ngươi là kẻ đầu tiên ngoài thị nữ được bước vào. Hãy biết ơn.', 'Trà này từ phương đông. Một tách đắt bằng một con ngựa. Uống chậm thôi.', 'Ta tập đàn mỗi tối. Không ai được nghe. ...Ngươi muốn nghe một đoạn không? Đừng khen nếu không thật lòng.', 'Gấu bông kia tên là Bá Tước. Nó ở với ta từ năm ba tuổi. Ngươi mà kể với ai thì ta chém.', 'Ở đây ta không phải đứng thẳng lưng. Ta có thể nằm dài trên giường. ...Ta không nằm đâu. Ta nói ví dụ.', 'Từ cửa sổ này nhìn được cả làng. Ta hay đứng đây nhìn quảng trường. Ở đó người ta cười nhiều hơn ở đây.', 'Phụ vương bảo phòng của công chúa phải rộng hơn. Ta không muốn. Phòng rộng thì lạnh.', 'Ngươi ngồi đó lâu thêm một chút cũng được. Ta... không có lịch tiếp khách nào sau ngươi cả.'],
    look: [
      { t: 'Trên bàn trang điểm có một chiếc quạt lông trĩ cũ, nan quạt đã gãy một chiếc. Có vẻ cô ấy rất quý loại quạt này.', gift: 'quat_long' },
      { t: 'Một bông hồng xanh duy nhất cắm trong lọ pha lê, được tưới nước đầy đủ.' },
      { t: 'Trên tường treo bức tranh hai cô bé ngồi trong vườn hồng. Một cô tóc hồng, một cô tóc đen buộc nơ đỏ.' },
      { t: 'Một hộp nhạc nhỏ trên giá sách. Bên trong có tờ giấy viết tay: "Của chị. Trả lại khi nào gặp."' },
      { t: 'Một chiếc vòng cổ ngọc trai trong hộp kính, được lau sáng bóng. Có vẻ cô ấy rất thích ngọc trai.', gift: 'vong_ngoc' },
      { t: 'Dưới gối có một bộ quần áo vải thô gấp gọn, kèm mũ rộng vành và cặp kính tròn.' },
    ],
    chore: 'Hai người tỉa vườn hồng sau lâu đài. Công chúa ra lệnh suốt, nhưng tự tay cầm kéo, và cắt cho bạn một bông đẹp nhất.',
  },
};

// ---------- Ghen tuông trước khi yêu: tùy tính cách ----------
// min: thiện cảm tối thiểu để cô ấy bận tâm; chance: khả năng cô ấy ghen khi nghe chuyện; gift: có ghen vì chuyện tặng quà không
const JEALOUSY = {
  ha: { min: 55, chance: 0.8, gift: false },
  ngan: { min: 60, chance: 0.55, gift: false },
  tuyet: { min: 30, chance: 1, gift: true },
  suong: { min: 70, chance: 0.4, gift: false },
  thuy: { min: 55, chance: 0.6, gift: true },
  cuc: { min: 75, chance: 0.35, gift: false },
  kieu: { min: 45, chance: 0.85, gift: true },
};
const JEALOUS_MORE = {
  ha: ['Tớ thấy hết rồi. Cậu với {X}. ...Không phải tớ để ý đâu. Tớ có mắt tinh thôi.', 'Đi với {X} thì vui lắm nhỉ. Tớ đâu có hỏi. Cậu tự kể đi.'],
  ngan: ['Mây kể với mình là cậu ở cùng {X}. ...Mây hay nói linh tinh lắm. Nhưng lần này chắc đúng.', 'Ta không giận. Thần linh không giận. ...Nhưng mình muốn cậu biết là mình có nghe chuyện cậu với {X}.'],
  tuyet: ['{X}... (Táo Ngọt chậm rãi đọc từng chữ của cái tên, như muốn khắc nó vào trí nhớ) Cậu đã ở cùng {X}.', 'Mình nghe kể chuyện cậu với {X}. Không sao đâu. Mình chỉ muốn biết. Mình muốn biết hết.'],
  suong: ['Dữ liệu mới: cậu và {X}. Phân tích cảm xúc của tôi: đang xử lý. Kết quả sơ bộ: không dễ chịu.', 'Tôi không quan tâm cậu đi với ai. Tôi chỉ ghi chép. Trang ghi về {X} đã bị tôi gạch hơi mạnh tay.'],
  thuy: ['...Mình thấy cậu với {X}. (Vỏ Sò cúi mặt) M-mình không sao...', '(Vỏ Sò định nói gì đó, nhắc đến tên {X}, rồi lại thôi)'],
  cuc: ['Ồ, cậu với {X} thân ghê ha! ...Hì. Mình vui mà. Thật đó. (Bánh Mật nhào bột mạnh tay đến mức bột bay mù mịt)', 'Cậu với {X} đi đâu chơi vậy? Lần sau... rủ mình với nha. Hì.'],
  kieu: ['Ngươi dám để ta nghe tin ngươi đi với {X}? Ngươi có biết ta là ai không?!', '{X}. Ta sẽ nhớ cái tên đó. Và ngươi cũng nên nhớ ngươi đang đứng trước mặt ai.'],
};

// ---------- Kỷ vật của cô ấy bị tặng cho người khác ----------
// knew: người chơi biết rõ đó là kỷ vật cô ấy mong muốn. {I}: món đồ, {X}: người được tặng
const KEEP_HURT = {
  ha: { line: 'Cậu biết tớ muốn {I} mà. Cậu biết. Vậy mà cậu đem nó cho {X}. ...Không sao. Tớ quen rồi. Ai rồi cũng đi.', expr: 'angry', d: -10 },
  ngan: { line: 'Ta đã kể cho ngươi nghe ta mong {I} thế nào... Mình đã kể mà. Sao cậu lại đưa nó cho {X}? (Trời bỗng tối sầm)', expr: 'sad', d: -10 },
  tuyet: { line: '{I}. Mình đã nói với cậu. Mình đã nói rõ ràng. Và cậu đưa nó cho {X}. (Táo Ngọt mỉm cười, rất lâu) Mình sẽ nhớ chuyện này.', expr: 'yan', d: -8 },
  suong: { line: 'Sự kiện: cậu tặng {I} cho {X}. Cậu đã biết tôi cần nó. Kết luận: tôi không nằm trong danh sách ưu tiên của cậu. Đã ghi nhận.', expr: 'cold', d: -10 },
  thuy: { line: '...{I}... cậu đã tặng cho {X}... (Vỏ Sò không nói thêm gì. Đôi mắt cô đỏ hoe)', expr: 'sad', d: -12 },
  cuc: { line: 'Cậu tặng {I} cho {X} hả... Mình đã kể với cậu là mình mong nó mà. Hì... (Lần đầu tiên, Bánh Mật không cười được)', expr: 'sad', d: -10 },
  kieu: { line: 'Ngươi dám! Ngươi biết rõ ta mong {I}, vậy mà đem dâng cho {X}?! Đây là sự sỉ nhục lớn nhất ta từng nhận!', expr: 'angry', d: -14 },
};
const KEEP_REASON_KNEW = (name, item, x) => `${name} có vẻ khó chịu vì bạn đã tặng ${item}, món cô ấy mong muốn, cho ${x}.`;
// Người chơi chưa biết: cô ấy nhắc tới chuyện đó theo tính cách, có người nói ẩn ý, có người im lặng
const KEEP_HINT = {
  ha: { lines: [['ha', 'normal', 'Nghe nói cậu tặng {X} một {I}. ...Hừ. Món đó hiếm lắm đấy, cậu biết không?'], ['ha', 'blush', 'Ai mà chẳng muốn có một cái như thế. Tớ nói chung thôi. Không phải tớ.']], d: -2 },
  ngan: { lines: [['ngan', 'normal', 'Cậu tặng {X} một {I} à? Ồ... (Tóc Mây im lặng một lúc lâu)'], ['ngan', 'sad', 'Mình từng mơ thấy một thứ y hệt vậy. Trong mơ, có người trao nó cho mình... Chắc chỉ là mơ thôi.']], d: 0 },
  tuyet: { lines: [['tuyet', 'yan', '{X} có {I} rồi nhỉ. Cậu tặng. Mình thấy hết.'], ['tuyet', 'normal', 'Mình cũng muốn có một thứ như vậy. Từ cậu. Chỉ từ cậu thôi.']], d: -3, obs: 8 },
  suong: { lines: [['suong', 'cold', 'Quan sát: {X} đang giữ {I}. Nguồn gốc: cậu.'], ['suong', 'normal', 'Món đồ đó có giá trị đặc biệt với tôi. Cậu không có nghĩa vụ phải biết điều này. Chỉ thông báo.']], d: -2 },
  thuy: { lines: [['n', '', '(Vỏ Sò nhìn bạn rất lâu, như muốn hỏi điều gì. Rồi cô lại cúi xuống nhìn mặt hồ, không nói gì cả)']], d: -2, silent: true },
  cuc: { lines: [['cuc', 'happy', 'Nghe nói cậu tặng {X} một {I} đẹp lắm hả! Hì hì, {X} chắc vui lắm!'], ['cuc', 'normal', '...Mình cũng mong có ai đó tặng mình một thứ đặc biệt như vậy. Mình nói chơi thôi! Hihi!']], d: 0 },
  kieu: { lines: [['kieu', 'angry', '{X} đang khoe khắp nơi món {I} ngươi tặng. Thật lố bịch.'], ['kieu', 'blush', 'Món đó đáng lẽ phải thuộc về người xứng đáng hơn. Ta không nói là ai. Ngươi tự hiểu.']], d: -3 },
};
const KEEP_REASON_HINT = (name, item, x) => `${name} có vẻ để tâm chuyện bạn tặng ${item} cho ${x}. Hình như món đó có ý nghĩa với cô ấy.`;

// ---------- Icon vật phẩm ----------
const ITEM_ICON = {
  hoa_hong: '🌹', ruy_bang: '🎀', sach_tho: '📖', keo: '🍬', guong: '🪞', thit_kho: '🥓', tra: '🍵', but_long: '🪶', dao_nho: '🗡️',
  banh_tao: '🥧', banh_kem: '🍰', day_bac: '🪡', nen_thom: '🕯️', thuoc_luc: '🧪', hoa_dai: '🌼', nam: '🍄', mat_ong: '🍯', ca: '🐟',
  ngoc_trai: '🦪', long_vu: '🪶', hoa_hong_xanh: '💙', hop_nhac: '🎶', hop_nhac_cu: '🎶', guong_cu: '🪞', sach_tho_cu: '📖', ruy_bang_cu: '🎀',
  dao_nho_cu: '🗡️', but_long_cu: '🪶', nen_thom_cu: '🕯️', hoa_hong_kho: '🥀', thit_kho_cu: '🥓', tai_nghe: '🎧', giao_trinh: '📘', quat_mini: '🪭',
  the_ktx: '🪪', mui_ten_vang: '🏹', manh_sao: '🌠', nhan_gai: '💍', sach_phep: '📕', vo_oc: '🐚', banh_tim: '💗', vuong_mien: '👑',
  vong_hoa: '💐', tra_mat: '🫖', sup_nam: '🍲', vong_ngoc: '📿', quat_long: '🪭', keo_mat: '🍭', nen_hoa: '🕯️', tui_thom: '👝',
  thiep_tay: '💌', ten_tri: '🏹', ca_nuong: '🍢', bua_meo: '🐈‍⬛', long_meo: '🐈‍⬛',
};
function itemIcon(k) { return ITEM_ICON[k] || '✦'; }

// gộp câu ghen mới vào bảng gốc
for (const id in JEALOUS_MORE) GIRLS[id].jealous.push(...JEALOUS_MORE[id]);

// Những chỗ sát nhà: cô ấy ở đây cũng tính là đang ở nhà, có thể mời bạn vào
const HOME_LOCS = { ha: ['rung_san'], ngan: ['coixay'], tuyet: ['vuon'], suong: ['choi'], thuy: ['ben'], cuc: ['tiem'], kieu: ['vuonld'] };
