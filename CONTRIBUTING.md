# 贡献指南

感谢你对悦财感兴趣！以下是参与贡献的指南。

## 如何贡献

### 报告问题
- 使用 GitHub Issues 描述问题
- 包含重现步骤、期望行为、实际行为
- 附上截图（如适用）

### 提交功能请求
- 在 GitHub Issues 中使用 "Feature Request" 标签
- 描述使用场景和预期效果

### 提交代码
1. Fork 本仓库
2. 创建你的功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

### 开发环境搭建

```bash
# 克隆仓库
git clone https://github.com/yourusername/yuecai.git
cd yuecai

# 安装依赖
npm install

# 配置环境变量
cp .env.example .env
# 编辑 .env 文件，设置你的密码（可选）

# 启动开发服务器
npm run dev
```

### 代码规范
- 使用 TypeScript 严格模式
- 组件使用函数式组件 + Hooks
- 遵循现有代码风格
- 提交前运行 `npm run build` 确保无编译错误

## 加入社区

- 微信群：扫描下方二维码加入
- 飞书群：[点击加入](https://www.feishu.cn/)
- 讨论区：GitHub Discussions

## 行为准则

- 尊重所有参与者
- 欢迎新手，耐心回答问题
- 聚焦于建设性讨论

## 许可证

贡献即表示你同意将你的贡献在 MIT 许可证下发布。
