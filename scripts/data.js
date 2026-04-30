const initialData = {
    items: [
        {
            id: 1,
            type: 'lost',
            title: '黑色皮质钱包',
            category: '钱包现金',
            location: '图书馆',
            locationDetail: '三楼自习区',
            time: '2026-04-29T14:30:00',
            description: '黑色皮质短款钱包，里面有身份证、学生证和少量现金。身份证姓名是李明，学号2022010001。钱包边角有轻微磨损，里面还夹着一张食堂饭卡。',
            contactName: '李明',
            contactPhone: '13800138001',
            contactWechat: 'liming2022',
            status: 'pending',
            createdAt: '2026-04-29T15:00:00',
            statusHistory: [
                {
                    status: 'pending',
                    time: '2026-04-29T15:00:00',
                    description: '发布失物信息，等待有人认领'
                }
            ],
            hasImage: false,
            imageStyle: 0
        },
        {
            id: 2,
            type: 'found',
            title: 'AirPods Pro 耳机',
            category: '电子设备',
            location: '教学楼',
            locationDetail: 'A栋204教室',
            time: '2026-04-29T10:00:00',
            description: '白色AirPods Pro充电盒，耳机在里面。充电盒表面有轻微划痕，刻有"S"字样。早上在A栋204教室第三排座位下捡到，当时教室没人。',
            contactName: '王芳',
            contactPhone: '13800138002',
            contactWechat: 'wangfang_student',
            status: 'claiming',
            createdAt: '2026-04-29T10:30:00',
            statusHistory: [
                {
                    status: 'pending',
                    time: '2026-04-29T10:30:00',
                    description: '发布拾物信息'
                },
                {
                    status: 'claiming',
                    time: '2026-04-29T16:20:00',
                    description: '有人提交认领申请，描述特征为"充电盒有划痕，刻有S字样"，正在核实中'
                }
            ],
            hasImage: false,
            imageStyle: 1
        },
        {
            id: 3,
            type: 'lost',
            title: '校园卡 + 身份证',
            category: '证件卡片',
            location: '食堂',
            locationDetail: '二食堂二楼',
            time: '2026-04-28T12:00:00',
            description: '蓝色校园卡和身份证放在一个透明卡套里。校园卡姓名是张伟，学号2023020045。卡套上有小熊贴纸。昨天中午在二食堂二楼吃午饭时丢失，非常着急，卡上还有不少余额。',
            contactName: '张伟',
            contactPhone: '13800138003',
            status: 'pending',
            createdAt: '2026-04-28T14:00:00',
            statusHistory: [
                {
                    status: 'pending',
                    time: '2026-04-28T14:00:00',
                    description: '发布失物信息'
                }
            ],
            hasImage: false,
            imageStyle: 2
        },
        {
            id: 4,
            type: 'found',
            title: '银色钥匙串',
            category: '钥匙配饰',
            location: '宿舍',
            locationDetail: '3号楼楼下',
            time: '2026-04-28T18:00:00',
            description: '银色钥匙串，大约有5-6把钥匙，还有一个皮卡丘钥匙扣和一个小铃铛。傍晚在3号楼楼下花坛边捡到，当时周围没有人。',
            contactName: '刘阳',
            contactPhone: '13800138004',
            contactWechat: 'liuyang_2022',
            status: 'pending',
            createdAt: '2026-04-28T19:00:00',
            statusHistory: [
                {
                    status: 'pending',
                    time: '2026-04-28T19:00:00',
                    description: '发布拾物信息'
                }
            ],
            hasImage: false,
            imageStyle: 3
        },
        {
            id: 5,
            type: 'found',
            title: '蓝色双肩包',
            category: '其他',
            location: '体育馆',
            locationDetail: '篮球场旁',
            time: '2026-04-27T16:30:00',
            description: '蓝色Nike双肩包，里面有运动服、毛巾、水杯和一本笔记本。笔记本封面写有"高等数学"字样，里面有笔记。书包拉链半开着，放在篮球场边的长椅上，等了半小时没人来取。',
            contactName: '陈强',
            contactPhone: '13800138005',
            status: 'completed',
            createdAt: '2026-04-27T17:30:00',
            statusHistory: [
                {
                    status: 'pending',
                    time: '2026-04-27T17:30:00',
                    description: '发布拾物信息'
                },
                {
                    status: 'claiming',
                    time: '2026-04-27T20:15:00',
                    description: '有人提交认领申请，描述书包内物品与实际一致'
                },
                {
                    status: 'completed',
                    time: '2026-04-28T10:00:00',
                    description: '已核实身份，书包已归还失主赵同学'
                }
            ],
            hasImage: false,
            imageStyle: 4
        },
        {
            id: 6,
            type: 'lost',
            title: 'iPad Air 平板电脑',
            category: '电子设备',
            location: '图书馆',
            locationDetail: '二楼电子阅览室',
            time: '2026-04-27T09:00:00',
            description: 'iPad Air 5代，深空灰色，背面有Apple Pencil吸附的痕迹。锁屏壁纸是一只橘猫。早上在图书馆二楼电子阅览室使用，离开时忘记带走。里面有很多学习资料和笔记，非常重要，望好心人归还，必有重谢！',
            contactName: '周小敏',
            contactPhone: '13800138006',
            contactWechat: 'zhouxiaomin2023',
            status: 'claiming',
            createdAt: '2026-04-27T11:00:00',
            statusHistory: [
                {
                    status: 'pending',
                    time: '2026-04-27T11:00:00',
                    description: '发布失物信息'
                },
                {
                    status: 'claiming',
                    time: '2026-04-28T09:30:00',
                    description: '图书馆管理员联系说有人捡到一个iPad，正在确认是否是我的'
                }
            ],
            hasImage: false,
            imageStyle: 0
        },
        {
            id: 7,
            type: 'found',
            title: '红色保温杯',
            category: '其他',
            location: '操场',
            locationDetail: '看台下',
            time: '2026-04-26T17:00:00',
            description: '红色象印保温杯，杯身有划痕，杯盖上有一个蓝色硅胶提绳。昨天下午在操场看台下跑步时看到的，放在台阶上很久没人拿。',
            contactName: '吴杰',
            contactPhone: '13800138007',
            status: 'pending',
            createdAt: '2026-04-26T18:30:00',
            statusHistory: [
                {
                    status: 'pending',
                    time: '2026-04-26T18:30:00',
                    description: '发布拾物信息'
                }
            ],
            hasImage: false,
            imageStyle: 1
        },
        {
            id: 8,
            type: 'lost',
            title: '机械设计基础教材',
            category: '书籍文具',
            location: '教学楼',
            locationDetail: 'B栋302',
            time: '2026-04-25T14:00:00',
            description: '《机械设计基础》第七版，封面有我的名字"黄涛"，书内有大量笔记和荧光笔标注。这是专业核心课教材，马上要考试了，非常着急。上周四在B栋302上专业课，课后忘记带走。',
            contactName: '黄涛',
            contactPhone: '13800138008',
            status: 'completed',
            createdAt: '2026-04-25T16:00:00',
            statusHistory: [
                {
                    status: 'pending',
                    time: '2026-04-25T16:00:00',
                    description: '发布失物信息'
                },
                {
                    status: 'claiming',
                    time: '2026-04-26T08:45:00',
                    description: '同学说看到我的书在教室后排'
                },
                {
                    status: 'completed',
                    time: '2026-04-26T10:00:00',
                    description: '已找回！是同学帮我收起来了，太感谢了！'
                }
            ],
            hasImage: false,
            imageStyle: 2
        }
    ],
    comments: [
        {
            id: 1,
            itemId: 1,
            name: '同学A',
            content: '我昨天在图书馆三楼好像看到过类似的钱包，当时放在靠窗的桌子上，后来有个穿灰色卫衣的同学拿走了，你可以去调监控看看。',
            time: '2026-04-29T16:30:00'
        },
        {
            id: 2,
            itemId: 1,
            name: '李明',
            content: '谢谢同学！我已经去查监控了，但那个区域刚好是死角。有捡到的同学请联系我，真的非常感谢！',
            time: '2026-04-29T17:20:00'
        },
        {
            id: 3,
            itemId: 3,
            name: '热心同学',
            content: '校园卡如果找不到可以去一卡通中心挂失补办，不过里面的钱可能找不回来了。祝你好运！',
            time: '2026-04-28T15:30:00'
        },
        {
            id: 4,
            itemId: 5,
            name: '赵同学',
            content: '这个书包是我的！非常感谢陈强同学！里面的高数笔记对我太重要了，下周就要期中考试了。',
            time: '2026-04-27T20:00:00'
        },
        {
            id: 5,
            itemId: 2,
            name: '寻物者',
            content: '这个AirPods看起来很像我丢失的那个，请问可以详细描述一下充电盒的特征吗？',
            time: '2026-04-29T15:00:00'
        },
        {
            id: 6,
            itemId: 8,
            name: '黄涛',
            content: '书已经找到了！是同专业的同学帮我收起来了，太感谢了！机械设计这本书真的很重要，差点就要重买了。',
            time: '2026-04-26T10:30:00'
        }
    ]
};

