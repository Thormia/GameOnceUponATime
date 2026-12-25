# Prompt tạo ảnh cho "Ngày Xửa Ngày Xưa" (dùng với ChatGPT)

Game đã sẵn sàng nhận ảnh. Bạn chỉ cần tạo ảnh, đặt đúng **tên file** vào đúng **thư mục** trong `assets/`, rồi mở lại game. Ảnh nào chưa có thì game vẫn dùng hình vẽ bằng code như hiện tại, nên có thể tạo dần.

Định dạng nhận được: `.png`, `.jpg`, `.webp`.

## Nên tạo theo thứ tự này

1. **Chân dung biểu cảm "normal" của 7 cô gái và Phù thủy X** (8 ảnh). Đây là thứ xuất hiện nhiều nhất.
2. **Ảnh bìa** `title.png`.
3. **4 ảnh khiêu vũ lễ hội** (cảnh người chơi thấy rõ nhất).
4. **9 phông cảnh**.
5. Các biểu cảm còn lại, rồi các ảnh CG riêng của từng cô.

## Mẹo dùng ChatGPT để nhân vật luôn giống nhau

- **Mỗi nhân vật một cuộc trò chuyện riêng.** Tin nhắn đầu: dán **Phong cách chung** + **Mô tả nhân vật** + prompt chân dung "normal".
- Khi đã ưng ảnh đầu, trong **cùng cuộc trò chuyện** đó gõ tiếp: *"Keep exactly the same character, outfit, art style and framing. Only change the expression to: …"* (dán phần mô tả biểu cảm bên dưới).
- Ảnh CG của cô ấy cũng làm trong cùng cuộc trò chuyện, bắt đầu bằng *"Same character as above, …"*.
- **Chân dung phải có nền trong suốt.** Luôn kèm câu *"transparent background, PNG"*. Nếu ChatGPT trả nền trắng, nhắn: *"Please regenerate with a fully transparent background (alpha), no white backdrop."* Nếu vẫn không được thì tách nền bằng remove.bg hoặc công cụ tương tự.
- **Khung ảnh:** chân dung dùng khung **dọc 2:3** (1024x1536). Phông cảnh và CG dùng khung **ngang 3:2** (1536x1024).
- Tải ảnh về, **đổi tên đúng như bảng** rồi chép vào thư mục.

## Phong cách chung (dán vào đầu mọi prompt)

```
Art style: 2D anime visual-novel illustration in a vintage fairytale storybook style, with a gentle Renaissance illuminated-manuscript influence. Soft watercolor and gouache texture, delicate clean linework, warm nostalgic palette (cream, rose, sage green, dusty gold, soft sky blue), subtle paper grain, dreamy whimsical lighting with small sparkles. Cute, elegant and wholesome, suitable for all ages. No text, no letters, no watermark, no signature.
```

## Mô tả nhân vật (dán ngay sau phong cách chung)

**Fang (Khăn Đỏ), thợ săn ven rừng**: tên file bắt đầu bằng `ha`
```
Character: Fang, an 18-year-old girl huntress. Short messy auburn-brown hair with jagged bangs, amber-gold eyes, light skin. Wears a red hooded cape (hood down, resting on her shoulders) over a cream blouse with a golden cord, brown leather bracer, a wooden bow and quiver on her back. Proud, a little prickly (tsundere-like) but secretly kind.
```

**Yu (Tóc Mây), cô chăn cừu bên cối xay gió**: tên file bắt đầu bằng `ngan`
```
Character: Yu, an 18-year-old shepherdess and aspiring writer. Very long straight silver-white hair with a faint lavender tint, soft violet eyes, a small golden star hair clip. Wears a periwinkle-blue dress with a cream shawl dotted with tiny golden stars, holds a small leather notebook. Airheaded and dreamy, but proudly acts like a goddess of the clouds (she truly has a little divine blood): a faint soft glow in her hair like sunlit clouds, a gentle smile that can turn into a proud, haughty pose.
```

**Rosie (Táo Ngọt), chủ vườn táo bìa rừng**: tên file bắt đầu bằng `tuyet`
```
Character: Rosie, an 18-year-old girl who lives alone in an apple orchard. Long straight jet-black hair in a hime cut with blunt bangs, very pale porcelain skin, crimson-red eyes, a large red bow on top of her head. Wears a navy-blue bodice with a high white collar and a golden-yellow skirt, often holds a shiny red apple. Sweet smile with a slightly too-intense gaze.
```

