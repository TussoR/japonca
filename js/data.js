/* Nihongo Yolu — kurs içeriği
 * Kelime biçimi:  "yazılış|okunuş(kana)|Türkçe|romaji(isteğe bağlı)"
 *   okunuş boşsa yazılış zaten kanadır. romaji boşsa otomatik üretilir.
 * Cümle biçimi:   ["token token[okunuş] ...", "Türkçe", ["alternatif cevap", ...]]
 *   Tokenler boşlukla ayrılır. Kanji içeren tokenin okunuşu [köşeli parantez] içinde.
 *   Alternatifler boşluksuz yazılır (tam cümle).
 * Yeni ünite eklemek için COURSE dizisine bir nesne eklemen yeterli.
 */
const COURSE = [
  // ───────────────────────── BÖLÜM 1 · KANA ─────────────────────────
  {
    id: 'h1', section: 'Bölüm 1 · Kana', title: 'Hiragana 1', sub: 'あ い う え お · か き く け こ',
    kana: true, script: 'h',
    chars: 'あ い う え お か き く け こ',
    words: ['あい||aşk', 'いえ||ev', 'うえ||üst, yukarı', 'あお||mavi', 'かお||yüz (surat)', 'えき||istasyon', 'いけ||gölet', 'こえ||ses', 'あかい||kırmızı', 'きく||dinlemek', 'おおきい||büyük'],
    tip: `<p>Japoncada 3 yazı sistemi var:</p>
<ul><li><b>Hiragana</b> – Japonca kelimeler ve ekler</li><li><b>Katakana</b> – yabancı kökenli kelimeler</li><li><b>Kanji</b> – Çince kökenli karakterler</li></ul>
<p>İlk olarak <b>hiragana</b> ile başlıyoruz. İyi haber: Japonca sesler Türkçeye çok yakın!</p>
<p>Ünlüler Türkçedeki gibi okunur: <b>あ a · い i · う u · え e · お o</b></p>
<p>か satırı: <b>か ka · き ki · く ku · け ke · こ ko</b></p>`
  },
  {
    id: 'h2', title: 'Hiragana 2', sub: 'さ し す せ そ · た ち つ て と',
    kana: true, script: 'h',
    chars: 'さ し す せ そ た ち つ て と',
    words: ['あさ||sabah', 'すし||suşi', 'かさ||şemsiye', 'した||alt, aşağı', 'そと||dışarı', 'いす||sandalye', 'くつ||ayakkabı', 'ちかてつ||metro', 'たかい||pahalı, yüksek', 'あつい||sıcak', 'せかい||dünya', 'とけい||saat', 'つくえ||masa'],
    tip: `<p>Türkler için çok kolay bir satır:</p>
<ul><li><b>し = şi</b> (shi)</li><li><b>ち = çi</b> (chi)</li><li><b>つ = tsu</b> – t ve s sesi birlikte</li></ul>
<p>Geri kalanlar düz okunur: sa, su, se, so, ta, te, to.</p>
<p>💡 Romaji (Latin harfli yazım) İngilizce kurallarına göredir: <b>sh = ş, ch = ç, j = c</b>.</p>`
  },
  {
    id: 'h3', title: 'Hiragana 3', sub: 'な に ぬ ね の · は ひ ふ へ ほ',
    kana: true, script: 'h',
    chars: 'な に ぬ ね の は ひ ふ へ ほ',
    words: ['ねこ||kedi', 'いぬ||köpek', 'はな||çiçek', 'ひと||insan, kişi', 'ふね||gemi', 'ほし||yıldız', 'なつ||yaz (mevsim)', 'にく||et', 'あなた||sen, siz', 'おかね||para', 'ひとつ||bir tane', 'ふたつ||iki tane'],
    tip: `<p><b>ふ = fu</b>: dudaklar birbirine yaklaşır, mum üfler gibi yumuşak bir f.</p>
<p>⚠️ <b>は</b> normalde "ha" okunur ama <b>ek</b> olarak kullanıldığında <b>"wa"</b> okunur. <b>へ</b> ek olarak <b>"e"</b> okunur. Bunu cümlelerde göreceğiz.</p>`
  },
  {
    id: 'h4', title: 'Hiragana 4', sub: 'ま や ら わ satırları · ん',
    kana: true, script: 'h',
    chars: 'ま み む め も や ゆ よ ら り る れ ろ わ を ん',
    words: ['みみ||kulak', 'むし||böcek', 'め||göz', 'もも||şeftali', 'やま||dağ', 'ゆき||kar', 'よる||gece', 'くるま||araba', 'わたし||ben', 'ほん||kitap', 'みせ||dükkan', 'なまえ||isim', 'はる||ilkbahar', 'ふゆ||kış', 'へや||oda', 'さる||maymun'],
    tip: `<p><b>ら satırı</b> (ra ri ru re ro): r ile l arası bir ses. Dil damağa hafifçe dokunup çekilir, Türkçedeki gibi "rrr" diye titretilmez.</p>
<p><b>を</b> sadece nesne eki olarak kullanılır ve <b>"o"</b> okunur.</p>
<p><b>ん</b> tek başına <b>n</b> sesidir: ほん = hon (kitap).</p>`
  },
  {
    id: 'h5', title: 'Hiragana 5', sub: 'が ざ だ ば ぱ (tırnak ve daire)',
    kana: true, script: 'h',
    chars: 'が ぎ ぐ げ ご ざ じ ず ぜ ぞ だ ぢ づ で ど ば び ぶ べ ぼ ぱ ぴ ぷ ぺ ぽ',
    words: ['かぎ||anahtar', 'ごはん||pilav, yemek', 'かぜ||rüzgar', 'ちず||harita', 'でんわ||telefon', 'ともだち||arkadaş', 'かばん||çanta', 'ぶた||domuz', 'えんぴつ||kurşun kalem', 'さんぽ||yürüyüş', 'てんぷら||tempura', 'ひだり||sol', 'みぎ||sağ', 'まど||pencere', 'ぎんこう||banka', 'みず||su'],
    tip: `<p>İki küçük işaret sesi değiştirir:</p>
<ul><li><b>゛ (tırnak)</b>: か→<b>が</b> (ga), さ→<b>ざ</b> (za), た→<b>だ</b> (da), は→<b>ば</b> (ba)</li>
<li><b>゜ (daire)</b>: は→<b>ぱ</b> (pa)</li></ul>
<p><b>じ = ci</b> (ji). <b>ぢ</b> ve <b>づ</b> nadirdir; じ ve ず gibi okunur.</p>`
  },
  {
    id: 'h6', title: 'Hiragana 6', sub: 'きゃ しゃ ちゃ · küçük っ',
    kana: true, script: 'h',
    chars: 'きゃ きゅ きょ しゃ しゅ しょ ちゃ ちゅ ちょ にゃ にゅ にょ ひゃ ひゅ ひょ みゃ みゅ みょ りゃ りゅ りょ ぎゃ ぎゅ ぎょ じゃ じゅ じょ びゃ びゅ びょ ぴゃ ぴゅ ぴょ',
    words: ['きょう||bugün', 'しゃしん||fotoğraf', 'おちゃ||çay', 'でんしゃ||tren', 'じゅぎょう||ders', 'りょこう||seyahat', 'びょういん||hastane', 'きって||pul', 'がっこう||okul', 'ざっし||dergi', 'ちょっと||biraz', 'いしゃ||doktor', 'ひゃく||yüz (100)', 'しゅくだい||ödev'],
    tip: `<p><b>Küçük ゃ ゅ ょ</b>, "i" ile biten bir harfe yapışır ve tek hece olur:</p>
<ul><li>き + ゃ = <b>きゃ</b> (kya)</li><li>し + ゃ = <b>しゃ</b> (şa / sha)</li><li>ち + ゃ = <b>ちゃ</b> (ça / cha)</li><li>じ + ゃ = <b>じゃ</b> (ca / ja)</li></ul>
<p><b>Küçük っ</b> bir sonraki ünsüzü ikiler: きって = ki<b>tt</b>e (pul), がっこう = ga<b>kk</b>ou (okul).</p>
<p><b>Uzun ünlüler</b> anlamı değiştirir: おう / こう gibi yazımlar uzun "o" okunur. おばさん (teyze) ≠ おばあさん (büyükanne).</p>`
  },
  {
    id: 'k1', title: 'Katakana 1', sub: 'ア カ サ タ ナ satırları',
    kana: true, script: 'k',
    chars: 'ア イ ウ エ オ カ キ ク ケ コ サ シ ス セ ソ タ チ ツ テ ト ナ ニ ヌ ネ ノ',
    words: ['アイス||dondurma', 'テスト||test, sınav', 'ネクタイ||kravat', 'スキー||kayak (ski)', 'タクシー||taksi', 'ケーキ||pasta (kek)', 'スカート||etek', 'ソース||sos', 'ノート||defter', 'コート||palto', 'セーター||kazak'],
    tip: `<p><b>Katakana</b> yabancı kökenli kelimeler için kullanılır. Sesler hiraganayla <b>aynı</b>, sadece şekiller farklı.</p>
<p><b>ー</b> (uzatma çizgisi) önceki ünlüyü uzatır: ケーキ = k<b>ee</b>ki (pasta).</p>
<p>⚠️ Bu ikililere dikkat: <b>シ</b> (şi) – <b>ツ</b> (tsu) ve <b>ソ</b> (so) – <b>ン</b> (n).</p>`
  },
  {
    id: 'k2', title: 'Katakana 2', sub: 'ハ マ ヤ ラ ワ satırları · ン',
    kana: true, script: 'k',
    chars: 'ハ ヒ フ ヘ ホ マ ミ ム メ モ ヤ ユ ヨ ラ リ ル レ ロ ワ ヲ ン',
    words: ['ホテル||otel', 'メモ||not (kâğıt)', 'トイレ||tuvalet', 'カメラ||kamera', 'ラーメン||ramen', 'レモン||limon', 'メロン||kavun', 'ハム||jambon', 'ミルク||süt', 'ワイン||şarap', 'アメリカ||Amerika'],
    tip: `<p><b>ン</b> ile <b>ソ</b>, <b>シ</b> ile <b>ツ</b> farkı: シ ve ン'nin kısa çizgileri daha <b>yatay</b>dır, ソ ve ツ'nunkiler daha <b>dikey</b>.</p>
<p>ヘ (he) hiraganadaki へ ile neredeyse aynı!</p>`
  },
  {
    id: 'k3', title: 'Katakana 3', sub: 'ガ パ シャ · ッ · özel sesler',
    kana: true, script: 'k',
    chars: 'ガ ギ グ ゲ ゴ ザ ジ ズ ゼ ゾ ダ デ ド バ ビ ブ ベ ボ パ ピ プ ペ ポ シャ シュ ショ チャ チュ チョ ジャ ジュ ジョ ティ ファ',
    words: ['テレビ||televizyon', 'パン||ekmek', 'バス||otobüs', 'ゲーム||oyun', 'ドア||kapı', 'ベッド||yatak', 'ジュース||meyve suyu', 'シャツ||gömlek', 'チョコレート||çikolata', 'コンピューター||bilgisayar', 'パーティー||parti', 'トルコ||Türkiye', 'ニュース||haberler', 'サッカー||futbol', 'ギター||gitar'],
    tip: `<p>Tırnak ve daire katakanada da aynı: カ→<b>ガ</b>, ハ→<b>バ</b>, ハ→<b>パ</b>.</p>
<p>Yabancı sesler için özel birleşimler var: <b>ティ</b> (ti), <b>ファ</b> (fa), <b>ジェ</b> (ce).</p>
<p>Küçük <b>ッ</b> yine ünsüzü ikiler: サッカー = sa<b>kk</b>aa (futbol).</p>`
  },

  // ───────────────────────── BÖLÜM 2 · N5 TEMELLER ─────────────────────────
  {
    id: 'n1', section: 'Bölüm 2 · N5 Temeller', title: 'Selamlaşma', sub: 'Merhaba, teşekkürler, özür',
    words: [
      'おはようございます||Günaydın|ohayou gozaimasu',
      'こんにちは||Merhaba, iyi günler|konnichiwa',
      'こんばんは||İyi akşamlar|konbanwa',
      'さようなら||Hoşça kal, güle güle|sayounara',
      'おやすみなさい||İyi geceler',
      'ありがとうございます||Teşekkür ederim|arigatou gozaimasu',
      'すみません||Affedersiniz, özür dilerim',
      'はい||Evet',
      'いいえ||Hayır',
      'はじめまして||Tanıştığımıza memnun oldum (ilk tanışma)',
      'よろしくおねがいします||Lütfen iyi geçinelim (tanışma kapanışı)|yoroshiku onegaishimasu',
      'いただきます||Afiyet olsun (yemekten önce)',
      'ごちそうさまでした||Elinize sağlık (yemekten sonra)|gochisousama deshita',
      'またね||Görüşürüz'
    ],
    tip: `<p>Japoncada nezaket çok önemlidir.</p>
<ul><li><b>おはようございます</b> – sabah</li><li><b>こんにちは</b> – gündüz</li><li><b>こんばんは</b> – akşam</li></ul>
<p><b>すみません</b> hem "affedersiniz" hem "özür dilerim" demek — her yerde işe yarar!</p>
<p>こんにちは ve こんばんは sonundaki は <b>"wa"</b> okunur.</p>
<p>✨ Bu üniteden itibaren kanji görmeye başlayacaksın. Üstündeki küçük harfler (<b>furigana</b>) okunuşu gösterir.</p>`
  },
  {
    id: 'n2', title: 'Kendini tanıt', sub: 'Ben öğrenciyim · は · です',
    words: [
      '私|わたし|ben', 'あなた||sen, siz', '学生|がくせい|öğrenci', '先生|せんせい|öğretmen',
      '会社員|かいしゃいん|şirket çalışanı', '医者|いしゃ|doktor', '日本|にほん|Japonya',
      '日本人|にほんじん|Japon', 'トルコ人|トルコじん|Türk', '名前|なまえ|isim',
      'です||-dır, -im (olmak)', 'じゃないです||değil', 'か||soru eki (mı, mi?)', 'の||-in, -ın (iyelik)', 'さん||Bay, Bayan (saygı eki)'
    ],
    sents: [
      ['私[わたし] は 学生[がくせい] です', 'Ben öğrenciyim'],
      ['私[わたし] は トルコ人[トルコじん] です', 'Ben Türk\'üm'],
      ['田中さん[たなかさん] は 先生[せんせい] です', 'Tanaka-san öğretmen'],
      ['あなた は 日本人[にほんじん] です か', 'Sen Japon musun?'],
      ['いいえ、 私[わたし] は 日本人[にほんじん] じゃないです', 'Hayır, ben Japon değilim'],
      ['私[わたし] の 名前[なまえ] は アイシェ です', 'Benim adım Ayşe'],
      ['ケンさん は 医者[いしゃ] です', 'Ken-san doktor'],
      ['私[わたし] は 会社員[かいしゃいん] じゃないです', 'Ben şirket çalışanı değilim']
    ],
    tip: `<p><b>X は Y です</b> = X, Y'dir.</p>
<p>は burada <b>"wa"</b> okunur ve konuyu gösterir. 私は学生です = Ben öğrenciyim.</p>
<ul><li>Olumsuz: <b>じゃないです</b> → 学生じゃないです = öğrenci değilim</li>
<li>Soru: sona <b>か</b> ekle (mı/mi gibi) → 学生ですか = öğrenci misin?</li>
<li>İyelik: <b>の</b> → 私の名前 = benim adım</li></ul>
<p>🇹🇷 Fiil/です cümlenin <b>sonuna</b> gelir — tıpkı Türkçe gibi!</p>
<p><b>さん</b> başkalarının adına saygı için eklenir; kendi adına asla eklenmez.</p>`
  },
  {
    id: 'n3', title: 'Bu, şu, o', sub: 'これ それ あれ · この その あの',
    words: [
      'これ||bu', 'それ||şu (sana yakın)', 'あれ||o (uzakta)', 'この||bu (+isim)', 'その||şu (+isim)', 'あの||o (+isim)',
      '何|なん|ne', 'だれ||kim', '人|ひと|insan, kişi', '本|ほん|kitap', 'ペン||kalem', 'かばん||çanta',
      '時計|とけい|saat', '傘|かさ|şemsiye', '電話|でんわ|telefon', '車|くるま|araba'
    ],
    sents: [
      ['これ は 本[ほん] です', 'Bu bir kitap'],
      ['それ は 何[なん] です か', 'Şu ne?'],
      ['あれ は 私[わたし] の 車[くるま] です', 'O benim arabam'],
      ['この 傘[かさ] は 先生[せんせい] の です', 'Bu şemsiye öğretmenin'],
      ['その かばん は だれ の です か', 'Şu çanta kimin?'],
      ['これ は 日本[にほん] の 時計[とけい] です', 'Bu bir Japon saati'],
      ['あの 人[ひと] は だれ です か', 'O kişi kim?'],
      ['それ は 私[わたし] の ペン じゃないです', 'Şu benim kalemim değil']
    ],
    tip: `<ul><li><b>これ / それ / あれ</b> tek başına kullanılır: これは本です = Bu bir kitap.</li>
<li><b>この / その / あの</b> mutlaka bir isimle kullanılır: この本 = bu kitap.</li></ul>
<p>それ = karşıdakine yakın olan, あれ = ikinize de uzak olan.</p>
<p><b>何</b> (ne) です'ten önce <b>"nan"</b> okunur. <b>だれの</b> = kimin.</p>`
  },
  {
    id: 'n4', title: 'Sayılar ve fiyat', sub: '1–1000 · いくら · yaş',
    words: [
      '一|いち|bir (1)', '二|に|iki (2)', '三|さん|üç (3)', '四|よん|dört (4)', '五|ご|beş (5)',
      '六|ろく|altı (6)', '七|なな|yedi (7)', '八|はち|sekiz (8)', '九|きゅう|dokuz (9)', '十|じゅう|on (10)',
      '百|ひゃく|yüz (100)', '千|せん|bin (1000)', '円|えん|yen', 'いくら||ne kadar? (fiyat)', '何歳|なんさい|kaç yaşında'
    ],
    sents: [
      ['これ は いくら です か', 'Bu ne kadar?'],
      ['この 本[ほん] は 千円[せんえん] です', 'Bu kitap bin yen'],
      ['コーヒー は 三百円[さんびゃくえん] です', 'Kahve üç yüz yen'],
      ['あなた は 何歳[なんさい] です か', 'Sen kaç yaşındasın?'],
      ['私[わたし] は 二十五歳[にじゅうごさい] です', 'Ben yirmi beş yaşındayım'],
      ['その 傘[かさ] は 五百円[ごひゃくえん] です', 'Şu şemsiye beş yüz yen']
    ],
    tip: `<p>いち、に、さん、よん、ご、ろく、なな、はち、きゅう、じゅう</p>
<p>Büyük sayılar mantıklı: 11 = じゅう<b>いち</b> (10+1), 20 = <b>に</b>じゅう (2×10), 25 = にじゅうご.</p>
<p>Bazı ses değişimleri: 300 = さん<b>び</b>ゃく, 600 = ろっぴゃく, 800 = はっぴゃく, 3000 = さん<b>ぜ</b>ん.</p>
<p>Yaş: <b>〜さい</b> → 二十五歳 = 25 yaşında. <b>いくらですか</b> = Ne kadar?</p>`
  },
  {
    id: 'n5', title: 'Aile', sub: 'Annem, babam, kardeşim',
    words: [
      '家族|かぞく|aile', '父|ちち|(benim) babam', '母|はは|(benim) annem', 'お父さん|おとうさん|baba (başkasının)',
      'お母さん|おかあさん|anne (başkasının)', '兄|あに|ağabeyim', '姉|あね|ablam', '弟|おとうと|erkek kardeşim (küçük)',
      '妹|いもうと|kız kardeşim (küçük)', '子ども|こども|çocuk', '友だち|ともだち|arkadaş', '一人|ひとり|bir kişi, yalnız', '二人|ふたり|iki kişi'
    ],
    sents: [
      ['これ は 私[わたし] の 家族[かぞく] です', 'Bu benim ailem'],
      ['父[ちち] は 会社員[かいしゃいん] です', 'Babam şirket çalışanı'],
      ['母[はは] は 先生[せんせい] です', 'Annem öğretmen'],
      ['あの 人[ひと] は 私[わたし] の 兄[あに] です', 'O kişi benim ağabeyim'],
      ['妹[いもうと] は 学生[がくせい] です', 'Kız kardeşim öğrenci'],
      ['友だち[ともだち] の お母さん[おかあさん] は 医者[いしゃ] です', 'Arkadaşımın annesi doktor'],
      ['田中さん[たなかさん] の お父さん[おとうさん] は 日本人[にほんじん] です', 'Tanaka-san\'ın babası Japon']
    ],
    tip: `<p>Japoncada <b>kendi aileni</b> anlatırken ve <b>başkasının ailesinden</b> bahsederken farklı kelimeler kullanılır:</p>
<ul><li>Kendi babam: <b>父</b> (ちち) — Başkasının babası: <b>お父さん</b></li>
<li>Kendi annem: <b>母</b> (はは) — Başkasının annesi: <b>お母さん</b></li></ul>
<p>Kardeşler yaşa göre ayrılır: 兄 ağabey, 姉 abla, 弟 küçük erkek, 妹 küçük kız kardeş.</p>`
  },
  {
    id: 'n6', title: 'Yemek ve içecek', sub: 'を · 〜ます · 〜ません',
    words: [
      '水|みず|su', 'お茶|おちゃ|çay (yeşil çay)', 'コーヒー||kahve', 'ご飯|ごはん|pilav, yemek', 'パン||ekmek',
      '肉|にく|et', '魚|さかな|balık', '野菜|やさい|sebze', 'りんご||elma', '卵|たまご|yumurta',
      '食べます|たべます|yerim, yemek', '飲みます|のみます|içerim, içmek', '食べません|たべません|yemem', 'を||nesne eki (-i, -ı)', 'と||ve (isimler arası)'
    ],
    sents: [
      ['私[わたし] は パン を 食べます[たべます]', 'Ben ekmek yerim'],
      ['水[みず] を 飲みます[のみます]', 'Su içerim'],
      ['田中さん[たなかさん] は 肉[にく] を 食べません[たべません]', 'Tanaka-san et yemez'],
      ['コーヒー を 飲みます[のみます] か', 'Kahve içer misin?'],
      ['いいえ、 お茶[おちゃ] を 飲みます[のみます]', 'Hayır, çay içerim'],
      ['妹[いもうと] は 魚[さかな] を 食べません[たべません]', 'Kız kardeşim balık yemez'],
      ['卵[たまご] と パン を 食べます[たべます]', 'Yumurta ve ekmek yerim'],
      ['私[わたし] は 野菜[やさい] を 食べます[たべます]', 'Ben sebze yerim']
    ],
    tip: `<p><b>を</b> ("o" okunur) nesneyi gösterir: パン<b>を</b>食べます = Ekmek yerim.</p>
<ul><li><b>〜ます</b>: kibar geniş/şimdiki zaman → 食べます = yerim</li>
<li><b>〜ません</b>: olumsuz → 食べません = yemem</li></ul>
<p><b>と</b> = ve (sadece isimleri bağlar): 卵とパン = yumurta ve ekmek.</p>
<p>🇹🇷 Sıralama yine Türkçe gibi: Ben – ekmek – yerim.</p>`
  },
  {
    id: 'n7', title: 'Yerler', sub: 'Okula giderim · へ · に · どこ',
    words: [
      '学校|がっこう|okul', '駅|えき|istasyon', '家|いえ|ev', '店|みせ|dükkan', '病院|びょういん|hastane',
      '銀行|ぎんこう|banka', 'トイレ||tuvalet', '図書館|としょかん|kütüphane', '会社|かいしゃ|şirket',
      '行きます|いきます|giderim, gitmek', '来ます|きます|gelirim, gelmek', '帰ります|かえります|dönerim (eve)',
      'へ||yön eki (-e, -a)', 'に||-e/-a, -de/-da', 'どこ||nere(si)?', 'ここ||burası', 'あそこ||orası'
    ],
    sents: [
      ['私[わたし] は 学校[がっこう] へ 行きます[いきます]', 'Ben okula giderim', ['私は学校に行きます']],
      ['トイレ は どこ です か', 'Tuvalet nerede?'],
      ['父[ちち] は 会社[かいしゃ] に 行きます[いきます]', 'Babam şirkete gider', ['父は会社へ行きます']],
      ['駅[えき] は あそこ です', 'İstasyon orada'],
      ['私[わたし] は 家[いえ] に 帰ります[かえります]', 'Ben eve dönerim', ['私は家へ帰ります']],
      ['銀行[ぎんこう] は ここ です か', 'Banka burası mı?'],
      ['妹[いもうと] は 図書館[としょかん] へ 行きます[いきます]', 'Kız kardeşim kütüphaneye gider', ['妹は図書館に行きます']],
      ['病院[びょういん] は どこ です か', 'Hastane nerede?']
    ],
    tip: `<p>Yön için <b>へ</b> ("e" okunur) veya <b>に</b>: 学校<b>へ</b>行きます = Okula giderim. İkisi de doğru.</p>
<ul><li><b>行きます</b> gitmek · <b>来ます</b> gelmek · <b>帰ります</b> eve/memlekete dönmek</li></ul>
<p>ここ burası · そこ şurası · あそこ orası · <b>どこ</b> nere?</p>
<p><b>〜はどこですか</b> = … nerede? Japonya'da en çok işine yarayacak cümle 😄</p>`
  },
  {
    id: 'n8', title: 'Zaman', sub: 'Bugün, yarın · saat · 〜ました',
    words: [
      '今日|きょう|bugün', '明日|あした|yarın', '昨日|きのう|dün', '毎日|まいにち|her gün', '朝|あさ|sabah',
      '昼|ひる|öğle', '夜|よる|gece', '今|いま|şimdi', '何時|なんじ|saat kaç', '七時|しちじ|saat yedi', '九時|くじ|saat dokuz',
      '週末|しゅうまつ|hafta sonu', '行きました|いきました|gittim', '食べました|たべました|yedim'
    ],
    sents: [
      ['今[いま] 何時[なんじ] です か', 'Şimdi saat kaç?'],
      ['今[いま] 七時[しちじ] です', 'Şimdi saat yedi'],
      ['明日[あした] 学校[がっこう] へ 行きます[いきます]', 'Yarın okula giderim', ['明日学校に行きます']],
      ['昨日[きのう] 図書館[としょかん] に 行きました[いきました]', 'Dün kütüphaneye gittim', ['昨日図書館へ行きました']],
      ['毎日[まいにち] パン を 食べます[たべます]', 'Her gün ekmek yerim'],
      ['昨日[きのう] の 夜[よる] 魚[さかな] を 食べました[たべました]', 'Dün gece balık yedim'],
      ['九時[くじ] に 家[いえ] に 帰ります[かえります]', 'Saat dokuzda eve dönerim', ['九時に家へ帰ります']],
      ['週末[しゅうまつ] 友だち[ともだち] の 家[いえ] へ 行きました[いきました]', 'Hafta sonu arkadaşımın evine gittim', ['週末友だちの家に行きました']]
    ],
    tip: `<p><b>Geçmiş zaman</b>: 〜ます → <b>〜ました</b> (行きました = gittim). Olumsuz geçmiş: 〜ませんでした.</p>
<p><b>Saat</b>: 〜時 (じ). 七時 = しちじ, 九時 = <b>く</b>じ, 四時 = <b>よ</b>じ.</p>
<p>Saat ile <b>に</b> kullanılır: 九時<b>に</b> = saat dokuzda. Ama 今日, 明日, 昨日, 毎日 ile に <b>kullanılmaz</b>.</p>`
  },
  {
    id: 'n9', title: 'Günlük fiiller', sub: 'Okurum, yazarım · で',
    words: [
      '見ます|みます|görürüm, izlerim', '聞きます|ききます|dinlerim', '読みます|よみます|okurum', '書きます|かきます|yazarım',
      '話します|はなします|konuşurum', '買います|かいます|satın alırım', '起きます|おきます|uyanırım, kalkarım', '寝ます|ねます|uyurum',
      '勉強します|べんきょうします|ders çalışırım', 'テレビ||televizyon', '音楽|おんがく|müzik', '手紙|てがみ|mektup',
      '日本語|にほんご|Japonca', 'で||eylemin yeri (-de, -da)', '買いました|かいました|satın aldım'
    ],
    sents: [
      ['私[わたし] は テレビ を 見ます[みます]', 'Ben televizyon izlerim'],
      ['音楽[おんがく] を 聞きます[ききます]', 'Müzik dinlerim'],
      ['図書館[としょかん] で 本[ほん] を 読みます[よみます]', 'Kütüphanede kitap okurum'],
      ['毎日[まいにち] 日本語[にほんご] を 勉強します[べんきょうします]', 'Her gün Japonca çalışırım'],
      ['友だち[ともだち] に 手紙[てがみ] を 書きます[かきます]', 'Arkadaşıma mektup yazarım'],
      ['店[みせ] で パン を 買いました[かいました]', 'Dükkandan ekmek aldım'],
      ['朝[あさ] 七時[しちじ] に 起きます[おきます]', 'Sabah saat yedide kalkarım'],
      ['夜[よる] 十一時[じゅういちじ] に 寝ます[ねます]', 'Gece saat on birde uyurum'],
      ['日本語[にほんご] を 話します[はなします] か', 'Japonca konuşur musun?']
    ],
    tip: `<p><b>で</b> eylemin <b>yapıldığı yeri</b> gösterir: 図書館<b>で</b>本を読みます = Kütüphane<b>de</b> kitap okurum.</p>
<p><b>勉強します</b> = 勉強 (çalışma) + <b>します</b> (yapmak). Birçok isim します ile fiil olur: 仕事します (iş yapmak), 料理します (yemek yapmak).</p>
<p>Kime? → <b>に</b>: 友だち<b>に</b>書きます = arkadaşıma yazarım.</p>`
  },

  // ───────────────────────── BÖLÜM 3 · N5 İLERİ ─────────────────────────
  {
    id: 'n10', section: 'Bölüm 3 · N5 İleri', title: 'Sıfatlar', sub: 'Büyük, güzel · い / な sıfatları',
    words: [
      '大きい|おおきい|büyük', '小さい|ちいさい|küçük', '新しい|あたらしい|yeni', '古い|ふるい|eski', '高い|たかい|pahalı, yüksek',
      '安い|やすい|ucuz', 'おいしい||lezzetli', '暑い|あつい|sıcak (hava)', '寒い|さむい|soğuk (hava)', '楽しい|たのしい|eğlenceli',
      '好き|すき|sevilen (sevmek)', 'きれい||güzel, temiz', '元気|げんき|sağlıklı, enerjik', '静か|しずか|sessiz', 'とても||çok',
      '花|はな|çiçek', 'が||özne eki'
    ],
    sents: [
      ['この 車[くるま] は 大きい[おおきい] です', 'Bu araba büyük'],
      ['日本[にほん] の ラーメン は おいしい です', 'Japon rameni lezzetli'],
      ['今日[きょう] は とても 暑い[あつい] です', 'Bugün çok sıcak'],
      ['その 本[ほん] は 高くない[たかくない] です', 'Şu kitap pahalı değil'],
      ['音楽[おんがく] が 好き[すき] です', 'Müziği severim'],
      ['図書館[としょかん] は 静か[しずか] です', 'Kütüphane sessiz'],
      ['お元気[おげんき] です か', 'Nasılsınız?'],
      ['新しい[あたらしい] 時計[とけい] を 買いました[かいました]', 'Yeni bir saat aldım'],
      ['きれい な 花[はな] です', 'Güzel bir çiçek']
    ],
    tip: `<p>İki tip sıfat var:</p>
<ul><li><b>い-sıfatları</b>: 大きい, 高い, おいしい → 大きい車 (büyük araba)</li>
<li><b>な-sıfatları</b>: きれい, 静か, 元気 → きれい<b>な</b>花 (güzel çiçek)</li></ul>
<p><b>Olumsuz</b>: い → <b>くない</b> (高い → 高くない). ⚠️ いい → <b>よくない</b>. な-sıfatı → じゃない (静かじゃない).</p>
<p><b>好き</b> "sevilen" demektir; sevilen şey <b>が</b> ile işaretlenir: 音楽<b>が</b>好きです = Müziği severim.</p>`
  },
  {
    id: 'n11', title: 'Var / Yok', sub: 'あります · います · yer bildirme',
    words: [
      'あります||var (cansız)', 'います||var (canlı)', 'ありません||yok (cansız)', '猫|ねこ|kedi', '犬|いぬ|köpek',
      '机|つくえ|masa', '部屋|へや|oda', '上|うえ|üst', '下|した|alt', '中|なか|iç', '前|まえ|ön', '後ろ|うしろ|arka',
      'となり||yan', 'お金|おかね|para', '何|なに|ne'
    ],
    sents: [
      ['机[つくえ] の 上[うえ] に 本[ほん] が あります', 'Masanın üstünde kitap var'],
      ['部屋[へや] に 猫[ねこ] が います', 'Odada kedi var'],
      ['かばん の 中[なか] に 何[なに] が あります か', 'Çantanın içinde ne var?'],
      ['駅[えき] の 前[まえ] に 銀行[ぎんこう] が あります', 'İstasyonun önünde banka var'],
      ['犬[いぬ] は 机[つくえ] の 下[した] に います', 'Köpek masanın altında'],
      ['学校[がっこう] の となり に 病院[びょういん] が あります', 'Okulun yanında hastane var'],
      ['お金[おかね] が ありません', 'Param yok']
    ],
    tip: `<ul><li><b>あります</b>: cansız şeyler için "var" (kitap, para, ev)</li>
<li><b>います</b>: canlılar için "var" (insan, hayvan)</li></ul>
<p>Yer <b>に</b> ile söylenir: 部屋<b>に</b>猫がいます = Odada kedi var.</p>
<p>Konum: 机<b>の上</b> = masanın üstü, かばん<b>の中</b> = çantanın içi, 駅<b>の前</b> = istasyonun önü.</p>
<p>Yok: <b>ありません</b> / <b>いません</b>.</p>`
  },
  {
    id: 'n12', title: 'Ulaşım', sub: 'Trenle, otobüsle · で · 乗ります',
    words: [
      '電車|でんしゃ|tren', 'バス||otobüs', '自転車|じてんしゃ|bisiklet', '飛行機|ひこうき|uçak', 'タクシー||taksi',
      '歩いて|あるいて|yürüyerek', '空港|くうこう|havalimanı', '東京|とうきょう|Tokyo', '遠い|とおい|uzak', '近い|ちかい|yakın',
      '乗ります|のります|binerim', '来ました|きました|geldim', 'どうやって||nasıl (hangi yolla)'
    ],
    sents: [
      ['私[わたし] は バス で 学校[がっこう] へ 行きます[いきます]', 'Ben okula otobüsle giderim', ['私はバスで学校に行きます']],
      ['電車[でんしゃ] で 東京[とうきょう] に 行きます[いきます]', 'Tokyo\'ya trenle giderim', ['電車で東京へ行きます']],
      ['歩いて[あるいて] 駅[えき] へ 行きます[いきます]', 'İstasyona yürüyerek giderim', ['歩いて駅に行きます']],
      ['空港[くうこう] は 遠い[とおい] です', 'Havalimanı uzak'],
      ['自転車[じてんしゃ] で 来ました[きました]', 'Bisikletle geldim'],
      ['飛行機[ひこうき] で トルコ へ 帰ります[かえります]', 'Türkiye\'ye uçakla dönerim', ['飛行機でトルコに帰ります']],
      ['タクシー に 乗ります[のります]', 'Taksiye binerim'],
      ['駅[えき] は 近い[ちかい] です か', 'İstasyon yakın mı?']
    ],
    tip: `<p><b>で</b> araç anlamına da gelir (Türkçe -le/-la): バス<b>で</b> = otobüs<b>le</b>.</p>
<p>Yürüyerek: <b>歩いて</b> (で gerekmez).</p>
<p>Bir araca binmek: <b>〜に乗ります</b> → タクシー<b>に</b>乗ります = Taksi<b>ye</b> binerim.</p>`
  },
  {
    id: 'n13', title: 'İstekler', sub: '〜たい · 〜てください · 〜ましょう',
    words: [
      '行きたい|いきたい|gitmek istemek', '食べたい|たべたい|yemek istemek', '見たい|みたい|görmek istemek', 'ください||lütfen (verin)',
      '待って|まって|bekle (te-formu)', '書いて|かいて|yaz (te-formu)', '話して|はなして|konuş (te-formu)', '言って|いって|söyle (te-formu)',
      '行きましょう|いきましょう|hadi gidelim', '食べましょう|たべましょう|hadi yiyelim', 'ちょっと||biraz', 'もう一度|もういちど|bir kez daha',
      'ゆっくり||yavaşça', '一緒に|いっしょに|birlikte'
    ],
    sents: [
      ['日本[にほん] に 行きたい[いきたい] です', 'Japonya\'ya gitmek istiyorum', ['日本へ行きたいです']],
      ['すし を 食べたい[たべたい] です', 'Suşi yemek istiyorum'],
      ['水[みず] を ください', 'Su verir misiniz?'],
      ['ちょっと 待って[まって] ください', 'Biraz bekleyin lütfen'],
      ['もう一度[もういちど] 言って[いって] ください', 'Lütfen bir kez daha söyleyin'],
      ['ゆっくり 話して[はなして] ください', 'Lütfen yavaş konuşun'],
      ['一緒に[いっしょに] 行きましょう[いきましょう]', 'Hadi birlikte gidelim'],
      ['ここ に 名前[なまえ] を 書いて[かいて] ください', 'Lütfen buraya adınızı yazın']
    ],
    tip: `<ul><li><b>〜たいです</b> = …mek istiyorum: 行き<s>ます</s> → 行き<b>たい</b>です</li>
<li><b>〜てください</b> = lütfen …in: 待って<b>ください</b> = lütfen bekleyin</li>
<li><b>〜ましょう</b> = hadi …elim: 行き<b>ましょう</b> = hadi gidelim</li>
<li><b>〜をください</b> = … verir misiniz?</li></ul>
<p>Te-formunun kurallarını ileride göreceğiz; şimdilik kalıpları ezberle.</p>
<p>💡 Japonya'da hayat kurtaran cümle: <b>ゆっくり話してください</b> 😄</p>`
  },
  {
    id: 'n14', title: 'Hava ve mevsimler', sub: 'Yağmur, kar · ね · 〜かった',
    words: [
      '天気|てんき|hava (durumu)', '雨|あめ|yağmur', '雪|ゆき|kar', '晴れ|はれ|güneşli, açık hava', '曇り|くもり|bulutlu',
      '春|はる|ilkbahar', '夏|なつ|yaz', '秋|あき|sonbahar', '冬|ふゆ|kış', '風|かぜ|rüzgar', '降ります|ふります|yağar (yağmur/kar)',
      'いい||iyi', '暖かい|あたたかい|ılık', '涼しい|すずしい|serin', 'ね||değil mi? (onay eki)'
    ],
    sents: [
      ['今日[きょう] は いい 天気[てんき] です ね', 'Bugün hava güzel, değil mi?'],
      ['明日[あした] は 雨[あめ] です', 'Yarın yağmurlu'],
      ['冬[ふゆ] は 雪[ゆき] が 降ります[ふります]', 'Kışın kar yağar'],
      ['夏[なつ] は 暑い[あつい] です', 'Yaz sıcaktır'],
      ['春[はる] は 暖かい[あたたかい] です', 'İlkbahar ılıktır'],
      ['秋[あき] が 好き[すき] です', 'Sonbaharı severim'],
      ['昨日[きのう] は 寒かった[さむかった] です', 'Dün soğuktu'],
      ['東京[とうきょう] の 冬[ふゆ] は 寒い[さむい] です か', 'Tokyo\'nun kışı soğuk mu?']
    ],
    tip: `<p>Cümle sonundaki <b>ね</b> onay ister: いい天気です<b>ね</b> = Hava güzel, <b>değil mi?</b></p>
<p><b>い-sıfatının geçmişi</b>: い → <b>かった</b>: 寒い → 寒<b>かった</b>です = soğuk<b>tu</b>.</p>
<p>雨/雪<b>が</b>降ります = yağmur/kar yağar.</p>`
  },
  {
    id: 'n15', title: 'Vücut ve sağlık', sub: 'Başım ağrıyor · が痛い',
    words: [
      '頭|あたま|baş, kafa', '目|め|göz', '耳|みみ|kulak', '口|くち|ağız', '手|て|el', '足|あし|ayak, bacak', 'お腹|おなか|karın',
      '痛い|いたい|ağrıyan, acıyan', '病気|びょうき|hastalık, hasta', '薬|くすり|ilaç', '風邪|かぜ|soğuk algınlığı', '熱|ねつ|ateş',
      '大丈夫|だいじょうぶ|iyi, sorun yok', '休みます|やすみます|dinlenirim', 'ひきました||(hastalık) kaptım'
    ],
    sents: [
      ['頭[あたま] が 痛い[いたい] です', 'Başım ağrıyor'],
      ['お腹[おなか] が 痛い[いたい] です', 'Karnım ağrıyor'],
      ['風邪[かぜ] を ひきました', 'Üşüttüm'],
      ['熱[ねつ] が あります', 'Ateşim var'],
      ['大丈夫[だいじょうぶ] です か', 'İyi misin?'],
      ['薬[くすり] を 飲みました[のみました]', 'İlaç içtim'],
      ['今日[きょう] は 家[いえ] で 休みます[やすみます]', 'Bugün evde dinleneceğim'],
      ['病院[びょういん] へ 行きました[いきました]', 'Hastaneye gittim', ['病院に行きました']]
    ],
    tip: `<p>Bir yerin ağrıdığını söylemek: <b>〔vücut〕が痛いです</b> → 頭<b>が</b>痛いです = Başım ağrıyor.</p>
<p>İlaç Japoncada da "içilir": 薬を<b>飲みます</b>.</p>
<p>風邪をひきました = Üşüttüm. <b>大丈夫ですか</b> = İyi misin? / Sorun yok mu?</p>`
  },

  // ───────────────────────── BÖLÜM 4 · N4'E GEÇİŞ ─────────────────────────
  {
    id: 'n16', section: 'Bölüm 4 · N4\'e Geçiş', title: 'N4 köprüsü', sub: '〜ています · から · より',
    words: [
      '勉強しています|べんきょうしています|ders çalışıyorum', '住んでいます|すんでいます|yaşıyorum (bir yerde)', '働いています|はたらいています|çalışıyorum (işte)',
      '食べていません|たべていません|yemedim (henüz)', '撮っても|とっても|çeksem de (izin)', 'いい||iyi, olur', 'から||çünkü, …dığı için',
      'でも||ama', 'より||-den (karşılaştırma)', 'ほう||taraf (… daha)', 'まだ||henüz, hâlâ', 'もう||artık, çoktan',
      '速い|はやい|hızlı', '難しい|むずかしい|zor', '写真|しゃしん|fotoğraf'
    ],
    sents: [
      ['今[いま] 日本語[にほんご] を 勉強しています[べんきょうしています]', 'Şimdi Japonca çalışıyorum'],
      ['私[わたし] は 東京[とうきょう] に 住んでいます[すんでいます]', 'Ben Tokyo\'da yaşıyorum'],
      ['写真[しゃしん] を 撮っても[とっても] いい です か', 'Fotoğraf çekebilir miyim?'],
      ['雨[あめ] です から、 家[いえ] に います', 'Yağmur yağdığı için evdeyim'],
      ['バス より 電車[でんしゃ] の ほう が 速い[はやい] です', 'Tren otobüsten daha hızlı'],
      ['まだ 食べていません[たべていません]', 'Henüz yemedim'],
      ['日本語[にほんご] は 難しい[むずかしい] です。 でも 楽しい[たのしい] です', 'Japonca zor. Ama eğlenceli'],
      ['兄[あに] は 銀行[ぎんこう] で 働いています[はたらいています]', 'Ağabeyim bankada çalışıyor']
    ],
    tip: `<ul><li><b>〜ています</b>: süren eylem (勉強しています = çalışıyorum) veya süren durum (東京に住んでいます = Tokyo'da yaşıyorum)</li>
<li><b>〜てもいいですか</b> = …ebilir miyim? (izin isteme)</li>
<li><b>から</b> = …dığı için. Sebep cümlesinin <b>sonuna</b> gelir: 雨ですから = yağmur yağdığı için</li>
<li><b>A より B のほうが 〜</b> = B, A'dan daha 〜</li>
<li><b>まだ 〜ていません</b> = henüz …medim</li></ul>
<p>🎉 Buraya geldiysen N5'in temelini bitirdin! Artık N4 kitaplarına (Minna no Nihongo 2, Genki 2) geçebilirsin.</p>`
  }
];
