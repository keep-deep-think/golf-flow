import request from './request';

// 创建赛事
export const createTournament = (data: any) => {
  return request.post('/tournament', data);
};

// 获取我的赛事列表
export const fetchTournaments = () => {
  return request.get('/tournament');
};

// 更新赛事状态
export const updateTournamentStatus = (id: number, status: string) => {
  return request.patch(`/tournament/${id}/status`, { status });
};

// 模拟报名
export const mockParticipants = (id: number, count: number = 72) => {
  return request.post(`/tournament/${id}/participants/mock`, { count });
};

// 自动排组
export const autoPairing = (id: number) => {
  return request.post(`/tournament/${id}/pairing/auto`);
};

// 获取分组
export const fetchTournamentGroups = (id: number) => {
  return request.get(`/tournament/${id}/groups`);
};
