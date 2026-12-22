/* =========================================================
   MEB Yurt Dışı Öğretmenlik Sınavı — Orta & Zor Soru Havuzu
   (18 Özgün Soru + 5 Seviyeli 15x7 Labirent Haritaları)
   Her yeni oyunda soru sırası ve şıklar otomatik karıştırılır.
   ========================================================= */

window.QUESTION_BANK = [
  // ==================== ORTA DÜZEY (9 SORU) ====================
  {
    id: "m1",
    difficulty: "Orta",
    category: "Başvuru Şartları",
    question: "Daha önce yurt dışında görevlendirilen bir öğretmenin, MEB Yurt Dışında Görevlendirilecek Öğretmenleri Seçme Sınavına yeniden başvurabilmesi için Türkiye'deki görevine döndükten sonra son başvuru tarihine kadar yurt içinde en az kaç yıl çalışmış olması gerekir?",
    options: [
      "1 yıl",
      "2 yıl",
      "3 yıl",
      "5 yıl"
    ],
    correctIndex: 1,
    correctFeedback: "Harika! Daha önce yurt dışında görev yapan öğretmenlerin yeniden başvurabilmesi için dönüş sonrası yurt içinde en az 2 yıl fiilen çalışmış olması gerekir.",
    wrongFeedback: "İpucu: Yurt dışı görevinden dönen öğretmenler, Türkiye'deki görevlerine başladıktan sonra son başvuru tarihine kadar en az 2 yıl yurt içinde çalışmadan yeniden başvuramazlar."
  },
  {
    id: "m2",
    difficulty: "Orta",
    category: "Mevzuat ve Disiplin",
    question: "Yurt dışında görevlendirilecek öğretmenleri seçme sınavı başvuru kılavuzuna göre, adayın son 10 yıl içinde hangi disiplin cezaları dışında daha ağır bir disiplin cezası almamış olması şarttır?",
    options: [
      "Uyarma ve kınama",
      "Yalnızca uyarma",
      "Kınama ve aylıktan kesme",
      "Aylıktan kesme ve kademe ilerlemesinin durdurulması"
    ],
    correctIndex: 0,
    correctFeedback: "Tebrikler! Adayların son 10 yıl içinde uyarma ve kınama cezaları dışında daha ağır bir disiplin cezası almamış olmaları aranır.",
    wrongFeedback: "İpucu: Başvuru şartlarına göre adayların son 10 yıl içinde yalnızca 'uyarma ve kınama' cezaları dışındaki daha ağır disiplin cezalarını almamış olmaları gerekir."
  },
  {
    id: "m3",
    difficulty: "Orta",
    category: "Görevlendirme Esasları",
    question: "2003/5753 sayılı Bakanlar Kurulu Kararı kapsamındaki uygulamalara göre, bir öğretmen meslek hayatı boyunca yurt dışında en fazla kaç kez ve her bir görevlendirmede uzatmalarla en fazla kaç yıl görevlendirilebilir?",
    options: [
      "En fazla 1 kez – en fazla 5 yıl",
      "En fazla 2 kez – her biri en fazla 3 yıl",
      "En fazla 2 kez – her biri en fazla 5 yıl",
      "En fazla 3 kez – her biri en fazla 4 yıl"
    ],
    correctIndex: 2,
    correctFeedback: "Çok güzel! Bir öğretmen bu kapsamda en fazla 2 kez görevlendirilebilir ve her görevlendirme 1+1 uzatmalarla en fazla 5 yıl sürebilir.",
    wrongFeedback: "İpucu: Yurt dışı öğretmenlik görevlendirmesi birer yıllık uzatmalarla en fazla 5 yıl sürer ve bir öğretmen meslek yaşamında bu kapsamda en fazla 2 kez görevlendirilebilir."
  },
  {
    id: "m4",
    difficulty: "Orta",
    category: "Türk Dili ve Yazım Kuralları",
    question: "Aşağıdaki cümlelerin hangisinde 'de / da' bağlacının veya bulunma durum ekinin yazımıyla ilgili bir yazım yanlışı yapılmıştır?",
    options: [
      "Sınav kılavuzundaki tarihleri de dikkatle incelemek gerekir.",
      "Yurt dışı görevin de kültürel diplomasi bilinci büyük önem taşır.",
      "Öğretmenimiz, veli toplantısında iki dillilik üzerine konuştu.",
      "Bu metin hem dil bilgisi hem de anlatım bakımından kusursuzdur."
    ],
    correctIndex: 1,
    correctFeedback: "Bravo! 'Yurt dışı görevinde' ifadesindeki '-de' bulunma durum ekidir ve sözcüğe bitişik yazılmalıdır. Dikkatli okumanız harika!",
    wrongFeedback: "İpucu: Cümleden çıkarıldığında anlamın bozulduğu '-de/-da' bulunma durum ekidir ve bitişik yazılır. 'Yurt dışı görevinde' ifadesi bitişik yazılmalıdır."
  },
  {
    id: "m5",
    difficulty: "Orta",
    category: "Türk Kültür ve Edebiyatı",
    question: "XI. yüzyılda Yusuf Has Hacib tarafından Karahanlı hükümdarı Tabgaç Buğra Han'a sunulan; adalet, devlet, akıl ve kanaat kavramlarını dört sembolik kişi üzerinden işleyen siyasetname türündeki eser hangisidir?",
    options: [
      "Kutadgu Bilig",
      "Divânu Lugâti't-Türk",
      "Atabetü'l-Hakayık",
      "Divân-ı Hikmet"
    ],
    correctIndex: 0,
    correctFeedback: "Mükemmel! 'Mutluluk Veren Bilgi' anlamına gelen Kutadgu Bilig, Türk edebiyatının ilk siyasetnamesi ve mesnevisidir.",
    wrongFeedback: "İpucu: Yusuf Has Hacib'in 1069-1070 yıllarında yazdığı ve Kün Togdı, Ay Toldı, Ögdülmiş ile Odgurmış karakterlerini içeren eser 'Kutadgu Bilig'dir."
  },
  {
    id: "m6",
    difficulty: "Orta",
    category: "Eğitim Bilimleri",
    question: "Yurt dışında büyüyen ve baskın dili yaşadığı ülkenin dili olan iki dilli bir öğrencinin, Türkçe konuşurken yabancı dilin ses veya cümle yapısını Türkçeye taşıması dil öğretiminde hangi kavramla açıklanır?",
    options: [
      "Yapı iskelesi (Scaffolding)",
      "Olumsuz aktarım (Dil girişimi)",
      "Üstbilişsel strateji",
      "Biçimlendirici değerlendirme"
    ],
    correctIndex: 1,
    correctFeedback: "Harika bir pedagojik analiz! İki dilli öğrencilerde baskın dilin kurallarının hedef dile hatalı yansıması 'olumsuz aktarım (dil girişimi)' olarak adlandırılır.",
    wrongFeedback: "İpucu: Bir dildeki yapı veya ses alışkanlıklarının diğer dilde hata oluşturacak biçimde kullanılması dil eğitiminde 'olumsuz aktarım (dil girişimi)' kavramıyla açıklanır."
  },
  {
    id: "m7",
    difficulty: "Orta",
    category: "Uluslararası Kuruluşlar",
    question: "3 Ekim 2009'da imzalanan Nahçıvan Anlaşması ile 'Türk Konseyi' adıyla kurulan uluslararası teşkilat, 2021 İstanbul Zirvesi'nde hangi resmî adı almıştır?",
    options: [
      "Uluslararası Türk Kültürü Teşkilatı (TÜRKSOY)",
      "Türk Akademisi",
      "Türk Devletleri Teşkilatı (TDT)",
      "Türk Kültür ve Miras Vakfı"
    ],
    correctIndex: 2,
    correctFeedback: "Tebrikler! 12 Kasım 2021 İstanbul Zirvesi ile Türk Konseyi'nin adı resmen 'Türk Devletleri Teşkilatı (TDT)' olarak değiştirilmiştir.",
    wrongFeedback: "İpucu: 2009 Nahçıvan Anlaşması ile kurulan Türk Dili Konuşan Ülkeler İşbirliği Konseyi, 2021 İstanbul Zirvesi'nde 'Türk Devletleri Teşkilatı (TDT)' adını almıştır."
  },
  {
    id: "m8",
    difficulty: "Orta",
    category: "Coğrafya ve Jeopolitik",
    question: "Karadeniz'i Marmara Denizi'ne bağlayarak uluslararası deniz ticaretinde kritik geçiş sağlayan su yolu ile Türk Boğazlarının güncel geçiş rejimini düzenleyen 1936 tarihli sözleşme hangi seçenekte doğru verilmiştir?",
    options: [
      "Çanakkale Boğazı – Lozan Antlaşması",
      "İstanbul Boğazı – Montrö Boğazlar Sözleşmesi",
      "İstanbul Boğazı – Mudanya Ateşkes Antlaşması",
      "Çanakkale Boğazı – Ankara Antlaşması"
    ],
    correctIndex: 1,
    correctFeedback: "Tam isabet! Karadeniz ile Marmara'yı birleştiren İstanbul Boğazı ve tüm Boğazların egemenlik rejimi 1936 Montrö Boğazlar Sözleşmesi ile güvence altına alınmıştır.",
    wrongFeedback: "İpucu: Karadeniz'i Marmara'ya bağlayan su yolu İstanbul Boğazı'dır; Boğazlarda tam Türk egemenliğini sağlayan 1936 tarihli belge ise 'Montrö Boğazlar Sözleşmesi'dir."
  },
  {
    id: "m9",
    difficulty: "Orta",
    category: "Atatürk İlkeleri ve İnkılap Tarihi",
    question: "1 Kasım 1928'de Yeni Türk Harflerinin kabulünün ardından, okul çağı dışındaki vatandaşlara okuma yazma öğretmek ve okuryazarlık seferberliğini yürütmek amacıyla ülke genelinde açılan yaygın eğitim kurumları hangisidir?",
    options: [
      "Köy Enstitüleri",
      "Halkevleri",
      "Millet Mektepleri",
      "Darülfünun"
    ],
    correctIndex: 2,
    correctFeedback: "Çok güzel! Millet Mektepleri, Harf İnkılabı sonrasında Atatürk'ün Başöğretmenliğiyle büyük bir okuma yazma seferberliği yürütmüştür.",
    wrongFeedback: "İpucu: 1928 Harf İnkılabı'nın hemen ardından halka yeni harfleri öğretmek amacıyla açılan ve Atatürk'ün 'Başöğretmen' unvanını aldığı kurumlar 'Millet Mektepleri'dir."
  },

  // ==================== ZOR DÜZEY (9 SORU) ====================
  {
    id: "h1",
    difficulty: "Zor",
    category: "2003/5753 Sayılı Karar",
    question: "2003/5753 sayılı Bakanlar Kurulu Kararı'na göre, yurt dışında görevlendirilecek öğretmen, okutman ve din görevlilerinin seçim esaslarını belirleyen Bakanlıklararası Ortak Kültür Komisyonunun koordinatörlüğünü hangi bakanlık yürütür?",
    options: [
      "Millî Eğitim Bakanlığı",
      "Dışişleri Bakanlığı",
      "Kültür ve Turizm Bakanlığı",
      "Hazine ve Maliye Bakanlığı"
    ],
    correctIndex: 1,
    correctFeedback: "Üst düzey bir mevzuat bilgisi! 2003/5753 sayılı Karar gereğince Bakanlıklararası Ortak Kültür Komisyonunun koordinatörlüğü Dışişleri Bakanlığı tarafından yürütülür.",
    wrongFeedback: "İpucu: Komisyonda MEB, Hazine ve Maliye, Kültür ve Turizm, Dışişleri ve YTB temsilcileri yer alır; ancak komisyonun koordinatörlüğü 'Dışişleri Bakanlığı'ndadır."
  },
  {
    id: "h2",
    difficulty: "Zor",
    category: "657 Sayılı DMK",
    question: "657 sayılı Devlet Memurları Kanunu'nun 125. maddesine göre, aşağıdakilerden hangisi devlet memurlarına verilebilecek disiplin cezaları arasında yer almaz?",
    options: [
      "Aylıktan kesme",
      "Kademe ilerlemesinin durdurulması",
      "Görev yerini değiştirme",
      "Devlet memurluğundan çıkarma"
    ],
    correctIndex: 2,
    correctFeedback: "Mükemmel! 657 sayılı Kanun'daki 5 disiplin cezası; uyarma, kınama, aylıktan kesme, kademe ilerlemesinin durdurulması ve memurluktan çıkarmadır. Görev yeri değişikliği bir disiplin cezası değildir.",
    wrongFeedback: "İpucu: 657 sayılı DMK'ya göre disiplin cezaları yalnızca uyarma, kınama, aylıktan kesme, kademe ilerlemesinin durdurulması ve devlet memurluğundan çıkarma cezalarından oluşur."
  },
  {
    id: "h3",
    difficulty: "Zor",
    category: "1739 Sayılı Kanun",
    question: "1739 sayılı Millî Eğitim Temel Kanunu'na göre, Türk Millî Eğitiminin temel ilkelerinden biri olan 'Yöneltme' ilkesi aşağıdakilerden hangisini vurgular?",
    options: [
      "Fertlerin eğitimleri süresince ilgi, istidat ve kabiliyetleri ölçüsünde çeşitli programlara ve okullara yöneltilerek yetiştirilmesini",
      "Tüm öğrencilerin ortaöğretim düzeyinde aynı meslek programına yerleştirilmesini",
      "Rehberlik hizmetlerinin yalnızca yükseköğretime geçiş aşamasında sunulmasını",
      "Öğretmenlerin zorunlu çalışma sürelerinin bakanlıkça belirlenmesini"
    ],
    correctIndex: 0,
    correctFeedback: "Harikasınız! 1739 sayılı Kanun'un 6. maddesindeki Yöneltme ilkesi, bireylerin ilgi, yetenek ve kabiliyetleri doğrultusunda program ve okullara yönlendirilmesini esas alır.",
    wrongFeedback: "İpucu: 1739 sayılı Kanun'da 'Yöneltme' ilkesi, öğrencilerin eğitimleri süresince ilgi, istidat ve kabiliyetleri doğrultusunda uygun okul ve programlara yöneltilmesini ifade eder."
  },
  {
    id: "h4",
    difficulty: "Zor",
    category: "Türk Dünyası ve Diplomasi",
    question: "Türk Devletleri Teşkilatı'nda (TDT) tam üye olan Türkiye, Azerbaycan, Kazakistan, Kırgızistan ve Özbekistan'ın yanı sıra 'gözlemci üye' statüsünde yer alan ülkeler hangi seçenekte doğru verilmiştir?",
    options: [
      "Gürcistan, Moğolistan ve Tacikistan",
      "Macaristan, Türkmenistan ve Kuzey Kıbrıs Türk Cumhuriyeti",
      "Bulgaristan, Bosna-Hersek ve Arnavutluk",
      "Türkmenistan, Tacikistan ve Moğolistan"
    ],
    correctIndex: 1,
    correctFeedback: "Süper! TDT'nin gözlemci üye ülkeleri Macaristan, Türkmenistan ve Kuzey Kıbrıs Türk Cumhuriyeti'dir.",
    wrongFeedback: "İpucu: TDT'nin beş tam üyesi yanında gözlemci devlet statüsündeki ülkeleri 'Macaristan, Türkmenistan ve Kuzey Kıbrıs Türk Cumhuriyeti'dir."
  },
  {
    id: "h5",
    difficulty: "Zor",
    category: "Türk Dili ve Anlatım Bozukluğu",
    question: "Aşağıdaki cümlelerin hangisinde isim tamlaması ile sıfat tamlamasının aynı tamlanana bağlanmasından kaynaklanan bir anlatım bozukluğu vardır?",
    options: [
      "Avrupa'daki okullarda Türkçe ve Türk Kültürü dersleri veriliyor.",
      "Yurt dışındaki eğitim ve kültürel faaliyetlerimiz büyük ilgi görüyor.",
      "Öğrenciler, Cumhuriyet Bayramı töreninde coşkuyla şiirler okudu.",
      "Komisyon, başvuru belgelerini inceleyerek sonuçları ilan etti."
    ],
    correctIndex: 1,
    correctFeedback: "Çok keskin bir dil bilgisi tespiti! 'eğitim faaliyetlerimiz' (isim tamlaması) ile 'kültürel faaliyetlerimiz' (sıfat tamlaması) ortak tamlanana bağlandığında anlatım bozukluğu doğar; 'eğitsel ve kültürel faaliyetlerimiz' denmelidir.",
    wrongFeedback: "İpucu: 'eğitim ve kültürel faaliyetlerimiz' ifadesinde 'eğitim' isim tamlaması, 'kültürel' ise sıfat tamlaması kurar. Aynı tamlanana bağlanmaları tamlama yanlışlığı oluşturur."
  },
  {
    id: "h6",
    difficulty: "Zor",
    category: "Türk Edebiyatı Tarihi",
    question: "XV. yüzyılda Çağatay sahasında kaleme aldığı 'Muhâkemetü'l-Lugateyn' adlı eserinde Türkçenin Farsçadan üstün ve zengin bir edebiyat dili olduğunu örnekleriyle kanıtlayan ünlü şair ve devlet adamı kimdir?",
    options: [
      "Kaşgarlı Mahmud",
      "Bâbür Şah",
      "Ali Şîr Nevâî",
      "Yunus Emre"
    ],
    correctIndex: 2,
    correctFeedback: "Muhteşem! Ali Şîr Nevâî, 'İki Dilin Karşılaştırılması' anlamına gelen Muhâkemetü'l-Lugateyn ile Türkçenin edebî gücünü savunmuştur.",
    wrongFeedback: "İpucu: XV. yüzyılda Çağatay Türkçesinin en büyük ustası kabul edilen ve 'Muhâkemetü'l-Lugateyn'i yazan isim 'Ali Şîr Nevâî'dir."
  },
  {
    id: "h7",
    difficulty: "Zor",
    category: "Ölçme ve Değerlendirme",
    question: "Yurt dışındaki çok kültürlü bir sınıfta öğretmenin, öğrencilerin yalnızca dönem sonu sınav puanına bakmak yerine süreç boyunca ürettikleri yazıları, projeleri ve öz değerlendirmelerini sistematik biçimde toplayarak gelişimlerini izlemesi hangi yaklaşımdır?",
    options: [
      "Düzey belirleyici (Summatif) değerlendirme",
      "Portfolyo (Ürün Seçki Dosyası) değerlendirmesi",
      "Norm dayanaklı sıralama",
      "Tanılayıcı dallanmış ağaç"
    ],
    correctIndex: 1,
    correctFeedback: "Harika! Portfolyo değerlendirmesi, öğrencinin zaman içindeki dil gelişimini, çabasını ve ürünlerini bütüncül biçimde görmeyi sağlayan çağdaş bir süreç değerlendirmesidir.",
    wrongFeedback: "İpucu: Öğrencinin süreç içindeki seçkin ürünlerinin, projelerinin ve öz değerlendirmelerinin bir araya getirilerek izlenmesi 'Portfolyo (Ürün Seçki Dosyası) değerlendirmesi'dir."
  },
  {
    id: "h8",
    difficulty: "Zor",
    category: "Tarih ve Uluslararası Hukuk",
    question: "24 Temmuz 1923'te imzalanarak yeni Türk devletinin tam bağımsızlığını uluslararası alanda tescil eden ve Osmanlı döneminden kalan kapitülasyonları kesin olarak kaldıran antlaşma hangisidir?",
    options: [
      "Lozan Barış Antlaşması",
      "Mondros Ateşkes Antlaşması",
      "Gümrü Antlaşması",
      "Kars Antlaşması"
    ],
    correctIndex: 0,
    correctFeedback: "Tebrikler! Lozan Barış Antlaşması, Türkiye Cumhuriyeti'nin tapu senedi niteliğinde olup kapitülasyonları tamamen ortadan kaldırmıştır.",
    wrongFeedback: "İpucu: 24 Temmuz 1923'te imzalanan ve kapitülasyonların kesin olarak kaldırılarak yeni Türk devletinin tam bağımsızlığının tanındığı belge 'Lozan Barış Antlaşması'dır."
  },
  {
    id: "h9",
    difficulty: "Zor",
    category: "Yabancılara Türkçe Öğretimi",
    question: "Avrupa Dilleri Öğretimi Ortak Çerçeve Metni'ne (D-AOBM / CEFR) göre, Türkçe öğrenen bir öğrencinin günlük ve tanıdık konularda anlaşılır biçimde iletişim kurabildiği 'Bağımsız Kullanıcı' düzeyi hangi kod ile başlar?",
    options: [
      "A1",
      "A2",
      "B1",
      "C1"
    ],
    correctIndex: 2,
    correctFeedback: "Süper! CEFR sınıflandırmasında A1–A2 'Temel Kullanıcı', B1–B2 'Bağımsız Kullanıcı', C1–C2 ise 'Yetkin Kullanıcı' düzeylerini temsil eder.",
    wrongFeedback: "İpucu: CEFR düzeylerinde A1–A2 temel kullanıcıyı, 'B1–B2' bağımsız kullanıcıyı, C1–C2 ise yetkin kullanıcıyı gösterir. Bağımsız kullanıcı düzeyi B1 ile başlar."
  }
];

