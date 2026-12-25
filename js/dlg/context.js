// ===== Câu hỏi có phản ứng theo hoàn cảnh =====
// Mỗi lựa chọn: [lời đáp, điểm mặc định, [biến thể]]. Biến thể đầu tiên có when() đúng sẽ được dùng thay cho phản ứng thường.
// sc: 2 rất hợp (+5) · 1 ổn (+2) · 0 không cộng không trừ · -1 không hợp (-3). line có thể là hàm (g, S) => chuỗi.
const CTXW = (when, sc, line, expr, fx) => ({ when, sc, line, expr, fx });
const ctxNear = (g) => g.status === 'lover' || g.status === 'bestfriend';
const CONTEXT_TALK = {
  tuyet: [
    { q: 'Mình pha nước táo nè. Cậu uống thử đi. Mình pha riêng cho cậu đấy.', a: [
      ['Ngon quá, cảm ơn cậu.', 2],
      ['Cậu... có bỏ gì vào không đấy?', -1, [
        CTXW((g) => g.obsession < 20 && (g.teaWith || []).includes('cuc') && (g.teaWith || []).includes('kieu'), 0, '(Táo Ngọt bật cười, lần này là tiếng cười trong veo) Giờ thì không. ...Hồi trước thì mình không dám chắc đâu. Hi hi.', 'happy'),
        CTXW((g) => g.status === 'lover' && g.obsession < 30, 1, 'Có. Một chút mật ong, và một chút tình yêu. (Táo Ngọt nháy mắt)', 'blush'),
        CTXW((g) => g.obsession >= 60, -1, '...Cậu nghĩ mình sẽ hại cậu? (Táo Ngọt nhìn cốc nước rất lâu) Mình sẽ không bao giờ. Nhưng cậu đã nghĩ vậy. Mình sẽ nhớ.', 'yan', () => addObs(5)),
      ]],
      ['Để mình uống sau nhé.', 1, [
        CTXW((g) => g.obsession >= 60, -1, '"Sau" là bao giờ? Mình sẽ đứng đây đợi. Đến khi nào cậu uống thì thôi.', 'yan', () => addObs(3)),
      ]],
    ] },
    { q: 'Cậu còn nhớ lần đầu cậu ghé vườn táo không?', a: [
      ['Nhớ chứ. Cậu cho mình quả táo đỏ nhất.', 1, [
        CTXW((g) => (g.visits || 0) >= 3, 2, (g) => `Từ hôm đó cậu đã vào nhà mình ${g.visits} lần rồi. Mình có đếm. ...Nhưng lần này mình đếm vì vui thôi.`, 'happy'),
      ]],
      ['Không nhớ lắm.', -1, [
        CTXW((g) => g.obsession < 20 && total('tuyet') >= 60, 0, '(Táo Ngọt chỉ mỉm cười) Không sao. Mình nhớ đủ cho cả hai đứa.', 'happy'),
      ]],
      ['Hôm đó cậu nhìn mình chằm chằm đến sợ.', -1, [
        CTXW((g) => (g.teaWith || []).length >= 1 && g.obsession < 30, 1, 'Hồi đó mình chưa có ai để nhìn ngoài cậu. Giờ mình có Bánh Mật, có cả em họ nữa. Cậu được nhẹ nhõm rồi đấy. Hi hi.', 'happy'),
      ]],
    ] },
  ],
  ha: [
    { q: 'Tớ nướng thịt nai. Ăn thử đi. ...Đừng có nhìn tớ như thế!', a: [
      ['Ngon hơn cả quán trọ.', 2],
      ['Cậu nấu à? Bất ngờ đấy.', 1, [
        CTXW((g) => (g.visits || 0) >= 1, 2, 'Cậu thấy nồi súp nấm ở nhà tớ rồi còn gì. Hừ. Tớ nấu giỏi lâu rồi, chỉ là không ai biết thôi.', 'blush'),
      ]],
      ['Hơi khét.', -1, [
        CTXW((g) => ctxNear(g), 0, '(Khăn Đỏ đấm vai bạn) Đồ ngốc. Lần sau cậu nướng, tớ ngồi chê.', 'happy'),
      ]],
    ] },
    { q: 'Cậu có sợ tớ không? Ai cũng bảo tớ dữ.', a: [
      ['Không. Cậu chỉ hay cau có thôi.', 1, [
        CTXW((g) => g.lore >= 5, 2, '...Cậu biết tớ cau có vì sao rồi mà. (Khăn Đỏ cúi mặt) Cảm ơn vì vẫn ở đây.', 'blush'),
      ]],
      ['Có, một chút.', -1, [
        CTXW(() => total('ha') >= 80, 0, 'Hừ, nói dối. Cậu chưa bao giờ sợ tớ. Tớ biết thừa.', 'happy'),
      ]],
    ] },
  ],
  ngan: [
    { q: 'Ta ra lệnh cho trời nắng vì hôm nay gặp ngươi! ...Nhưng trời đang mưa kìa. Cậu nghĩ sao?', a: [
      ['Chắc mây chưa nghe thấy.', 1, [
        CTXW((g) => g.lore >= 6, 2, '(Yu nhìn bạn, rồi khẽ cười) Cậu biết bí mật của mình rồi mà. Trời mưa là vì sáng nay mình hơi buồn. Giờ gặp cậu rồi thì...', 'blush', () => skyMood('sun')),
      ]],
      ['Vì cậu đâu phải nữ thần thật.', -1, [
        CTXW((g) => g.lore >= 6, 0, 'Cậu biết là mình có thật mà... Cậu trêu mình à? (Yu phồng má, và một đám mây nhỏ trôi tới che nắng chỗ bạn đứng)', 'sad'),
      ]],
    ] },
    { q: 'Mình vừa viết một chương mới. Cậu đoán xem nhân vật chính là ai?', a: [
      ['Là mình à?', 1, [
        CTXW((g) => g.status === 'lover', 2, 'Đương nhiên. Chương nào cũng là cậu. Ta... mình hết cách viết về ai khác rồi.', 'blush'),
        CTXW((g) => g.dated > 0 && g.dates >= 3, 2, 'Đúng rồi! Có cả mấy buổi đi chơi của tụi mình nữa. Lần nào mình cũng lạc đường trong đó, y như ngoài đời.', 'happy'),
      ]],
      ['Là con cừu Tiến Sĩ.', 1],
    ] },
  ],
  suong: [
    { q: 'Tôi vừa chế xong một loại thuốc mới. Cậu có muốn thử không?', a: [
      ['Thử thì thử.', 1, [
        CTXW((g) => !!g.cauldronDay, 2, 'Cậu từng chạm vào vạc của tôi rồi. Lần này tôi đưa tận tay, an toàn hơn nhiều. ...Cảm ơn vì đã tin tôi.', 'blush'),
      ]],
      ['Lần trước tóc mình hóa tím đấy.', -1, [
        CTXW((g) => g.cauldronHair, 1, '(Khóe môi Mũ Nhọn nhích lên) Tác dụng phụ đó, tôi đã ghi vào sổ là "đẹp". Lần này không có tóc tím. Tôi hứa.', 'happy'),
      ]],
      ['Thôi, mình sợ lắm.', 0],
    ] },
    { q: 'Mèo Mun dạo này hay vắng nhà ban đêm. Cậu có biết nó đi đâu không?', a: [
      ['Không biết.', 1],
      ['Nó sang ReMarket uống trà với Phù thủy X.', -1, [
        CTXW((g, S) => S.cat && S.cat.xReveal, 2, 'Phù thủy X?... (Mũ Nhọn im lặng rất lâu) ...Vậy là nó có bạn. Tốt. Lần này tôi không ghi vào sổ kỷ luật.', 'blush'),
      ]],
      ['Chắc nó đi săn chuột.', 1],
    ] },
  ],
  thuy: [
    { q: '...Cậu có muốn nghe mình hát không?', a: [
      ['Có. Hát đi.', 1, [
        CTXW((g) => g.eventDone || g.status === 'lover', 2, '(Vỏ Sò hát trọn cả bài, không lắp bắp một chữ nào. Cuối bài, cô mở mắt nhìn bạn và mỉm cười)', 'happy'),
      ]],
      ['Hát to lên nhé, mình nghe không rõ.', -1, [
        CTXW((g) => (g.visits || 0) >= 2, 1, '(Vỏ Sò bật cười khẽ) ...Ở nhà mình... mình hát to hơn. Lần sau ghé nhé.', 'blush'),
      ]],
    ] },
    { q: 'Bông hôm nay cứ bơi lại gần cậu đấy.', a: [
      ['Bông nhận ra mình à?', 1, [
        CTXW((g) => (g.visits || 0) >= 1, 2, 'Bông nhớ cậu từ hôm cậu đến nhà mình. Cá nhớ lâu hơn người ta nghĩ... M-mình cũng vậy.', 'blush'),
      ]],
      ['Chắc nó đói thôi.', 0],
    ] },
  ],
  cuc: [
    { q: 'Thử bánh mới của mình đi! Có hơi... cháy một chút xíu.', a: [
      ['Cháy cũng ngon.', 2],
      ['Lần sau để mình phụ nhé.', 1, [
        CTXW((g, S) => S.bakeShifts >= 5, 2, 'Cậu làm ở tiệm năm lần rồi, giờ cậu phụ mình được thật luôn! Mai nha! Mình đặt chỗ cho cậu cạnh lò!', 'happy'),
      ]],
      ['Cháy thì thôi.', -1, [
        CTXW((g) => ctxNear(g), 0, 'Hừm! (Bánh Mật nhét nguyên cái bánh vào miệng bạn) Ăn đi! Bạn thân không được chê bánh!', 'happy'),
      ]],
    ] },
    { q: 'Cậu có biết Khăn Đỏ thích bánh gì không?', a: [
      ['Bánh nhân thịt?', 1, [
        CTXW(() => total('ha') >= 60, 2, 'Đúng rồi! Cậu thân với Khăn Đỏ lắm ha! Hihi, mình mừng ghê. Bạn của bạn thân là bạn thân!', 'happy'),
      ]],
      ['Không biết, mình đâu có quen.', 0],
    ] },
  ],
  kieu: [
    { q: 'Ngươi có biết ta thích hoa gì nhất không?', a: [
      ['Hoa hồng xanh.', 1, [
        CTXW((g) => g.wishKnown, 2, 'Ngươi còn nhớ ta từng nói... (Công chúa che nửa mặt bằng quạt) Hừm. Trí nhớ tốt đấy. Ta ghi nhận.', 'blush'),
      ]],
      ['Hoa dại ven đường.', -1],
    ] },
    { q: 'Cuối tuần ngươi có thấy một cô gái tên "Hồng" ở quảng trường không?', a: [
      ['Có, cô ấy xinh lắm.', 1, [
        CTXW((g) => g.metDisguised, 1, '(Công chúa đỏ bừng mặt) Ngươi... ngươi nói thật à? Hồng xinh hơn ta sao?! ...Hừ. Ta chẳng ghen với ai cả.', 'blush'),
      ]],
      ['Hồng chính là công chúa cải trang chứ gì.', -1, [
        CTXW((g) => g.metDisguised, 2, '...Suỵt! (Công chúa đưa quạt chặn miệng bạn) Bí mật đó chỉ mình ngươi được biết thôi đấy. Nghe chưa?', 'blush'),
      ]],
      ['Không để ý.', 0],
    ] },
  ],
};
for (const id in CONTEXT_TALK) GIRLS[id].talk.push(...CONTEXT_TALK[id]);
