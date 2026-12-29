import type { QuizQuestion } from '../types'

export const etikQuestions: QuizQuestion[] = [
  {
    id: 1,
    points: 1,
    question:
      'Bir öğrenci, sınıf arkadaşlarına ders notlarını paylaşma nedenini “Herkes beni yardımsever ve iyi biri olarak tanısın istiyorum.” diye açıklamaktadır.\n\nKohlberg’in kuramına göre bu gerekçe hangi evreye karşılık gelir?',
    options: [
      'Ceza ve itaat eğilimi',
      'Araçsal amaç ve değişim eğilimi',
      'Yasa ve düzen eğilimi',
      'Evrensel etik ilkeler eğilimi',
      'Kişiler arası uyum ("iyi çocuk") eğilimi',
    ],
    correctIndex: 4,
  },
  {
    id: 2,
    points: 1,
    question: 'Kohlberg’in ahlâki gelişim kuramıyla ilgili aşağıdakilerden hangisi söylenemez?',
    options: [
      'Evreler sıralıdır; bir evre atlanarak üst evreye geçilmez.',
      'Evrelerin sırası kültürden kültüre tersine dönebilir.',
      'Yetişkinlerin büyük bölümü geleneksel düzeyde kalır.',
      'Altıncı evreye ulaşan kişi sayısı azdır.',
      'Ahlâki gelişim, bilişsel gelişime koşut olarak ilerler.',
    ],
    correctIndex: 1,
  },
  {
    id: 3,
    points: 1,
    question:
      'Aristoteles, “Adil işler yaparak adil, ölçülü işler yaparak ölçülü, cesur işler yaparak cesur oluruz.” demektedir.\n\nBu ifade erdemin kazanılmasıyla ilgili hangi görüşü yansıtmaktadır?',
    options: [
      'Erdem doğuştan gelir ve değiştirilemez.',
      'Erdem yalnız kuramsal bilgiyle öğrenilir.',
      'Erdem, yasaların zorlamasıyla ortaya çıkar.',
      'Erdem, tekrar eden eylemlerle alışkanlık hâline gelerek kazanılır.',
      'Erdem, kişinin toplumsal konumuyla belirlenir.',
    ],
    correctIndex: 3,
  },
  {
    id: 4,
    points: 1,
    question: 'Aşağıdakilerden hangisi Kant’ın hipotetik (koşullu) buyruk anlayışına örnek oluşturur?',
    options: [
      'Sözünü tut.',
      'İyi not almak istiyorsan düzenli çalış.',
      'İnsanı asla salt araç olarak kullanma.',
      'Yalan söyleme.',
      'Başkasının hakkını gasp etme.',
    ],
    correctIndex: 1,
  },
  {
    id: 5,
    points: 1,
    question:
      'Kant’a göre zekâ, cesaret ve servet gibi nitelikler kötü amaçlar için de kullanılabildiğinden koşulsuz iyi sayılamaz.\n\nKant’a göre dünyada koşulsuz iyi olan tek şey aşağıdakilerden hangisidir?',
    options: ['Mutluluk', 'Akıl', 'Fayda', 'İyi isteme (iyi niyet)', 'Toplumsal onay'],
    correctIndex: 3,
  },
  {
    id: 6,
    points: 1,
    question: 'Sartre’ın “Varoluş özden önce gelir.” sözüyle anlatmak istediği aşağıdakilerden hangisidir?',
    options: [
      'İnsanın doğası doğumundan önce belirlenmiştir.',
      'İnsanın özü toplumsal kurallar tarafından belirlenir.',
      'Var olmak için önce bir amaç edinmek gerekir.',
      'İnsanın özü, Tanrı tarafından belirlenmiş bir plandır.',
      'İnsan, önceden verilmiş bir öze sahip olmadan var olur ve kendini seçimleriyle oluşturur.',
    ],
    correctIndex: 4,
  },
  {
    id: 7,
    points: 1,
    question:
      'Aynı kriz vakasını Potter Kutusu’yla çözümleyen iki uzman, tanım, değerler ve ilkeler kadranlarına aynı şeyleri yazdıkları hâlde birbirinden farklı iki açıklama metni önermiştir.\n\nBu farkın kaynağı büyük olasılıkla aşağıdakilerden hangisidir?',
    options: [
      'Olguların yanlış tanımlanması',
      'Etik kuramların yanlış uygulanması',
      'Değerler kadranının boş bırakılması',
      'Sadakatlerin farklı sıralanması',
      'Modelin döngüsel yapısının göz ardı edilmesi',
    ],
    correctIndex: 3,
  },
  {
    id: 8,
    points: 1,
    question:
      'Bir reklam metninde "dermatolog onaylı" ifadesi kullanılmakta; ancak onayı veren uzman ve onayın dayandığı çalışma belirtilmemektedir.\n\nTARES testine göre bu ifade öncelikle hangi ilkeyle ilgili sorun oluşturur?',
    options: [
      'Doğruluk (truthfulness)',
      'Özgünlük (authenticity)',
      'Saygı (respect)',
      'Hakkaniyet (equity)',
      'Toplumsal sorumluluk (social responsibility)',
    ],
    correctIndex: 0,
  },
  {
    id: 9,
    points: 1,
    question:
      'Bir yönetici, bir bilgiyi gizleyip gizlememe kararını vermeden önce kendisine şu soruyu sormaktadır: “Bu kararı, ondan etkilenecek herkesin karşısında açıkça savunabilir miyim?”\n\nBu soru Bok’un üç adımından hangisine karşılık gelir?',
    options: [
      'Vicdana danışma',
      'Alternatif arama',
      'Kamusal tartışma testi',
      'Uzmana danışma',
      'Fayda hesaplaması',
    ],
    correctIndex: 2,
  },
  {
    id: 10,
    points: 1,
    question: 'PLUS filtresinde “U” harfi aşağıdakilerden hangisini ifade eder?',
    options: [
      'Kurumun benimsediği evrensel ilkelere uygunluk',
      'Kurumun yazılı politikalarına uygunluk',
      'Yürürlükteki yasalara uygunluk',
      'Kişinin kendi doğruluk anlayışına uygunluk',
      'Üst yönetimin onayına uygunluk',
    ],
    correctIndex: 0,
  },
  {
    id: 11,
    points: 1,
    question:
      'Bir ihale komisyonu üyesi, ihaleye katılan firmalardan birinin sahibiyle aynı spor kulübüne üyedir. Aralarında hiçbir maddi ilişki yoktur ve üye kararını etkileyecek bir çıkarı bulunmamaktadır. Buna rağmen bu yakınlık yerel basında haber olmuştur.\n\nOECD’nin sınıflandırmasına göre bu durum hangi tür çıkar çatışmasıdır?',
    options: [
      'Gerçek çıkar çatışması',
      'Potansiyel çıkar çatışması',
      'Görünür çıkar çatışması',
      'Kurumsal çıkar çatışması',
      'Yapısal çıkar çatışması',
    ],
    correctIndex: 2,
  },
  {
    id: 12,
    points: 1,
    question: 'Aşağıdakilerden hangisi dış ihbar (external whistleblowing) örneğidir?',
    options: [
      'Usulsüzlüğün kurumun etik hattına bildirilmesi',
      'Usulsüzlüğün düzenleyici bir kamu kurumuna bildirilmesi',
      'Usulsüzlüğün doğrudan amire iletilmesi',
      'Usulsüzlüğün iç denetim birimine raporlanması',
      'Usulsüzlüğün yönetim kuruluna sunulması',
    ],
    correctIndex: 1,
  },
  {
    id: 13,
    points: 1,
    question: 'Hediye ile rüşvet arasındaki temel farkı aşağıdakilerden hangisi en doğru biçimde ifade eder?',
    options: [
      'Hediye maddi, rüşvet manevi değer taşır.',
      'Hediye yalnız bayramlarda, rüşvet yıl boyunca verilir.',
      'Rüşvet yalnız kamu görevlilerine verilebilir, hediye herkese verilir.',
      'Rüşvet, bir karar ya da işlemi etkilemek amacıyla ve karşılık beklentisiyle verilir.',
      'Hediyenin değeri her zaman rüşvetten düşüktür.',
    ],
    correctIndex: 3,
  },
  {
    id: 14,
    points: 1,
    question:
      'Bir mobil uygulama, kullanıcıdan konum ve rehber verilerini toplamakta; ancak bu verilerin hangi amaçla işleneceği, kimlere aktarılacağı ve kullanıcının hangi haklara sahip olduğu konusunda hiçbir bilgi vermemektedir.\n\nBu uygulama Kişisel Verilerin Korunması Kanunu’na göre hangi yükümlülüğü ihlal etmektedir?',
    options: [
      'Veri güvenliğini sağlama yükümlülüğü',
      'Veri sorumluları siciline kayıt yükümlülüğü',
      'Veri ihlalini bildirme yükümlülüğü',
      'Aydınlatma yükümlülüğü',
      'Veri silme yükümlülüğü',
    ],
    correctIndex: 3,
  },
  {
    id: 15,
    points: 1,
    question: 'Aşağıdakilerden hangisi Kişisel Verilerin Korunması Kanunu’na göre özel nitelikli kişisel veridir?',
    options: ['E-posta adresi', 'Sağlık verisi', 'Doğum tarihi', 'Telefon numarası', 'Ev adresi'],
    correctIndex: 1,
  },
  {
    id: 16,
    points: 1,
    question:
      'Bir spor uygulaması, kullanıcılardan adım ve nabız verilerini “antrenman takibi” amacıyla toplamış; daha sonra bu verileri kullanıcılara haber vermeden bir sigorta şirketine satmıştır.\n\nBu uygulama veri işleme ilkelerinden hangisini ihlal etmektedir?',
    options: [
      'Doğru ve güncel olma',
      'Amaçla bağlantılı, sınırlı ve ölçülü olma',
      'Gerekli süre kadar muhafaza etme',
      'Hukuka ve dürüstlük kurallarına uygun olma',
      'Veri güvenliğini sağlama',
    ],
    correctIndex: 1,
  },
  {
    id: 17,
    points: 1,
    question:
      'Bir yüz tanıma sisteminin açık tenli erkeklerde neredeyse hatasız çalıştığı, koyu tenli kadınlarda ise hata oranının belirgin biçimde yükseldiği saptanmıştır. İnceleme, sistemin eğitildiği görüntü setinde koyu tenli kadınların çok az temsil edildiğini göstermiştir.\n\nBu örnekte önyargının kaynağı aşağıdakilerden hangisidir?',
    options: [
      'Hedef değişkenin yanlış tanımlanması',
      'Kullanıcıların sistemi yanlış kullanması',
      'Eğitim verisindeki temsil eksikliği',
      'Geri besleme döngüsü',
      'Modelin açıklanamaz olması',
    ],
    correctIndex: 2,
  },
  {
    id: 18,
    points: 1,
    question:
      'Dünya genelindeki yapay zekâ etik ilkelerini karşılaştıran çalışmalarda beş ilkenin belgelerin çoğunda ortak olduğu görülmüştür.\n\nAşağıdakilerden hangisi bu ortak ilkelerden biri değildir?',
    options: ['Şeffaflık', 'Adalet ve hakkaniyet', 'Kârlılık', 'Zarar vermeme', 'Sorumluluk'],
    correctIndex: 2,
  },
  {
    id: 19,
    points: 1,
    question:
      'Bir dijital abonelik hizmetine tek tıkla kaydolunabilmekte; ancak aboneliği iptal etmek isteyen kullanıcının çağrı merkezini araması, kimlik doğrulaması yapması ve beş ayrı ekranı geçmesi gerekmektedir.\n\nBu tasarım hangi karanlık tasarım örüntüsüne örnektir?',
    options: [
      'Hamam böceği oteli (roach motel)',
      'Utandırarak onaylatma',
      'Sepete gizlice ekleme',
      'Yem ve değiştir',
      'Gizli reklam',
    ],
    correctIndex: 0,
  },
  {
    id: 20,
    points: 1,
    question:
      'Bir sosyal medya platformu, kullanıcılara dezenformasyonla karşılaşmadan önce yaygın manipülasyon tekniklerini (sahte uzman, yanlış ikilem, günah keçisi) kısa videolarla tanıtmakta ve böylece kullanıcıların bu tekniklere direnç kazanmasını amaçlamaktadır.\n\nBu yaklaşım aşağıdakilerden hangisiyle adlandırılır?',
    options: [
      'Ön çürütme (prebunking / aşılama)',
      'Doğruluk kontrolü (fact-checking)',
      'İçerik moderasyonu',
      'Astroturfing',
      'Algoritmik filtreleme',
    ],
    correctIndex: 0,
  },
  {
    id: 21,
    points: 1,
    question: 'Aşağıdaki görüşlerden hangisi Freeman’ın paydaş yaklaşımına uygundur?',
    options: [
      'İşletmenin tek toplumsal sorumluluğu, yasalara uyarak kârını artırmaktır.',
      'İşletme yalnız hissedarlarına karşı sorumludur.',
      'İşletme; çalışanlar, müşteriler, tedarikçiler ve yerel toplum gibi kararlarından etkilenen bütün gruplara karşı sorumludur.',
      'Toplumsal sorunları çözmek yalnız devletin görevidir.',
      'Hayırseverlik harcamaları hissedar hakkının gaspıdır.',
    ],
    correctIndex: 2,
  },
  {
    id: 22,
    points: 1,
    question:
      'Bir araştırmacı, daha önce yayımladığı makalesinin bulgular bölümünü kaynak göstermeden yeni bir makalesinde yeniden kullanmıştır.\n\nBu durum hangi akademik etik ihlaline örnektir?',
    options: [
      'Kendinden intihal (self-plagiarism)',
      'Uydurma (fabrication)',
      'Çarpıtma (falsification)',
      'Haksız yazarlık',
      'Dilimleme (salamizasyon)',
    ],
    correctIndex: 0,
  },
]
