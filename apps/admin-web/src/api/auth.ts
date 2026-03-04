import request from './request';

/**
 * 修改密码
 * @param oldPass 原密码
 * @param newPass 新密码
 */
export const changePassword = (oldPass: string, newPass: string) => {
  return request.post('/auth/change-password', { oldPass, newPass });
};