**Thormia (Mũ Nhọn), phù thủy trong rừng sâu**: tên file bắt đầu bằng `suong`
```
Character: Thormia, an 18-year-old young witch. Pale icy-blue chin-length bob hair, ice-blue eyes, calm almost expressionless face. Wears a large dark-purple pointed witch hat with a lavender ribbon band and a small gold star, a dark violet robe with a white collar and a golden star brooch. Cool and reserved.
```

**Minami (Vỏ Sò), cô gái bến hồ**: tên file bắt đầu bằng `thuy`
```
Character: Minami, an 18-year-old shy lake girl with a hint of mermaid heritage. Long wavy teal-jade hair, ocean-blue eyes, a pink seashell hair clip and a few pearls in her hair. Wears an aquamarine dress with a white sailor-style collar trimmed with pearls and a small pink pearl pendant. Very shy, soft blush, hands held close to her chest.
```

**Koocie (Bánh Mật), chủ tiệm bánh**: tên file bắt đầu bằng `cuc`
```
Character: Koocie, an 18-year-old cheerful baker. Golden-blonde twin tails tied with small pink ribbons, one playful ahoge strand, warm brown eyes, a dot of flour on her cheek. Wears an orange kerchief headscarf with white dots, a peach dress and a white apron with a small pink heart. Bright, sunny, energetic.
```

**Ghoenix (Công chúa Tóc Xoăn), công chúa lâu đài hồng**: tên file bắt đầu bằng `kieu`
```
Character: Ghoenix, an 18-year-old princess. Long pink hair styled in big elegant drill curls on both sides, rose-pink eyes, a golden tiara crown with a pink gem. Wears a pink off-shoulder princess gown with a pearl necklace and lace trim, sometimes holds a folding fan. Proud and haughty, but cute.
```

**Phù thủy X, chủ chợ ReMarket**: tên file `x`
```
Character: Witch X, a mysterious young-looking witch who runs a neon second-hand market between worlds. Long dark navy-purple hair with neon pink tips, cyan eyes, round lime-green glasses. Wears a black witch hat with a neon pink-to-violet band marked with a small white "X" symbol, a dark hoodie with cyan drawstrings under a black witch robe with neon pink trim, and a cute droopy-eyed green toad pin. Playful, knowing smile. Color accents: neon pink #ff2e93, violet #8b5cf6, cyan #00e5ff, lime #c6ff3d.
```

## 1. Chân dung, thư mục `assets/portraits/` (khung dọc 2:3, NỀN TRONG SUỐT)

Prompt mẫu (đặt sau phong cách chung và mô tả nhân vật):
```
Half-body portrait (from the waist up) of the character, 3/4 view turned slightly to the left, looking at the viewer, centered, the whole head and hair fully inside the frame with some space above the head. Expression: [EXPRESSION]. Fully transparent background, PNG with alpha, no backdrop, no floor shadow. Vertical 2:3.
```

Thay `[EXPRESSION]` bằng một trong các mô tả sau. Tên file là `<mã>_<biểu cảm>.png`, ví dụ `ha_normal.png`, `kieu_happy.png`.

| Biểu cảm | Mô tả dán vào prompt | Ai cần |
| --- | --- | --- |
| `normal` | `calm neutral expression with a faint gentle smile` | **Tất cả 8** (bắt buộc nên có) |
| `happy` | `big happy smile, eyes closed in joyful crescent shapes, cheeks lightly blushing` | Tất cả 7 cô gái |
| `blush` | `deeply blushing, flustered, shy embarrassed smile, eyes looking slightly away` | Tất cả 7 cô gái |
| `angry` | `pouting angry face, furrowed brows, cheeks puffed, a little tsundere annoyance` | `ha`, `kieu` (nên có) |
| `sad` | `sad teary eyes, small trembling frown, looking down` | `ngan`, `thuy`, `cuc` (nên có) |
| `cold` | `half-lidded cool emotionless eyes, flat mouth` | `suong` |
| `yan` | `sweet smile but empty dark eyes with tiny pupils, a faint shadow over the upper face, unsettling yet cute` | `tuyet` |

Biểu cảm nào thiếu, game tự dùng biểu cảm gần nhất hoặc `normal`. Có thể đặt một ảnh duy nhất `<mã>.png` để dùng cho mọi biểu cảm.

## 2. Ảnh bìa: `assets/title.png` (khung ngang 3:2)

