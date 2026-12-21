# 发布个人主页

1. 将 `README.md`、根目录的 SVG 文件、`stats/` 和整个 `.github/` 目录放到公开仓库 [cry5tallize/cry5tallize](https://github.com/cry5tallize/cry5tallize) 的默认分支 `main`，保留目录结构。
2. 在仓库设置中启用 GitHub Actions，允许工作流写入仓库内容并向默认分支提交图片。
3. 将工作流文件的变更推送到 `main` 后，对应工作流会自动运行。在[工作流列表](https://github.com/cry5tallize/cry5tallize/actions)查看结果。若未触发，选择对应工作流并点击“运行工作流”。首次生成成功后，展开主页的三维贡献日历即可查看。

| 工作流 | 每日计划时间（北京时间） | 输出位置 |
| --- | --- | --- |
| 更新开发统计 | 09:17 | 默认分支的 `stats/` 目录 |
| 生成贡献贪吃蛇动画 | 10:20 | `output` 分支根目录 |
| 生成三维贡献日历 | 10:40 | 默认分支的 `profile-3d-contrib/` 目录 |

开发统计从 GitHub Readme Stats 和 Streak Stats 取数，同一份数据生成深浅两套中文图。六张图一次提交，任一请求、校验或生成步骤失败都保留上次成功版本。服务恢复后可手动运行“更新开发统计”，或等待次日更新。

若默认分支不是 `main`，请同步修改三个工作流的推送触发分支以及 `stats.yml` 的检出和推送目标。
