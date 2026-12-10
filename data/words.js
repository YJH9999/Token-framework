// 示例词库 —— 框架演示数据，无第三方版权内容，仅保证应用可跑通
// 结构与正式词库一致：window.BUILTIN_WORDS[bookId] = 词条数组
// 字段：w=单词 p=音标(无斜杠) m=词性+释义 e=例句 ec=例句译文 tier=考频档 r=排序权重
// 使用时把自定义词书（同结构数组）放进对应 id，或经「设置 → 词书管理」导入
window.BUILTIN_WORDS = {
  cet4: [
    { w: 'apple', p: "'æpl", m: 'n. 苹果', e: 'I eat an apple every day.', ec: '我每天吃一个苹果。', tier: 3, r: 1 },
    { w: 'run', p: 'rʌn', m: 'v. 跑，运行', e: 'They run every morning.', ec: '他们每天早上跑步。', tier: 3, r: 2 },
    { w: 'book', p: 'bʊk', m: 'n. 书；v. 预订', e: 'This book is worth reading.', ec: '这本书值得一读。', tier: 3, r: 3 },
    { w: 'water', p: "'wɔːtə", m: 'n. 水', e: 'Would you like some water?', ec: '想喝点水吗？', tier: 3, r: 4 },
    { w: 'study', p: "'stʌdɪ", m: 'v./n. 学习，研究', e: 'She studies English at night.', ec: '她晚上学英语。', tier: 3, r: 5 },
    { w: 'friend', p: 'frend', m: 'n. 朋友', e: 'A friend in need is a friend indeed.', ec: '患难见真情。', tier: 3, r: 6 },
    { w: 'morning', p: "'mɔːnɪŋ", m: 'n. 早晨', e: 'Good morning, everyone.', ec: '大家早上好。', tier: 3, r: 7 },
    { w: 'window', p: "'wɪndəʊ", m: 'n. 窗', e: 'Open the window, please.', ec: '请打开窗户。', tier: 3, r: 8 },
    { w: 'teacher', p: "'tiːtʃə", m: 'n. 教师', e: 'Our teacher is very patient.', ec: '我们的老师很有耐心。', tier: 3, r: 9 },
    { w: 'happy', p: "'hæpɪ", m: 'a. 快乐的', e: 'I am happy to help you.', ec: '我很乐意帮你。', tier: 3, r: 10 },
  ],
  cet6: [],
  kaoyan: [],
  'xl-cet4': [],
  tem4: [],
  tem8: [],
  ielts: [],
  toefl: [],
};
