// 模拟数据生成工具

export interface FeedItem {
  id: number;
  userId: number;
  avatar: string;
  nickname: string;
  time: string;
  content: string;
  contentType: 'text' | 'text-image' | 'text-video';
  images?: string[];
  video?: {
    url: string;
    cover: string;
  };
  likeCount: number;
  commentCount: number;
  shareCount: number;
  isLiked: boolean;
}

// 随机用户昵称
const nicknames = [
  '阳光少年', '月光如水', '清风徐来', '星辰大海', '梦里花开',
  '时光倒流', '青春无悔', '岁月静好', '往事随风', '云淡风轻',
  '柠檬不萌', '草莓甜心', '樱桃小丸子', '抹茶冰淇淋', '薄荷微凉',
  '奶茶上瘾', '咖啡浓香', '可乐不加冰', '橙汁满分', '西瓜甜度',
  '夏日晴空', '冬日暖阳', '秋风落叶', '春暖花开', '雨后彩虹',
  '北极星辰', '南方姑娘', '东京之夜', '西域风情', '海岛蓝天',
  '城市猎人', '山间清泉', '林中小鹿', '花间蝴蝶', '草原骏马',
  '科技宅男', '文艺青年', '运动达人', '音乐发烧友', '电影迷妹',
  '美食家', '旅行者', '摄影师', '设计狮', '程序猿',
  '猫奴本奴', '狗奴本奴', '熊猫宝宝', '兔子先生', '企鹅小姐'
];

// 随机文本内容
const textTemplates = [
  '今天天气真好，心情也跟着好起来了！',
  '分享一下最近的生活日常，希望每天都充满惊喜。',
  '突然发现生活中有很多值得感恩的小确幸，比如今天的阳光特别温暖。',
  '工作虽然忙碌，但看到成果还是很有成就感的！继续加油💪',
  '周末终于可以好好休息了，准备去看场电影放松一下。',
  '最近在读一本很有意思的书，推荐给大家《平凡的世界》。',
  '早起的鸟儿有虫吃，早起的我有好心情！',
  '今天尝试了一家新开的餐厅，味道真的超级棒，强烈推荐！',
  '健身第30天打卡，坚持就是胜利！',
  '和朋友们聚会真是太开心了，珍惜每一次相聚的时光。',
  '突然想起小时候的一些趣事，那时候真的好单纯快乐。',
  '人生就像一场旅行，重要的不是目的地，而是沿途的风景。',
  '今天收到了一份特别的礼物，感动到哭😭',
  '努力不一定成功，但放弃一定失败。继续前进！',
  '分享一些旅行照片，大自然真的太美了！',
  '最近爱上了烘焙，自己做的蛋糕味道也不错哦～',
  '加班到深夜，但看到项目顺利完成还是很有成就感的。',
  '雨天最适合在家看书喝茶，享受这难得的安静时光。',
  '今天遇到了一件很暖心的事，世界还是充满爱的。',
  '分享一下我的日常穿搭，简单舒适最重要。',
  '运动过后的放松时刻，感觉整个人都神清气爽。',
  '今天学会了一道新菜，味道还不错，下次做给家人吃。',
  '电影院看首映，果然没让我失望，太精彩了！',
  '周末去爬山，登顶后的景色真的美到窒息。',
  '最近在学习新技能，虽然有点难但进步还是很明显的。',
  '今天遇到了很久没见的老朋友，回忆满满。',
  '深夜食堂的感觉真好，美食能治愈一切。',
  '分享一些音乐推荐，最近一直在单曲循环。',
  '今天的日落特别美，随手拍了几张照片。',
  '生活需要仪式感，给自己买束花让心情更美丽。',
  '周末睡到自然醒的感觉真是太幸福了！',
  '今天去了图书馆，安静的环境让人特别放松。',
  '分享一下我的植物日记，它们长得越来越好了。',
  '今天心情有点低落，但还是要对自己说加油！',
  '突然想吃火锅，约上三五好友一起happy～',
  '今天完成了一个小目标，给自己点个赞！',
  '分享一些可爱的表情包，笑一笑，十年少。',
  '最近迷上了摄影，发现生活中处处都有美。',
  '今天去博物馆，感受了一下历史文化的魅力。',
  '周末市集淘到了很多好东西，收获满满！',
  '今天心血来潮做了一顿丰盛的晚餐，厨艺见长啊。',
  '深夜emo时刻，听听音乐就好了。',
  '今天的天空像画一样美，忍不住拍了好多照片。',
  '分享一下我的书单，这些书真的值得一读。',
  '今天遇到了彩虹，心情瞬间变美好了！',
  '健康生活从早睡早起开始，晚安世界。',
  '今天去了一个很有特色的咖啡馆，环境超级棒。',
  '分享一些旅行小tips，希望对大家有帮助。',
  '今天心情特别好，连空气都是甜的。',
  '生活就是要充满热情，每天都要元气满满！',
];