```
[Phong cách chung] Key art for the title screen of a fairytale dating game. A storybook village at golden dusk: flower hills, a windmill, a pink castle on a hill in the distance, cherry blossom petals in the air. Seven young women (the huntress in a red hood, the silver-haired shepherdess with a notebook, the black-haired girl with a red bow holding an apple, the young witch in a big purple hat, the teal-haired shy lake girl with seashells, the blonde twin-tail baker in an apron, the pink-haired princess with a tiara) standing in a loose group along the lower half of the image, smiling. Keep the upper-middle third of the image calm and empty (soft sky) because the game title will be written there. Ornate gilded storybook frame feeling at the edges. Horizontal 3:2.
```

## 3. Khiêu vũ lễ hội: `assets/cg/` (khung ngang 3:2)

Người chơi có thể mời bất kỳ cô nào, nên cặp đôi chỉ thấy **từ xa, dạng bóng mờ**, không lộ mặt.

| Tên file | Prompt (đặt sau phong cách chung) |
| --- | --- |
| `dance_spring.png` | `A village square at night during a spring blossom festival: cherry blossom trees glowing pink, petals swirling in the air, strings of warm fairy lights, pastel fireworks in a violet sky. In the center, a young couple waltzing seen from a distance as soft silhouettes, a warm spotlight on the cobblestones. Magical, romantic, sparkling. No faces visible. Horizontal 3:2.` |
| `dance_summer.png` | `A summer lantern festival night in a fairytale village: hundreds of glowing paper sky lanterns rising into a deep blue starry sky, fireflies, fairy lights strung above the square, reflections on cobblestones. In the center, a young couple waltzing seen from a distance as soft silhouettes. Magical, romantic, sparkling. No faces visible. Horizontal 3:2.` |
| `dance_autumn.png` | `An autumn harvest festival night: a big crackling bonfire sending sparks upward, golden wheat sheaves, red and orange leaves drifting, warm string lights. Near the fire, a young couple waltzing seen from a distance as soft silhouettes. Cozy, romantic, glowing. No faces visible. Horizontal 3:2.` |
| `dance_winter.png` | `A winter snow festival night in a fairytale village: a tall decorated pine tree with twinkling lights and a golden star, gentle snowfall, soft aurora in the sky, candles glowing in the snow. In front of the tree, a young couple waltzing seen from a distance as soft silhouettes. Magical, romantic, sparkling. No faces visible. Horizontal 3:2.` |

## 4. Phông cảnh: `assets/backgrounds/` (khung ngang 3:2, KHÔNG có người)

Game tự phủ màu theo giờ (bình minh, hoàng hôn, đêm) và hiệu ứng mùa lên trên, nên chỉ cần **ảnh ban ngày**. Nếu muốn từng mùa thật sự khác nhau, tạo thêm bản `<tên>_spring/summer/autumn/winter.png`.

Mỗi prompt bắt đầu bằng phong cách chung, kết thúc bằng: `Daytime, no people, no characters, empty space in the lower-left third for a character portrait. Horizontal 3:2.`

| Tên file | Nội dung |
| --- | --- |
| `lang.png` | `A cozy fairytale village square with colorful cottages with flower boxes, bunting flags strung overhead, a stone well, cobblestone ground, rolling green hills behind.` |
| `rung.png` | `A deep enchanted forest with tall old trees, soft sunbeams through the leaves, red-capped mushrooms and ferns on a mossy floor, a narrow dirt path.` |
| `dong.png` | `Golden rice fields with a wooden windmill on a gentle hill, a straw scarecrow, fluffy sheep in the distance, big soft clouds.` |
| `ho.png` | `A calm mirror-like lake with water lilies, a small wooden dock, a rowboat, gentle hills and mountains reflected in the water.` |
| `doi.png` | `A hill covered in countless wildflowers in pastel colors, a large mossy stone for stargazing, wide open sky.` |
| `laudai.png` | `The rose garden of a pink fairytale castle with blue and lilac conical towers, trimmed hedges full of roses, a small fountain.` |
| `home.png` | `Interior of a small cozy cottage: wooden walls, arched windows with flower boxes, shelves of colorful jars and books, warm hanging lamps, a pink round rug.` |
| `inn.png` | `Interior of a warm rustic village inn: wooden beams, lanterns, round tables, a small stage with a lute, shelves of bottles, cozy evening mood.` |
| `remarket.png` | `A neon second-hand market hidden in a fairytale forest at twilight: stalls with glowing neon pink, violet and cyan awnings, a swirling time-portal arch, floating used items (a desk fan, headphones, books, a lamp), lime-green price tags, dark night background #07070d with violet and pink glow. Playful, magical, cyber-fairytale.` (Không cần chừa chỗ chân dung.) |

