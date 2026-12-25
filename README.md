# Ngày Xửa Ngày Xưa

https://xiumal.itch.io/onceuponatime

Game hẹn hò 2D mô phỏng đời sống (dating sim), lấy bối cảnh một ngôi làng cổ tích chỉ hiện ra trong một năm. Bạn có đúng **40 ngày, đủ bốn mùa** (mỗi mùa 10 ngày) để làm quen bảy cô gái, mỗi người là một câu chuyện cổ tích chưa có hồi kết. Đêm giao thừa cuối năm, con đường mây hiện ra, và câu chuyện của bạn kết thúc theo cách bạn đã sống.

Đồ họa vẽ hoàn toàn bằng code theo phong cách sách truyện cổ tích hoài cổ (vintage, giấy cũ, khung viền vàng, chữ đầu trang được tô trang trí kiểu Phục Hưng). Nhạc cũng tự tổng hợp, kiểu hộp nhạc và đàn lute.

## Chạy game

Mở `index.html` bằng Chrome, Edge hoặc Firefox. Không cần cài đặt hay máy chủ. Giữ nguyên thư mục `js/` và file `style.css` cạnh `index.html`. Game tự lưu mỗi sáng trong trình duyệt.

## Điều khiển

| Phím | Tác dụng |
| --- | --- |
| Mũi tên / WASD | Đi lại (giữ Shift để chạy) |
| E / Space / Enter / bấm chuột | Tương tác, qua thoại |
| 1 đến 9 | Chọn lựa chọn |
| ← → hoặc nút ◀ ▶ | Đổi tab, đổi trang (sổ tay, hồ sơ, cửa hàng, danh sách lựa chọn dài) |
| J hoặc Tab | Sổ tay (các cô gái, lịch, bản đồ, túi đồ, quan hệ, tin đồn, cách chơi) |
| M | Mở bản đồ |
| N | Tắt/bật nhạc |
| Esc | Menu tạm dừng / thoát lựa chọn |

## Bảy cô gái

| Tên | Là ai | Hay ở đâu |
| --- | --- | --- |
| Khăn Đỏ | Thợ săn ven rừng | Bãi săn trong rừng, trưa ở tiệm bánh, tối ở quán trọ |
| Tóc Mây | Cô chăn cừu bên cối xay gió, ngơ ngác và tự xưng nữ thần mây (bakadere, kamidere). Cô thật sự có một chút dòng máu thần mây | Cối xay gió, thư viện, đêm trên đồi hoa |
| Táo Ngọt | Chủ vườn táo bìa rừng | Vườn táo, tối bên bờ hồ |
| Mũ Nhọn | Phù thủy trong rừng sâu | Chòi phù thủy, thư viện, vòng nấm trong rừng |
| Vỏ Sò | Cô gái bến hồ | Bến Hồ Gương |
| Bánh Mật | Chủ tiệm bánh | Tiệm bánh, chợ, quán trọ |
| Công chúa Tóc Xoăn | Công chúa lâu đài hồng | Vườn lâu đài (cuối tuần cải trang xuống quảng trường) |


Mỗi cô có một tính cách riêng. Hãy tự khám phá qua những lần trò chuyện.

Lịch trình chi tiết (theo giờ và theo thứ) xem trong hồ sơ từng người ở sổ tay.

## Cơ chế chính

