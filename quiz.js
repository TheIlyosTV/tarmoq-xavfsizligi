// ===== TARMOQ XAVFSIZLIGI - QUIZ TO'PLAMI =====
// Har bir quiz 20 ta savoldan iborat (oxirgisi qisqaroq bo'lishi mumkin)
// To'g'ri javoblar darslikdan olingan (# belgisi bilan ko'rsatilgan)

const quizzes = [
    // ========== QUIZ 1: OSI modeli va asosiy tushunchalar ==========
    {
        title: "1-Quiz",
        topic: "OSI modeli va asosiy tushunchalar",
        description: "OSI sathlari, MAC manzil, ma'lumot birliklari va tarmoq topologiyasi",
        questions: [
            {
                q: "OSI modelidagi qaysi sath MAC manzillari bilan ishlaydi?",
                options: ["1", "2", "3", "4"],
                correct: 1
            },
            {
                q: "OSI modelida 1-sathni ko'rsating?",
                options: ["Fizik sath", "Tarmoq sathi", "Transport sathi", "Taqdimot sathi"],
                correct: 0
            },
            {
                q: "OSI modelida 2-sathni ko'rsating?",
                options: ["Transport sathi", "Tarmoq sathi", "Kanal sathi", "Taqdimot sathi"],
                correct: 2
            },
            {
                q: "OSI modelida 3-sathni ko'rsating?",
                options: ["Ilova sathi", "Transport sathi", "Taqdimot sathi", "Tarmoq sathi"],
                correct: 3
            },
            {
                q: "OSI modelida 4-sathni ko'rsating?",
                options: ["Kanal sathi", "Taqdimot sathi", "Ilova sathi", "Transport sathi"],
                correct: 3
            },
            {
                q: "OSI modelida 5-sathni ko'rsating?",
                options: ["Ilova sathi", "Taqdimot sathi", "Seans sathi", "Kanal sathi"],
                correct: 2
            },
            {
                q: "OSI modelida 6-sathni ko'rsating?",
                options: ["Taqdimot sathi", "Ilova sathi", "Seans sathi", "Kanal sathi"],
                correct: 0
            },
            {
                q: "OSI modelida 7-sathni ko'rsating?",
                options: ["Kanal sathi", "Seans sathi", "Taqdimot sathi", "Ilova sathi"],
                correct: 3
            },
            {
                q: "OSI modelidagi qaysi sath IP manzillar bilan ishlaydi?",
                options: ["1", "2", "3", "4"],
                correct: 2
            },
            {
                q: "Kompyuterda MAC manzil qaysi sanoq sistemasida ifodalanadi?",
                options: ["2", "8", "10", "16"],
                correct: 3
            },
            {
                q: "MAC manzil berilgan qatorni ko'rsating?",
                options: ["000B.BE9B.EE4A", "192.168.10.10", "192.168.000B.BE9B", "fe80::1909:8b5c:1d1f:c049%15"],
                correct: 0
            },
            {
                q: "Tarmoq ma'lumotlari almashinuvining asosiy (bo'linmas) birligi nima?",
                options: ["Axborot", "Bit", "Kadr", "Paket"],
                correct: 3
            },
            {
                q: "Tarmoqlarni hududuy jihatdan o'sish tartibida joylashtiring?",
                options: ["LAN-MAN-WAN", "WAN-LAN-MAN", "WAN-LAN-GAN", "MAN-LAN-WAN"],
                correct: 0
            },
            {
                q: "Tarmoqdagi barcha kompyuterlar markaziy tugunga ulangan kompyuter tarmog'ining topologiyasi qanday nomlanadi?",
                options: ["Yulduz", "Shina", "Halqa", "Daraxt"],
                correct: 0
            },
            {
                q: "Quyidagi kompyuterlarni ulash sxemalaridan qaysi biri yopiq sxema hisoblanadi?",
                options: ["Halqa", "Shina", "Yulduz", "Daraxt"],
                correct: 0
            },
            {
                q: "Switch (Kommutator) qurilmasi OSI modelining nechanchi sathida ishlaydi?",
                options: ["1", "2", "3", "4"],
                correct: 1
            },
            {
                q: "Konsentrator (Hub) OSI modelining nechchi sathida ishlaydi?",
                options: ["1", "2", "3", "4"],
                correct: 0
            },
            {
                q: "Port security qaysi tarmoq qurilmalarida sozlanadi?",
                options: ["Hub", "Komutator", "Server", "Marshrutizator"],
                correct: 1
            },
            {
                q: "...- tugunlar kommunikatsiyaning OSI modelidagi 2 qatlamda ishlovchi tarmoq qurilmalaridir. «aqlli hub» deb ham yuritiladi.",
                options: ["Switch", "Hub", "Bridg", "Router"],
                correct: 0
            },
            {
                q: "Marshrutlashning nechta turi mavjud?",
                options: ["2 ta (ichki va tashqi)", "3 ta (global, korporativ, lokal)", "2 ta (statik va dinamik)", "3 ta (xalqaro, shaharlararo, mahalliy)"],
                correct: 2
            }
        ]
    },

    // ========== QUIZ 2: Tarmoq xizmatlari, kabellar va simsiz aloqa ==========
    {
        title: "2-Quiz",
        topic: "Tarmoq xizmatlari, kabellar va simsiz aloqa",
        description: "Email, HTTP, kabellar, Wi-Fi, parol va Firewall asoslari",
        questions: [
            {
                q: "Veb-sahifalar qanday format (kengaytma)da saqlanadi?",
                options: [".HTML", ".DOC", ".EXE", ".TXT"],
                correct: 0
            },
            {
                q: "Elektron pochtalarni uzatuvchi-qabul qiluvchi server qanday nomlanadi?",
                options: ["Pochta serveri", "Fayl serveri", "Uzatuvchi-qabul qiluvchi server", "Proksi server"],
                correct: 0
            },
            {
                q: "Internet tarmog'ida quyidagi pochta manzili derilgan: networksecurity@tuit.uz. Pochta server nomini toping?",
                options: ["tuit", "networksecurity@tuit.uz", "tuit.uz", "networksecurity"],
                correct: 2
            },
            {
                q: "E-mail- bu:",
                options: ["Kompyuter tarmoqlarida xat almashish (elektron pochta)", "Qidiruv dasturi", "Pochta server nomi", "Pochta dasturi"],
                correct: 0
            },
            {
                q: "Elektron pochta foydalanuvchiga.... yuborish imkonini beradi.",
                options: ["Xabarlar va unga biriktirilgan fayllarni", "Faqat xabarlarni", "Faqat fayllarni", "Videoma'lumotlarni"],
                correct: 0
            },
            {
                q: "Amaliy sathda gipermatnni uzatish protokoli-bu...",
                options: ["Telnet", "FTP", "POP3", "HTTP"],
                correct: 3
            },
            {
                q: "Quyidagi tarmoq kabelining axborot uzatish tezligi yuqori hisoblanadi:",
                options: ["Koaksial", "O'rama juft", "Optik tolali", "Telefon kabeli"],
                correct: 2
            },
            {
                q: "Lokal tarmoqdagi kompyuterlarni ulash uchun asosan qanday kabel ishlatiladi?",
                options: ["Koaksial kabel", "O'ralgan juftlik (utp)", "Optik tola", "Telefon kabel"],
                correct: 1
            },
            {
                q: "Wi-Fi simsiz tarmog'i necha Hs(gerts) chastotali to'lqinda ishlaydi?",
                options: ["2.4-5 Gs", "2.4-2.485 Gs", "1.5-11 Gs", "2.3-13.6 Gs"],
                correct: 0
            },
            {
                q: "Global simsiz tarmoqda qaysi standartlar ishlaydi?",
                options: ["Wi-Fi, 3G", "WIMAX, 2G", "Wi-Fi, IRDA", "CDPD, 4G"],
                correct: 3
            },
            {
                q: "Quyidagi parollarning qaysi biri \"bardoshli parol\"ga kiradi?",
                options: ["Onx458&hdsh)", "Start123", "salomDunyo", "tatuff2022"],
                correct: 0
            },
            {
                q: "Tarmoqlararo ekran (FireWall) ning vazifasi nima?",
                options: [
                    "Kompyuterlar tizimi xavfsizligini ta'minlaydi",
                    "Ikkita kompyuter o'rtasida aloqa o'rnatish jarayonida Internet tarmog'i orasida xavfsizlikni ta'minlaydi",
                    "Uy tarmog'i orasida aloqa o'rnatish jarayonida tashkilot va Internet tarmog'i orasida xavfsizlikni ta'minlaydi",
                    "Tarmoqlar orasida aloqa o'rnatish jarayonida tashkilot va Internet tarmog'i orasida xavfsizlikni ta'minlaydi"
                ],
                correct: 3
            },
            {
                q: "TCP/IP steki nechta sathdan iborat?",
                options: ["4", "5", "6", "7"],
                correct: 0
            },
            {
                q: "TCP/IP protokollar stekini birinchi sathi keltirilgan variantni tanlang.",
                options: ["Fizik", "Kanalli", "Tarmoq", "Transport"],
                correct: 0
            },
            {
                q: "https protokolining portini tanlang?",
                options: ["443", "80", "21", "25"],
                correct: 0
            },
            {
                q: "Tarmoqning qaysi topologiyasi mavjud emas?",
                options: ["Kvadrat topologiya", "Yulduz", "Halqa", "Avtobus"],
                correct: 0
            },
            {
                q: "Optik tolada axborot qanday ko'rinishda bo'ladi?",
                options: ["Yorug'lik signali ko'rinishida", "Elektr toki ko'rinishida", "Magnit maydon ko'rinishida", "Radiotolqin ko'rinishida"],
                correct: 0
            },
            {
                q: "END devices'ga nimalar kiradi?",
                options: ["Kompyuter, printer, smartfon, server", "Router, switch, hub", "Faqat kabel", "Faqat antenna"],
                correct: 0
            },
            {
                q: "Kompyuterning IP manzilini qaysi buyruq yordamida bilish mumkin?",
                options: ["ipconfig (Windows) / ifconfig (Linux)", "ping", "tracert", "nslookup"],
                correct: 0
            },
            {
                q: "Hozirda qanday IP adreslardan foydalaniladi?",
                options: ["IPv4 va IPv6", "Faqat IPv4", "Faqat IPv6", "IPv8"],
                correct: 0
            }
        ]
    },

    // ========== QUIZ 3: Tarmoq xavfsizligi siyosati va OSI sathlari ==========
    {
        title: "3-Quiz",
        topic: "Xavfsizlik siyosati va OSI sathlari (chuqur)",
        description: "Xavfsizlik siyosati, javobgarlik, sathlar funksiyasi va ma'lumot birliklari",
        questions: [
            {
                q: "Tashkilot tarmoq resurslaridan ruxsat etilgan foydalanish siyosati tashabbuskori bo'lishi, tasdiqlashi, personalga ma'lumot uchun yetkazishi va o'rnatishi kerak. Tarmoq xavfsizligini ta'minlashdagi ushbu majburiyat kim tomonidan bajarilishi kerak?",
                options: ["Yuqori boshqaruv (Rahbariyat)", "Oddiy foydalanuvchilar", "Tashqi auditorlar", "Mijozlar"],
                correct: 0
            },
            {
                q: "Tarmoq xavfsizligi batafsil siyosatini ishlab chiqishi va amalga oshirishini ta'minlashi kerak. Tarmoq xavfsizligini ta'minlashdagi ushbu majburiyat kim tomonidan bajarilishi kerak?",
                options: ["Tarmoq ma'muri va xavfsizlik bo'yicha mutaxassis", "Buxgalteriya bo'limi", "Marketing bo'limi", "Mijozlar xizmati"],
                correct: 0
            },
            {
                q: "Foydalana olishlilikni boshqarish xavfsizligi talabini bajarmaydigan mexanizm/usulni toping?",
                options: ["Ma'lumotlarni shifrlash", "Parol orqali kirish", "Biometrik autentifikatsiya", "ACL (kirish ro'yxatlari)"],
                correct: 0
            },
            {
                q: "Autentifikatsiya qilish xavfsizlik talabini bajarmaydigan mexanizm/usulni toping?",
                options: ["Tarmoqni segmentatsiya qilish", "Parol", "Biometrik tekshiruv", "Raqamli sertifikat"],
                correct: 0
            },
            {
                q: "Aloqa xavfsizligi xavfsizlik talabini bajarmaydigan mexanizm/usulni toping?",
                options: ["Oddiy parol bilan kirish", "VPN", "IPSec", "SSL/TLS"],
                correct: 0
            },
            {
                q: "Tizimga kirishni soddalashtirilgan ro'yxatdan o'tkazish/parollardan foydalanish qaysi xavfsizlik talabani bajaradi?",
                options: ["Autentifikatsiya", "Ma'lumot shifrlash", "Tarmoq monitoring", "Tarmoq topologiyasi"],
                correct: 0
            },
            {
                q: "IPSec/L2TPdan foydalanish qaysi xavfsizlik talabani bajaradi?",
                options: ["Aloqa xavfsizligi (VPN)", "Ma'muriy nazorat", "Jismoniy xavfsizlik", "Foydalanuvchi ta'limi"],
                correct: 0
            },
            {
                q: "Mantiqiy aloqa va muhitga kirishni boshqarish qaysi sathda ta'minlanadi?",
                options: ["Kanal sathi (Data Link)", "Fizik sath", "Tarmoq sathi", "Transport sathi"],
                correct: 0
            },
            {
                q: "Tarmoq orqali uzatish uchun qaysi sath ma'lumotlarni umumiy formatga o'zgartiradi?",
                options: ["Taqdimot sathi (Presentation)", "Ilova sathi", "Sessiya sathi", "Transport sathi"],
                correct: 0
            },
            {
                q: "Qaysi sath bitga asoslangan ma'lumot uzatish protokollarini taqdim etadi?",
                options: ["Fizik sath (Physical)", "Kanal sathi", "Tarmoq sathi", "Transport sathi"],
                correct: 0
            },
            {
                q: "Qaysi sath tarmoq orqali ma'lumotlarni uzatishni boshqaradi va uzatishni tasdiqlashni ta'minlaydi?",
                options: ["Transport sathi", "Kanal sathi", "Tarmoq sathi", "Sessiya sathi"],
                correct: 0
            },
            {
                q: "Masofaviy (hostlararo aloqa) jarayonlar o'rtasidagi o'zaro ta'sirni qaysi sath qo'llab-quvvatlaydi?",
                options: ["Sessiya sathi (Session)", "Transport sathi", "Tarmoq sathi", "Ilova sathi"],
                correct: 0
            },
            {
                q: "Ma'lumotlar oqimini qaysi sath boshqaradi, mantiqiy tarmoq manzillari va nomlarini (Yo'lni aniqlash va mantiqiy manzillash) tegishli fizik manzillarga o'zgartiradi?",
                options: ["Tarmoq sathi (Network)", "Kanal sathi", "Fizik sath", "Transport sathi"],
                correct: 0
            },
            {
                q: "Ilova sathida ishlaydigan ma'lumotlar birligi …… deyiladi.",
                options: ["Data (Ma'lumot/Xabar)", "Frame (Kadr)", "Packet (Paket)", "Bit"],
                correct: 0
            },
            {
                q: "Kanal sathining birligini ko'rsating?",
                options: ["Kadr (Frame)", "Paket", "Bit", "Segment"],
                correct: 0
            },
            {
                q: "Tarmoq sathining birligini ko'rsating?",
                options: ["Paket (Packet)", "Kadr", "Bit", "Segment"],
                correct: 0
            },
            {
                q: "Fizik sathning birligini ko'rsating?",
                options: ["Bit", "Frame", "Packet", "Segment"],
                correct: 0
            },
            {
                q: "Fizik muhit deganda nima tushuniladi?",
                options: ["Ma'lumotlarni uzatish uchun ishlatiladigan kabel, optik tola va simsiz aloqa muhiti", "Faqat dasturiy ta'minot", "Faqat operatsion tizim", "Faqat ma'lumotlar bazasi"],
                correct: 0
            },
            {
                q: "Fizik sath orqali umumiy ma'lumotlar oqimi ma'lumotlarni uzatish va qabul qilishning nechta bosqichli jarayoni sifatida namoyon bo'ladi?",
                options: ["2 (uzatish va qabul qilish)", "5 bosqichli", "7 bosqichli", "10 bosqichli"],
                correct: 0
            },
            {
                q: "OSI modelining qaysi sathida ma'lumotlar kadrlar ko'rinishida keltirilgan?",
                options: ["Kanal sathi (Data Link)", "Fizik sath", "Tarmoq sathi", "Transport sathi"],
                correct: 0
            }
        ]
    },

    // ========== QUIZ 4: Hujumlar, IDS/IPS va xavf-xatarlar ==========
    {
        title: "4-Quiz",
        topic: "Hujumlar, IDS/IPS va tahdidlar",
        description: "MITM, Replay, marshrutlash xavflari, manzillash hujumlari va tahdidlar tasnifi",
        questions: [
            {
                q: "Marshrutlash xavflari keltirilmagan javobni toping?",
                options: ["Ma'lumotlarni shifrlash", "DoS hujumi", "Marshrutlash jadvallarini buzish", "Routerga ruxsatsiz kirish"],
                correct: 0
            },
            {
                q: "Ushbu hujum DoS yoki tizim komprometatsiyasi shaklida bo'ladi. DoS hujumi routerning asosiy marshrutlash funksiyalarini bajarishiga to'sqinlik qiladi, bu esa tarmoq ulanishini o'chishiga olib keladi. Qaysi hujum haqida ta'rif berilgan?",
                options: ["Routerga (yo'naltirgichga) qarshi hujum", "Phishing hujumi", "SQL injection", "Cross-site scripting"],
                correct: 0
            },
            {
                q: "OSI kanal sathida ikkita tugun bir xil apparat manzilini baham ko'rganda nizolar yuzaga kelishi mumkin. Xuddi shu narsa tarmoq sathi manzillari uchun ham amal qiladi. Masalan, router qaysi apparat manzilini tarmoq manzili bilan bog'lashni bilmaydi. Qaysi manzillash xavfi keltirilgan?",
                options: ["Manzil to'qnashuvi (Address collision)", "Manzil o'g'irlash", "Manzil soxtalashtirish", "Manzilni bo'sh ko'rsatish"],
                correct: 0
            },
            {
                q: "Ikkita uzel bitta subnetda bir xil tarmoq manziliga ega bo'lgan holda mavjud bo'lsa, eng tezkor javob beradigan uzel tarmoq ulanishini ushlab turishi mumkin. Agar bitta tugun doimiy ravishda sekinroq javob bersa, u barcha tarmoq trafigidan bloklanadi. Qaysi manzillash xavfi keltirilgan?",
                options: ["Manzil o'g'irlash (Address hijacking)", "Manzil to'qnashuvi", "Manzilni soxtalashtirish", "DoS hujumi"],
                correct: 0
            },
            {
                q: "Buzg'unchi ajratilgan manzilni o'ziniki deb ko'rsatganida va manzil bo'shaganini ko'rsatganda sodir bo'ladi. Natijada, jabrlanuvchining uzeli ajratilmagan tarmoq manzili bilan ishlay boshlaydi, bu esa kelgusida manzilni taqsimlash sababli uni soxta hujumlarga qarshi himoyasiz qiladi. Qaysi manzillash xavfi keltirilgan?",
                options: ["Manzilni soxtalashtirish (Address spoofing)", "Manzil to'qnashuvi", "Manzil o'g'irlash", "DDoS hujumi"],
                correct: 0
            },
            {
                q: "Ruxsatsiz kirishni aniqlash tizimi bu?",
                options: ["IDS (Intrusion Detection System)", "VPN", "Firewall", "Antivirus"],
                correct: 0
            },
            {
                q: "Qaysi tizimlar yordamida tizim yoki tarmoq xavfsizlik siyosatini buzib kirishga harakat qilingan usul yoki vositalar aniqlanadi?",
                options: ["IDS/IPS tizimlari", "DNS server", "Web server", "FTP server"],
                correct: 0
            },
            {
                q: "…………. \"o'rtadagi odam\" hujumi kabi, tasdiqlanmagan ikkita tomon o'rtasida yuborilgan asosiy ma'lumotlarni olib, o'zgartirganda yoki o'chirib tashlaganda sodir bo'ladi.",
                options: ["Man-in-the-Middle (MITM) hujumi", "Phishing hujumi", "DoS hujumi", "Brute-force hujumi"],
                correct: 0
            },
            {
                q: "…………….\"o'rtadagi odam\" hujumi bo'lib, unda buzg'unchi kanalda yuborilayotgan xabarlarni ushlash va ularni haqiqiy xabarlar niqobi ostida qayta jo'natish uchun tinglaydi.",
                options: ["Replay (Qayta o'ynash) hujumi", "DDoS hujumi", "SQL Injection", "Cross-site scripting"],
                correct: 0
            },
            {
                q: "Fizik tarmoq turlari to'g'ri keltirilgan javobni ko'rsating.",
                options: ["LAN, MAN, WAN, PAN", "TCP, UDP, IP", "HTTP, FTP, SMTP", "DNS, DHCP, ARP"],
                correct: 0
            },
            {
                q: "Fizik sathda hujumning manbasini aniqlash qobiliyati nimaga bog'liq?",
                options: ["Tarmoq topologiyasi va monitoring vositalariga", "Faqat antivirusga", "Faqat parol kuchiga", "Faqat foydalanuvchiga"],
                correct: 0
            },
            {
                q: "Fizik sathga tegishli bo'lgan xavf-xatarlarni ko'rsating.",
                options: ["Kabelni jismoniy uzish, signal o'g'irlash, elektromagnit nurlanishni ushlash", "SQL injection", "XSS hujumi", "DNS spoofing"],
                correct: 0
            },
            {
                q: "Pochta xodimining xatlarni noqonuniy o'qishi qaysi xavf-xatar turiga kiradi?",
                options: ["Maxfiylikning buzilishi (Confidentiality)", "Mavjudlikning buzilishi", "Yaxlitlikning buzilishi", "Autentifikatsiya buzilishi"],
                correct: 0
            },
            {
                q: "Firewall butun tarmoq trafigini bloklab qo'yishi qaysi xavf-xatar turiga kiradi?",
                options: ["Mavjudlikning buzilishi (Availability)", "Maxfiylikning buzilishi", "Yaxlitlikning buzilishi", "Autentifikatsiya buzilishi"],
                correct: 0
            },
            {
                q: "Zaifliklarning ta'sir doirasini toping. Ish faoliyatining to'xtab qolishi oqibatida xodimlarning ish unumdorligini pasayishiga olib keluvchi tahdidlar. Misol: Tarmoqqa o'rnatilgan zararli dasturiy ta'minot.",
                options: ["Operatsion (ishlab chiqarish) zaifliklari", "Faqat fizik zaiflik", "Faqat tarmoq zaifligi", "Faqat dasturiy zaiflik"],
                correct: 0
            },
            {
                q: "Xodim tashkilot noutbookini avtoturargohda to'satdan tushirib qo'yishi. Bu qanday tahdid turi?",
                options: ["Tasodifiy (insoniy xato) tahdid", "Qasddan qilingan tahdid", "Tabiiy tahdid", "Texnologik tahdid"],
                correct: 0
            },
            {
                q: "Virus, qurt yoki DOS hujumi dasturiy yoki apparat ta'minotni buzadi. Bu qanday tahdid turi?",
                options: ["Qasddan qilingan (zararli) tahdid", "Tasodifiy tahdid", "Tabiiy tahdid", "Insoniy xato"],
                correct: 0
            },
            {
                q: "Xatolik dastur yuklanishiga to'sqinlik qiladi. Bu qanday tahdid turi?",
                options: ["Dasturiy ta'minot xatosi (Software fault)", "Apparat xatosi", "Insoniy xato", "Tabiiy ofat"],
                correct: 0
            },
            {
                q: "Dastur operatsion tizimning yangi versiyasi bilan ishlay olmaydi. Bu qanday tahdid turi?",
                options: ["Moslashuvchanlik (Compatibility) muammosi", "Virus hujumi", "Tabiiy ofat", "Jismoniy zarar"],
                correct: 0
            },
            {
                q: "Xodim kompyuterining o'g'irlanishi. Bu qanday tahdid turi?",
                options: ["Jismoniy (fizik) tahdid", "Mantiqiy tahdid", "Dasturiy tahdid", "Tarmoq tahdidi"],
                correct: 0
            }
        ]
    },

    // ========== QUIZ 5: Bulutli hisoblash va VPN ==========
    {
        title: "5-Quiz",
        topic: "Bulutli hisoblash (Cloud Computing) va VPN",
        description: "SaaS, PaaS, IaaS, DaaS modellari, IPSec va VPN texnologiyalari",
        questions: [
            {
                q: "\"Bulutli\" hisoblashning biznes modellarini ko'rsating.",
                options: ["SaaS, PaaS, IaaS, DaaS", "TCP, UDP, IP, ICMP", "HTTP, HTTPS, FTP, SMTP", "LAN, MAN, WAN, PAN"],
                correct: 0
            },
            {
                q: "\"Bulutli\" hisoblash tizimining SaaS modelini vazifasi to'g'ri ko'rsatilgan variantni tanlang.",
                options: ["Software as a Service - foydalanuvchiga tayyor dasturiy ta'minotni xizmat sifatida taqdim etadi", "Platforma xizmat sifatida", "Infratuzilma xizmat sifatida", "Ma'lumotlar bazasi xizmat sifatida"],
                correct: 0
            },
            {
                q: "\"Bulutli\" hisoblash tizimining PaaS modelini vazifasi to'g'ri ko'rsatilgan variantni tanlang.",
                options: ["Platform as a Service - dasturchilarga ilovalarni ishlab chiqish uchun platforma taqdim etadi", "Tayyor dasturni xizmat sifatida", "Faqat infratuzilma xizmati", "Faqat fayl saqlash"],
                correct: 0
            },
            {
                q: "\"Bulutli\" hisoblash tizimining IaaS modelini vazifasi to'g'ri ko'rsatilgan variantni tanlang.",
                options: ["Infrastructure as a Service - virtual server, saqlash, tarmoq kabi infratuzilmani taqdim etadi", "Dasturiy ta'minotni taqdim etish", "Platforma xizmati", "Faqat brauzer xizmati"],
                correct: 0
            },
            {
                q: "\"Bulutli\" hisoblash tizimining DaaS modelini vazifasi to'g'ri ko'rsatilgan variantni tanlang.",
                options: ["Desktop/Data as a Service - ish stoli yoki ma'lumotlarni xizmat sifatida taqdim etish", "Faqat ilova xizmati", "Faqat tarmoq xizmati", "Faqat antivirus xizmati"],
                correct: 0
            },
            {
                q: "\"Bulutli\" hisoblash tizimlarining afzalliki to'g'ri ko'rsatilgan variantni tanlang.",
                options: ["Tejamkorlik, masshtablilik, qulaylik va kuch tezlik", "Faqat qimmatligi", "Faqat sekinligi", "Faqat ulanish kerak emasligi"],
                correct: 0
            },
            {
                q: "\"Bulutli\" hisoblash tizimlari xavfsizligini ta'minlashdagi mavjud muammolar.",
                options: ["Ma'lumot maxfiyligi, yaxlitligi, mavjudligi, ko'p ijaraga olish va ma'lumotlar geografiyasi", "Faqat tezlik muammosi", "Faqat dizayn muammosi", "Hech qanday muammo yo'q"],
                correct: 0
            },
            {
                q: "\"Bulutli\" texnologiyalarda xavfsizlikni ta'minlashda Cloud Security Alliance tashkiloti tomonidan berilgan tahlilga ko'ra xavfsizlik talabi to'g'ri ko'rsatilgan variantni tanlang.",
                options: ["Ma'lumot maxfiyligi, yaxlitligi, mavjudligi va autentifikatsiya", "Faqat tezlik", "Faqat dizayn", "Faqat narx"],
                correct: 0
            },
            {
                q: "\"Bulutli\" texnologiyalarda ma'lumot himoyasini ta'minlashning asosiy usullari to'g'ri ko'rsatilgan variantni tanlang.",
                options: ["Shifrlash, autentifikatsiya, kirishni boshqarish va monitoring", "Faqat parol", "Faqat antivirus", "Faqat o'chirib qo'yish"],
                correct: 0
            },
            {
                q: "Virtual tarmoq texnologiyalaridan kimlar foydalanadi?",
                options: ["Tashkilotlar, korxonalar va masofaviy ishchilar", "Faqat oddiy uy foydalanuvchilari", "Faqat o'qituvchilar", "Hech kim"],
                correct: 0
            },
            {
                q: "VPN texnologiyasida tunneling nima ma'noni anglatadi?",
                options: ["Ma'lumotlarni shifrlangan tunnel orqali xavfsiz uzatish", "Tunnel qazish", "Faqat tezlik oshirish", "Ma'lumotni o'chirish"],
                correct: 0
            },
            {
                q: "IPsec (Internet Protocol Security) protokolining asosiy komponentlari qaysilar?",
                options: ["AH (Authentication Header), ESP (Encapsulating Security Payload), IKE (Internet Key Exchange)", "TCP, UDP, IP", "HTTP, HTTPS, FTP", "DNS, DHCP, ARP"],
                correct: 0
            },
            {
                q: "Xavfsizlik protokollarini ta'minlashda qaysi muhim element yordam beradi?",
                options: ["Kriptografik kalitlar va sertifikatlar", "Faqat tezlik", "Faqat dizayn", "Faqat narx"],
                correct: 0
            },
            {
                q: "Qaysi variantda aloqa xavfsizligi VPN bilan tarmoq xavfsizligini ta'minlash usuliga misol keltirilgan?",
                options: ["IPSec yordamida tunnel yaratish", "Faqat parol qo'yish", "Faqat antivirus", "Faqat firewall"],
                correct: 0
            },
            {
                q: "Ushbu protokol paketlarni uzatish jarayonida maxfiylik, yaxlitlik va paketlar autentifikatsiyasini ta'minlaydi.",
                options: ["IPSec", "FTP", "Telnet", "HTTP"],
                correct: 0
            },
            {
                q: "...-ruxsat etilmagan \"bajarish\" dan himoyalaydi.",
                options: ["Foydalanishni boshqarish (Access Control)", "Shifrlash", "Hash funksiya", "Antivirus"],
                correct: 0
            },
            {
                q: "...- foydalanuvchilarni aloqa kanallari va kommutatsiya vositalarini qo'llagan holda o'zaro ma'lumot almashishlari, tarmoqdagi texnik, dasturiy, axborot resurslaridan foydalanishlari uchun yagona tizimga ulangan kompyuterlar to'plamidir.",
                options: ["Kompyuter tarmog'i", "Operatsion tizim", "Ma'lumotlar bazasi", "Web sayt"],
                correct: 0
            },
            {
                q: "...– bir nechta tarmoqdan tashkil topgan tashkilotning yagona tarmog'i.",
                options: ["Korporativ tarmoq (Intranet)", "LAN", "Internet", "MAN"],
                correct: 0
            },
            {
                q: "...– tipik tarmoq senariylari bilan bog'liq boshqaruv vositalariga tegishli konkret risklar, loyihalashtirish usullari va masalalarini ta'riflaydi.",
                options: ["Tarmoq xavfsizligi standarti / siyosati", "Faqat antivirus", "Faqat firewall", "Faqat parol"],
                correct: 0
            },
            {
                q: "...- OSI modelining 3-qatlamida ishlovchi qurilma bo'lib, bir-biridan mustaqil bo'lgan 2 yoki undan ortiq tarmoqlar o'rtasidagi aloqani tashkil etadi.",
                options: ["Router (Marshrutizator)", "Switch", "Hub", "Repeater"],
                correct: 0
            }
        ]
    },

    // ========== QUIZ 6: Transport sathi va TCP hujumlari ==========
    {
        title: "6-Quiz",
        topic: "Transport sathi va TCP hujumlari",
        description: "TCP, UDP, BGP, SYN flood, sequence prediction va boshqa hujumlar",
        questions: [
            {
                q: "Transport sathi protokollari berilgan qatorni aniqlang.",
                options: ["TCP, UDP, SCTP", "IP, ICMP, ARP", "HTTP, FTP, SMTP", "Ethernet, Token Ring"],
                correct: 0
            },
            {
                q: ".... - standartlashtirilgan tashqi shlyuz protokoli bo'lib, u Internetdagi turli avtonom tizimlar (AS) o'rtasida marshrutlash ma'lumotlarini almashish uchun ishlatiladi.",
                options: ["BGP (Border Gateway Protocol)", "OSPF", "RIP", "EIGRP"],
                correct: 0
            },
            {
                q: ".... - yuqori tezlikdagi tarmoq texnologiyasi bo'lib, asosan tarmoqni saqlash uchun ishlatiladi.",
                options: ["Fibre Channel", "Ethernet", "Token Ring", "FDDI"],
                correct: 0
            },
            {
                q: "..... - transport qatlamini o'g'irlash, shuningdek, TCP o'g'irlash yoki sessiya o'g'irlash deb ham ataladi.",
                options: ["Session Hijacking (Sessiyani o'g'irlash)", "Phishing", "DoS", "Brute-force"],
                correct: 0
            },
            {
                q: "Ushbu hujum TCP va SCTP kabi transport qatlami protokoli paketning sarlavhasidan foydalanib, joriy tartib raqamini va keyingi raqamni ko'rsatadi.",
                options: ["Tartib raqamlarini bashorat qilish hujumi (Sequence Number Prediction)", "DNS spoofing", "ARP poisoning", "MAC flooding"],
                correct: 0
            },
            {
                q: "Ushbu hujum ketma-ketlik raqamlari odatda dastlabki tasodifiy qiymatdan boshlanadi, ammo sessiya davomida o'sib boradi.",
                options: ["Sequence number attack (Ketma-ketlik raqami hujumi)", "Phishing", "Smurf attack", "Ping of Death"],
                correct: 0
            },
            {
                q: "Ushbu hujum transport katlamining ko'plab protokollari psevdo-tasodifiy sonlar generatoridan foydalanadi, ular bashorat qilish mumkin bo'ladi.",
                options: ["PRNG (Tasodifiy son generatori) zaifligidan foydalanish", "DNS amplification", "Smurf attack", "Teardrop attack"],
                correct: 0
            },
            {
                q: "Xavfsizlikni talab qiladigan xizmatlarning aksariyati ulanishlarni tasdiqlash uchun yuqori darajadagi OSI protokollaridan foydalanish, ulanishlarni tashish uchun autentifikatsiya qilish bu - .......",
                options: ["Transport sathidagi xavfsizlikni ta'minlash usuli", "Fizik sathdagi himoya", "Faqat Web himoya", "Faqat email himoya"],
                correct: 0
            },
            {
                q: ".... - bu ikki tomon o'rtasida o'rnatilgan TCP ulanishini ushlab turish va nazorat qilishni o'z ichiga olgan kiber hujumdir.",
                options: ["TCP Hijacking (TCP o'g'irlash)", "Phishing", "Smurf hujumi", "Ping flooding"],
                correct: 0
            },
            {
                q: ".... - bu SYN toshqin hujumlari sifatida ham tanilgan.",
                options: ["SYN Flood hujumi", "DNS spoofing", "ARP poisoning", "MITM"],
                correct: 0
            },
            {
                q: ".... - RST hujumida RST (yoki FIN) paketlari o'rnatilmagan ulangan boshqatabiy ravishda bekor qilinishi uchun yuboriladi.",
                options: ["TCP RST hujumi (TCP Reset Attack)", "DNS amplification", "ICMP flood", "UDP flood"],
                correct: 0
            },
            {
                q: ".... - tarmoq xizmatining normal ishlashini buzish yoki uni qonuniy foydalanuvchilar uchun mavjud bo'lmasligi uchun TCP zaifliklaridan foydalanadigan har xil turdagi hujumlarga ishora qiladi.",
                options: ["DoS (Xizmat ko'rsatishni rad etish) hujumi", "Phishing", "SQL injection", "XSS"],
                correct: 0
            },
            {
                q: ".... - bu ma'lum operatsion tizimlarning TCP/IP stekidagi zaiflikdan foydalanadigan Xizmatni rad etish (DoS) hujumi.",
                options: ["Ping of Death (O'lim pingi)", "Brute-force", "Phishing", "SQL injection"],
                correct: 0
            },
            {
                q: "TCP-ning o'rnini bosuvchi sifatida ishlab chiqilgan ushbu protokol ma'lumotlarni tasdiqlash kabi kamchiliklarni bartaraf etadi.",
                options: ["SCTP (Stream Control Transmission Protocol)", "UDP", "ICMP", "ARP"],
                correct: 0
            },
            {
                q: "Ma'lumotlarni 100% ishonchli yetkazib berilishini ta'minlaydigan transport qatlami protokoli qaysi?",
                options: ["TCP", "UDP", "ICMP", "ARP"],
                correct: 0
            },
            {
                q: "Ro'yxatdan o'tgan port raqamlari…..",
                options: ["1024 dan 49151 gacha", "0 dan 1023 gacha", "49152 dan 65535 gacha", "100000 dan yuqori"],
                correct: 0
            },
            {
                q: "Necha xil marshrutizatsiya bor?",
                options: ["2 xil (Statik va Dinamik)", "1 xil", "5 xil", "10 xil"],
                correct: 0
            },
            {
                q: "Lokal IP manzilini global IP manziliga almashtiruvchi texnologiya qaysi?",
                options: ["NAT (Network Address Translation)", "DHCP", "DNS", "ARP"],
                correct: 0
            },
            {
                q: "Tarmoqni o'z ichida yana tarmoqlarga bo'lish nima deyiladi?",
                options: ["Subnetlash (Subnetting)", "Routing", "Switching", "Bridging"],
                correct: 0
            },
            {
                q: "Switch (kommutator) OSI modelining nechinchi sathida ishlaydi?",
                options: ["2-sath (Kanal sathi)", "1-sath", "3-sath", "7-sath"],
                correct: 0
            }
        ]
    },

    // ========== QUIZ 7: Firewall, IDS/IPS, IP manzillash va Kanal sathi ==========
    {
        title: "7-Quiz",
        topic: "Firewall, IDS/IPS, IP manzillash va Kanal sathi",
        description: "Tarmoqlararo ekranlar, IP manzillash, NAT, subnet va kanal sathi protokollari",
        questions: [
            {
                q: ".... - maxsus kompleks tarmoqlararo himoya bo'lib, braundmauer yoki firewall deb ham yuritiladi.",
                options: ["Tarmoqlararo ekran (TE)", "Antivirus", "VPN", "IDS"],
                correct: 0
            },
            {
                q: "Tarmoqlararo ekran OSI modelining funksional sathlari bo'yicha quyidagilarga bo'linadi:",
                options: ["Paket filtri, sessiya darajasidagi shlyuz, ilova darajasidagi shlyuz", "Faqat fizik va kanal", "Faqat ilova", "Faqat transport"],
                correct: 0
            },
            {
                q: "Tarmoqlararo ekran foydalanilgan texnologiyasi bo'yicha quyidagilarga bo'linadi:",
                options: ["Stateful inspection, paket filtrlash, proxy serverlar", "Faqat shifrlash", "Faqat hash funksiyalar", "Faqat parol"],
                correct: 0
            },
            {
                q: "Tarmoqlararo ekran bajarilishiga ko'ra quyidagilarga bo'linadi:",
                options: ["Apparat (hardware) va dasturiy (software)", "Faqat virtual", "Faqat bulutli", "Faqat fizik"],
                correct: 0
            },
            {
                q: "Paket filtri turidagi TE OSI modelining qaysi sathlarida ishlaydi?",
                options: ["Tarmoq va transport sathlarida", "Faqat ilova sathida", "Faqat fizik sathida", "Faqat sessiya sathida"],
                correct: 0
            },
            {
                q: "Paketlarni filtrlash jarayonida qoidalarning ikkita ro'yxati mavjud:",
                options: ["Allow (ruxsat) va Deny (rad etish) ro'yxatlari", "Open va Close", "Read va Write", "Input va Output"],
                correct: 0
            },
            {
                q: "..... - tarmoq xavfsizligida faol ulanishlar holati asosida kiruvchi va chiquvchi tarmoq trafigini kuzatish va nazorat qilish uchun foydalaniladigan xavfsizlik devori texnologiyasidir.",
                options: ["Stateful Inspection Firewall", "Paket filter", "Proxy server", "Antivirus"],
                correct: 0
            },
            {
                q: "...... - tarmoq yoki tizim faoliyatini zararli harakatlar yoki siyosat buzilishini kuzatish uchun foydalaniladigan xavfsizlik texnologiyasi. Ushbu tizimlar tashkilotlarga real vaqt rejimida xavfsizlik hodisalarini aniqlash va ularga javob berishga yordam beradi.",
                options: ["IDS (Intrusion Detection System)", "DNS server", "DHCP server", "Web server"],
                correct: 0
            },
            {
                q: "....... - tarmoq yoki tizim trafigini kuzatib boradi, uni zararli xatti-harakatlar belgilari yoki ma'lum bo'lgan hujum namunalari bor-yo'qligi uchun tahlil qiladi va tahdidlar zarar yetkazishidan oldin ularni bloklash yoki kamaytirish choralarini ko'radi.",
                options: ["IPS (Intrusion Prevention System)", "DHCP server", "Web server", "FTP server"],
                correct: 0
            },
            {
                q: "..... - bu oldindan belgilangan xavfsizlik qoidalariga asoslangan kiruvchi va chiquvchi tarmoq trafigini kuzatuvchi va nazorat qiluvchi tarmoq xavfsizligi qurilmasi yoki dasturiy ilovasi.",
                options: ["Firewall (Tarmoqlararo ekran)", "Switch", "Hub", "Repeater"],
                correct: 0
            },
            {
                q: "...... - bu to'rtta qiymat bilan aniqlangan tarmoq ulanishi: manba tarmoq manzili, manba porti, manzil tarmog'i manzili va manzil porti.",
                options: ["Soket (Socket)", "Frame", "Packet", "Bit"],
                correct: 0
            },
            {
                q: "192.168.1.0 odatda nechilik maskada bo'ladi?",
                options: ["/24 (255.255.255.0)", "/8", "/16", "/32"],
                correct: 0
            },
            {
                q: "192.168.1.243 /24 IP address broadcastini aniqlang?",
                options: ["192.168.1.255", "192.168.1.0", "192.168.1.1", "192.168.1.254"],
                correct: 0
            },
            {
                q: "192.168.1.243 /24 IP address tarmoq manzilini aniqlang?",
                options: ["192.168.1.0", "192.168.1.255", "192.168.1.1", "192.168.0.0"],
                correct: 0
            },
            {
                q: "Hub OSI modelining nechinchi sathida ishlaydi?",
                options: ["1-sath (Fizik sath)", "2-sath", "3-sath", "7-sath"],
                correct: 0
            },
            {
                q: "Kanal sathi tarifi berilgan to'g'ri qatorni ko'rsating.",
                options: ["Bir tarmoq tugunidan ikkinchisiga ma'lumot uzatishni va xatolarni aniqlashni ta'minlaydi", "Internet manzillarini boshqaradi", "Ilovalarga xizmat ko'rsatadi", "Faqat shifrlash bilan shug'ullanadi"],
                correct: 0
            },
            {
                q: "Kanal sathi bu?",
                options: ["OSI modelining 2-sathi - bo'g'inlararo aloqa va xatolarni aniqlashni ta'minlaydi", "OSI modelining 1-sathi", "OSI modelining 7-sathi", "Faqat shifrlash sathi"],
                correct: 0
            },
            {
                q: "Kanal sathida protokollarning qavatlari funksiyasi to'g'ri ko'rsatilgan javobni toping.",
                options: ["LLC (Logical Link Control) va MAC (Media Access Control)", "TCP va UDP", "HTTP va FTP", "DNS va DHCP"],
                correct: 0
            },
            {
                q: "PPP bu - ?",
                options: ["Point-to-Point Protocol - ikki tugun o'rtasida to'g'ridan-to'g'ri aloqa protokoli", "Web protokoli", "Email protokoli", "Fayl uzatish protokoli"],
                correct: 0
            },
            {
                q: "ARP poisoning hujumini kamaytirish choralari qaysilar?",
                options: ["Statik ARP yozuvlari, ARP nazorat vositalari va paket filtrlash", "Faqat parol qo'yish", "Faqat antivirus", "Faqat tezlikni oshirish"],
                correct: 0
            }
        ]
    },

    // ========== QUIZ 8: Aralash savollar (Kanal sathi va boshqalar) ==========
    {
        title: "8-Quiz",
        topic: "Qo'shimcha savollar va ijtimoiy himoya",
        description: "Ijtimoiy himoya, ARP, kanal sathi va boshqa muhim mavzular",
        questions: [
            {
                q: "Ijtimoiy tahdidni kamaytirish uchun chora tadbirlar berilgan javobni toping.",
                options: ["Xodimlarni o'qitish, xavfsizlik siyosati va ogohlantirish dasturlari", "Faqat antivirus o'rnatish", "Faqat firewall sozlash", "Faqat parolni murakkablashtirish"],
                correct: 0
            }
        ]
    }
];