const locationList = [
    { name: '图书馆', count: 0 },
    { name: '教学楼', count: 0 },
    { name: '食堂', count: 0 },
    { name: '宿舍', count: 0 },
    { name: '体育馆', count: 0 },
    { name: '操场', count: 0 },
    { name: '校医院', count: 0 },
    { name: '行政楼', count: 0 },
    { name: '校门', count: 0 },
    { name: '其他', count: 0 }
];

const categoryList = [
    { name: '电子设备', count: 0 },
    { name: '证件卡片', count: 0 },
    { name: '钱包现金', count: 0 },
    { name: '钥匙配饰', count: 0 },
    { name: '书籍文具', count: 0 },
    { name: '衣物鞋帽', count: 0 },
    { name: '运动器材', count: 0 },
    { name: '其他', count: 0 }
];

let mockData = {
    items: [],
    comments: [],
    locations: [...locationList],
    categories: [...categoryList]
};

const STORAGE_KEY = 'campus_found_lost_data';

function saveData() {
    const dataToSave = {
        items: mockData.items,
        comments: mockData.comments
    };
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    } catch (e) {
        console.warn('Failed to save to localStorage:', e);
    }
}

function loadData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const data = JSON.parse(saved);
            mockData.items = data.items || [];
            mockData.comments = data.comments || [];
            return true;
        }
    } catch (e) {
        console.warn('Failed to load from localStorage:', e);
    }
    return false;
}

