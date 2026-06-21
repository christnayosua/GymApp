// Exercise and Split Database for Iron Pulse

export const EXERCISES = {
    // PUSH DAY
    'db-floor-press': {
        id: 'db-floor-press',
        name: 'Dumbbell Floor Press',
        category: 'chest',
        target: 'Dada (Pectoralis Major), Bahu Depan, Triceps',
        weight: 30, // 2 x 15 kg
        sets: 4,
        reps: '12-15 reps',
        tempo: '3-0-1-0',
        steps: [
            'Berbaring telentang di lantai dengan lutut ditekuk dan telapak kaki menapak lantai.',
            'Pegang sepasang dumbbell 15 kg sejajar dengan dada, posisikan siku menyentuh lantai pada sudut 45 derajat dari tubuh.',
            'Tekan dumbbell ke atas secara eksplosif hingga lengan lurus sepenuhnya di atas dada.',
            'Turunkan beban secara terkontrol selama 3 detik penuh hingga lengan atas menyentuh lantai kembali.',
            'Sentuhkan siku ke lantai dengan lembut tanpa membiarkan beban bertumpu penuh di lantai, lalu tekan kembali.'
        ],
        mistakes: [
            'Siku terlalu melebar keluar (90 derajat), meningkatkan risiko cedera bahu.',
            'Membanting siku ke lantai secara kasar.',
            'Tidak meremas otot dada di posisi puncak.'
        ],
        proTip: 'Karena lantai membatasi rentang gerak (range of motion), fokuslah memeras dada secara maksimal di puncak gerakan. Tambahkan jeda 1 detik di atas untuk meningkatkan intensitas.'
    },
    'incline-floor-press': {
        id: 'incline-floor-press',
        name: 'Incline Floor Press (Kaki Terangkat)',
        category: 'chest',
        target: 'Dada Bagian Atas (Clavicular Head), Bahu Depan, Triceps',
        weight: 30,
        sets: 3,
        reps: '10-12 reps',
        tempo: '3-1-1-0',
        steps: [
            'Posisikan pinggul dan punggung di atas lantai, namun naikkan kedua kaki Anda ke atas sofa atau kursi stabil.',
            'Lakukan posisi jembatan (glute bridge) parsial untuk menciptakan sudut inklinasi tubuh dari lantai.',
            'Pegang dumbbell di samping dada, tekan ke atas sejajar dengan dada atas Anda.',
            'Turunkan kembali siku secara perlahan hingga menyentuh lantai dengan sudut lengan 45 derajat.',
            'Tahan 1 detik di posisi terbawah sebelum menekan kembali beban.'
        ],
        mistakes: [
            'Pinggul merosot ke bawah selama latihan sehingga sudut inklinasi hilang.',
            'Mendorong dumbbell ke arah perut bukan ke arah dada atas.'
        ],
        proTip: 'Sudut inklinasi buatan ini sangat efektif menyasar otot dada bagian atas. Kunci core dan glutes Anda tetap tegang sepanjang set.'
    },
    'arnold-press': {
        id: 'arnold-press',
        name: 'Dumbbell Arnold Press',
        category: 'shoulders',
        target: 'Bahu Depan & Samping (Deltoids), Triceps',
        weight: 30,
        sets: 3,
        reps: '8-10 reps',
        tempo: '3-0-1-0',
        steps: [
            'Duduk dengan tegak di kursi miring atau berdiri tegak dengan core terkunci.',
            'Pegang dumbbell 15 kg di depan dada setinggi bahu dengan telapak tangan menghadap ke tubuh Anda (seperti posisi curl atas).',
            'Tekan dumbbell ke atas kepala sambil memutar pergelangan tangan Anda secara perlahan hingga di puncak gerakan telapak tangan menghadap ke depan.',
            'Turunkan kembali beban secara perlahan dengan memutar pergelangan tangan kembali ke posisi awal di depan bahu.'
        ],
        mistakes: [
            'Melengkungkan punggung bawah ke belakang secara berlebihan saat mendorong beban.',
            'Melakukan putaran terlalu cepat sebelum dumbbell naik.'
        ],
        proTip: 'Beban 15 kg per tangan sangat berat untuk bahu. Lakukan gerakan berdiri jika ingin mengaktifkan core, atau duduk bersandar di dinding jika ingin mengisolasi bahu murni.'
    },
    'lateral-raises': {
        id: 'lateral-raises',
        name: 'Dumbbell Lateral Raise (Momentum Terkontrol)',
        category: 'shoulders',
        target: 'Bahu Samping (Lateral Deltoids)',
        weight: 30,
        sets: 3,
        reps: '12-15 reps',
        tempo: '3-0-1-1',
        steps: [
            'Berdiri tegak dengan kaki selebar bahu, pegang dumbbell di kedua sisi tubuh.',
            'Condongkan tubuh sedikit saja ke depan dari pinggul.',
            'Angkat dumbbell ke samping hingga lengan sejajar dengan lantai, pertahankan sedikit tekukan pada siku.',
            'Di posisi puncak, pastikan kelingking Anda sedikit lebih tinggi dari jempol (seperti menuang air).',
            'Turunkan beban dengan sangat lambat selama 3 detik penuh untuk menahan tarikan gravitasi.'
        ],
        mistakes: [
            'Mengayunkan tubuh secara agresif menggunakan pinggul tanpa kontrol.',
            'Mengangkat tangan lebih tinggi dari bahu dengan siku menekuk terlalu dalam.'
        ],
        proTip: 'Dumbbell 15 kg biasanya terlalu berat untuk lateral raise murni bagi sebagian besar orang. Gunakan teknik "Cheat & Slow Negative": gunakan sedikit momentum tubuh di bagian bawah untuk menaikkan beban, lalu tahan dan turunkan perlahan selama 3-4 detik.'
    },
    'triceps-extension': {
        id: 'triceps-extension',
        name: 'Overhead Dumbbell Triceps Extension',
        category: 'arms',
        target: 'Lengan Belakang (Triceps - Long Head)',
        weight: 15, // holding 1 DB
        sets: 3,
        reps: '10-12 reps',
        tempo: '3-0-1-0',
        steps: [
            'Berdiri tegak atau duduk di kursi. Pegang satu buah dumbbell 15 kg dengan kedua tangan di bawah kepala dumbbell.',
            'Angkat dumbbell tegak lurus ke atas kepala Anda.',
            'Jaga agar siku Anda tetap dekat dengan telinga dan menghadap ke depan, jangan melebar keluar.',
            'Turunkan dumbbell ke belakang kepala Anda secara perlahan hingga merasakan regangan maksimal pada otot triceps.',
            'Tekan kembali dumbbell ke posisi awal menggunakan kekuatan triceps Anda.'
        ],
        mistakes: [
            'Siku melebar ke samping kiri dan kanan.',
            'Menggerakkan lengan atas maju-mundur (seharusnya siku bertindak sebagai engsel diam).'
        ],
        proTip: 'Latihan ini melatih kepala panjang (long head) triceps yang memberikan volume lengan terbesar. Jaga core Anda tetap terkunci agar punggung bawah tidak melengkung.'
    },

    // PULL DAY
    'db-rdl': {
        id: 'db-rdl',
        name: 'Dumbbell Romanian Deadlift (RDL)',
        category: 'legs',
        target: 'Paha Belakang (Hamstrings), Pantat (Gluteus Maximus), Punggung Bawah',
        weight: 30,
        sets: 4,
        reps: '12-15 reps',
        tempo: '4-0-1-0',
        steps: [
            'Berdiri tegak dengan kaki selebar pinggul, pegang dumbbell di depan paha Anda.',
            'Kunci bahu ke belakang dan pastikan tulang belakang tetap netral.',
            'Dorong pinggul Anda ke belakang sejauh mungkin sambil menurunkan dumbbell menyusuri garis paha/tulang kering Anda.',
            'Pertahankan lutut sedikit menekuk tetapi tidak bertambah menekuk selama menurunkan beban (engsel pinggul).',
            'Setelah merasakan tarikan kuat di hamstring, dorong pinggul ke depan kembali ke posisi awal dan peras glutes Anda.'
        ],
        mistakes: [
            'Melengkungkan punggung (spine bending) saat menurunkan beban.',
            'Menekuk lutut terlalu dalam (menjadi squat biasa).'
        ],
        proTip: 'Tempo adalah kunci! Turunkan beban dalam 4 detik lambat. Jangan biarkan dumbbell menjauh dari kaki Anda agar beban tetap terdistribusi di rantai belakang.'
    },
    'single-arm-row': {
        id: 'single-arm-row',
        name: 'Single-Arm Dumbbell Row',
        category: 'back',
        target: 'Punggung (Latissimus Dorsi), Trapezius, Biceps',
        weight: 15, // 1 DB
        sets: 4,
        reps: '10-12 reps /sisi',
        tempo: '3-0-1-1',
        steps: [
            'Posisikan satu lutut dan satu tangan di sofa atau kursi sebagai tumpuan. Kaki lainnya berdiri kokoh di lantai.',
            'Pegang satu buah dumbbell 15 kg di tangan yang bebas, biarkan menggantung lurus ke bawah.',
            'Tarik dumbbell ke atas menuju ke arah pinggul Anda (bukan ke dada), gerakkan siku ke belakang dan ke atas.',
            'Tahan posisi puncak (remas otot punggung Anda) selama 1 detik penuh.',
            'Turunkan kembali beban secara perlahan selama 3 detik penuh hingga terasa regangan di punggung.'
        ],
        mistakes: [
            'Menarik dumbbell ke arah dada atas (mengaktifkan terlalu banyak biceps).',
            'Memutar tubuh bagian atas secara berlebihan untuk mengangkat beban.'
        ],
        proTip: 'Bayangkan tangan Anda sebagai kait dan tarik beban menggunakan siku Anda. Ini memaksimalkan aktivasi otot Latissimus Dorsi dibanding Biceps.'
    },
    'supported-row': {
        id: 'supported-row',
        name: 'Chest-Supported Dumbbell Row',
        category: 'back',
        target: 'Punggung Tengah (Rhomboids, Mid-Trapezius), Rear Delts, Biceps',
        weight: 30,
        sets: 3,
        reps: '10-12 reps',
        tempo: '3-1-1-0',
        steps: [
            'Sandarkan dada Anda di sandaran sofa yang miring atau tengkurap di bangku jika ada.',
            'Pegang kedua dumbbell 15 kg di tangan, biarkan menggantung lurus ke lantai.',
            'Tarik kedua dumbbell bersamaan dengan mengarahkan siku ke atas dan sedikit keluar.',
            'Jepit kedua belikat Anda (scapula retraction) di puncak gerakan dan tahan 1 detik.',
            'Turunkan kembali dumbbell secara perlahan ke posisi awal.'
        ],
        mistakes: [
            'Mengangkat dada menjauh dari sandaran.',
            'Mencengkeram beban terlalu kencang dan menarik menggunakan pergelangan tangan.'
        ],
        proTip: 'Latihan ini mengeliminasi keterlibatan punggung bawah sepenuhnya, sehingga Anda bisa mengisolasi punggung bagian tengah dengan sangat aman tanpa risiko cidera tulang belakang.'
    },
    'rear-delt-fly': {
        id: 'rear-delt-fly',
        name: 'Dumbbell Rear Delt Fly',
        category: 'shoulders',
        target: 'Bahu Belakang (Posterior Deltoids), Upper Back',
        weight: 30,
        sets: 3,
        reps: '12-15 reps',
        tempo: '3-0-1-1',
        steps: [
            'Duduk di ujung kursi lalu condongkan dada Anda ke depan hingga hampir menyentuh paha Anda.',
            'Pegang dumbbell di bawah paha Anda dengan pergelangan tangan menghadap satu sama lain.',
            'Angkat dumbbell ke samping luar dengan sedikit tekukan pada siku Anda, fokuskan pada otot bahu belakang Anda.',
            'Tahan kontraksi di puncak selama 1 detik sebelum menurunkannya secara lambat.'
        ],
        mistakes: [
            'Mengangkat dada ke atas saat mengangkat beban.',
            'Menggunakan momentum ayunan berlebih.'
        ],
        proTip: 'Karena 15kg cukup berat untuk bahu belakang, jika kesulitan melakukan repetisi penuh, lakukan gerakan "Partial Reps" (gerakan setengah jalan) di bagian bawah. Ini tetap efektif melatih serat bahu belakang.'
    },
    'hammer-curl': {
        id: 'hammer-curl',
        name: 'Dumbbell Hammer Curl',
        category: 'arms',
        target: 'Lengan Depan (Biceps Brachii, Brachialis, Brachioradialis)',
        weight: 30,
        sets: 3,
        reps: '10-12 reps',
        tempo: '3-0-1-1',
        steps: [
            'Berdiri tegak, pegang dumbbell di masing-masing tangan dengan posisi netral (telapak tangan menghadap satu sama lain).',
            'Pertahankan siku Anda tetap rapat di samping tubuh.',
            'Tekuk siku dan angkat dumbbell ke atas sejajar dengan bahu tanpa memutar pergelangan tangan.',
            'Remas biceps dan lengan bawah Anda di puncak selama 1 detik.',
            'Turunkan kembali beban secara perlahan selama 3 detik.'
        ],
        mistakes: [
            'Mengayunkan siku ke depan saat mengangkat beban.',
            'Pergelangan tangan menekuk lunglai.'
        ],
        proTip: 'Gerakan hammer curl mempertebal otot Brachialis (otot di bawah bicep) yang membuat lengan Anda terlihat lebih lebar dari depan.'
    },

    // LEGS & CORE DAY
    'goblet-squat': {
        id: 'goblet-squat',
        name: 'Dumbbell Goblet Squat (Tempo Lambat)',
        category: 'legs',
        target: 'Paha Depan (Quadriceps), Pantat (Glutes), Core',
        weight: 30, // holding both DBs or 1 heavy
        sets: 4,
        reps: '12-15 reps',
        tempo: '4-0-1-0',
        steps: [
            'Berdiri tegak dengan kaki sedikit lebih lebar dari bahu, ujung jari kaki mengarah sedikit keluar.',
            'Pegang kedua dumbbell 15 kg dirapatkan di depan dada Anda (atau 1 dumbbell secara vertikal di depan dada).',
            'Kunci core Anda, lalu mulailah berjongkok dengan mendorong pinggul ke belakang dan menekuk lutut.',
            'Turun hingga paha Anda sejajar dengan lantai (atau lebih rendah) secara perlahan selama 4 detik.',
            'Dorong tubuh Anda kembali ke posisi berdiri melalui tumit kaki Anda.'
        ],
        mistakes: [
            'Lutut menekuk ke dalam (valgus collapse).',
            'Tumit kaki terangkat dari lantai.',
            'Punggung bawah membulat di bagian bawah squat.'
        ],
        proTip: 'Dengan beban tetap 30 kg, tempo lambat 4 detik saat turun adalah cara terbaik merangsang pertumbuhan paha depan tanpa harus membebani tulang belakang dengan barbell berat.'
    },
    'bulgarian-split-squat': {
        id: 'bulgarian-split-squat',
        name: 'Bulgarian Split Squat (Heavy Unilateral)',
        category: 'legs',
        target: 'Paha Depan (Quadriceps), Glutes, Stabilizer Otot',
        weight: 30, // 2 x 15 kg
        sets: 3,
        reps: '8-10 reps /kaki',
        tempo: '3-0-1-0',
        steps: [
            'Berdiri membelakangi sofa atau kursi datar berjarak sekitar 60-90 cm.',
            'Pegang sepasang dumbbell 15 kg di sisi tubuh Anda.',
            'Tempatkan satu punggung kaki Anda di atas permukaan sofa di belakang Anda.',
            'Turunkan tubuh Anda hingga lutut belakang hampir menyentuh lantai. Pastikan lutut depan Anda sejajar dengan jari kaki depan (jangan terlalu maju melewati jari kaki).',
            'Dorong kembali tubuh ke atas menggunakan kekuatan paha depan kaki depan Anda.'
        ],
        mistakes: [
            'Langkah kaki depan terlalu pendek sehingga lutut depan tertekan ekstrem.',
            'Kehilangan keseimbangan karena core tidak dikunci.'
        ],
        proTip: 'Latihan ini legendaris! Dengan memindahkan berat ke satu kaki, sepasang dumbbell 15 kg akan terasa sangat berat (setara total beban 30 kg di satu paha). Pastikan Anda fokus menyeimbangkan tubuh.'
    },
    'single-leg-rdl': {
        id: 'single-leg-rdl',
        name: 'Single-Leg Romanian Deadlift',
        category: 'legs',
        target: 'Paha Belakang (Hamstrings), Glutes, Core & Balance',
        weight: 30,
        sets: 3,
        reps: '10-12 reps /kaki',
        tempo: '3-1-1-0',
        steps: [
            'Berdiri tegak, pegang kedua dumbbell 15 kg di depan tubuh Anda.',
            'Pindahkan berat badan Anda ke kaki kanan sebagai tumpuan.',
            'Engsel pinggul Anda ke belakang, turunkan tubuh bagian depan sambil mengangkat kaki kiri lurus ke belakang sejajar dengan lantai.',
            'Turunkan dumbbell hingga sejajar tulang kering kanan, rasakan regangan hamstring kanan.',
            'Dorong pinggul kanan ke depan untuk kembali berdiri tegak.'
        ],
        mistakes: [
            'Pinggul miring ke samping saat membungkuk (pinggul harus tetap menghadap lantai).',
            'Punggung atas melengkung.'
        ],
        proTip: 'Latihan ini sangat melatih otot-otot stabilizer kecil di sekitar sendi pergelangan kaki dan lutut Anda. Jika kesulitan seimbang, pegang 1 dumbbell di satu tangan dan gunakan tangan satunya untuk menyentuh dinding.'
    },
    'calf-raises': {
        id: 'calf-raises',
        name: 'Dumbbell Calf Raises (Betis)',
        category: 'legs',
        target: 'Otot Betis (Gastrocnemius, Soleus)',
        weight: 30,
        sets: 4,
        reps: '15-20 reps',
        tempo: '2-2-1-0',
        steps: [
            'Berdiri di tepi anak tangga atau permukaan sedikit lebih tinggi, sangkutkan ujung jari kaki Anda di tepi anak tangga tersebut.',
            'Pegang sepasang dumbbell 15 kg di sisi tubuh Anda.',
            'Turunkan tumit Anda ke bawah di bawah permukaan tangga untuk regangan betis maksimal.',
            'Dorong tubuh Anda ke atas setinggi mungkin hingga Anda menjinjit menggunakan ujung jari kaki.',
            'Tahan posisi jinjit penuh selama 2 detik penuh sebelum turun perlahan.'
        ],
        mistakes: [
            'Melakukan gerakan memantul (bouncing) terlalu cepat tanpa memedulikan kontraksi betis.',
            'Rentang gerak (ROM) terlalu dangkal.'
        ],
        proTip: 'Otot betis memiliki banyak serat kedutan lambat yang merespons sangat baik pada penahanan kontraksi (isometric holds) di puncak gerakan selama 2 detik.'
    },
    'russian-twists': {
        id: 'russian-twists',
        name: 'Weighted Russian Twists',
        category: 'core',
        target: 'Otot Perut Samping (Obliques), Rectus Abdominis',
        weight: 15, // 1 DB
        sets: 3,
        reps: '20 reps total',
        tempo: '1-0-1-0',
        steps: [
            'Duduk di lantai dengan lutut ditekuk. Angkat kaki sedikit dari lantai untuk tantangan keseimbangan (opsional).',
            'Pegang satu buah dumbbell 15 kg dengan kedua tangan di dekat dada Anda.',
            'Condongkan tubuh bagian atas sedikit ke belakang (~45 derajat).',
            'Putar tubuh bagian atas Anda ke kanan sejauh mungkin, sentuhkan bagian samping dumbbell ke dekat lantai kanan.',
            'Putar kembali tubuh ke arah kiri dan sentuhkan dumbbell ke dekat lantai kiri.'
        ],
        mistakes: [
            'Hanya menggerakkan lengan tanpa memutar badan bagian atas.',
            'Melakukan gerakan terlalu cepat hingga momentum yang dominan.'
        ],
        proTip: 'Pastikan dada dan bahu Anda ikut berputar, bukan hanya tangan yang memindahkan beban kiri-kanan. Rasakan otot obliques (perut samping) Anda memeras.'
    },
    'weighted-crunch': {
        id: 'weighted-crunch',
        name: 'Weighted Crunch (Remas Perut)',
        category: 'core',
        target: 'Perut Bagian Atas (Rectus Abdominis)',
        weight: 15, // 1 DB
        sets: 3,
        reps: '12-15 reps',
        tempo: '2-1-1-0',
        steps: [
            'Berbaring telentang dengan lutut ditekuk dan kaki menapak lantai.',
            'Pegang satu dumbbell 15 kg secara horizontal di atas dada Anda atau dipeluk erat di dada.',
            'Gunakan otot perut Anda untuk mengangkat kepala dan bahu Anda menjauh dari lantai.',
            'Tahan kontraksi di puncak selama 1 detik sambil mengembuskan napas penuh.',
            'Turunkan bahu kembali secara perlahan ke lantai.'
        ],
        mistakes: [
            'Menarik leher menggunakan tangan.',
            'Mengangkat punggung bawah menjauh dari lantai (ini crunch, bukan sit-up).'
        ],
        proTip: 'Cukup angkat belikat (tulang bahu belakang) Anda dari lantai. Bayangkan Anda mendekatkan tulang rusuk bawah Anda ke arah tulang pinggul.'
    }
};

export const WORKOUTS = {
    'push': ['db-floor-press', 'incline-floor-press', 'arnold-press', 'lateral-raises', 'triceps-extension'],
    'pull': ['db-rdl', 'single-arm-row', 'supported-row', 'rear-delt-fly', 'hammer-curl'],
    'legs': ['goblet-squat', 'bulgarian-split-squat', 'single-leg-rdl', 'calf-raises', 'russian-twists', 'weighted-crunch']
};
