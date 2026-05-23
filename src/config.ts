// ============================================================
// 悦财 - 全局配置
// 敏感配置请通过环境变量或 .env 文件设置，不要直接修改此文件
// ============================================================

/** 访问密码 - 优先从环境变量读取，默认为空（无密码保护） */
export const ACCESS_PASSWORD = import.meta.env.VITE_ACCESS_PASSWORD || '';

/** 是否启用密码保护 */
export const PASSWORD_ENABLED = ACCESS_PASSWORD.length > 0;

/** 数据更新日期 */
export const DATA_UPDATE_DATE = '2026-05-17';

/** 资产持有者姓名 */
export const OWNER_NAME = '用户';

/** 网站标题 */
export const SITE_TITLE = '悦财 - 个人资产管理';
