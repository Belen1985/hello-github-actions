// 分级课程体系：每门课程含多种互动学习模块（单词/语法/听力/口语）
// level: 1入门 2初级 3中级 4高级

export const COURSES = [
  // ================= 日语 =================
  {
    id: 'ja-1',
    lang: 'ja',
    title: '五十音起步',
    level: 1,
    levelName: '入门',
    emoji: '🌸',
    accent: 'coral',
    learners: 48210,
    rating: 4.9,
    duration: '6 小时',
    learnersNote: '适合零基础',
    desc: '掌握平假名与片假名，认识基础问候语，迈出日语第一步。',
    buffet: ['平假名 · あ','五十音认读','基础问候'],
    lessons: [
      {
        id: 'ja-1-w1',
        type: 'word',
        title: '平假名认读 あ～そ',
        dur: '10 分钟',
        intro: '点击卡片翻面，熟悉第一组平假名。',
        words: [
          { term: 'あ', reading: 'a', meaning: '安（平假名 a）', note: '字形源于汉字"安"', example: 'あさ · 朝（早晨）' },
          { term: 'い', reading: 'i', meaning: '以（平假名 i）', note: '字形源于汉字"以"', example: 'いえ · 家（家）' },
          { term: 'う', reading: 'u', meaning: '宇（平假名 u）', note: '字形源于汉字"宇"', example: 'うみ · 海（海）' },
          { term: 'え', reading: 'e', meaning: '衣（平假名 e）', note: '字形源于汉字"衣"', example: 'えき · 駅（车站）' },
          { term: 'お', reading: 'o', meaning: '於（平假名 o）', note: '字形源于汉字"於"', example: 'おもちゃ · 玩具' },
        ],
      },
      {
        id: 'ja-1-w2',
        type: 'word',
        title: '平假名认读 か～こ',
        dur: '10 分钟',
        words: [
          { term: 'か', reading: 'ka', meaning: '加（平假名 ka）', note: '字形源于汉字"加"', example: 'かお · 顔（脸）' },
          { term: 'き', reading: 'ki', meaning: '幾（平假名 ki）', note: '', example: 'きょう · 今日（今天）' },
          { term: 'く', reading: 'ku', meaning: '久（平假名 ku）', note: '', example: 'くち · 口（嘴）' },
          { term: 'け', reading: 'ke', meaning: '計（平假名 ke）', note: '', example: 'けさ · 今朝（今晨）' },
          { term: 'こ', reading: 'ko', meaning: '己（平假名 ko）', note: '', example: 'こころ · 心（心）' },
        ],
      },
      {
        id: 'ja-1-g1',
        type: 'grammar',
        title: '基础问候与「は」助词',
        dur: '14 分钟',
        points: [
          { title: '你好：こんにちは', explain: '白天通用的问候语。句尾「は」在此读作「わ」。', ex: 'こんにちは。' },
          { title: '话题助词 は', explain: '提示句子的主题，读作「わ」。', ex: '私は学生です。（我是学生。）' },
          { title: '晚安：おやすみなさい', explain: '睡前问候，比「おやすみ」更礼貌。', ex: 'おやすみなさい。' },
        ],
        quiz: [
          { q: '"こんにちは" 最恰当的意思是？', options: ['早上好','你好','晚安','再见'], answer: 1 },
          { q: '提示句子主题的助词是？', options: ['を','は','に','で'], answer: 1 },
          { q: '睡前道别的说法是？', options: ['おはよう','こんにちは','おやすみなさい','さようなら'], answer: 2 },
        ],
      },
      {
        id: 'ja-1-l1',
        type: 'listen',
        title: '听力：听懂问候',
        dur: '8 分钟',
        script: '听录音，选择听到的内容，训练耳朵对假名的敏感度。',
        items: [
          { audio: 'こんにちは', text: 'こんにちは', meaning: '你好', options: ['こんばんは','こんにちは','おやすみ','ありがとう'], answer: 1 },
          { audio: 'ありがとう', text: 'ありがとう', meaning: '谢谢', options: ['ありがとう','すみません','はじめまして','さようなら'], answer: 0 },
          { audio: 'さようなら', text: 'さようなら', meaning: '再见', options: ['おはよう','さようなら','こんにちは','ありがとう'], answer: 1 },
        ],
      },
      {
        id: 'ja-1-s1',
        type: 'speak',
        title: '口语：开口说问候',
        dur: '12 分钟',
        prompts: [
          { text: 'こんにちは', translation: '你好' },
          { text: 'おはようございます', translation: '早上好' },
          { text: 'ありがとうございます', translation: '非常感谢' },
          { text: 'また明日', translation: '明天见' },
        ],
      },
    ],
  },
  {
    id: 'ja-2',
    lang: 'ja',
    title: '日常生存会话',
    level: 2,
    levelName: '初级',
    emoji: '🍜',
    accent: 'coral',
    learners: 32180,
    rating: 4.8,
    duration: '8 小时',
    desc: '点餐、问路、购物时用得上的实用短语与句型。',
    buffet: ['自我介绍','点餐表达','问路句型'],
    lessons: [
      { id: 'ja-2-w1', type: 'word', title: '餐厅与饮食词汇', dur: '12 分钟', words: [
        { term: '水', reading: 'みず', meaning: '水', note: '', example: 'お水をください。' },
        { term: '食べる', reading: 'たべる', meaning: '吃', note: '', example: 'ラーメンを食べます。' },
        { term: '飲む', reading: 'のむ', meaning: '喝', note: '', example: 'お茶を飲みます。' },
        { term: 'おいしい', reading: 'おいしい', meaning: '好吃', note: '', example: 'とてもおいしい！' },
        { term: '店員', reading: 'てんいん', meaning: '店员', note: '', example: '店員さんに聞きます。' },
      ] },
      { id: 'ja-2-g1', type: 'grammar', title: '常用句型 ～をください / ～お願いします', dur: '15 分钟', points: [
        { title: '请给我：～をください', explain: '点单或索取时使用。', ex: '水をください。（请给我水。）' },
        { title: '麻烦你：～お願いします', explain: '更礼貌的请求表达。', ex: 'ラーメンお願いします。（麻烦来份拉面。）' },
      ], quiz: [
        { q: '"水をください" 的意思是？', options: ['这是水','请给我水','水很烫','不用水'], answer: 1 },
        { q: '点餐时更礼貌的请求是？', options: ['水をください','おねがい' ,'ラーメンお願いします','おやすみ'], answer: 2 },
      ] },
      { id: 'ja-2-l1', type: 'listen', title: '听力：餐厅对话', dur: '10 分钟', items: [
        { audio: 'みずをください', text: 'みずをください', meaning: '请给我水', options: ['水をください','今日は寒い','おいしい','ありがとう'], answer: 0 },
        { audio: 'いくらですか', text: 'いくらですか', meaning: '多少钱', options: ['いくらですか','おいくつですか','どちらですか','なにがいいですか'], answer: 0 },
      ] },
      { id: 'ja-2-s1', type: 'speak', title: '口语：点餐演练', dur: '14 分钟', prompts: [
        { text: 'これをください', translation: '请给我这个' },
        { text: 'おすすめはなんですか', translation: '有什么推荐的吗' },
        { text: 'お会計お願いします', translation: '请结账' },
      ] },
    ],
  },
  {
    id: 'ja-3',
    lang: 'ja',
    title: '动漫与生活进阶',
    level: 3,
    levelName: '中级',
    emoji: '🎬',
    accent: 'coral',
    learners: 18920,
    rating: 4.7,
    duration: '10 小时',
    desc: '掌握日语常用句型，听懂动漫与生活的大部分日常表达。',
    lessons: [
      { id: 'ja-3-w1', type: 'word', title: '情感与状态词汇', dur: '12 分钟', words: [
        { term: '嬉しい', reading: 'うれしい', meaning: '高兴', note: '', example: 'うれしいです。' },
        { term: '悲しい', reading: 'かなしい', meaning: '悲伤', note: '', example: '悲しいお話です。' },
        { term: '眠い', reading: 'ねむい', meaning: '困倦', note: '', example: '眠いです。' },
        { term: '元気', reading: 'げんき', meaning: '精神、健康', note: '', example: 'お元気ですか？' },
      ] },
      { id: 'ja-3-g1', type: 'grammar', title: 'て形与 ～ている', dur: '16 分钟', points: [
        { title: '正在进行：～ている', explain: '表示动作正在进行。', ex: '本を読んでいる。（正在看书。）' },
        { title: '变て形规则', explain: '五段动词按词尾归类变化。', ex: '買う→買って、食べる→食べて' },
      ], quiz: [
        { q: '"読んでいる" 表示？', options: ['过去读了','正在读','将要读','不喜欢读'], answer: 1 },
      ] },
      { id: 'ja-3-l1', type: 'listen', title: '听力：短句理解', dur: '11 分钟', items: [
        { audio: 'いま、でんしゃにのっています', text: '今、電車に乗っています', meaning: '正在坐电车', options: ['正在坐电车','在做饭','在睡觉','在学校'], answer: 0 },
      ] },
      { id: 'ja-3-s1', type: 'speak', title: '口语：描述今天的自己', dur: '15 分钟', prompts: [
        { text: '今日は天気がいいです', translation: '今天天气很好' },
        { text: '私は毎日日本語を勉強します', translation: '我每天学习日语' },
      ] },
    ],
  },

  // ================= 英语 =================
  {
    id: 'en-1',
    lang: 'en',
    title: '零基础救星',
    level: 1,
    levelName: '入门',
    emoji: '☀️',
    accent: 'sky',
    learners: 126400,
    rating: 4.9,
    duration: '6 小时',
    desc: '从字母发音到自我介绍，扫清英语入门障碍。',
    buffet: ['26 字母','基础音标','打招呼'],
    lessons: [
      { id: 'en-1-w1', type: 'word', title: '高频日常词汇（一）', dur: '10 分钟', words: [
        { term: 'hello', reading: '/həˈloʊ/', meaning: '你好', note: '最常用的打招呼', example: 'Hello! How are you?' },
        { term: 'thank', reading: '/θæŋk/', meaning: '感谢', note: '', example: 'Thank you so much.' },
        { term: 'please', reading: '/pliːz/', meaning: '请', note: '', example: 'Please sit down.' },
        { term: 'friend', reading: '/frend/', meaning: '朋友', note: '', example: 'He is my friend.' },
        { term: 'yes', reading: '/jes/', meaning: '是的', note: '', example: 'Yes, I do.' },
      ] },
      { id: 'en-1-g1', type: 'grammar', title: 'be 动词与自我介绍', dur: '14 分钟', points: [
        { title: 'be 动词 am/is/are', explain: '连接主语与表语。', ex: 'I am a student.' },
        { title: '人称搭配', explain: 'I→am，he/she/it→is，you/we/they→are。', ex: 'She is nice.' },
      ], quiz: [
        { q: 'I ___ a teacher.', options: ['am','is','are','be'], answer: 0 },
        { q: 'They ___ my friends.', options: ['am','is','are','be'], answer: 2 },
        { q: 'He ___ from China.', options: ['am','is','are','be'], answer: 1 },
      ] },
      { id: 'en-1-l1', type: 'listen', title: '听力：初次见面', dur: '8 分钟', items: [
        { audio: 'hello', text: 'Hello', meaning: '你好', options: ['Hi','Bye','Sorry','Thanks'], answer: 0 },
        { audio: 'thank you', text: 'Thank you', meaning: '谢谢', options: ['Please','Thank you','Excuse me','Good morning'], answer: 1 },
      ] },
      { id: 'en-1-s1', type: 'speak', title: '口语：自我介绍', dur: '12 分钟', prompts: [
        { text: 'Hi, my name is …', translation: '你好，我叫……' },
        { text: 'I am from China.', translation: '我来自中国' },
        { text: 'Nice to meet you.', translation: '很高兴认识你' },
      ] },
    ],
  },
  {
    id: 'en-2',
    lang: 'en',
    title: '日常实用英语',
    level: 2,
    levelName: '初级',
    emoji: '🎒',
    accent: 'sky',
    learners: 84300,
    rating: 4.8,
    duration: '9 小时',
    desc: '购物、出行、点餐等留学生活场景高频表达。',
    lessons: [
      { id: 'en-2-w1', type: 'word', title: '出行购物词汇', dur: '12 分钟', words: [
        { term: 'subway', reading: '/ˈsʌbweɪ/', meaning: '地铁', note: '美式地铁', example: 'Take the subway.' },
        { term: 'receipt', reading: '/rɪˈsiːt/', meaning: '收据', note: 'p 不发音', example: 'Can I have a receipt?' },
        { term: 'discount', reading: '/ˈdɪskaʊnt/', meaning: '折扣', note: '', example: 'Any discount?' },
        { term: 'ticket', reading: '/ˈtɪkɪt/', meaning: '票', note: '', example: 'One ticket, please.' },
      ] },
      { id: 'en-2-g1', type: 'grammar', title: '一般现在时与频率副词', dur: '15 分钟', points: [
        { title: '一般现在时', explain: '表示习惯或客观事实，主语三单动词加 -s。', ex: 'She often goes to school by bus.' },
        { title: '频率副词位置', explain: '放在实义动词前、be 动词后。', ex: 'I usually have breakfast at 8.' },
      ], quiz: [
        { q: 'She ___ coffee every morning.', options: ['drink','drinks','drinking','drank'], answer: 1 },
        { q: 'He is ___ late for class.', options: ['often','very','because','more'], answer: 0 },
      ] },
      { id: 'en-2-l1', type: 'listen', title: '听力：咖啡店点单', dur: '10 分钟', items: [
        { audio: 'a latte please', text: 'A latte, please.', meaning: '请来一杯拿铁', options: ['A latte, please.','A ticket, please.','A receipt, please.','I love it.'], answer: 0 },
        { audio: 'any discount', text: 'Any discount?', meaning: '有折扣吗', options: ['Any discount?','Very good.','See you later.','No problem.'], answer: 0 },
      ] },
      { id: 'en-2-s1', type: 'speak', title: '口语：购物开口说', dur: '14 分钟', prompts: [
        { text: 'How much is this?', translation: '这个多少钱' },
        { text: 'Can I pay by card?', translation: '可以刷卡吗' },
        { text: 'I will take this.', translation: '我就要这个' },
      ] },
    ],
  },
  {
    id: 'en-3',
    lang: 'en',
    title: '流利会话与思维',
    level: 3,
    levelName: '中级',
    emoji: '💬',
    accent: 'sky',
    learners: 52100,
    rating: 4.8,
    duration: '11 小时',
    desc: '表达观点、描述经历，从"会背"到"会说"。',
    lessons: [
      { id: 'en-3-w1', type: 'word', title: '观点与感受词汇', dur: '12 分钟', words: [
        { term: 'however', reading: '/haʊˈevər/', meaning: '然而', note: '', example: 'It was hard; however, I made it.' },
        { term: 'experience', reading: '/ɪkˈspɪriəns/', meaning: '经历、经验', note: '', example: 'Great experience!' },
        { term: 'opinion', reading: '/əˈpɪnjən/', meaning: '观点', note: '', example: 'In my opinion…' },
      ] },
      { id: 'en-3-g1', type: 'grammar', title: '现在完成时', dur: '16 分钟', points: [
        { title: '现在完成时 have + 过去分词', explain: '强调对现在的影响或持续。', ex: 'I have lived here for 3 years.' },
        { title: 'for / since', explain: 'for 接一段时间，since 接时间点。', ex: 'I have known her since 2020.' },
      ], quiz: [
        { q: 'I ___ this movie before.', options: ['seen','have seen','saw','am seeing'], answer: 1 },
        { q: '___ 2019 …', options: ['For','Since','During','Between'], answer: 1 },
      ] },
      { id: 'en-3-l1', type: 'listen', title: '听力：旅行经历分享', dur: '12 分钟', items: [
        { audio: 'i have been to tokyo twice', text: 'I have been to Tokyo twice.', meaning: '我去过东京两次', options: ['东京两次','东京一次','从未去过','想去东京'], answer: 0 },
      ] },
      { id: 'en-3-s1', type: 'speak', title: '口语：聊聊旅行', dur: '15 分钟', prompts: [
        { text: 'I have traveled to three countries.', translation: '我去过三个国家旅行' },
        { text: 'In my opinion, travel broadens your mind.', translation: '在我看来，旅行能开阔眼界' },
      ] },
    ],
  },

  // ================= 韩语 =================
  {
    id: 'ko-1',
    lang: 'ko',
    title: '韩文四十音',
    level: 1,
    levelName: '入门',
    emoji: '🍊',
    accent: 'lavender',
    learners: 35480,
    rating: 4.8,
    duration: '5 小时',
    desc: '用最科学的方式掌握韩文字母，一天学会读写。',
    buffet: ['子音字母','母音字母','拼字规则'],
    lessons: [
      { id: 'ko-1-w1', type: 'word', title: '最常用子音 ㄱㄴㅁㅅ', dur: '10 分钟', words: [
        { term: '가', reading: 'ga', meaning: '音节 가', note: 'ㄱ 形似嗓子', example: '가방（包）' },
        { term: '나', reading: 'na', meaning: '音节 나', note: 'ㄴ 形似舌尖顶上颚', example: '나무（树）' },
        { term: '마', reading: 'ma', meaning: '音节 마', note: 'ㅁ 形似嘴巴', example: '머리（头）' },
        { term: '사', reading: 'sa', meaning: '音节 사', note: 'ㅅ 形似牙齿', example: '사람（人）' },
      ] },
      { id: 'ko-1-g1', type: 'grammar', title: '了解韩文结构', dur: '13 分钟', points: [
        { title: '韩文是拼写的', explain: '一个方块字由子音+母音拼成，左子右母。', ex: 'ㄱ + ㅏ = 가' },
        { title: 'ㅇ 是拼字占位符', explain: '当方块需要元音开头时，用 ㅇ 占位。', ex: 'ㅇ + ㅏ = 아' },
      ], quiz: [
        { q: 'ㄱ + ㅏ = ?', options: ['나','가','마','아'], answer: 1 },
        { q: 'age 母音开头的方块用哪个字母占位？', options: ['ㄱ','ㅇ','ㅁ','ㄴ'], answer: 1 },
      ] },
      { id: 'ko-1-l1', type: 'listen', title: '听力：辨认音节', dur: '8 分钟', items: [
        { audio: '가방', text: '가방', meaning: '包', options: ['가방','나무','머리','사람'], answer: 0 },
        { audio: '사랑', text: '사랑', meaning: '爱', options: ['사랑','가방','나무','우유'], answer: 0 },
      ] },
      { id: 'ko-1-s1', type: 'speak', title: '口语：读出音节', dur: '10 分钟', prompts: [
        { text: '가', translation: 'ga' },
        { text: '나', translation: 'na' },
        { text: '사랑해요', translation: '我爱你' },
      ] },
    ],
  },
  {
    id: 'ko-2',
    lang: 'ko',
    title: '追剧常用表达',
    level: 2,
    levelName: '初级',
    emoji: '📺',
    accent: 'lavender',
    learners: 27890,
    rating: 4.7,
    duration: '8 小时',
    desc: '看剧必备的高频台词与表达，直击韩剧语境。',
    lessons: [
      { id: 'ko-2-w1', type: 'word', title: '剧集高频词汇', dur: '12 分钟', words: [
        { term: '사랑', reading: 'sarang', meaning: '爱', note: '', example: '사랑해（我爱你）' },
        { term: '응', reading: 'eung', meaning: '嗯（非敬语）', note: '', example: '응, 알았어（嗯，知道了）' },
        { term: '괜찮아', reading: 'gwaenchanha', meaning: '没关系', note: '', example: '괜찮아요?（没事吧？）' },
        { term: '대박', reading: 'daebak', meaning: '哇，太棒了', note: '口语惊叹', example: '대박이다!（太牛了！）' },
      ] },
      { id: 'ko-2-g1', type: 'grammar', title: '动词原形与 ～아요 敬语体', dur: '15 分钟', points: [
        { title: '敬语结尾 ～아요/어요', explain: '日常礼貌用语，把动词改写成요结尾。', ex: '가다 → 가요（去）' },
        { title: '～아요 / ～어요 选择', explain: '看母音：ㅏ/ㅗ 后接 아요，其余接 어요。', ex: '먹다 → 먹어요（吃）' },
      ], quiz: [
        { q: '가다 的敬语形是？', options: ['가요','갑니다','갔어요','가 세요'], answer: 0 },
        { q: '먹다 的敬语形是？', options: ['먹아요','먹어요','먹요','먹니다'], answer: 1 },
      ] },
      { id: 'ko-2-l1', type: 'listen', title: '听力：经典台词', dur: '10 分钟', items: [
        { audio: '사랑해요', text: '사랑해요', meaning: '我爱你', options: ['사랑해요','고마워요','미안해요','괜찮아요'], answer: 0 },
        { audio: '괜찮아요', text: '괜찮아요', meaning: '没关系', options: ['대박','괜찮아요','안녕','잘 가요'], answer: 1 },
      ] },
      { id: 'ko-2-s1', type: 'speak', title: '口语：说出经典台词', dur: '14 分钟', prompts: [
        { text: '사랑해요', translation: '我爱你' },
        { text: '괜찮아요', translation: '没关系' },
        { text: '대박!', translation: '太棒了！' },
      ] },
    ],
  },
  {
    id: 'ko-3',
    lang: 'ko',
    title: '韩语听说进阶',
    level: 3,
    levelName: '中级',
    emoji: '🎤',
    accent: 'lavender',
    learners: 12960,
    rating: 4.7,
    duration: '10 小时',
    desc: '连读与惯用语训练，让听说更地道。',
    lessons: [
      { id: 'ko-3-w1', type: 'word', title: '地道惯用语', dur: '12 分钟', words: [
        { term: '힘들다', reading: 'himdeulda', meaning: '辛苦、累', note: '', example: '오늘 힘들었어요（今天好累）' },
        { term: '오늘', reading: 'oneul', meaning: '今天', note: '', example: '오늘 뭐 해요?（今天做什么？）' },
        { term: '같이', reading: 'gachi', meaning: '一起', note: '读作 가치', example: '같이 가요（一起去吧）' },
      ] },
      { id: 'ko-3-g1', type: 'grammar', title: '未来时 ～ㄹ 거예요', dur: '15 分钟', points: [
        { title: '表达计划：～ㄹ 거예요', explain: '动词加 ～ㄹ 거예요 表示将会做。', ex: '내일 만날 거예요（明天会见面）' },
      ], quiz: [
        { q: '내일 만날 거예요 表达的是？', options: ['昨天见了','明天将要见面','正在见面','不想见'], answer: 1 },
      ] },
      { id: 'ko-3-l1', type: 'listen', title: '听力：日常邀约', dur: '11 分钟', items: [
        { audio: '같이 영화 볼까요', text: '같이 영화 볼까요?', meaning: '一起看电影吗', options: ['一起去吃饭','一起看电影吗','去逛街','明天见'], answer: 1 },
      ] },
      { id: 'ko-3-s1', type: 'speak', title: '口语：发出邀约', dur: '15 分钟', prompts: [
        { text: '같이 점심 먹을까요?', translation: '一起吃午饭吧' },
        { text: '오늘 시간 있어요?', translation: '今天有时间吗' },
        { text: '좋아요, 같이 갑시다', translation: '好啊，一起去吧' },
      ] },
    ],
  },
]

export const courseOf = (id) => COURSES.find((c) => c.id === id)

export const LEVEL_NAMES = ['入门', '初级', '中级', '高级']