// Bo'sh quiz (8-quiz)ni o'chirish
quizzes.pop();

// ====== QUIZ MANTIG'I ======
let currentQuizIndex = 0;
let currentQuestion = 0;
let score = 0;
let userAnswers = [];
let shuffledQuestions = [];
let completedQuizzes = JSON.parse(localStorage.getItem('completedQuizzes') || '{}');

const selectScreen = document.getElementById('select-screen');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const reviewScreen = document.getElementById('review-screen');

function shuffleOptions(question) {
    const correctText = question.options[question.correct];
    const shuffled = [...question.options].sort(() => Math.random() - 0.5);
    const newCorrect = shuffled.indexOf(correctText);
    return { ...question, options: shuffled, correct: newCorrect };
}

function showScreen(name) {
    [selectScreen, startScreen, quizScreen, resultScreen, reviewScreen].forEach(s => s.classList.remove('active'));
    if (name === 'select') selectScreen.classList.add('active');
    else if (name === 'start') startScreen.classList.add('active');
    else if (name === 'quiz') quizScreen.classList.add('active');
    else if (name === 'result') resultScreen.classList.add('active');
    else if (name === 'review') reviewScreen.classList.add('active');
    window.scrollTo(0, 0);
}

function renderQuizList() {
    const list = document.getElementById('quiz-list');
    list.innerHTML = '';
    quizzes.forEach((quiz, idx) => {
        const completed = completedQuizzes[idx];
        const tile = document.createElement('div');
        tile.className = 'quiz-tile' + (completed ? ' completed' : '');
        tile.onclick = () => openQuizStart(idx);
        const statusText = completed
            ? `Yakunlangan: ${completed.score}/${completed.total} (${completed.percent}%)`
            : 'Boshlanmagan';
        tile.innerHTML = `
            <div class="tile-num">${idx + 1}</div>
            <h3>${quiz.title}: ${quiz.topic}</h3>
            <div class="tile-desc">${quiz.description}</div>
            <div class="tile-meta">
                <span class="tile-count">${quiz.questions.length} ta savol</span>
                <span class="tile-status">${statusText}</span>
            </div>
        `;
        list.appendChild(tile);
    });
}

