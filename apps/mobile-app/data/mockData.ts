/**
 * GolfFlow 假数据
 * 用于开发阶段模拟后端数据
 */

// 当前用户（球员）
export const mockPlayerUser = {
  id: 'p001',
  name: '张总',
  avatar: null,
  phone: '13800138000',
  role: 'player' as const,
  handicap: 12.5,
  bestScore: 86,
  totalRounds: 28,
  memberLevel: '黄金会员',
  club: '深圳观澜湖球会',
  points: 2580,
  coupons: 5,
  gifts: 2,
};

// 当前用户（球童）
export const mockCaddieUser = {
  id: 'c001',
  name: '小王',
  avatar: null,
  phone: '13900139000',
  role: 'caddie' as const,
  employeeId: 'C001',
  experience: 3,
  rating: 4.9,
  totalService: 156,
  positiveRate: 98,
  status: 'online' as const, // online | offline
};

// 球洞数据 (18洞)
export const mockHoles = [
  { hole: 1, par: 4, distance: 380, difficulty: 7 },
  { hole: 2, par: 4, distance: 345, difficulty: 11 },
  { hole: 3, par: 3, distance: 165, difficulty: 15 },
  { hole: 4, par: 5, distance: 520, difficulty: 5 },
  { hole: 5, par: 4, distance: 410, difficulty: 3 },
  { hole: 6, par: 4, distance: 395, difficulty: 9 },
  { hole: 7, par: 3, distance: 185, difficulty: 13 },
  { hole: 8, par: 5, distance: 545, difficulty: 1 },
  { hole: 9, par: 4, distance: 385, difficulty: 17 },
  { hole: 10, par: 4, distance: 365, difficulty: 8 },
  { hole: 11, par: 5, distance: 530, difficulty: 4 },
  { hole: 12, par: 3, distance: 175, difficulty: 14 },
  { hole: 13, par: 4, distance: 400, difficulty: 6 },
  { hole: 14, par: 4, distance: 375, difficulty: 10 },
  { hole: 15, par: 5, distance: 510, difficulty: 2 },
  { hole: 16, par: 3, distance: 195, difficulty: 16 },
  { hole: 17, par: 4, distance: 420, difficulty: 12 },
  { hole: 18, par: 4, distance: 435, difficulty: 18 },
];

// 当前赛事
export const mockCurrentTournament = {
  id: 't001',
  name: '2026 新年邀请赛',
  venue: '深圳观澜湖高尔夫球会',
  date: '2026-01-19',
  status: 'ongoing' as const,
  participants: 72,
  currentHole: 9,
  totalHoles: 18,
  elapsedTime: '2:35',
  sponsor: 'TITLEIST',
};

// 即将举行的赛事
export const mockUpcomingTournaments = [
  {
    id: 't002',
    name: '春节杯挑战赛',
    venue: '东莞长安球会',
    date: '2026-01-25',
    day: 25,
    month: '1月',
    participants: 72,
  },
  {
    id: 't003',
    name: '商会联谊赛',
    venue: '深圳名商球会',
    date: '2026-01-28',
    day: 28,
    month: '1月',
    participants: 36,
  },
];

// 本组球员数据
export const mockGroupPlayers = [
  {
    id: 'p001',
    name: '张总',
    avatar: null,
    avatarColor: '#1B4332',
    handicap: 12.5,
    scores: [5, 3, 4, 6, 4, 5, 4, 2, null], // 前9洞成绩
  },
  {
    id: 'p002',
    name: '李总',
    avatar: null,
    avatarColor: '#F97316',
    handicap: 8.2,
    scores: [4, 4, 3, 5, 4, 4, 5, 3, 3],
  },
  {
    id: 'p003',
    name: '王董',
    avatar: null,
    avatarColor: '#2D6A4F',
    handicap: 15.0,
    scores: [6, 5, 4, 6, 5, 5, 4, 3, 5],
  },
  {
    id: 'p004',
    name: '赵总',
    avatar: null,
    avatarColor: '#6366F1',
    handicap: 10.8,
    scores: [5, 4, 5, 5, 4, 5, 4, 3, null],
  },
];