// 更长的文本模板
const longTextTemplates = [
  '最近一直在思考人生的意义，我们为什么要努力工作，为什么要追求梦想。后来发现，其实答案很简单，就是为了让自己和家人过上更好的生活，为了在回首往事的时候不会因为虚度年华而悔恨。每个人都有自己的人生轨迹，重要的是要坚持走自己的路，不要被别人的看法所左右。',
  '今天去参加了一个读书会，和大家分享了最近读的几本书。真的很享受这种氛围，大家聚在一起讨论文学、讨论人生，感觉整个人的思想都得到了升华。读书不仅可以增长知识，更重要的是可以让我们更好地认识自己，理解这个世界。希望自己能够坚持阅读这个好习惯。',
  '分享一下我的旅行故事。上个月去了一趟云南，那里的风景真的美到令人窒息。从大理的苍山洱海，到丽江的古城小巷，再到香格里拉的雪山草原，每一个地方都让人流连忘返。旅行的意义不仅仅是看风景，更重要的是在旅途中遇到的人和事，这些经历都会成为我们宝贵的人生财富。',
  '今天突然想起来，已经有很长时间没有给家里打电话了。于是立刻给妈妈打了个电话，听到她的声音心里暖暖的。父母总是默默为我们付出，却从不求回报。我们长大了，工作忙了，却常常忽略了对他们的关心。希望大家都能多陪陪父母，毕竟陪伴才是最长情的告白。',
  '最近在学习一门新的编程语言，虽然过程有些艰难，但每次解决一个难题的时候都特别有成就感。学习是一个持续的过程，只有不断学习新知识，才能跟上时代的步伐。记得有人说过，学习的最大敌人不是无知，而是自以为是。保持谦虚和好奇心，永远是学习最好的态度。',
];

// 图片URL生成函数（使用占位图片）
function generateImageUrl(width: number = 800, height: number = 600, index: number = 0): string {
  const colors = ['FF6B6B', '4ECDC4', '45B7D1', 'FFA07A', '98D8C8', 'F7DC6F', 'BB8FCE', '85C1E2', 'F8B500', '52B788'];
  const color = colors[index % colors.length];
  // 使用 placehold.co 服务生成占位图片
  return `https://placehold.co/${width}x${height}/${color}/ffffff?text=Image+${index + 1}`;
}

// 生成随机时间（最近30天内）
function generateRandomTime(): string {
  const now = Date.now();
  const dayInMs = 24 * 60 * 60 * 1000;
  const randomDaysAgo = Math.floor(Math.random() * 30);
  const randomHoursAgo = Math.floor(Math.random() * 24);
  const randomMinutesAgo = Math.floor(Math.random() * 60);
  
  const targetTime = now - (randomDaysAgo * dayInMs) - (randomHoursAgo * 60 * 60 * 1000) - (randomMinutesAgo * 60 * 1000);
  const date = new Date(targetTime);
  
  if (randomDaysAgo === 0) {
    if (randomHoursAgo === 0) {
      if (randomMinutesAgo === 0) {
        return '刚刚';
      }
      return `${randomMinutesAgo}分钟前`;
    }
    return `${randomHoursAgo}小时前`;
  } else if (randomDaysAgo === 1) {
    return '昨天';
  } else if (randomDaysAgo === 2) {
    return '前天';
  } else if (randomDaysAgo < 7) {
    return `${randomDaysAgo}天前`;
  } else {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${month}月${day}日`;
  }
}

// 生成单条动态数据
function generateFeedItem(id: number): FeedItem {
  const userId = Math.floor(Math.random() * 1000) + 1;
  const nickname = nicknames[Math.floor(Math.random() * nicknames.length)];
  const avatarColor = ['FF6B6B', '4ECDC4', '45B7D1', 'FFA07A', '98D8C8'][userId % 5];
  const avatar = `https://placehold.co/200x200/${avatarColor}/ffffff?text=${encodeURIComponent(nickname.substring(0, 1))}`;
  
  // 随机选择内容类型：40%纯文本，40%文本+图片，20%文本+视频
  const rand = Math.random();
  let contentType: 'text' | 'text-image' | 'text-video';
  let images: string[] | undefined;
  let video: { url: string; cover: string } | undefined;
  
  if (rand < 0.4) {
    contentType = 'text';
  } else if (rand < 0.8) {
    contentType = 'text-image';
    // 随机1-9张图片
    const imageCount = Math.floor(Math.random() * 9) + 1;
    images = Array.from({ length: imageCount }, (_, i) => {
      // 根据图片数量调整尺寸
      if (imageCount === 1) {
        return generateImageUrl(800, 600, i);
      } else {
        return generateImageUrl(400, 400, i);
      }
    });
  } else {
    contentType = 'text-video';
    const videoColor = ['FF6B6B', '4ECDC4', '45B7D1'][id % 3];
    video = {
      url: `https://example.com/video_${id}.mp4`,
      cover: `https://placehold.co/800x450/${videoColor}/ffffff?text=Video+${id}`
    };
  }
  
  // 随机选择文本内容长度
  const useShortText = Math.random() < 0.7;
  const content = useShortText 
    ? textTemplates[Math.floor(Math.random() * textTemplates.length)]
    : longTextTemplates[Math.floor(Math.random() * longTextTemplates.length)];
  
  return {
    id,
    userId,
    avatar,
    nickname,
    time: generateRandomTime(),
    content,
    contentType,
    images,
    video,
    likeCount: Math.floor(Math.random() * 10000),
    commentCount: Math.floor(Math.random() * 500),
    shareCount: Math.floor(Math.random() * 100),
    isLiked: Math.random() < 0.3 // 30%的概率已点赞
  };
}

// 生成指定数量的动态列表
export function generateFeedList(count: number = 500): FeedItem[] {
  const feedList: FeedItem[] = [];
  for (let i = 1; i <= count; i++) {
    feedList.push(generateFeedItem(i));
  }
  return feedList;
}

// 格式化数字显示（大于10000显示为 x.xw）
export function formatCount(count: number): string {
  if (count < 1000) {
    return count.toString();
  } else if (count < 10000) {
    return (count / 1000).toFixed(1) + 'k';
  } else {
    return (count / 10000).toFixed(1) + 'w';
  }
}