- **Thời gian.** Đồng hồ chạy khi đi lại, mỗi việc tốn thời gian. Phải về nhà ngủ trước 24:00, nếu không sẽ ngất và mất 20% số xu.
- **Chỉ số.** Duyên, Trí, Sức. Cày bằng cách làm thêm ở tiệm bánh, hát ở quán trọ, đọc sách, đốn củi, săn bắn, gặt lúa. Vài cô gái đòi hỏi chỉ số mới nhận lời tỏ tình.
- **Thiện cảm 0 đến 100.** Trò chuyện, hỏi chuyện (mỗi lần mất 1 giờ), tặng quà (mỗi việc mỗi ngày một lần), rủ đi chơi (6 nơi hẹn, mỗi cô thích nơi khác nhau).
- **Hiểu dần từng người:** sổ tay chỉ ghi những gì bạn đã trải qua hoặc được nghe kể. Tiểu sử mở dần qua "Hỏi chuyện" khi đủ thân. Quan hệ giữa các cô gái chỉ biết khi có người kể hoặc khi thấy họ nói chuyện với nhau. Sinh nhật chỉ biết khi cô ấy tự nói. Nơi hẹn hò hợp ý chỉ biết sau khi đã thử. Lịch trình chỉ ghi những nơi bạn từng gặp cô ấy. Sự kiện đặc biệt chỉ có gợi ý cách mở, tên sự kiện hiện ra khi đã mở khóa.
  - Từ **80** trở lên có thể **tỏ tình**, bắt buộc trao kèm một món quà. Quà cô ấy thích làm tăng tỷ lệ thành công. Quà cô ấy ghét (kể cả đồ cũ với người ghét đồ cũ) thì tỏ tình thất bại, thiện cảm tụt 20 đến 40 điểm, hoặc 35% khả năng tụt sạch về 0.
  - Là người yêu: đoạn 80 đến 100 là **cây tình yêu**, rất khó tăng. Cần hẹn hò hoàn hảo, trao **kỷ vật** riêng và kích hoạt **sự kiện đặc biệt**. Thiếu một trong hai thì cây chạm trần.
  - Không tỏ tình: điểm vẫn lên tới 100 nhưng là cây **friend zone**. Ở đó càng lâu thì tỏ tình càng dễ thất bại. Đủ 100 thì cô ấy coi bạn là tri kỷ mãi mãi.