function openQuizStart(idx) {
    currentQuizIndex = idx;
    const quiz = quizzes[idx];
    document.getElementById('start-title').textContent = quiz.title;
    document.getElementById('start-subtitle').textContent = quiz.topic;
    document.getElementById('total-questions').textContent = quiz.questions.length;
    showScreen('start');
}

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    const quiz = quizzes[currentQuizIndex];
    shuffledQuestions = quiz.questions.map(q => shuffleOptions(q));
    document.getElementById('total-q').textContent = shuffledQuestions.length;
    document.getElementById('quiz-title-bar').textContent = quiz.title + ': ' + quiz.topic;
    showScreen('quiz');
    loadQuestion();
}

function loadQuestion() {
    const q = shuffledQuestions[currentQuestion];
    document.getElementById('current-q').textContent = currentQuestion + 1;
    document.getElementById('current-score').textContent = score;
    document.getElementById('progress-fill').style.width = ((currentQuestion) / shuffledQuestions.length * 100) + '%';
    document.getElementById('question-text').textContent = q.q;

    const container = document.getElementById('options-container');
    container.innerHTML = '';
    q.options.forEach((opt, idx) => {
        const div = document.createElement('div');
        div.className = 'option';
        div.textContent = String.fromCharCode(65 + idx) + '. ' + opt;
        div.onclick = () => selectOption(idx, div);
        container.appendChild(div);
    });

    document.getElementById('feedback').classList.add('hidden');
    document.getElementById('next-btn').classList.add('hidden');
    document.getElementById('finish-btn').classList.add('hidden');
}