// 排行榜数据
export const mockLeaderboard = [
  { rank: 1, name: '张总', handicap: 12.5, totalScore: 33, diff: -3, isHighlight: false },
  { rank: 2, name: '李总', handicap: 8.2, totalScore: 35, diff: -2, isHighlight: false },
  { rank: 3, name: '王董', handicap: 15.0, totalScore: 36, diff: 0, isHighlight: false },
  { rank: 4, name: '赵总', handicap: 10.8, totalScore: 37, diff: 1, isHighlight: false },
  { rank: 5, name: '陈总', handicap: 14.2, totalScore: 38, diff: 2, isHighlight: false },
  { rank: 6, name: '刘总', handicap: 11.5, totalScore: 38, diff: 2, isHighlight: true, badge: '🐦', note: '刚刚 Birdie!' },
];

// 球童今日任务
export const mockCaddieTasks = {
  completed: 3,
  inProgress: 1,
  pending: 2,
};

// 当前服务
export const mockCurrentService = {
  player: mockGroupPlayers[0],
  tournament: mockCurrentTournament,
  group: 'A组',
  currentHole: 9,
};

// 待服务列表
export const mockPendingServices = [
  {
    id: 's001',
    player: { name: '赵总', avatarColor: '#6366F1' },
    group: 'B组',
    teeTime: '13:30',
    timeLeft: '1小时后',
    urgent: true,
  },
  {
    id: 's002',
    player: { name: '周总', avatarColor: '#2D6A4F' },
    group: 'C组',
    teeTime: '14:00',
    timeLeft: '1.5小时后',
    urgent: false,
  },
];

// 今日评价标签
export const mockTodayTags = [
  { tag: '读线准', count: 3 },
  { tag: '服务好', count: 2 },
  { tag: '态度佳', count: 2 },
];

// 球童排班数据
export const mockSchedule = {
  year: 2026,
  month: 1,
  scheduled: 18,
  rest: 5,
  pending: 8,
  // 日历标记: scheduled=已排班, rest=休息, today=今天
  days: [
    { day: 1, status: 'scheduled' },
    { day: 2, status: 'scheduled' },
    { day: 3, status: 'scheduled' },
    { day: 4, status: 'rest' },
    { day: 5, status: 'rest' },
    { day: 6, status: 'scheduled' },
    { day: 7, status: 'scheduled' },
    { day: 8, status: 'scheduled' },
    { day: 9, status: 'scheduled' },
    { day: 10, status: 'scheduled' },
    { day: 11, status: 'rest' },
    { day: 12, status: 'rest' },
    { day: 13, status: 'scheduled' },
    { day: 14, status: 'scheduled' },
    { day: 15, status: 'scheduled' },
    { day: 16, status: 'scheduled' },
    { day: 17, status: 'scheduled' },
    { day: 18, status: 'rest' },
    { day: 19, status: 'today' },
  ],
};

// 球童收入数据
export const mockIncome = {
  monthly: 12800,
  monthlyGrowth: 15,
  today: 450,
  weekly: 3200,
  breakdown: {
    service: 9600,
    tips: 2400,
    bonus: 800,
  },
  records: [
    { id: 'r001', type: '服务', player: '张总', amount: 200, time: '今天 11:30' },
    { id: 'r002', type: '小费', player: '李总', amount: 100, time: '今天 09:45' },
    { id: 'r003', type: '服务', player: '王董', amount: 200, time: '昨天 15:20' },
  ],
};

// 球员差点走势
export const mockHandicapTrend = [
  { month: '7月', value: 14.2 },
  { month: '8月', value: 13.8 },
  { month: '9月', value: 14.5 },
  { month: '10月', value: 13.2 },
  { month: '11月', value: 13.0 },
  { month: '12月', value: 12.5 },
];

// 公告
export const mockAnnouncement = {
  title: '春节排班通知',
  content: '1月25日-2月2日假期排班已发布，请及时查看...',
};