- **Các cô gái chủ động tỏ tình** khi đủ điều kiện riêng: Khăn Đỏ khi ghen, Táo Ngọt khi ám ảnh, Tóc Mây dưới trời sao, Vỏ Sò bằng một lá thư, Bánh Mật bằng chiếc bánh, công chúa bằng lệnh triệu kiến, Mũ Nhọn bằng một bản phân tích. Đồng ý hay từ chối đều thay đổi số phận của cô ấy và của cả bạn thân cô ấy.
- **Tin đồn.** Các cô gái quen biết nhau với độ thân khác nhau. Họ có thể tận mắt thấy bạn (nếu ở cùng khu vực), hoặc nghe bạn thân kể lại vào ban đêm. Có ghen tuông, có chia tay nếu bị phát hiện bắt cá hai tay. Riêng Táo Ngọt thì tăng độ ám ảnh.
- **Vào nhà các cô.** Mỗi cô có nhà riêng: nhà gỗ của Khăn Đỏ ở bìa rừng, cối xay gió của Tóc Mây, nhà Táo Ngọt ở vườn táo, chòi phù thủy của Mũ Nhọn, nhà bên hồ của Vỏ Sò, gác trên tiệm bánh của Bánh Mật, phòng riêng của công chúa trong lâu đài. Cô ấy ở nhà khi không có mặt ở đâu trong làng. Cần thiện cảm 40 mới được mời vào (người yêu thì luôn được). Sau 23 giờ chỉ người yêu mới được mở cửa. Trong nhà có thể ngồi chơi uống trà, ngắm căn phòng (có khi phát hiện ra món cô ấy rất thích), hoặc giúp việc nhà.
- **Không phải chuyện gì cũng thành tin đồn.** Mỗi lần tặng quà, hẹn hò, ghé nhà... chỉ có một xác suất bị người khác để ý. Nơi đông người (làng, lâu đài) dễ bị để ý hơn, còn nơi vắng (rừng, đồi hoa, ReMarket), trời mưa hay đêm khuya thì khó hơn. Khiêu vũ ở lễ hội thì gần như cả làng đều thấy. Chuyện càng cũ càng ít người nhắc lại.
- **Ghen tuông theo tính cách.** Trước khi yêu, không phải ai cũng ghen. Công chúa và Khăn Đỏ dễ ghen, Vỏ Sò và Tóc Mây ghen vừa phải, Mũ Nhọn và Bánh Mật hiếm khi ghen. Cô ấy chỉ bận tâm khi đủ thân. Khi cô ấy nói lời khó chịu, game hiện thông báo lý do. Tin đồn lan trong đêm được báo vào sáng hôm sau, còn khi ai đó tận mắt thấy thì báo ngay.
- **Kỷ vật bị tặng cho người khác.** Nếu bạn biết đó là kỷ vật cô ấy mong mà vẫn tặng người khác, lần gặp sau cô ấy sẽ tổn thương (thiện cảm giảm mạnh, có thông báo lý do). Nếu bạn chưa biết, cô ấy sẽ nhắc tới chuyện đó theo tính cách: Khăn Đỏ "ai mà chẳng muốn có một cái như thế", Vỏ Sò chỉ im lặng nhìn bạn, Công chúa thì nói thẳng "món đó đáng lẽ phải thuộc về người xứng đáng hơn".
- **Icon vật phẩm** hiện trong túi đồ, cửa hàng, bàn chế tác và danh sách quà.
- **Thêm 23 vật phẩm** ở chợ làng, tiệm bánh, chòi phù thủy, lái buôn phương xa, và đồ nhặt theo mùa (dâu rừng, hạt dẻ, lá phong, quả thông, cỏ bốn lá, hoa tuyết). Mỗi cô có thêm món rất thích và món ghét. Nhiều món có lý do rõ ràng, ví dụ Táo Ngọt ghét lược vì mẹ kế từng chải tóc cô bằng lược tẩm độc. Khi cô ấy nói ra lý do, lý do được ghi vào hồ sơ trong sổ tay.
- **Vạc thuốc của Mũ Nhọn.** Trong chòi có thể cố chạm vào vạc thuốc đang sôi (mỗi ngày một lần). Kết quả ngẫu nhiên: tóc hóa tím cả ngày (cô nào gặp bạn hôm đó cũng bình luận), bỏng tay được cô ấy băng cho, nói tiếng mèo làm cô ấy bật cười, vạc nổ làm cháy sổ thí nghiệm, hoặc hiếm khi hoàn thành giúp cô ấy thí nghiệm ba năm.
- **Phù thủy X và mọi người.** Mèo Mun là bạn thân ba trăm năm của X. Đêm 22h đến 24h nó sang ReMarket uống trà với X. Mỗi cô cũng có một mối liên hệ với X và thỉnh thoảng nhắc tới X. Ở chỗ X có thêm lựa chọn "Hỏi về Mèo Mun" và "Hỏi về các cô gái trong làng".
- **Mèo Mun**, mèo đen biết nói của Mũ Nhọn, đi lang thang khắp làng: chợ (6h đến 10h), bến hồ (10h đến 14h), thềm thư viện (14h đến 18h), trước chòi phù thủy (18h đến 22h). Trò chuyện, vuốt ve (có khi được thêm Duyên, có khi bị cào), hoặc cho ăn Cá hồ để đổi một tin mật: món quà một cô rất thích hoặc rất ghét, ngày sinh nhật, cô ấy đang ở đâu, quan hệ giữa hai cô, hay ai đã nghe tin đồn về bạn. Cho ăn đủ 5 lần, nó tặng Sợi lông mèo đen.
- **Bàn chế tác** ở nhà có 14 công thức: Vòng hoa dại, Thiệp tự làm, Túi thơm, Trà mật ong, Kẹo mật ong, Cá nướng lá, Súp nấm cá, Nến hoa ép, Mũi tên lông trĩ, Quạt lông trĩ, Vòng cổ ngọc trai, Bùa mèo đen, cùng hai kỷ vật. Mỗi cô có món thích và món ghét riêng, và có câu phản ứng riêng khi nhận đồ tự tay làm (thiện cảm cộng thêm).
- **Công chúa cải trang** ra quảng trường chiều thứ Bảy và Chủ nhật, xưng là "Hồng, con nhà bán vải", với bộ lời chào và câu hỏi riêng không nhắc tới vương miện.
- **Kỷ vật cũng là quà.** Khi cô ấy chưa kể mình mong kỷ vật gì, bạn nhặt được món đó cũng chỉ biết đó là "một món đồ rất đặc biệt". Kỷ vật có thể tặng cho bất kỳ ai, và mỗi cô phản ứng riêng (cô nào thân với chủ nhân thật sẽ nhận ra). Tặng đúng chủ khi chưa là người yêu thì cô ấy không nhận, nhưng sẽ hé lộ đó là kỷ vật của mình. Lỡ tặng nhầm thì có thể "Đòi lại": Khăn Đỏ bắt thi bắn cung (Sức 35), Mũ Nhọn đòi 80 xu hoặc lý lẽ (Trí 50), Công chúa cần bạn khéo ăn nói (Duyên 45), Táo Ngọt không chịu trả khi ám ảnh từ 30, Tóc Mây quên mất để đâu (mất một giờ đi tìm, hôm sau trời mưa), Vỏ Sò trả ngay rồi trốn biệt hai ngày, Bánh Mật trả vui vẻ.
- **Tóc Mây và bầu trời.** Tóc Mây mang dòng máu thần mây, nên tâm trạng của cô ấy đổi thời tiết hôm sau. Khi cô ấy ghen, bị từ chối, bị chia tay hoặc bị quên sinh nhật, hôm sau trời mưa (mùa đông thì có tuyết). Khi có buổi hẹn hoàn hảo hoặc được tặng món rất thích, hôm sau trời nắng. Ngày lễ hội và đêm mưa sao băng không bị ảnh hưởng.
- **Ám ảnh của Táo Ngọt theo giai đoạn.**
  - *Người lạ* (thiện cảm dưới 30): chưa ám ảnh.
  - *Bạn bè* (chưa tỏ tình): cô ấy chỉ ghen khi tận mắt thấy bạn với người khác. Ám ảnh tối đa 59 và không thể dẫn tới kết xấu.
  - *Sau tỏ tình* (người yêu, chia tay, hoặc bị từ chối thẳng): ghen với mọi tin đồn, tối đa 100.
  - *Tri kỷ*: ám ảnh không tăng nữa và tự giảm mỗi ngày.
