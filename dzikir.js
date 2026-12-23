// Dzikir dan doa. Teks ayat diambil dari data/; teks hadits dicocokkan ke kitab hadits.
// ar: Arab, x: jumlah baca, smb: sumber, ket: keterangan, min: boleh cukup sekian kali, op: tidak wajib untuk dianggap selesai.
const DZIKIR = [
 {
  "id": "pagi",
  "n": "Dzikir pagi",
  "k": "Dibaca di waktu pagi",
  "isi": [
   {
    "j": "Isti'adzah dan Ayat Kursi",
    "ar": "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ\nاَللّٰهُ لَآ اِلٰهَ اِلَّا هُوَۚ اَلْحَيُّ الْقَيُّوْمُ ەۚ لَا تَأْخُذُهٗ سِنَةٌ وَّلَا نَوْمٌۗ لَهٗ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِۗ مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهٗٓ اِلَّا بِاِذْنِهٖۗ يَعْلَمُ مَا بَيْنَ اَيْدِيْهِمْ وَمَا خَلْفَهُمْۚ وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِّنْ عِلْمِهٖٓ اِلَّا بِمَا شَاۤءَۚ وَسِعَ كُرْسِيُّهُ السَّمٰوٰتِ وَالْاَرْضَۚ وَلَا يَـُٔوْدُهٗ حِفْظُهُمَاۚ وَهُوَ الْعَلِيُّ الْعَظِيْمُ",
    "arti": "Aku berlindung kepada Allah dari godaan syaitan yang terkutuk.\nAllah, tidak ada Ilah (yang berhak diibadahi) melainkan Dia Yang Hidup Kekal lagi terus menerus mengurus (makhluk-Nya); tidak mengantuk dan tidak tidur. Kepunyaan-Nya apa yang ada di langit dan di bumi. Tidak ada yang dapat memberi syafa'at di sisi Allah tanpa izin-Nya. Allah mengetahui apa-apa yang (berada) di hadapan mereka dan di belakang mereka, dan mereka tidak mengetahui apa-apa dari Ilmu Allah melainkan apa yang dikehendaki-Nya. Kursi Allah meliputi langit dan bumi. Dan Allah tidak merasa berat memelihara keduanya, Allah Mahatinggi lagi Mahabesar.",
    "x": 1,
    "smb": "QS. Al-Baqarah: 255. HR. Al-Hakim I/562, Shahiih at-Targhiib wat Tarhiib I/418 no. 662, shahih",
    "ket": "“Barangsiapa yang membaca ayat ini [Ayat Kursi] ketika pagi hari, maka ia dijaga dari (gangguan) jin hingga sore hari. Dan barangsiapa mengucapkannya ketika sore hari, maka ia dijaga dari (gangguan) jin hingga pagi hari.”"
   },
   {
    "j": "Al-Ikhlash",
    "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ هُوَ اللّٰهُ اَحَدٌۚ ۝١ اَللّٰهُ الصَّمَدُۚ ۝٢ لَمْ يَلِدْ وَلَمْ يُوْلَدْۙ ۝٣ وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ ࣖ ۝٤",
    "arti": "Dengan menyebut Nama Allah Yang Maha Pemurah lagi Maha Penyayang. Katakanlah, Dia-lah Allah Yang Maha Esa. Allah adalah (Rabb) yang segala sesuatu bergantung kepada-Nya. Dia tidak beranak dan tidak pula diperanakkan. Dan tidak ada seorang pun yang setara dengan-Nya.",
    "x": 3,
    "smb": "QS. Al-Ikhlash: 1-4. HR. Abu Dawud no. 5082, an-Nasa-i VIII/250, at-Tirmidzi no. 3575, Ahmad V/312. Shahiih at-Tirmidzi no. 2829, Shahiih at-Targhiib wat Tarhiib I/411 no. 649, hasan shahih",
    "ket": "“Barangsiapa membaca tiga surat tersebut setiap pagi dan sore hari, maka (tiga surat tersebut) cukup baginya dari segala sesuatu.”"
   },
   {
    "j": "Al-Falaq",
    "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ اَعُوْذُ بِرَبِّ الْفَلَقِۙ ۝١ مِنْ شَرِّ مَا خَلَقَۙ ۝٢ وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَۙ ۝٣ وَمِنْ شَرِّ النَّفّٰثٰتِ فِى الْعُقَدِۙ ۝٤ وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ ࣖ ۝٥",
    "arti": "Dengan menyebut Nama Allah Yang Maha Pemurah lagi Maha Penyayang. Katakanlah: Aku berlindung kepada Rabb Yang menguasai (waktu) Shubuh dari kejahatan makhluk-Nya. Dan dari kejahatan malam apabila telah gelap gulita. Dan dari kejahatan wanita-wanita tukang sihir yang menghembus pada buhul-buhul. Serta dari kejahatan orang yang dengki apabila dia dengki.",
    "x": 3,
    "smb": "QS. Al-Falaq: 1-5. HR. Abu Dawud no. 5082, an-Nasa-i VIII/250, at-Tirmidzi no. 3575, Ahmad V/312. Shahiih at-Tirmidzi no. 2829, Shahiih at-Targhiib wat Tarhiib I/411 no. 649, hasan shahih",
    "ket": "“Barangsiapa membaca tiga surat tersebut setiap pagi dan sore hari, maka (tiga surat tersebut) cukup baginya dari segala sesuatu.”"
   },
   {
    "j": "An-Naas",
    "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ اَعُوْذُ بِرَبِّ النَّاسِۙ ۝١ مَلِكِ النَّاسِۙ ۝٢ اِلٰهِ النَّاسِۙ ۝٣ مِنْ شَرِّ الْوَسْوَاسِ ەۙ الْخَنَّاسِۖ ۝٤ الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِۙ ۝٥ مِنَ الْجِنَّةِ وَالنَّاسِ ࣖ ۝٦",
    "arti": "Dengan menyebut Nama Allah Yang Maha Pemurah lagi Maha Penyayang. Katakanlah, Aku berlindung kepada Rabb (yang memelihara dan menguasai) manusia. Raja manusia. Sembahan (Ilah) manusia. Dari kejahatan (bisikan) syaitan yang biasa bersembunyi. Yang membisikkan (kejahatan) ke dalam dada-dada manusia. Dari golongan jin dan manusia.",
    "x": 3,
    "smb": "QS. An-Naas: 1-6. HR. Abu Dawud no. 5082, an-Nasa-i VIII/250, at-Tirmidzi no. 3575, Ahmad V/312. Shahiih at-Tirmidzi no. 2829, Shahiih at-Targhiib wat Tarhiib I/411 no. 649, hasan shahih",
    "ket": "“Barangsiapa membaca tiga surat tersebut setiap pagi dan sore hari, maka (tiga surat tersebut) cukup baginya dari segala sesuatu.”"
   },
   {
    "j": "Memasuki waktu pagi",
    "ar": "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
    "arti": "Kami telah memasuki waktu pagi dan kerajaan hanya milik Allah, segala puji hanya milik Allah. Tidak ada Ilah (yang berhak diibadahi dengan benar) kecuali Allah Yang Maha Esa, tiada sekutu bagi-Nya. Bagi-Nya kerajaan dan bagi-Nya pujian. Dia-lah Yang Maha Kuasa atas segala sesuatu. Wahai Rabb, aku mohon kepada-Mu kebaikan di hari ini dan kebaikan sesudahnya. Aku berlindung kepada-Mu dari kejahatan hari ini dan kejahatan sesudahnya. Wahai Rabb, aku berlindung kepada-Mu dari kemalasan dan kejelekan di hari tua. Wahai Rabb, aku berlindung kepada-Mu dari siksaan di Neraka dan siksaan di kubur.",
    "x": 1,
    "smb": "HR. Muslim IV/2088 no. 2723, Abu Dawud no. 5071, at-Tirmidzi no. 3390, shahih"
   },
   {
    "j": "Dengan rahmat-Mu kami hidup",
    "ar": "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
    "arti": "Ya Allah, dengan rahmat dan pertolongan-Mu kami memasuki waktu pagi, dan dengan rahmat dan pertolongan-Mu kami memasuki waktu sore. Dengan rahmat dan kehendak-Mu kami hidup dan dengan rahmat dan kehendak-Mu kami mati. Dan kepada-Mu kebangkitan (bagi semua makhluk).",
    "x": 1,
    "smb": "HR. Al-Bukhari dalam al-Adabul Mufrad (lafazh ini lafazh al-Bukhari), at-Tirmidzi no. 3391, Abu Dawud no. 5068, Ahmad II/354, Ibnu Majah no. 3868. Shahiih al-Adabil Mufrad no. 911, shahih. Lihat pula Silsilah al-Ahaadiits ash-Shahiihah no. 262"
   },
   {
    "j": "Sayyidul istighfar",
    "ar": "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    "arti": "Ya Allah, Engkau adalah Rabb-ku, tidak ada Ilah (yang berhak diibadahi dengan benar) kecuali Engkau, Engkau-lah yang menciptakanku. Aku adalah hamba-Mu. Aku akan setia pada perjanjianku dengan-Mu semampuku. Aku berlindung kepada-Mu dari kejelekan (apa) yang kuperbuat. Aku mengakui nikmat-Mu (yang diberikan) kepadaku dan aku mengakui dosaku, oleh karena itu, ampunilah aku. Sesungguhnya tidak ada yang dapat mengampuni dosa kecuali Engkau.",
    "x": 1,
    "smb": "HR. Al-Bukhari no. 6306, 6323, Ahmad IV/122-125, an-Nasa-i VIII/279-280",
    "ket": "“Barangsiapa membacanya dengan yakin di waktu pagi lalu ia meninggal sebelum masuk waktu sore, maka ia termasuk ahli Surga. Dan barangsiapa membacanya dengan yakin di waktu sore lalu ia meninggal sebelum masuk waktu pagi, maka ia termasuk ahli Surga.”"
   },
   {
    "j": "Mohon keselamatan badan",
    "ar": "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَٰهَ إِلَّا أَنْتَ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَٰهَ إِلَّا أَنْتَ",
    "arti": "Ya Allah, selamatkanlah tubuhku (dari penyakit dan dari apa yang tidak aku inginkan). Ya Allah, selamatkanlah pendengaranku (dari penyakit dan maksiat atau dari apa yang tidak aku inginkan). Ya Allah, selamatkanlah penglihatanku, tidak ada Ilah (yang berhak diibadahi) kecuali Engkau. Ya Allah, sesungguhnya aku berlindung kepada-Mu dari kekufuran dan kefakiran. Aku berlindung kepada-Mu dari siksa kubur, tidak ada Ilah (yang berhak diibadahi) kecuali Engkau.",
    "x": 3,
    "smb": "HR. Al-Bukhari dalam Shahiih al-Adabil Mufrad no. 539, Abu Dawud no. 5090, Ahmad V/42, hasan"
   },
   {
    "j": "Mohon penjagaan dari segala arah",
    "ar": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي",
    "arti": "Ya Allah, sesungguhnya aku memohon kebajikan dan keselamatan di dunia dan akhirat. Ya Allah, sesungguhnya aku memohon kebajikan dan keselamatan dalam agama, dunia, keluarga dan hartaku. Ya Allah, tutupilah auratku (aib dan sesuatu yang tidak layak dilihat orang) dan tentramkanlah aku dari rasa takut. Ya Allah, peliharalah aku dari depan, belakang, kanan, kiri dan dari atasku. Aku berlindung dengan kebesaran-Mu, agar aku tidak disambar dari bawahku (aku berlindung dari dibenamkan ke dalam bumi).",
    "x": 1,
    "smb": "HR. Al-Bukhari dalam al-Adabul Mufrad, Abu Dawud no. 5074, Ibnu Majah no. 3871, al-Hakim I/517-518, Shahiih al-Adabil Mufrad no. 912, shahih"
   },
   {
    "j": "Berlindung dari kejahatan diri",
    "ar": "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ",
    "arti": "Ya Allah Yang Maha mengetahui yang ghaib dan yang nyata, wahai Rabb Pencipta langit dan bumi, Rabb atas segala sesuatu dan Yang Merajainya. Aku bersaksi bahwa tidak ada Ilah (yang berhak diibadahi) kecuali Engkau. Aku berlindung kepada-Mu dari kejahatan diriku, syaitan dan sekutunya, (aku berlindung kepada-Mu) dari berbuat kejelekan atas diriku atau mendorong seorang muslim kepadanya.",
    "x": 1,
    "smb": "HR. At-Tirmidzi no. 3392 dan Abu Dawud no. 5067, lihat Shahiih at-Tirmidzi no. 2071, Shahiih al-Adabil Mufrad no. 914, shahih. Lihat Silsilah al-Ahaadiits ash-Shahiihah no. 2753",
    "ket": "Nabi ﷺ bersabda kepada Abu Bakar ash-Shiddiq radhiyallahu 'anhu: “Ucapkanlah pagi dan petang dan apabila engkau hendak tidur.”"
   },
   {
    "j": "Dengan Nama Allah",
    "ar": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    "arti": "Dengan Nama Allah yang tidak ada bahaya atas Nama-Nya sesuatu di bumi dan tidak pula di langit. Dia-lah Yang Maha Mendengar dan Maha Mengetahui.",
    "x": 3,
    "smb": "HR. At-Tirmidzi no. 3388, Abu Dawud no. 5088, Ahmad no. 446 dan 476 (tahqiq Ahmad Syakir), Ibnu Majah no. 3869. Shahiih Ibni Majah no. 3120, al-Hakim I/513, Shahiih al-Adabil Mufrad no. 513, Shahiih at-Targhiib wat Tarhiib I/413 no. 655, sanadnya shahih",
    "ket": "“Barangsiapa membacanya sebanyak tiga kali ketika pagi dan sore hari, maka tidak ada sesuatu pun yang membahayakan dirinya.”"
   },
   {
    "j": "Aku ridha",
    "ar": "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
    "arti": "Aku rela (ridha) Allah sebagai Rabb-ku (untukku dan orang lain), Islam sebagai agamaku dan Muhammad sebagai Nabiku (yang diutus oleh Allah).",
    "x": 3,
    "smb": "HR. Ahmad IV/337, Abu Dawud no. 5072, at-Tirmidzi no. 3389, Ibnu Majah no. 3870, an-Nasa-i dalam 'Amalul Yaum wal Lailah no. 4 dan Ibnus Sunni no. 68, Shahiih at-Targhiib wat Tarhiib I/415 no. 657, dishahihkan oleh Imam al-Hakim dalam al-Mustadrak I/518 dan disetujui oleh Imam adz-Dzahabi, hasan. Lihat juga Shahiih al-Waabilish Shayyib hal. 170, Zaadul Ma'aad II/372, Silsilah al-Ahaadiits ash-Shahiihah no. 2686",
    "ket": "“Barangsiapa membacanya sebanyak tiga kali ketika pagi dan sore, maka Allah memberikan keridhaan-Nya kepadanya pada hari Kiamat.”"
   },
   {
    "j": "Perbaikilah segala urusanku",
    "ar": "يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
    "arti": "Wahai Rabb Yang Maha Hidup, Wahai Rabb Yang Berdiri Sendiri (tidak butuh segala sesuatu), dengan rahmat-Mu aku meminta pertolongan, perbaikilah segala urusanku dan jangan diserahkan kepadaku meski sekejap mata sekali pun (tanpa mendapat pertolongan dari-Mu).",
    "x": 1,
    "smb": "HR. An-Nasa-i no. 575, al-Bazzar no. 3107, al-Hakim I/545 dan Ibnus Sunni no. 48, lihat Shahiih at-Targhiib wat Tarhiib I/417 no. 661, hasan"
   },
   {
    "j": "Di atas fitrah Islam",
    "ar": "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
    "arti": "Di waktu pagi kami berada di atas fitrah agama Islam, kalimat ikhlas, agama Nabi kami Muhammad dan agama ayah kami, Ibrahim, yang berdiri di atas jalan yang lurus, muslim dan tidak tergolong orang-orang musyrik.",
    "x": 1,
    "smb": "HR. Ahmad III/406, 407, V/123, ad-Darimi II/292 dan Ibnus Sunni dalam 'Amalul Yaum wal Lailah no. 34, Misykaatul Mashaabiih no. 2415, Shahiihul Jaami'ish Shaghiir no. 4674, shahih"
   },
   {
    "j": "Tasbih sebanyak makhluk-Nya",
    "ar": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ",
    "arti": "Mahasuci Allah, aku memuji-Nya sebanyak bilangan makhluk-Nya, Maha Suci Allah sesuai keridhaan-Nya, Maha Suci seberat timbangan 'Arsy-Nya, dan Maha Suci sebanyak tinta (yang menulis) kalimat-Nya.",
    "x": 3,
    "smb": "HR. Muslim no. 2726, Syarh Muslim XVII/44"
   },
   {
    "j": "Ilmu, rizki, dan amal",
    "ar": "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    "arti": "Ya Allah, sesungguhnya aku meminta kepada-Mu ilmu yang bermanfaat, rizki yang halal, dan amalan yang diterima.",
    "x": 1,
    "smb": "HR. Ibnu Majah no. 925, Shahiih Ibni Majah I/152 no. 753 dan Ibnus Sunni dalam 'Amalul Yaum wal Lailah, shahih"
   },
   {
    "j": "Tahlil",
    "ar": "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    "arti": "Tidak ada Ilah (yang berhak diibadahi dengan benar) selain Allah Yang Maha Esa, tidak ada sekutu bagi-Nya. Bagi-Nya kerajaan dan bagi-Nya segala puji. Dan Dia Maha Kuasa atas segala sesuatu.",
    "x": 10,
    "smb": "(1x) HR. Abu Dawud no. 5077, Ibnu Majah no. 3867, Shahiih Jaami'ish Shaghiir no. 6418, Misykaatul Mashaabiih no. 2395, Shahiih at-Targhiib I/414 no. 656, shahih. (10x) HR. Muslim no. 2693, Ahmad V/420, Silsilah al-Ahaadiits ash-Shahiihah no. 113 dan 114, Shahiih at-Targhiib wat Tarhiib I/416 no. 660, shahih",
    "min": 1
   },
   {
    "j": "Tasbih dan tahmid",
    "ar": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    "arti": "Mahasuci Allah, aku memuji-Nya.",
    "x": 100,
    "smb": "HR. Muslim no. 2691 dan no. 2692, Syarh Muslim XVII/17-18, Shahiih at-Targhiib wat Tarhiib I/413 no. 653",
    "ket": "Jumlah yang terbanyak dari dzikir-dzikir Nabi adalah seratus di waktu pagi dan seratus di waktu sore. Adapun riwayat yang menyebutkan sampai seribu adalah munkar, karena haditsnya dha'if. (Silsilah al-Ahaadiits adh-Dha'iifah no. 5296)"
   },
   {
    "j": "Istighfar",
    "ar": "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
    "arti": "Aku memohon ampunan kepada Allah dan bertaubat kepada-Nya.",
    "x": 100,
    "smb": "HR. Al-Bukhari (Fathul Baari XI/101) dan Muslim no. 2702",
    "ket": "Dibaca 100 kali dalam sehari, boleh dicicil."
   }
  ],
  "kred": "Disusun ulang dari “Dzikir Pagi” oleh Ibadurrahman Family (@ibadurrahman.family)."
 },
 {
  "id": "petang",
  "n": "Dzikir petang",
  "k": "Dibaca di waktu sore",
  "isi": [
   {
    "j": "Isti'adzah dan Ayat Kursi",
    "ar": "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ\nاَللّٰهُ لَآ اِلٰهَ اِلَّا هُوَۚ اَلْحَيُّ الْقَيُّوْمُ ەۚ لَا تَأْخُذُهٗ سِنَةٌ وَّلَا نَوْمٌۗ لَهٗ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِۗ مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهٗٓ اِلَّا بِاِذْنِهٖۗ يَعْلَمُ مَا بَيْنَ اَيْدِيْهِمْ وَمَا خَلْفَهُمْۚ وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِّنْ عِلْمِهٖٓ اِلَّا بِمَا شَاۤءَۚ وَسِعَ كُرْسِيُّهُ السَّمٰوٰتِ وَالْاَرْضَۚ وَلَا يَـُٔوْدُهٗ حِفْظُهُمَاۚ وَهُوَ الْعَلِيُّ الْعَظِيْمُ",
    "arti": "Aku berlindung kepada Allah dari godaan syaitan yang terkutuk.\nAllah, tidak ada Ilah (yang berhak diibadahi) melainkan Dia Yang Hidup Kekal lagi terus menerus mengurus (makhluk-Nya); tidak mengantuk dan tidak tidur. Kepunyaan-Nya apa yang ada di langit dan di bumi. Tidak ada yang dapat memberi syafa'at di sisi Allah tanpa izin-Nya. Allah mengetahui apa-apa yang (berada) di hadapan mereka dan di belakang mereka, dan mereka tidak mengetahui apa-apa dari Ilmu Allah melainkan apa yang dikehendaki-Nya. Kursi Allah meliputi langit dan bumi. Dan Allah tidak merasa berat memelihara keduanya, Allah Mahatinggi lagi Mahabesar.",
    "x": 1,
    "smb": "QS. Al-Baqarah: 255. HR. Al-Hakim I/562, Shahiih at-Targhiib wat Tarhiib I/418 no. 662, shahih",
    "ket": "“Barangsiapa yang membaca ayat ini [Ayat Kursi] ketika pagi hari, maka ia dijaga dari (gangguan) jin hingga sore hari. Dan barangsiapa mengucapkannya ketika sore hari, maka ia dijaga dari (gangguan) jin hingga pagi hari.”"
   },
   {
    "j": "Al-Ikhlash",
    "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ هُوَ اللّٰهُ اَحَدٌۚ ۝١ اَللّٰهُ الصَّمَدُۚ ۝٢ لَمْ يَلِدْ وَلَمْ يُوْلَدْۙ ۝٣ وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ ࣖ ۝٤",
    "arti": "Dengan menyebut Nama Allah Yang Maha Pemurah lagi Maha Penyayang. Katakanlah, Dia-lah Allah Yang Maha Esa. Allah adalah (Rabb) yang segala sesuatu bergantung kepada-Nya. Dia tidak beranak dan tidak pula diperanakkan. Dan tidak ada seorang pun yang setara dengan-Nya.",
    "x": 3,
    "smb": "QS. Al-Ikhlash: 1-4. HR. Abu Dawud no. 5082, an-Nasa-i VIII/250, at-Tirmidzi no. 3575, Ahmad V/312. Shahiih at-Tirmidzi no. 2829, Shahiih at-Targhiib wat Tarhiib I/411 no. 649, hasan shahih",
    "ket": "“Barangsiapa membaca tiga surat tersebut setiap pagi dan sore hari, maka (tiga surat tersebut) cukup baginya dari segala sesuatu.”"
   },
   {
    "j": "Al-Falaq",
    "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ اَعُوْذُ بِرَبِّ الْفَلَقِۙ ۝١ مِنْ شَرِّ مَا خَلَقَۙ ۝٢ وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَۙ ۝٣ وَمِنْ شَرِّ النَّفّٰثٰتِ فِى الْعُقَدِۙ ۝٤ وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ ࣖ ۝٥",
    "arti": "Dengan menyebut Nama Allah Yang Maha Pemurah lagi Maha Penyayang. Katakanlah: Aku berlindung kepada Rabb Yang menguasai (waktu) Shubuh dari kejahatan makhluk-Nya. Dan dari kejahatan malam apabila telah gelap gulita. Dan dari kejahatan wanita-wanita tukang sihir yang menghembus pada buhul-buhul. Serta dari kejahatan orang yang dengki apabila dia dengki.",
    "x": 3,
    "smb": "QS. Al-Falaq: 1-5. HR. Abu Dawud no. 5082, an-Nasa-i VIII/250, at-Tirmidzi no. 3575, Ahmad V/312. Shahiih at-Tirmidzi no. 2829, Shahiih at-Targhiib wat Tarhiib I/411 no. 649, hasan shahih",
    "ket": "“Barangsiapa membaca tiga surat tersebut setiap pagi dan sore hari, maka (tiga surat tersebut) cukup baginya dari segala sesuatu.”"
   },
   {
    "j": "An-Naas",
    "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ اَعُوْذُ بِرَبِّ النَّاسِۙ ۝١ مَلِكِ النَّاسِۙ ۝٢ اِلٰهِ النَّاسِۙ ۝٣ مِنْ شَرِّ الْوَسْوَاسِ ەۙ الْخَنَّاسِۖ ۝٤ الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِۙ ۝٥ مِنَ الْجِنَّةِ وَالنَّاسِ ࣖ ۝٦",
    "arti": "Dengan menyebut Nama Allah Yang Maha Pemurah lagi Maha Penyayang. Katakanlah, Aku berlindung kepada Rabb (yang memelihara dan menguasai) manusia. Raja manusia. Sembahan (Ilah) manusia. Dari kejahatan (bisikan) syaitan yang biasa bersembunyi. Yang membisikkan (kejahatan) ke dalam dada-dada manusia. Dari golongan jin dan manusia.",
    "x": 3,
    "smb": "QS. An-Naas: 1-6. HR. Abu Dawud no. 5082, an-Nasa-i VIII/250, at-Tirmidzi no. 3575, Ahmad V/312. Shahiih at-Tirmidzi no. 2829, Shahiih at-Targhiib wat Tarhiib I/411 no. 649, hasan shahih",
    "ket": "“Barangsiapa membaca tiga surat tersebut setiap pagi dan sore hari, maka (tiga surat tersebut) cukup baginya dari segala sesuatu.”"
   },
   {
    "j": "Memasuki waktu sore",
    "ar": "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
    "arti": "Kami telah memasuki waktu sore dan kerajaan hanya milik Allah, segala puji hanya milik Allah. Tidak ada Ilah (yang berhak diibadahi dengan benar) kecuali Allah Yang Mahaesa, tiada sekutu bagi-Nya. Bagi-Nya kerajaan dan bagi-Nya pujian. Dia-lah Yang Mahakuasa atas segala sesuatu. Wahai Rabb, aku mohon kepada-Mu kebaikan di malam ini dan kebaikan sesudahnya. Aku berlindung kepada-Mu dari kejahatan malam ini dan kejahatan sesudahnya. Wahai Rabb, aku berlindung kepada-Mu dari kemalasan dan kejelekan di hari tua. Wahai Rabb, aku berlindung kepada-Mu dari siksaan di Neraka dan siksaan di kubur.",
    "x": 1,
    "smb": "HR. Muslim IV/2088 no. 2723, Abu Dawud no. 5071, at-Tirmidzi no. 3390, shahih"
   },
   {
    "j": "Dengan rahmat-Mu kami hidup",
    "ar": "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
    "arti": "Ya Allah, dengan rahmat dan pertolongan-Mu kami memasuki waktu sore, dan dengan rahmat dan pertolongan-Mu kami memasuki waktu pagi. Dengan rahmat dan kehendak-Mu kami hidup dan dengan rahmat dan kehendak-Mu kami mati. Dan kepada-Mu tempat kembali (bagi semua makhluk).",
    "x": 1,
    "smb": "HR. Al-Bukhari dalam al-Adabul Mufrad (lafazh ini lafazh al-Bukhari), at-Tirmidzi no. 3391, Abu Dawud no. 5068, Ahmad II/354, Ibnu Majah no. 3868. Shahiih al-Adabil Mufrad no. 911, shahih. Lihat pula Silsilah al-Ahaadiits ash-Shahiihah no. 262"
   },
   {
    "j": "Sayyidul istighfar",
    "ar": "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    "arti": "Ya Allah, Engkau adalah Rabb-ku, tidak ada Ilah (yang berhak diibadahi dengan benar) kecuali Engkau, Engkau-lah yang menciptakanku. Aku adalah hamba-Mu. Aku akan setia pada perjanjianku dengan-Mu semampuku. Aku berlindung kepada-Mu dari kejelekan (apa) yang kuperbuat. Aku mengakui nikmat-Mu (yang diberikan) kepadaku dan aku mengakui dosaku, oleh karena itu, ampunilah aku. Sesungguhnya tidak ada yang dapat mengampuni dosa kecuali Engkau.",
    "x": 1,
    "smb": "HR. Al-Bukhari no. 6306, 6323, Ahmad IV/122-125, an-Nasa-i VIII/279-280",
    "ket": "“Barangsiapa membacanya dengan yakin di waktu pagi lalu ia meninggal sebelum masuk waktu sore, maka ia termasuk ahli Surga. Dan barangsiapa membacanya dengan yakin di waktu sore lalu ia meninggal sebelum masuk waktu pagi, maka ia termasuk ahli Surga.”"
   },
   {
    "j": "Mohon keselamatan badan",
    "ar": "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَٰهَ إِلَّا أَنْتَ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَٰهَ إِلَّا أَنْتَ",
    "arti": "Ya Allah, selamatkanlah tubuhku (dari penyakit dan dari apa yang tidak aku inginkan). Ya Allah, selamatkanlah pendengaranku (dari penyakit dan maksiat atau dari apa yang tidak aku inginkan). Ya Allah, selamatkanlah penglihatanku, tidak ada Ilah (yang berhak diibadahi) kecuali Engkau. Ya Allah, sesungguhnya aku berlindung kepada-Mu dari kekufuran dan kefakiran. Aku berlindung kepada-Mu dari siksa kubur, tidak ada Ilah (yang berhak diibadahi) kecuali Engkau.",
    "x": 3,
    "smb": "HR. Al-Bukhari dalam Shahiih al-Adabil Mufrad no. 539, Abu Dawud no. 5090, Ahmad V/42, hasan"
   },
   {
    "j": "Mohon penjagaan dari segala arah",
    "ar": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي",
    "arti": "Ya Allah, sesungguhnya aku memohon kebajikan dan keselamatan di dunia dan akhirat. Ya Allah, sesungguhnya aku memohon kebajikan dan keselamatan dalam agama, dunia, keluarga dan hartaku. Ya Allah, tutupilah auratku (aib dan sesuatu yang tidak layak dilihat orang) dan tentramkanlah aku dari rasa takut. Ya Allah, peliharalah aku dari depan, belakang, kanan, kiri dan dari atasku. Aku berlindung dengan kebesaran-Mu, agar aku tidak disambar dari bawahku (aku berlindung dari dibenamkan ke dalam bumi).",
    "x": 1,
    "smb": "HR. Al-Bukhari dalam al-Adabul Mufrad, Abu Dawud no. 5074, Ibnu Majah no. 3871, al-Hakim I/517-518, Shahiih al-Adabil Mufrad no. 912, shahih"
   },
   {
    "j": "Berlindung dari kejahatan diri",
    "ar": "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ",
    "arti": "Ya Allah Yang Maha mengetahui yang ghaib dan yang nyata, wahai Rabb Pencipta langit dan bumi, Rabb atas segala sesuatu dan Yang Merajainya. Aku bersaksi bahwa tidak ada Ilah (yang berhak diibadahi) kecuali Engkau. Aku berlindung kepada-Mu dari kejahatan diriku, syaitan dan sekutunya, (aku berlindung kepada-Mu) dari berbuat kejelekan atas diriku atau mendorong seorang muslim kepadanya.",
    "x": 1,
    "smb": "HR. At-Tirmidzi no. 3392 dan Abu Dawud no. 5067, lihat Shahiih at-Tirmidzi no. 2071, Shahiih al-Adabil Mufrad no. 914, shahih. Lihat Silsilah al-Ahaadiits ash-Shahiihah no. 2753",
    "ket": "Nabi ﷺ bersabda kepada Abu Bakar ash-Shiddiq radhiyallahu 'anhu: “Ucapkanlah pagi dan petang dan apabila engkau hendak tidur.”"
   },
   {
    "j": "Dengan Nama Allah",
    "ar": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    "arti": "Dengan Nama Allah yang tidak ada bahaya atas Nama-Nya sesuatu di bumi dan tidak pula di langit. Dia-lah Yang Maha Mendengar dan Maha Mengetahui.",
    "x": 3,
    "smb": "HR. At-Tirmidzi no. 3388, Abu Dawud no. 5088, Ahmad no. 446 dan 476 (tahqiq Ahmad Syakir), Ibnu Majah no. 3869. Shahiih Ibni Majah no. 3120, al-Hakim I/513, Shahiih al-Adabil Mufrad no. 513, Shahiih at-Targhiib wat Tarhiib I/413 no. 655, sanadnya shahih",
    "ket": "“Barangsiapa membacanya sebanyak tiga kali ketika pagi dan sore hari, maka tidak ada sesuatu pun yang membahayakan dirinya.”"
   },
   {
    "j": "Aku ridha",
    "ar": "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
    "arti": "Aku rela (ridha) Allah sebagai Rabb-ku (untukku dan orang lain), Islam sebagai agamaku dan Muhammad sebagai Nabiku (yang diutus oleh Allah).",
    "x": 3,
    "smb": "HR. Ahmad IV/337, Abu Dawud no. 5072, at-Tirmidzi no. 3389, Ibnu Majah no. 3870, an-Nasa-i dalam 'Amalul Yaum wal Lailah no. 4 dan Ibnus Sunni no. 68, Shahiih at-Targhiib wat Tarhiib I/415 no. 657, dishahihkan oleh Imam al-Hakim dalam al-Mustadrak I/518 dan disetujui oleh Imam adz-Dzahabi, hasan. Lihat juga Shahiih al-Waabilish Shayyib hal. 170, Zaadul Ma'aad II/372, Silsilah al-Ahaadiits ash-Shahiihah no. 2686",
    "ket": "“Barangsiapa membacanya sebanyak tiga kali ketika pagi dan sore, maka Allah memberikan keridhaan-Nya kepadanya pada hari Kiamat.”"
   },
   {
    "j": "Perbaikilah segala urusanku",
    "ar": "يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
    "arti": "Wahai Rabb Yang Maha Hidup, Wahai Rabb Yang Berdiri Sendiri (tidak butuh segala sesuatu), dengan rahmat-Mu aku meminta pertolongan, perbaikilah segala urusanku dan jangan diserahkan kepadaku meski sekejap mata sekali pun (tanpa mendapat pertolongan dari-Mu).",
    "x": 1,
    "smb": "HR. An-Nasa-i no. 575, al-Bazzar no. 3107, al-Hakim I/545 dan Ibnus Sunni no. 48, lihat Shahiih at-Targhiib wat Tarhiib I/417 no. 661, hasan"
   },
   {
    "j": "Di atas fitrah Islam",
    "ar": "أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
    "arti": "Di waktu sore kami berada di atas fitrah agama Islam, kalimat ikhlas, agama Nabi kami Muhammad shalallaahu 'alaihi wasallam dan agama ayah kami, Ibrahim, yang berdiri di atas jalan yang lurus, muslim dan tidak tergolong orang-orang musyrik.",
    "x": 1,
    "smb": "HR. Ahmad III/406, 407, V/123, ad-Darimi II/292 dan Ibnus Sunni dalam 'Amalul Yaum wal Lailah no. 34, Misykaatul Mashaabiih no. 2415, Shahiihul Jaami'ish Shaghiir no. 4674, shahih"
   },
   {
    "j": "Tahlil",
    "ar": "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    "arti": "Tidak ada Ilah (yang berhak diibadahi dengan benar) selain Allah Yang Maha Esa, tidak ada sekutu bagi-Nya. Bagi-Nya kerajaan dan bagi-Nya segala puji. Dan Dia Maha Kuasa atas segala sesuatu.",
    "x": 10,
    "smb": "(1x) HR. Abu Dawud no. 5077, Ibnu Majah no. 3867, Shahiih Jaami'ish Shaghiir no. 6418, Misykaatul Mashaabiih no. 2395, Shahiih at-Targhiib I/414 no. 656, shahih. (10x) HR. Muslim no. 2693, Ahmad V/420, Silsilah al-Ahaadiits ash-Shahiihah no. 113 dan 114, Shahiih at-Targhiib wat Tarhiib I/416 no. 660, shahih",
    "min": 1
   },
   {
    "j": "Tasbih dan tahmid",
    "ar": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    "arti": "Mahasuci Allah, aku memuji-Nya.",
    "x": 100,
    "smb": "HR. Muslim no. 2691 dan no. 2692, Syarh Muslim XVII/17-18, Shahiih at-Targhiib wat Tarhiib I/413 no. 653",
    "ket": "Jumlah yang terbanyak dari dzikir-dzikir Nabi adalah seratus di waktu pagi dan seratus di waktu sore. Adapun riwayat yang menyebutkan sampai seribu adalah munkar, karena haditsnya dha'if. (Silsilah al-Ahaadiits adh-Dha'iifah no. 5296)"
   },
   {
    "j": "Berlindung dengan kalimat Allah",
    "ar": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    "arti": "Aku berlindung dengan kalimat-kalimat Allah yang sempurna, dari kejahatan sesuatu yang diciptakan-Nya.",
    "x": 3,
    "smb": "HR. Ahmad II/290, an-Nasa-i dalam 'Amalul Yaum wal Lailah no. 590, Shahiih at-Targhiib wat Tarhiib I/412 no. 652, Shahiihul Jaami'ish Shaghiir no. 6427"
   }
  ],
  "kred": "Disusun ulang dari “Dzikir Petang” oleh Ibadurrahman Family (@ibadurrahman.family)."
 },
 {
  "id": "wajib",
  "n": "Setelah shalat wajib",
  "k": "Dari istighfar sampai Ayat Kursi",
  "isi": [
   {
    "j": "Istighfar",
    "ar": "أَسْتَغْفِرُ اللَّهَ",
    "arti": "Aku memohon ampun kepada Allah.",
    "x": 3,
    "smb": "HR. Muslim no. 591",
    "ket": "Dibaca tepat setelah salam."
   },
   {
    "j": "Engkaulah As-Salam",
    "ar": "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
    "arti": "Ya Allah, Engkau Maha Pemberi keselamatan, dan dari-Mu keselamatan. Mahaberkah Engkau, wahai Rabb Pemilik keagungan dan kemuliaan.",
    "x": 1,
    "smb": "HR. Muslim no. 591"
   },
   {
    "j": "Tidak ada yang dapat menghalangi pemberian-Mu",
    "ar": "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ",
    "arti": "Tidak ada yang berhak disembah selain Allah semata, tidak ada sekutu bagi-Nya. Milik-Nya kerajaan dan segala puji, dan Dia Mahakuasa atas segala sesuatu. Ya Allah, tidak ada yang dapat menghalangi apa yang Engkau beri, dan tidak ada yang dapat memberi apa yang Engkau halangi. Kekayaan seseorang tidak akan bermanfaat baginya di hadapan-Mu.",
    "x": 1,
    "smb": "HR. Al-Bukhari no. 844, Muslim no. 593"
   },
   {
    "j": "Memurnikan agama untuk-Nya",
    "ar": "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ، وَلَا نَعْبُدُ إِلَّا إِيَّاهُ، لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ، لَا إِلَٰهَ إِلَّا اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الْكَافِرُونَ",
    "arti": "Tidak ada yang berhak disembah selain Allah semata, tidak ada sekutu bagi-Nya. Milik-Nya kerajaan dan segala puji, dan Dia Mahakuasa atas segala sesuatu. Tidak ada daya dan kekuatan kecuali dengan pertolongan Allah. Tidak ada yang berhak disembah selain Allah, dan kami tidak beribadah kecuali kepada-Nya. Milik-Nya nikmat, karunia, dan pujian yang baik. Tidak ada yang berhak disembah selain Allah, dengan memurnikan agama untuk-Nya, meskipun orang-orang kafir tidak menyukainya.",
    "x": 1,
    "smb": "HR. Muslim no. 594"
   },
   {
    "j": "Tasbih",
    "ar": "سُبْحَانَ اللَّهِ",
    "arti": "Mahasuci Allah.",
    "x": 33,
    "smb": "HR. Muslim no. 597"
   },
   {
    "j": "Tahmid",
    "ar": "الْحَمْدُ لِلَّهِ",
    "arti": "Segala puji bagi Allah.",
    "x": 33,
    "smb": "HR. Muslim no. 597"
   },
   {
    "j": "Takbir",
    "ar": "اللَّهُ أَكْبَرُ",
    "arti": "Allah Mahabesar.",
    "x": 33,
    "smb": "HR. Muslim no. 597"
   },
   {
    "j": "Penggenap seratus",
    "ar": "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    "arti": "Tidak ada yang berhak disembah selain Allah semata, tidak ada sekutu bagi-Nya. Milik-Nya kerajaan dan segala puji, dan Dia Mahakuasa atas segala sesuatu.",
    "x": 1,
    "smb": "HR. Muslim no. 597",
    "ket": "Siapa yang membaca tasbih, tahmid, dan takbir masing-masing 33 kali lalu menggenapkannya dengan bacaan ini, diampuni kesalahannya walaupun sebanyak buih di lautan."
   },
   {
    "j": "Ayat Kursi",
    "ar": "اَللّٰهُ لَآ اِلٰهَ اِلَّا هُوَۚ اَلْحَيُّ الْقَيُّوْمُ ەۚ لَا تَأْخُذُهٗ سِنَةٌ وَّلَا نَوْمٌۗ لَهٗ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِۗ مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهٗٓ اِلَّا بِاِذْنِهٖۗ يَعْلَمُ مَا بَيْنَ اَيْدِيْهِمْ وَمَا خَلْفَهُمْۚ وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِّنْ عِلْمِهٖٓ اِلَّا بِمَا شَاۤءَۚ وَسِعَ كُرْسِيُّهُ السَّمٰوٰتِ وَالْاَرْضَۚ وَلَا يَـُٔوْدُهٗ حِفْظُهُمَاۚ وَهُوَ الْعَلِيُّ الْعَظِيْمُ",
    "arti": "Allah, tidak ada Ilah (yang berhak diibadahi) melainkan Dia Yang Hidup Kekal lagi terus menerus mengurus (makhluk-Nya); tidak mengantuk dan tidak tidur. Kepunyaan-Nya apa yang ada di langit dan di bumi. Tidak ada yang dapat memberi syafa'at di sisi Allah tanpa izin-Nya. Allah mengetahui apa-apa yang (berada) di hadapan mereka dan di belakang mereka, dan mereka tidak mengetahui apa-apa dari Ilmu Allah melainkan apa yang dikehendaki-Nya. Kursi Allah meliputi langit dan bumi. Dan Allah tidak merasa berat memelihara keduanya, Allah Mahatinggi lagi Mahabesar.",
    "x": 1,
    "smb": "QS. Al-Baqarah: 255. HR. An-Nasa-i dalam as-Sunan al-Kubra no. 9928, dishahihkan Al-Albani dalam Shahiihul Jaami' no. 6464",
    "ket": "Siapa yang membacanya setiap selesai shalat wajib, tidak ada yang menghalanginya masuk surga selain kematian."
   },
   {
    "j": "Al-Ikhlash",
    "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ هُوَ اللّٰهُ اَحَدٌۚ ۝١ اَللّٰهُ الصَّمَدُۚ ۝٢ لَمْ يَلِدْ وَلَمْ يُوْلَدْۙ ۝٣ وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ ࣖ ۝٤",
    "arti": "Dengan menyebut Nama Allah Yang Maha Pemurah lagi Maha Penyayang. Katakanlah, Dia-lah Allah Yang Maha Esa. Allah adalah (Rabb) yang segala sesuatu bergantung kepada-Nya. Dia tidak beranak dan tidak pula diperanakkan. Dan tidak ada seorang pun yang setara dengan-Nya.",
    "x": 1,
    "smb": "HR. Abu Dawud no. 1523, an-Nasa-i no. 1336, dishahihkan Al-Albani"
   },
   {
    "j": "Al-Falaq",
    "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ اَعُوْذُ بِرَبِّ الْفَلَقِۙ ۝١ مِنْ شَرِّ مَا خَلَقَۙ ۝٢ وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَۙ ۝٣ وَمِنْ شَرِّ النَّفّٰثٰتِ فِى الْعُقَدِۙ ۝٤ وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ ࣖ ۝٥",
    "arti": "Dengan menyebut Nama Allah Yang Maha Pemurah lagi Maha Penyayang. Katakanlah: Aku berlindung kepada Rabb Yang menguasai (waktu) Shubuh dari kejahatan makhluk-Nya. Dan dari kejahatan malam apabila telah gelap gulita. Dan dari kejahatan wanita-wanita tukang sihir yang menghembus pada buhul-buhul. Serta dari kejahatan orang yang dengki apabila dia dengki.",
    "x": 1,
    "smb": "HR. Abu Dawud no. 1523, an-Nasa-i no. 1336, dishahihkan Al-Albani"
   },
   {
    "j": "An-Naas",
    "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\nقُلْ اَعُوْذُ بِرَبِّ النَّاسِۙ ۝١ مَلِكِ النَّاسِۙ ۝٢ اِلٰهِ النَّاسِۙ ۝٣ مِنْ شَرِّ الْوَسْوَاسِ ەۙ الْخَنَّاسِۖ ۝٤ الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِۙ ۝٥ مِنَ الْجِنَّةِ وَالنَّاسِ ࣖ ۝٦",
    "arti": "Dengan menyebut Nama Allah Yang Maha Pemurah lagi Maha Penyayang. Katakanlah, Aku berlindung kepada Rabb (yang memelihara dan menguasai) manusia. Raja manusia. Sembahan (Ilah) manusia. Dari kejahatan (bisikan) syaitan yang biasa bersembunyi. Yang membisikkan (kejahatan) ke dalam dada-dada manusia. Dari golongan jin dan manusia.",
    "x": 1,
    "smb": "HR. Abu Dawud no. 1523, an-Nasa-i no. 1336, dishahihkan Al-Albani"
   },
   {
    "j": "Mohon bantuan untuk beribadah",
    "ar": "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    "arti": "Ya Allah, tolonglah aku untuk berdzikir kepada-Mu, bersyukur kepada-Mu, dan beribadah kepada-Mu dengan baik.",
    "x": 1,
    "smb": "HR. Abu Dawud no. 1522, dishahihkan Al-Albani",
    "ket": "Wasiat Nabi ﷺ kepada Mu'adz bin Jabal agar tidak meninggalkannya di akhir setiap shalat. Sebagian ulama menjelaskan letaknya sebelum salam, sebagian lagi sesudahnya."
   },
   {
    "j": "Tambahan setelah Subuh dan Maghrib",
    "ar": "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    "arti": "Tidak ada yang berhak disembah selain Allah semata, tidak ada sekutu bagi-Nya. Milik-Nya kerajaan dan segala puji. Dia yang menghidupkan dan mematikan, dan Dia Mahakuasa atas segala sesuatu.",
    "x": 10,
    "smb": "HR. At-Tirmidzi no. 3474 (beliau berkata: hasan gharib shahih), Ahmad IV/227",
    "op": 1
   },
   {
    "j": "Tambahan setelah Subuh",
    "ar": "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
    "arti": "Ya Allah, aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang baik, dan amal yang diterima.",
    "x": 1,
    "smb": "HR. Ibnu Majah no. 925, dishahihkan Al-Albani",
    "op": 1
   }
  ]
 },
 {
  "id": "dhuha",
  "n": "Setelah shalat Dhuha",
  "k": "Istighfar dan tobat",
  "isi": [
   {
    "j": "Istighfar dan tobat setelah Dhuha",
    "ar": "اللَّهُمَّ اغْفِرْ لِي وَتُبْ عَلَيَّ، إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ",
    "arti": "Ya Allah, ampunilah aku dan terimalah tobatku. Sesungguhnya Engkau Maha Penerima tobat lagi Maha Penyayang.",
    "x": 100,
    "smb": "HR. Al-Bukhari dalam al-Adabul Mufrad no. 619, dishahihkan Al-Albani",
    "ket": "Aisyah radhiyallahu 'anha menceritakan bahwa Rasulullah ﷺ shalat Dhuha, lalu membaca doa ini sampai seratus kali."
   }
  ],
  "cat": "Doa populer “Allahumma innadh dhuha-a dhuha-uka…” sengaja tidak dimasukkan, karena tidak ditemukan sebagai hadits Nabi ﷺ. Berdoa dengan kalimat sendiri tetap boleh."
 },
 {
  "id": "tahajud",
  "n": "Tahajud dan Witir",
  "k": "Doa pembuka, qunut, dan penutup",
  "isi": [
   {
    "j": "Doa pembuka shalat malam",
    "ar": "اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ قَيِّمُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ لَكَ مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، وَلَكَ الْحَمْدُ أَنْتَ نُورُ السَّمَاوَاتِ وَالْأَرْضِ، وَلَكَ الْحَمْدُ أَنْتَ الْحَقُّ، وَوَعْدُكَ الْحَقُّ، وَلِقَاؤُكَ حَقٌّ، وَقَوْلُكَ حَقٌّ، وَالْجَنَّةُ حَقٌّ، وَالنَّارُ حَقٌّ، وَالنَّبِيُّونَ حَقٌّ، وَمُحَمَّدٌ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ حَقٌّ، وَالسَّاعَةُ حَقٌّ، اللَّهُمَّ لَكَ أَسْلَمْتُ، وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وَإِلَيْكَ أَنَبْتُ، وَبِكَ خَاصَمْتُ، وَإِلَيْكَ حَاكَمْتُ، فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ، لَا إِلَٰهَ إِلَّا أَنْتَ",
    "arti": "Ya Allah, bagi-Mu segala puji, Engkau yang mengurus langit, bumi, dan semua yang ada di dalamnya. Bagi-Mu segala puji, milik-Mu kerajaan langit, bumi, dan semua yang ada di dalamnya. Bagi-Mu segala puji, Engkau cahaya langit dan bumi. Bagi-Mu segala puji, Engkau Mahabenar, janji-Mu benar, perjumpaan dengan-Mu benar, firman-Mu benar, surga itu benar, neraka itu benar, para nabi itu benar, Muhammad ﷺ itu benar, dan hari Kiamat itu benar. Ya Allah, kepada-Mu aku berserah diri, kepada-Mu aku beriman, kepada-Mu aku bertawakal, kepada-Mu aku kembali, dengan-Mu aku menghadapi lawan, dan kepada-Mu aku berhukum. Maka ampunilah dosaku yang telah lalu dan yang akan datang, yang kusembunyikan dan yang kutampakkan. Engkau yang mendahulukan dan Engkau yang mengakhirkan. Tidak ada yang berhak disembah selain Engkau.",
    "x": 1,
    "smb": "HR. Al-Bukhari no. 1120, Muslim no. 769",
    "ket": "Dibaca Nabi ﷺ ketika bangun untuk shalat Tahajud."
   },
   {
    "j": "Mohon petunjuk pada kebenaran",
    "ar": "اللَّهُمَّ رَبَّ جِبْرَائِيلَ وَمِيكَائِيلَ وَإِسْرَافِيلَ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، أَنْتَ تَحْكُمُ بَيْنَ عِبَادِكَ فِيمَا كَانُوا فِيهِ يَخْتَلِفُونَ، اهْدِنِي لِمَا اخْتُلِفَ فِيهِ مِنَ الْحَقِّ بِإِذْنِكَ، إِنَّكَ تَهْدِي مَنْ تَشَاءُ إِلَى صِرَاطٍ مُسْتَقِيمٍ",
    "arti": "Ya Allah, Rabb Jibril, Mikail, dan Israfil, Pencipta langit dan bumi, Yang mengetahui yang gaib dan yang nyata. Engkau yang memutuskan di antara hamba-hamba-Mu tentang apa yang mereka perselisihkan. Tunjukilah aku pada kebenaran dalam hal yang diperselisihkan, dengan izin-Mu. Sesungguhnya Engkau memberi petunjuk kepada siapa yang Engkau kehendaki ke jalan yang lurus.",
    "x": 1,
    "smb": "HR. Muslim no. 770",
    "ket": "Pilihan lain doa istiftah (pembuka) shalat malam. Cukup salah satu."
   },
   {
    "j": "Qunut Witir",
    "ar": "اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، إِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، وَلَا يَعِزُّ مَنْ عَادَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ",
    "arti": "Ya Allah, berilah aku petunjuk bersama orang yang Engkau beri petunjuk, berilah aku keselamatan bersama orang yang Engkau beri keselamatan, uruslah aku bersama orang yang Engkau urus, berkahilah apa yang Engkau berikan kepadaku, dan lindungilah aku dari keburukan yang Engkau tetapkan. Sesungguhnya Engkau yang menetapkan dan tidak ada yang menetapkan atas-Mu. Tidak akan hina orang yang Engkau tolong, dan tidak akan mulia orang yang Engkau musuhi. Mahaberkah Engkau, wahai Rabb kami, dan Mahatinggi.",
    "x": 1,
    "smb": "HR. Abu Dawud no. 1425, at-Tirmidzi no. 464, an-Nasa-i no. 1745, dishahihkan Al-Albani",
    "ket": "Diajarkan Nabi ﷺ kepada Al-Hasan bin Ali untuk dibaca dalam shalat Witir."
   },
   {
    "j": "Setelah salam Witir",
    "ar": "سُبْحَانَ الْمَلِكِ الْقُدُّوسِ",
    "arti": "Mahasuci Allah, Raja Yang Mahasuci.",
    "x": 3,
    "smb": "HR. Abu Dawud no. 1430, an-Nasa-i no. 1699, dishahihkan Al-Albani",
    "ket": "Bacaan ketiga dipanjangkan."
   },
   {
    "j": "Di akhir Witir",
    "ar": "اللَّهُمَّ إِنِّي أَعُوذُ بِرِضَاكَ مِنْ سَخَطِكَ، وَأَعُوذُ بِمُعَافَاتِكَ مِنْ عُقُوبَتِكَ، وَأَعُوذُ بِكَ مِنْكَ، لَا أُحْصِي ثَنَاءً عَلَيْكَ، أَنْتَ كَمَا أَثْنَيْتَ عَلَى نَفْسِكَ",
    "arti": "Ya Allah, aku berlindung dengan keridhaan-Mu dari kemurkaan-Mu, dengan maaf-Mu dari hukuman-Mu, dan dengan-Mu dari (azab)-Mu. Aku tidak mampu menghitung pujian untuk-Mu. Engkau sebagaimana Engkau memuji diri-Mu sendiri.",
    "x": 1,
    "smb": "HR. Abu Dawud no. 1427, at-Tirmidzi no. 3566, dishahihkan Al-Albani"
   }
  ]
 },
 {
  "id": "istikharah",
  "n": "Istikharah",
  "k": "Saat bimbang memilih",
  "isi": [
   {
    "j": "Doa istikharah",
    "ar": "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ، اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَٰذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَٰذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي بِهِ",
    "arti": "Ya Allah, aku memohon pilihan kepada-Mu dengan ilmu-Mu, aku memohon kemampuan dengan kekuasaan-Mu, dan aku memohon karunia-Mu yang agung. Sesungguhnya Engkau Mahakuasa sedangkan aku tidak, Engkau mengetahui sedangkan aku tidak, dan Engkau Maha Mengetahui yang gaib. Ya Allah, jika Engkau mengetahui bahwa urusan ini baik bagiku dalam agamaku, kehidupanku, dan akhir urusanku, maka takdirkanlah ia untukku, mudahkanlah, lalu berkahilah aku padanya. Dan jika Engkau mengetahui bahwa urusan ini buruk bagiku dalam agamaku, kehidupanku, dan akhir urusanku, maka palingkanlah ia dariku dan palingkanlah aku darinya. Takdirkanlah kebaikan untukku di mana pun ia berada, lalu jadikanlah aku ridha dengannya.",
    "x": 1,
    "smb": "HR. Al-Bukhari no. 1166 dan 6382",
    "ket": "Shalat sunnah dua rakaat dulu, lalu baca doa ini. Pada kata هَٰذَا الْأَمْرَ (urusan ini), sebutkan urusan yang sedang kamu mintakan pilihan."
   }
  ]
 },
 {
  "id": "wudhu",
  "n": "Wudhu dan adzan",
  "k": "Sebelum shalat",
  "isi": [
   {
    "j": "Setelah wudhu",
    "ar": "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    "arti": "Aku bersaksi bahwa tidak ada yang berhak disembah selain Allah semata, tidak ada sekutu bagi-Nya, dan aku bersaksi bahwa Muhammad adalah hamba dan utusan-Nya.",
    "x": 1,
    "smb": "HR. Muslim no. 234",
    "ket": "Dibukakan baginya delapan pintu surga, ia masuk dari pintu mana saja yang ia kehendaki."
   },
   {
    "j": "Tambahan setelah wudhu",
    "ar": "اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ",
    "arti": "Ya Allah, jadikanlah aku termasuk orang-orang yang bertobat dan jadikanlah aku termasuk orang-orang yang menyucikan diri.",
    "x": 1,
    "smb": "HR. At-Tirmidzi no. 55. Dishahihkan Al-Albani, sedangkan at-Tirmidzi sendiri memberi catatan pada sanadnya"
   },
   {
    "j": "Setelah adzan",
    "ar": "اللَّهُمَّ رَبَّ هَٰذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ",
    "arti": "Ya Allah, Rabb pemilik seruan yang sempurna ini dan shalat yang akan didirikan, berikanlah kepada Muhammad al-wasilah dan keutamaan, dan bangkitkanlah beliau pada kedudukan terpuji yang telah Engkau janjikan.",
    "x": 1,
    "smb": "HR. Al-Bukhari no. 614",
    "ket": "Siapa yang membacanya setelah mendengar adzan, ia mendapat syafaat Nabi ﷺ pada hari Kiamat."
   }
  ]
 },
 {
  "id": "tidur",
  "n": "Tidur dan bangun",
  "k": "Penutup dan pembuka hari",
  "isi": [
   {
    "j": "Sebelum tidur",
    "ar": "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    "arti": "Dengan nama-Mu, ya Allah, aku mati dan aku hidup.",
    "x": 1,
    "smb": "HR. Al-Bukhari no. 6324"
   },
   {
    "j": "Bangun tidur",
    "ar": "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    "arti": "Segala puji bagi Allah yang menghidupkan kami setelah mematikan kami, dan kepada-Nya kami dibangkitkan.",
    "x": 1,
    "smb": "HR. Al-Bukhari no. 6312"
   }
  ]
 },
 {
  "id": "gelisah",
  "n": "Saat hati gelisah",
  "k": "Cemas, sedih, dan kesusahan",
  "isi": [
   {
    "j": "Saat cemas dan sedih",
    "ar": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ",
    "arti": "Ya Allah, aku berlindung kepada-Mu dari kecemasan dan kesedihan, dari kelemahan dan kemalasan, dari sifat pengecut dan kikir, dari lilitan utang, dan dari penindasan orang.",
    "x": 1,
    "smb": "HR. Al-Bukhari no. 6369"
   },
   {
    "j": "Saat kesusahan",
    "ar": "لَا إِلَٰهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَٰهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَٰهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ",
    "arti": "Tidak ada yang berhak disembah selain Allah Yang Mahaagung lagi Maha Penyantun. Tidak ada yang berhak disembah selain Allah, Rabb Arsy yang agung. Tidak ada yang berhak disembah selain Allah, Rabb langit, Rabb bumi, dan Rabb Arsy yang mulia.",
    "x": 1,
    "smb": "HR. Al-Bukhari no. 6346, Muslim no. 2730"
   },
   {
    "j": "Doa Nabi Yunus",
    "ar": "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    "arti": "Tidak ada yang berhak disembah selain Engkau. Mahasuci Engkau, sungguh aku termasuk orang-orang yang zalim.",
    "x": 1,
    "smb": "QS. Al-Anbiya: 87. HR. At-Tirmidzi no. 3505, dishahihkan Al-Albani",
    "ket": "Tidaklah seorang muslim berdoa dengannya dalam suatu urusan, melainkan Allah mengabulkannya."
   }
  ]
 },
 {
  "id": "quran",
  "n": "Doa dari Al-Qur'an",
  "k": "Untuk diri dan keluarga",
  "isi": [
   {
    "j": "Kebaikan dunia dan akhirat",
    "ar": "رَبَّنَآ اٰتِنَا فِى الدُّنْيَا حَسَنَةً وَّفِى الْاٰخِرَةِ حَسَنَةً وَّقِنَا عَذَابَ النَّارِ",
    "arti": "Ya Rabb kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari azab neraka.",
    "x": 1,
    "smb": "QS. Al-Baqarah: 201. HR. Al-Bukhari no. 4522 dan 6389",
    "ket": "Doa yang paling sering dibaca Nabi ﷺ."
   },
   {
    "j": "Keteguhan hati",
    "ar": "رَبَّنَا لَا تُزِغْ قُلُوْبَنَا بَعْدَ اِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَّدُنْكَ رَحْمَةًۚ اِنَّكَ اَنْتَ الْوَهَّابُ",
    "arti": "Ya Rabb kami, janganlah Engkau condongkan hati kami pada kesesatan setelah Engkau memberi kami petunjuk, dan karuniakanlah kepada kami rahmat dari sisi-Mu. Sesungguhnya Engkau Maha Pemberi.",
    "x": 1,
    "smb": "QS. Ali 'Imran: 8"
   },
   {
    "j": "Untuk kedua orang tua",
    "ar": "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيٰنِيْ صَغِيْرًاۗ",
    "arti": "Wahai Rabb-ku, sayangilah keduanya sebagaimana mereka berdua telah mendidikku pada waktu kecil.",
    "x": 1,
    "smb": "QS. Al-Isra: 24"
   },
   {
    "j": "Untuk keluarga",
    "ar": "رَبَّنَا هَبْ لَنَا مِنْ اَزْوَاجِنَا وَذُرِّيّٰتِنَا قُرَّةَ اَعْيُنٍ وَّاجْعَلْنَا لِلْمُتَّقِيْنَ اِمَامًا",
    "arti": "Ya Rabb kami, anugerahkanlah kepada kami pasangan dan keturunan sebagai penyejuk mata, dan jadikanlah kami pemimpin bagi orang-orang yang bertakwa.",
    "x": 1,
    "smb": "QS. Al-Furqan: 74"
   },
   {
    "j": "Dimudahkan urusan",
    "ar": "رَبِّ اشْرَحْ لِيْ صَدْرِيْۙ ۝٢٥ وَيَسِّرْ لِيْٓ اَمْرِيْۙ ۝٢٦",
    "arti": "Wahai Rabb-ku, lapangkanlah dadaku dan mudahkanlah urusanku.",
    "x": 1,
    "smb": "QS. Taha: 25-26"
   }
  ]
 }
];
