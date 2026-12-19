// 26 組詞彙資料：字母、詞彙、中文、金句、整句翻譯、出處、圖片與音檔路徑。
// 用 <script> 載入（不用 fetch），所以直接雙擊 index.html 也能使用。
const WORDS = [
  ["A","ambition","野心","Cromwell, I charge thee, fling away ambition: By that sin fell the angels.","克倫威爾，我勸你拋開野心：天使正是因為這個罪而墮落。","《亨利八世》Henry VIII 3.2","一頂金色王冠立在夕陽下的陡峭山頂"],
  ["B","brevity","簡潔","Brevity is the soul of wit.","簡潔是機智的靈魂。","《哈姆雷特》Hamlet 2.2","一支羽毛筆和一張只寫一行字的短箋"],
  ["C","coward","懦夫","Cowards die many times before their deaths; The valiant never taste of death but once.","懦夫在真正死去之前已經死過許多次；勇者一生只嘗一次死亡。","《凱撒大帝》Julius Caesar 2.2","一面倒在地上的盾牌，遠處燃著營火"],
  ["D","dream","夢","We are such stuff as dreams are made on, and our little life is rounded with a sleep.","我們就是織成夢的材料，短暫的一生以一場長眠作結。","《暴風雨》The Tempest 4.1","月光下的海面與飄浮的雲"],
  ["E","exit","退場","Exit, pursued by a bear.","退場，被一頭熊追著。（劇本中的舞台指示）","《冬天的故事》The Winter's Tale 3.3","舞台布幕旁，一頭熊站在森林場景中"],
  ["F","fool","傻瓜","The fool doth think he is wise, but the wise man knows himself to be a fool.","傻瓜自以為聰明，聰明人卻知道自己是個傻瓜。","《皆大歡喜》As You Like It 5.1","一頂掛著鈴鐺的小丑帽"],
  ["G","greatness","偉大","Some are born great, some achieve greatness, and some have greatness thrust upon 'em.","有人生來偉大，有人努力成就偉大，也有人被偉大硬塞到身上。","《第十二夜》Twelfth Night 2.5","陽光照耀的宮殿大門與階梯"],
  ["H","hell","地獄","Hell is empty, and all the devils are here.","地獄已經空了，所有魔鬼都在這裡。","《暴風雨》The Tempest 1.2","暴風雨中的帆船與閃電"],
  ["I","infinite","無限的","What a piece of work is a man! How noble in reason, how infinite in faculty!","人是多麼了不起的傑作！理性多麼高貴，能力多麼無窮！","《哈姆雷特》Hamlet 2.2","滿天星斗的夜空與銀河"],
  ["J","jealousy","嫉妒","O, beware, my lord, of jealousy; It is the green-eyed monster which doth mock the meat it feeds on.","大人啊，要提防嫉妒；那是綠眼的怪物，會嘲弄牠所吞食的獵物。","《奧賽羅》Othello 3.3","暗處的一雙綠色眼睛"],
  ["K","kingdom","王國","A horse! a horse! my kingdom for a horse!","一匹馬！一匹馬！用我的王國換一匹馬！","《理查三世》Richard III 5.4","戰場上一匹奔馳的馬"],
  ["L","love","愛","The course of true love never did run smooth.","真愛之路從來不是平坦的。","《仲夏夜之夢》A Midsummer Night's Dream 1.1","林間小溪蜿蜒流過，岸邊開滿花"],
  ["M","mercy","慈悲","The quality of mercy is not strained; It droppeth as the gentle rain from heaven.","慈悲不是勉強出來的；它像天上落下的細雨一樣自然。","《威尼斯商人》The Merchant of Venice 4.1","細雨落在綠色原野上"],
  ["N","nothing","無","Nothing will come of nothing.","什麼都沒有，就只能換來什麼都沒有。","《李爾王》King Lear 1.1","空曠荒野上的一張空王座"],
  ["O","ocean","海洋","Will all great Neptune's ocean wash this blood clean from my hand?","海神那整片大海，能把我手上的血洗乾淨嗎？","《馬克白》Macbeth 2.2","深色海浪拍打礁岩"],
  ["P","parting","離別","Parting is such sweet sorrow.","離別是如此甜蜜的悲傷。","《羅密歐與茱麗葉》Romeo and Juliet 2.2","月光下的陽台"],
  ["Q","quietus","了結","When he himself might his quietus make with a bare bodkin?","明明只要一把短劍，就能親手了結一切。","《哈姆雷特》Hamlet 3.1","黃昏時平靜的湖面與一艘小船"],
  ["R","rose","玫瑰","What's in a name? That which we call a rose by any other name would smell as sweet.","名字有什麼意義？我們叫作玫瑰的花，換個名字也一樣芬芳。","《羅密歐與茱麗葉》Romeo and Juliet 2.2","花園裡盛開的紅玫瑰"],
  ["S","stage","舞台","All the world's a stage, and all the men and women merely players.","全世界是一座舞台，所有男男女女不過是演員。","《皆大歡喜》As You Like It 2.7","紅色布幕拉開的空舞台"],
  ["T","tomorrow","明天","Tomorrow, and tomorrow, and tomorrow, creeps in this petty pace from day to day.","明天，又一個明天，又一個明天，一天接一天地緩步爬行。","《馬克白》Macbeth 5.5","一條通往地平線的長路與一根燭火"],
  ["U","undiscovered","未被發現的","The undiscover'd country from whose bourn no traveller returns.","那未被發現的國度，從來沒有旅人從它的邊界回來。","《哈姆雷特》Hamlet 3.1","霧中若隱若現的遠方山谷"],
  ["V","valour","勇氣","The better part of valour is discretion.","勇氣最好的部分是審慎。","《亨利四世上篇》Henry IV, Part 1 5.4","一頂騎士頭盔和一把收在鞘裡的劍"],
  ["W","wear","穿戴","But I will wear my heart upon my sleeve for daws to peck at.","但我要把心掛在袖子上，任寒鴉啄食。","《奧賽羅》Othello 1.1","枝頭上的兩隻寒鴉"],
  ["X","Xanthippe","贊西佩（蘇格拉底之妻，悍婦的代稱）","As old as Sibyl and as curst and shrewd as Socrates' Xanthippe, or a worse.","像女先知西碧兒一樣老，像蘇格拉底的妻子贊西佩一樣潑辣，甚至更糟。","《馴悍記》The Taming of the Shrew 1.2","古希臘神殿柱廊與一只陶罐"],
  ["Y","Yorick","約里克（宮廷弄臣）","Alas, poor Yorick! I knew him, Horatio.","唉，可憐的約里克！我認識他，霍拉旭。","《哈姆雷特》Hamlet 5.1","墓園裡的一個頭骨"],
  ["Z","zany","小丑跟班","Some carry-tale, some please-man, some slight zany.","有的愛搬弄是非，有的愛討好人，有的是不起眼的小丑跟班。","《愛的徒勞》Love's Labour's Lost 5.2","彩色條紋的小丑服與面具"]
].map(([letter, word, zh, quote, quoteZh, source, scene]) => {
  const base = letter.toLowerCase() + "-" + word.toLowerCase();
  return {
    letter, word, zh, quote, quoteZh, source, scene,
    image: "assets/images/" + base + ".jpg",
    wordAudio: "assets/audio/" + base + "-word.mp3",
    quoteAudio: "assets/audio/" + base + "-quote.mp3"
  };
});