- **Cách làm bạn với Táo Ngọt mà không vào tuyến tình cảm:**
  - "Nói rõ lòng mình" (từ thiện cảm 50) để cô ấy không tỏ tình nữa.
  - Khi cô ấy tỏ tình, chọn "Từ chối, nhưng xin được làm bạn".
  - Tự kể với cô ấy về người yêu của bạn trước khi tin đồn tới tai cô ấy.
  - Rủ Công chúa Tóc Xoăn hoặc Bánh Mật tới tiệc trà (ám ảnh -20).
  - Tặng quà cô ấy rất thích, giao đúng món cô ấy nhờ.
- **Nhặt đồ trên bản đồ:** mỗi sáng hoa dại, nấm, tổ mật và lông chim mọc ngẫu nhiên trên đồi hoa, trong rừng và quanh làng (nhiều ít tùy mùa; mùa đông không có hoa). Vật nhặt được có đốm lấp lánh, đi tới gần và bấm E để nhặt. Bản đồ (phím M) cũng đánh dấu chúng.
- **Kỷ vật mong muốn:** khi thiện cảm đạt 70, cô ấy tự kể mình mong kỷ vật gì và cách có. Có thể hỏi trước Phù thủy X (phí toàn bộ tiền tiết kiệm, cần ít nhất 500 xu). Trong vài trường hợp đặc biệt (đã là người yêu, cộng thêm điều kiện riêng về chỉ số, quan hệ, những gì cô ấy đã kể, số buổi hẹn...), chính cô ấy sẽ đưa bạn kỷ vật hoặc nguyên liệu kèm lời ẩn ý, chờ bạn trao lại.
- **Kỷ vật**: Mũi tên lông vũ vàng (săn lúc bình minh, Sức 40), Mảnh sao băng (ngắm sao từ ngày 10, chắc chắn có vào ngày 15 và 34), Nhẫn gai hồng (chế tác), Sách phép cổ (thư viện, Trí 60), Vỏ ốc biết hát (câu cá), Bánh tim mật ong (làm thêm ở tiệm bánh 5 lần, cần mật ong), Vương miện hồng xanh (hồng xanh của lái buôn vào ngày 7/14/21/28/35, Duyên 60).
- **Bốn mùa:** Xuân (ngày 1 đến 10), Hạ (11 đến 20), Thu (21 đến 30), Đông (31 đến 40). Mỗi mùa có đồ họa, thời tiết (mưa, tuyết), hoạt động và lời thoại riêng. Mùa đông ruộng và đồi hoa phủ tuyết, hồ đóng băng (vẫn câu cá trên băng được).
- **Lễ hội mỗi mùa** vào buổi tối: Lễ hội hoa xuân (ngày 7), Đêm hội đèn lồng (17), Lễ hội mùa gặt (27), Lễ hội tuyết (37). Mời một người khiêu vũ trước mặt cả làng.
- **Các cô gái trò chuyện với nhau:** khi gặp một cô mà bạn của cô ấy cũng ở gần, cả hai cùng xuất hiện và trêu nhau. Mỗi cặp có một cảnh riêng (9 cặp).
- **Sinh nhật:** mỗi cô có một ngày sinh nhật, chỉ biết khi cô ấy tự nói. Đúng ngày sinh nhật có lời chào riêng; trò chuyện, quà và đi chơi đều được thêm điểm (quà nhân đôi), nhưng trả lời dở hay tặng quà ghét cũng bị trừ gấp đôi. Quên sinh nhật thì hôm sau cô ấy nhắc lại, mức trừ điểm tùy người.
- **Nhờ vả:** thỉnh thoảng một cô nhờ bạn tìm đồ trong 3 ngày. Giao đúng hạn được thưởng thiện cảm. Vào ngày hạn cuối, gặp cô ấy sẽ bị nhắc, mỗi người một kiểu (mè nheo, nhắc nhẹ, nhắc xong lại áy náy...). Lỡ hẹn thì lần gặp sau cô ấy sẽ nhắc lại chuyện đó: người giận, người buồn, người bỏ qua. Nếu lúc ấy đã có món đồ, có thể đưa muộn để gỡ lại một phần.
- **Thời tiết:** có ngày mưa. Đồi hoa vắng người, nhưng câu cá dễ được ngọc trai hơn.
- **Sổ tay** (phím J): các cô gái, lịch 4 mùa, bản đồ (vị trí các cô gái đang ở), túi đồ, quan hệ và nhật ký tin đồn, cách chơi.
- Trên điện thoại và máy tính bảng có nút điều khiển cảm ứng.

