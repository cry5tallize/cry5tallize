# 发布个人主页

1. 将 `README.md`、`header.svg` 和 `.github/workflows/` 放到公开仓库 [cry5tallize/cry5tallize](https://github.com/cry5tallize/cry5tallize) 的默认分支 `main`，保留目录结构。
2. 在仓库设置中启用 GitHub Actions。两个工作流已声明写入仓库内容的权限，仓库策略需允许该权限。
3. 在[工作流列表](https://github.com/cry5tallize/cry5tallize/actions)中分别选择下表中的工作流，点击“运行工作流”。首次生成成功后，主页才会显示对应图片。

| 工作流 | 每日计划时间（北京时间） | 输出位置 |
| --- | --- | --- |
| 生成贡献贪吃蛇动画 | 10:20 | `output` 分支根目录 |
| 生成三维贡献日历 | 10:40 | 默认分支的 `profile-3d-contrib/` 目录 |

如果默认分支不是 `main`，请同步修改 `snake.yml` 的推送触发分支和主页中三维日历的图片地址。开发统计由第三方服务提供，重新运行工作流不会刷新这些卡片。