/* =========================================================
   5 SEVİYELİ LABİRENT HARİTALARI (15 x 7 IZGARA)
   Her seviyede 3 adet (?) görev düğümü bulunur (Toplam 15 görev)
   ========================================================= */
window.LEVEL_MAPS = [
  {
    id: 1,
    title: "Seviye 1: Başlangıç Parkuru (Orta)",
    difficultyPool: ["Orta", "Orta", "Orta"],
    cols: 15,
    rows: 7,
    start: { x: 1, y: 4 },
    flag: { x: 13, y: 4 },
    // Referans görseldeki kıvrımlı yolun birebir haritası
    path: [
      [1, 4], [2, 4], [3, 4],
      [3, 3], [3, 2], [3, 1],
      [4, 1], [5, 1], [6, 1], [7, 1],
      [7, 2], [7, 3],
      [6, 3], [5, 3],
      [5, 4], [5, 5],
      [6, 5], [7, 5], [8, 5], [9, 5],
      [9, 4], [9, 3], [9, 2],
      [10, 2], [11, 2],
      [11, 3], [11, 4],
      [12, 4], [13, 4]
    ],
    questionCoords: [
      { x: 5, y: 1 },
      { x: 5, y: 5 },
      { x: 9, y: 3 }
    ],
    scenery: {
      trees: [
        { x: 0.55, y: 1.35, scale: 1.15 },
        { x: 13.9, y: 1.0, scale: 1.05 }
      ],
      bushes: [
        { x: 0.7, y: 5.9, scale: 1.1 },
        { x: 2.3, y: 6.1, scale: 0.78 },
        { x: 14.1, y: 5.95, scale: 1.15 },
        { x: 12.6, y: 6.15, scale: 0.75 },
        { x: 12.4, y: 0.65, scale: 0.72 },
        { x: 1.6, y: 0.6, scale: 0.68 }
      ],
      stones: [
        { x: 3.4, y: 5.85, scale: 0.85 },
        { x: 11.4, y: 5.85, scale: 0.95 },
        { x: 12.1, y: 5.65, scale: 0.65 }
      ]
    }
  },
  {
    id: 2,
    title: "Seviye 2: Kavşak Geçidi (Orta)",
    difficultyPool: ["Orta", "Orta", "Orta"],
    cols: 15,
    rows: 7,
    start: { x: 1, y: 5 },
    flag: { x: 13, y: 2 },
    path: [
      [1, 5], [2, 5], [3, 5],
      [3, 4], [3, 3], [3, 2], [3, 1],
      [2, 1], [1, 1],
      [4, 1], [5, 1], [6, 1], [7, 1],
      [7, 2], [7, 3],
      [6, 3], [5, 3],
      [5, 4], [5, 5],
      [6, 5], [7, 5], [8, 5], [9, 5],
      [10, 5], [11, 5],
      [9, 4], [9, 3], [9, 2], [9, 1],
      [10, 1], [11, 1],
      [11, 2], [11, 3],
      [12, 3], [13, 3], [13, 2]
    ],
    questionCoords: [
      { x: 5, y: 1 },
      { x: 7, y: 5 },
      { x: 11, y: 1 }
    ],
    scenery: {
      trees: [
        { x: 0.7, y: 2.8, scale: 1.05 },
        { x: 14.1, y: 5.0, scale: 1.1 }
      ],
      bushes: [
        { x: 0.7, y: 6.1, scale: 0.9 },
        { x: 13.8, y: 0.65, scale: 0.9 },
        { x: 4.1, y: 6.15, scale: 0.75 },
        { x: 12.6, y: 6.1, scale: 0.88 }
      ],
      stones: [
        { x: 1.7, y: 3.6, scale: 0.8 },
        { x: 8.2, y: 2.1, scale: 0.75 },
        { x: 12.3, y: 4.7, scale: 0.9 }
      ]
    }
  },
  {
    id: 3,
    title: "Seviye 3: Kültür Köprüsü (Orta–Zor)",
    difficultyPool: ["Orta", "Zor", "Zor"],
    cols: 15,
    rows: 7,
    start: { x: 1, y: 2 },
    flag: { x: 13, y: 4 },
    path: [
      [1, 2], [2, 2], [3, 2],
      [3, 1], [4, 1], [5, 1], [6, 1], [7, 1],
      [3, 3], [3, 4], [3, 5],
      [4, 5], [5, 5],
      [5, 4], [5, 3], [6, 3], [7, 3], [7, 2],
      [6, 5], [7, 5], [8, 5], [9, 5],
      [9, 4], [9, 3], [8, 3],
      [9, 2], [9, 1], [10, 1], [11, 1],
      [11, 2], [11, 3],
      [12, 1], [13, 1],
      [11, 4], [11, 5], [12, 5], [13, 5], [13, 4]
    ],
    questionCoords: [
      { x: 5, y: 1 },
      { x: 7, y: 5 },
      { x: 11, y: 3 }
    ],
    scenery: {
      trees: [
        { x: 0.75, y: 4.9, scale: 1.1 },
        { x: 14.1, y: 2.35, scale: 1.0 }
      ],
      bushes: [
        { x: 0.7, y: 0.7, scale: 0.9 },
        { x: 1.9, y: 6.15, scale: 0.85 },
        { x: 10.1, y: 6.2, scale: 0.72 },
        { x: 14.2, y: 6.1, scale: 0.95 }
      ],
      stones: [
        { x: 1.8, y: 4.0, scale: 0.85 },
        { x: 8.1, y: 1.1, scale: 0.72 },
        { x: 12.6, y: 2.8, scale: 0.8 }
      ]
    }
  },
  {
    id: 4,
    title: "Seviye 4: Diplomasi Labirenti (Zor)",
    difficultyPool: ["Zor", "Zor", "Zor"],
    cols: 15,
    rows: 7,
    start: { x: 1, y: 1 },
    flag: { x: 13, y: 5 },
    path: [
      [1, 1], [2, 1], [3, 1],
      [3, 2], [3, 3], [3, 4], [3, 5],
      // Sol çıkmaz kol
      [2, 3], [1, 3], [1, 4], [1, 5],
      // Alt ana koridor
      [4, 5], [5, 5], [6, 5], [7, 5],
      // Orta yükseliş
      [7, 4], [7, 3], [7, 2], [7, 1],
      // Orta çıkmaz kol
      [6, 1], [5, 1], [5, 2], [5, 3],
      // Üst sağ koridor
      [8, 1], [9, 1], [10, 1], [11, 1],
      [11, 2], [11, 3],
      // Sağ üst çıkmaz kol
      [12, 3], [13, 3], [13, 2], [13, 1],
      // Kıvrılarak bayrağa iniş
      [10, 3], [9, 3], [9, 4], [9, 5],
      [10, 5], [11, 5], [12, 5], [13, 5]
    ],
    questionCoords: [
      { x: 5, y: 5 },
      { x: 9, y: 1 },
      { x: 9, y: 4 }
    ],
    scenery: {
      trees: [
        { x: 14.15, y: 1.3, scale: 0.95 },
        { x: 0.55, y: 6.0, scale: 0.9 }
      ],
      bushes: [
        { x: 4.1, y: 0.5, scale: 0.72 },
        { x: 12.1, y: 0.55, scale: 0.75 },
        { x: 8.1, y: 6.2, scale: 0.78 },
        { x: 14.2, y: 3.9, scale: 0.85 }
      ],
      stones: [
        { x: 2.1, y: 2.1, scale: 0.75 },
        { x: 8.1, y: 2.2, scale: 0.72 },
        { x: 12.2, y: 4.15, scale: 0.8 }
      ]
    }
  },
  {
    id: 5,
    title: "Seviye 5: Büyük Final Parkuru (Zor)",
    difficultyPool: ["Zor", "Zor", "Zor"],
    cols: 15,
    rows: 7,
    start: { x: 1, y: 3 },
    flag: { x: 13, y: 3 },
    path: [
      // Batı döngüsü
      [1, 3], [1, 2], [1, 1],
      [2, 1], [3, 1], [4, 1], [5, 1],
      [5, 2], [5, 3],
      [1, 4], [1, 5], [2, 5], [3, 5],
      [3, 4], [3, 3], [4, 3],
      // Merkez geçit
      [6, 3], [7, 3],
      // Üst kol
      [7, 2], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1],
      // Üst sağ çıkmaz
      [12, 1], [13, 1],
      // Alt kol ve çıkmaz
      [7, 4], [7, 5], [6, 5], [5, 5],
      [8, 5], [9, 5], [9, 4], [9, 3],
      // Doğu geçişi ve final
      [10, 3], [11, 3],
      [11, 2], [11, 4], [11, 5], [12, 5], [13, 5],
      [12, 3], [13, 3]
    ],
    questionCoords: [
      { x: 3, y: 5 },
      { x: 9, y: 1 },
      { x: 9, y: 5 }
    ],
    scenery: {
      trees: [
        { x: 0.5, y: 0.85, scale: 0.92 },
        { x: 14.15, y: 1.5, scale: 0.96 }
      ],
      bushes: [
        { x: 0.6, y: 6.1, scale: 0.82 },
        { x: 4.1, y: 6.2, scale: 0.72 },
        { x: 10.1, y: 6.2, scale: 0.72 },
        { x: 14.15, y: 5.95, scale: 0.88 }
      ],
      stones: [
        { x: 2.1, y: 2.2, scale: 0.75 },
        { x: 8.1, y: 2.2, scale: 0.75 },
        { x: 12.2, y: 2.15, scale: 0.78 }
      ]
    }
  }
];