## ReMarket · Chợ thời không

Đi xuyên vườn táo về phía nam là tới một khu chợ neon lạc giữa rừng cổ tích, do **Phù thủy X** lập nên, cùng linh thú **Cóc Hết Tiền**. Phong cách của khu này lấy theo trang [ReMarket – Chợ đồ cũ Hòa Lạc](https://remarketvn.work/). Bảng tin trong chợ có gắn link tới trang.

- **Đồ cũ** rẻ hơn khoảng một nửa. Mỗi cô gái phản ứng một kiểu: Tóc Mây thích những món đồ có câu chuyện, Bánh Mật và Vỏ Sò thấy dễ thương, Khăn Đỏ và Mũ Nhọn thấy hợp lý, Táo Ngọt ám ảnh chuyện "ai đã chạm vào nó trước cậu", còn Công chúa Tóc Xoăn thấy bị xúc phạm.
- **Ký gửi:** 0đ hoa hồng, bán được giá hơn chợ làng.
- **Hỏi về món đồ được nhờ:** khi một cô gái nhờ tìm đồ, có thể hỏi Phù thủy X chỗ tìm (phí bằng một nửa số xu đang có, lời chỉ dẫn được ghi vào sổ tay) hoặc nhờ bà lấy giúp luôn (phí bằng toàn bộ số xu đang có, nhận ngay món đồ mới). Cả hai đều cần có ít nhất 60 xu.
- **Cốt truyện ẩn:** hỏi chuyện phù thủy X vào nhiều ngày khác nhau, rồi quay lại vào ban đêm. Bí mật này không ảnh hưởng tới câu chuyện hay kết cục, chỉ được ghi nhận riêng trong mục "Những cái kết".

## Cutscene

Các khoảnh khắc riêng với nhân vật được dựng thành cảnh động có nhạc, khung điện ảnh và tiêu đề mạ vàng:

- **Khiêu vũ ở lễ hội** (nhạc valse): mưa hoa anh đào và pháo hoa (xuân), hàng trăm đèn lồng bay lên trời đêm (hạ), lửa trại và lá thu (thu), cây thông lấp lánh dưới cực quang và tuyết rơi (đông). Mời ai thì người đó được +9 thiện cảm, nhưng những người khác có mặt sẽ thấy.
- **Sự kiện đặc biệt** của từng cô, **tỏ tình** (cả khi bạn tỏ tình lẫn khi cô ấy tỏ tình), **trao kỷ vật** (kỷ vật tỏa sáng giữa các tia sáng), **sinh nhật** (bánh kem, nến, pháo giấy).
- Giao đồ được nhờ: +8 thiện cảm. Giao đúng ngày sinh nhật của cô ấy: có cutscene sinh nhật, lời cảm ơn riêng và +14.

## Kết cục (36)

Tổng kết vào đêm giao thừa (ngày 40).

- Mỗi cô gái có 4 kết cục: **Cổ tích** (người yêu 100, những người khác không quá thân), **Khúc vĩ thanh** (người yêu 100 nhưng còn người khác cũng rất thân, hoặc còn người yêu khác), **Tình đầu chớm nở** (người yêu nhưng chưa trọn 100), **Tri kỷ** (friend zone 100).
- Kết cục chung: **Ngã ba đường** (nhiều người yêu 100, chưa bị lộ, phải chọn một), **Lâu đài cát** (bắt cá nhiều tay và bị lộ), **Kẻ đi giữa hai dòng**, **Giấc ngủ dưới gốc táo** (ám ảnh của Táo Ngọt chạm 100 sau khi cô ấy đã tỏ tình, và bạn không chỉ yêu riêng cô ấy), **Người bạn của muôn nhà**, **Mùa gặt bình yên**, **Lữ khách cô đơn**.
- Kết cục ẩn **Lữ khách thời không**: suốt 40 ngày chỉ mải mua đồ ở ReMarket (ít nhất 30 lần) và ký gửi bán đồ (ít nhất 10 lần), trong khi thiện cảm của mọi cô gái đều dưới 40. Phù thủy X sẽ rủ bạn đi xuyên không buôn đồ cũ, kèm màn chuẩn bị hành lý du hành thời gian.
- Sau mỗi kết cục có trang "Về sau..." kể số phận từng cô gái, tùy theo quan hệ của cô ấy với bạn.

## Ảnh vẽ thêm (tùy chọn)

Toàn bộ hình trong game được vẽ bằng code. Muốn dùng ảnh vẽ đẹp hơn (chân dung, phông cảnh, ảnh bìa, CG sự kiện), tạo ảnh theo prompt trong `ASSETS_PROMPTS.md`, đặt đúng tên vào thư mục `assets/` rồi mở lại game. Ảnh nào có thì game dùng ảnh đó, ảnh nào chưa có thì vẫn dùng hình vẽ bằng code. Khi chạy, trình duyệt có thể báo "không tìm thấy file" cho những ảnh chưa tạo, điều này không ảnh hưởng đến game.

## Cấu trúc

- `js/data.js`: nhân vật, hội thoại, vật phẩm, lịch trình, quan hệ, kết cục
- `js/map.js`: bản đồ làng (rừng, lâu đài, làng, đồng lúa, hồ, đồi hoa)
- `js/art.js`: đồ họa vẽ bằng code (cây, nhà, nhân vật chibi, chân dung, phông cảnh, lớp màu hoài cổ)
- `js/audio.js`: nhạc và hiệu ứng âm thanh
- `js/assets.js`: nạp ảnh ngoài trong `assets/` (nếu có)
- `js/game.js`: vòng lặp game, giao diện, cơ chế

## Tên thật

Ban đầu bạn chỉ biết các cô gái qua biệt danh dân làng đặt. Mỗi cô còn một cái tên thật, sẽ hiện ra khi cô ấy đủ tin bạn để tự nói, khi một người quen kể lại cho bạn, hoặc khi hai người thành người yêu. Từ lúc đó, mọi nơi trong game đều gọi cô ấy bằng tên thật.
