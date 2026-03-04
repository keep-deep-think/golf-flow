/**
 * 验证工具函数
 */

/**
 * 验证手机号格式
 */
export function isValidPhone(phone: string): boolean {
  return /^1[3-9]\d{9}$/.test(phone);
}

/**
 * 验证身份证号格式
 */
export function isValidIdCard(idCard: string): boolean {
  return /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/.test(
    idCard
  );
}

/**
 * 验证验证码格式（6位数字）
 */
export function isValidCode(code: string): boolean {
  return /^\d{6}$/.test(code);
}