## 5. CG riêng từng cô: `assets/cg/` (khung ngang 3:2)

Làm trong cuộc trò chuyện của cô ấy, bắt đầu bằng `Same character as above, same art style.` Người chơi chỉ xuất hiện **từ phía sau, hoặc chỉ thấy tay** (góc nhìn của người chơi), không lộ mặt.

Có 5 loại, tên file là `<loại>_<mã>.png`:

| Loại | Dùng khi | Gợi ý chung |
| --- | --- | --- |
| `event_` | Sự kiện đặc biệt của cô ấy | xem bảng dưới |
| `confess_` | Cảnh tỏ tình | `romantic confession moment, she looks at the viewer, blushing, soft glowing hearts and sparkles, warm rim light` |
| `keepsake_` | Lúc trao kỷ vật | `she holds her special keepsake close to her heart with both hands, the keepsake glows softly, light rays and sparkles` |
| `birthday_` | Sinh nhật | `birthday celebration, a small cake with lit candles, confetti, she smiles happily` |
| `ending_` | Kết cục đẹp nhất của cô ấy | xem bảng dưới |

Gợi ý bối cảnh từng cô (ghép vào các loại trên):

| Mã | `event_` (sự kiện đặc biệt) | `ending_` (kết cục) | Bối cảnh cho confess, keepsake, birthday |
| --- | --- | --- | --- |
| `ha` | `in a dark forest she stands protectively with her bow drawn, back to back with the viewer, a big grey wolf retreating into the shadows` | `a little wooden house at the forest edge with a red scarf hanging on the door, she smiles shyly in the morning light` | `forest edge` |
| `ngan` | `night on the flower hill, she spreads a hand-drawn star map on a blanket, the sky full of stars` | `she holds her finished printed storybook, sitting by the windmill at sunset` | `windmill and flower hill` |
| `tuyet` | `a small tea party in the apple orchard, two teacups and apple slices cut like bunnies, her smile finally peaceful` | `the apple orchard heavy with red apples, she sleeps peacefully under the oldest tree` | `apple orchard` |
| `suong` | `inside her witch hut, she holds an ancient spellbook as icy magic melts into warm golden light, she laughs for the first time` | `her hut surrounded by spring flowers, she smiles softly while writing in a notebook` | `cozy witch hut` |
| `thuy` | `moonlit lake, she stands ankle-deep in the water singing, fish glowing like stars around her` | `a small boat in the middle of the lake under a full moon, fish forming a heart shape in the water` | `lakeside dock` |
| `cuc` | `a bakery at midnight, a glowing oven, both covered in flour, a tray of heart-shaped pastries` | `a cute new bakery in a big city with a sign showing a heart and a cookie (no letters), she smiles in the doorway` | `bakery` |
| `kieu` | `a grand castle ballroom, she walks forward proudly holding the viewer's hand, the court watching` | `a blue rose garden at night, she wears a small crown woven from blue roses instead of her gold one` | `pink castle rose garden` |

Ví dụ prompt hoàn chỉnh cho `event_ha.png`:
```
Same character as above, same art style. In a dark forest she stands protectively with her bow drawn, back to back with the viewer (the viewer is only seen from behind), a big grey wolf retreating into the shadows, dramatic moonlight, sparkles. Horizontal 3:2.
```

## Danh sách tên file (đánh dấu khi xong)

```
assets/title.png
assets/portraits/  ha_normal  ha_happy  ha_blush  ha_angry
                   ngan_normal  ngan_happy  ngan_blush  ngan_sad
                   tuyet_normal  tuyet_happy  tuyet_blush  tuyet_yan
                   suong_normal  suong_happy  suong_blush  suong_cold
                   thuy_normal  thuy_happy  thuy_blush  thuy_sad
                   cuc_normal  cuc_happy  cuc_blush  cuc_sad
                   kieu_normal  kieu_happy  kieu_blush  kieu_angry
                   x_normal  x_happy
assets/backgrounds/ lang  rung  dong  ho  doi  laudai  home  inn  remarket
assets/cg/         dance_spring  dance_summer  dance_autumn  dance_winter
                   event_<mã>  confess_<mã>  keepsake_<mã>  birthday_<mã>  ending_<mã>
                   (mã: ha, ngan, tuyet, suong, thuy, cuc, kieu)
```

Tạo xong, bạn có thể gửi ảnh lại cho mình để đặt tên, chép vào thư mục và chỉnh vị trí hoặc kích thước nếu cần. Hoặc tự chép theo bảng trên rồi mở `index.html` là thấy ngay.