function selectOption(idx, element) {
    const q = shuffledQuestions[currentQuestion];
    const options = document.querySelectorAll('.option');
    options.forEach(o => { o.classList.add('disabled'); o.onclick = null; });

    const isCorrect = idx === q.correct;
    userAnswers.push({ question: q, selected: idx, correct: isCorrect });

    if (isCorrect) {
        element.classList.add('correct');
        score++;
        document.getElementById('current-score').textContent = score;
        showFeedback(true, q.options[q.correct]);
    } else {
        element.classList.add('wrong');
        options[q.correct].classList.add('correct');
        showFeedback(false, q.options[q.correct]);
    }

    if (currentQuestion < shuffledQuestions.length - 1) {
        document.getElementById('next-btn').classList.remove('hidden');
    } else {
        document.getElementById('finish-btn').classList.remove('hidden');
    }
}

function showFeedback(correct, answerText) {
    const fb = document.getElementById('feedback');
    fb.classList.remove('hidden', 'correct', 'wrong');
    if (correct) {
        fb.classList.add('correct');
        fb.innerHTML = '<strong>To\'g\'ri javob!</strong>Yaxshi ish.';
    } else {
        fb.classList.add('wrong');
        fb.innerHTML = '<strong>Noto\'g\'ri.</strong>To\'g\'ri javob: ' + answerText;
    }
}