function initData() {
    if (!loadData()) {
        mockData.items = JSON.parse(JSON.stringify(initialData.items));
        mockData.comments = JSON.parse(JSON.stringify(initialData.comments));
        saveData();
    }
    updateCounts();
}

function updateCounts() {
    mockData.locations = [...locationList];
    mockData.categories = [...categoryList];
    
    mockData.locations.forEach(loc => {
        loc.count = mockData.items.filter(item => item.location === loc.name).length;
    });
    mockData.locations.sort((a, b) => b.count - a.count);
    
    mockData.categories.forEach(cat => {
        cat.count = mockData.items.filter(item => item.category === cat.name).length;
    });
}

const locationIcons = {
    '图书馆': 'library',
    '教学楼': 'building',
    '食堂': 'food',
    '宿舍': 'home',
    '体育馆': 'sports',
    '操场': 'running',
    '校医院': 'hospital',
    '行政楼': 'office',
    '校门': 'gate',
    '其他': 'more'
};

const statusLabels = {
    'pending': '待认领',
    'claiming': '申请中',
    'completed': '已归还'
};

const typeLabels = {
    'lost': '失物',
    'found': '拾物'
};

function formatTime(dateStr) {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;

    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hour = date.getHours().toString().padStart(2, '0');
    const minute = date.getMinutes().toString().padStart(2, '0');
    return `${month}月${day}日 ${hour}:${minute}`;
}

function formatDateTime(dateStr) {
    const date = new Date(dateStr);
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const hour = date.getHours().toString().padStart(2, '0');
    const minute = date.getMinutes().toString().padStart(2, '0');
    return `${year}-${month}-${day} ${hour}:${minute}`;
}

function generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}

function getAvatarChar(name) {
    return name.charAt(0);
}

