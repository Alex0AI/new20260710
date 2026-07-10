const pipelineSteps = [
  ['01', '多源采集', '连接论文库、会议官网、GitHub、专利、新闻、社媒和企业博客，支持分钟级增量抓取与故障重试。'],
  ['02', '智能解析', '抽取摘要、方法、数据集、指标、作者机构、引用关系、代码链接和潜在应用场景。'],
  ['03', '专家评审', '用领域评估模型给出新颖性、可复现性、产业价值、风险和研究路线建议。'],
  ['04', '知识图谱', '沉淀作者谱系、技术路线、benchmark 演进、公司布局和项目依赖关系。'],
  ['05', '报告生成', '按日报、周报、专题、投资备忘录和研发 roadmap 自动生成可编辑报告。'],
  ['06', '分发闭环', '通过站内订阅、邮件、飞书、Slack、Webhook 和 API 推送给不同角色。']
];

const modules = [
  ['个性化研究首页', '按用户关注的机器人形态、模型架构、任务场景和组织自动排序信息流。'],
  ['论文可信度评分', '综合引用、作者历史、实验透明度、代码可用性、数据泄露风险与同行反馈。'],
  ['竞品与实验室追踪', '订阅 Figure、1X、DeepMind、OpenAI、MIT、Stanford 等团队动态与技术版图。'],
  ['协作工作台', '评论、标注、收藏、任务分派、报告共创和团队知识库沉淀。'],
  ['趋势预测雷达', '发现爆发主题、技术拐点、人才流动和商业化窗口，生成行动建议。'],
  ['企业级安全', 'SSO、RBAC、审计日志、私有部署、数据隔离、合规导出和 SLA 监控。'],
  ['开发者 API', '把论文分析、向量检索、报告生成和告警能力嵌入内部研发系统。'],
  ['专家市场', '邀请机器人、大模型、投资和产业专家对重点报告做付费复核。'],
  ['增长与留存系统', '新手引导、模板库、积分、分享页、邀请机制和使用分析仪表盘。']
];

const renderCards = (containerId, rows, template) => {
  const container = document.getElementById(containerId);
  container.innerHTML = rows.map(template).join('');
};

renderCards('pipelineSteps', pipelineSteps, ([index, title, body]) => `
  <article class="pipeline-step">
    <span class="step-index">${index}</span>
    <h3>${title}</h3>
    <p>${body}</p>
  </article>
`);

renderCards('moduleGrid', modules, ([title, body]) => `
  <article class="module-card">
    <h3>${title}</h3>
    <p>${body}</p>
  </article>
`);

const panelTime = document.getElementById('panelTime');
const updateTime = () => {
  panelTime.textContent = new Intl.DateTimeFormat('zh-CN', {
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  }).format(new Date());
};
updateTime();
setInterval(updateTime, 1000);

const modal = document.getElementById('demoModal');
document.querySelectorAll('[data-open-demo]').forEach((button) => {
  button.addEventListener('click', () => modal.showModal());
});