function nextQuestion() {
    currentQuestion++;
    loadQuestion();
}

function finishQuiz() {
    document.getElementById('progress-fill').style.width = '100%';
    document.getElementById('final-score').textContent = score;
    document.getElementById('final-total').textContent = shuffledQuestions.length;
    const percent = Math.round((score / shuffledQuestions.length) * 100);
    document.getElementById('result-percentage').textContent = percent + '%';

    completedQuizzes[currentQuizIndex] = { score, total: shuffledQuestions.length, percent };
    localStorage.setItem('completedQuizzes', JSON.stringify(completedQuizzes));

    const circle = document.querySelector('.result-circle');
    const angle = (score / shuffledQuestions.length) * 360;
    let color1 = '#11998e', color2 = '#38ef7d';
    if (percent < 60) { color1 = '#e74c3c'; color2 = '#f39c12'; }
    else if (percent < 80) { color1 = '#f39c12'; color2 = '#f1c40f'; }
    circle.style.background = `conic-gradient(${color1} 0deg, ${color2} ${angle}deg, #e8eaf0 ${angle}deg)`;

    let msg = '';
    let title = '';
    if (percent >= 90) { title = 'A\'lo natija!'; msg = 'Siz ushbu mavzuni juda yaxshi bilasiz!'; }
    else if (percent >= 80) { title = 'Yaxshi natija!'; msg = 'Bilimingiz yuqori darajada.'; }
    else if (percent >= 60) { title = 'Qoniqarli'; msg = 'Bilimlarni mustahkamlash tavsiya etiladi.'; }
    else if (percent >= 40) { title = 'Yaxshilash kerak'; msg = 'Mavzuni qaytadan o\'rganib chiqing.'; }
    else { title = 'Mehnat qilish kerak'; msg = 'Ushbu mavzularni chuqurroq o\'rganing.'; }

    document.getElementById('result-title').textContent = title;
    document.getElementById('result-message').textContent = msg;
    showScreen('result');
}

