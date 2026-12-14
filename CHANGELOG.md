# 版本修改记录

## 2026-12-14

- 中英文首页和联系页支持手机号、Telegram、邮箱，至少填写一项。
- Telegram 用户名须以 `@` 开头，后接 5–32 个英文字母、数字或下划线。前端与 Worker 共用联系方式校验。
- Google 表格 Briefs 追加 Telegram 和 Email 两列，保留既有数据及需求编号去重。写入成功后发送通知。
- 发布顺序为 Apps Script Web 应用版本 3、Cloudflare Worker、GitHub Pages。