function showReview() {
    const container = document.getElementById('review-content');
    container.innerHTML = '';
    const quiz = quizzes[currentQuizIndex];
    document.getElementById('review-title').textContent = quiz.title + ': ' + quiz.topic;

    if (userAnswers.length > 0) {
        userAnswers.forEach((ans, idx) => {
            const div = document.createElement('div');
            div.className = 'review-item ' + (ans.correct ? 'correct' : 'wrong');
            const userAnswerText = ans.question.options[ans.selected];
            const correctAnswerText = ans.question.options[ans.question.correct];
            div.innerHTML = `
                <h3><span class="q-num">${idx+1}-savol:</span> ${ans.question.q}</h3>
                <div class="label">Sizning javobingiz:</div>
                <div class="answer ${ans.correct ? 'correct' : 'wrong'}">${userAnswerText}</div>
                ${!ans.correct ? `<div class="label">To'g'ri javob:</div><div class="answer correct">${correctAnswerText}</div>` : ''}
            `;
            container.appendChild(div);
        });
    } else {
        quiz.questions.forEach((q, idx) => {
            const div = document.createElement('div');
            div.className = 'review-item correct';
            div.innerHTML = `
                <h3><span class="q-num">${idx+1}-savol:</span> ${q.q}</h3>
                <div class="label">To'g'ri javob:</div>
                <div class="answer correct">${q.options[q.correct]}</div>
            `;
            container.appendChild(div);
        });
    }
    showScreen('review');
}

document.getElementById('start-btn').onclick = startQuiz;
document.getElementById('review-btn').onclick = () => { userAnswers = []; showReview(); };
document.getElementById('back-to-select').onclick = () => showScreen('select');
document.getElementById('next-btn').onclick = nextQuestion;
document.getElementById('finish-btn').onclick = finishQuiz;
document.getElementById('exit-btn').onclick = () => {
    if (confirm('Sinovni to\'xtatib, quizlar ro\'yxatiga qaytasizmi? Natija saqlanmaydi.')) {
        renderQuizList();
        showScreen('select');
    }
};
document.getElementById('retry-btn').onclick = startQuiz;
document.getElementById('review-answers-btn').onclick = showReview;
document.getElementById('home-btn').onclick = () => { renderQuizList(); showScreen('select'); };
document.getElementById('back-btn').onclick = () => {
    if (userAnswers.length > 0) showScreen('result');
    else showScreen('start');
};

renderQuizList();
