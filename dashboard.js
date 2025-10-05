// 留学文书助手 - 任务进度管理脚本

let applicationData = {
    universities: {
        'mit': {
            name: 'MIT',
            program: '计算机科学硕士',
            status: 'review',
            progress: 85,
            deadline: '2024-12-15',
            tasks: [
                { id: 1, name: '个人陈述', completed: true },
                { id: 2, name: '推荐信', completed: true },
                { id: 3, name: '成绩单', completed: true },
                { id: 4, name: '语言成绩', completed: false },
                { id: 5, name: '申请费', completed: false }
            ]
        },
        'stanford': {
            name: 'Stanford University',
            program: '计算机科学硕士',
            status: 'submitted',
            progress: 100,
            deadline: '2024-12-01',
            tasks: [
                { id: 1, name: '个人陈述', completed: true },
                { id: 2, name: '推荐信', completed: true },
                { id: 3, name: '成绩单', completed: true },
                { id: 4, name: '语言成绩', completed: true },
                { id: 5, name: '申请费', completed: true }
            ]
        },
        'cmu': {
            name: 'CMU',
            program: '计算机科学硕士',
            status: 'draft',
            progress: 45,
            deadline: '2024-12-20',
            tasks: [
                { id: 1, name: '个人陈述', completed: true },
                { id: 2, name: '推荐信', completed: false },
                { id: 3, name: '成绩单', completed: true },
                { id: 4, name: '语言成绩', completed: false },
                { id: 5, name: '申请费', completed: false }
            ]
        }
    },
    milestones: [
        {
            id: 1,
            title: '申请准备阶段',
            status: 'completed',
            progress: 100,
            tasks: [
                { name: '选择目标院校和专业', completed: true },
                { name: '准备语言考试成绩', completed: true },
                { name: '整理学术背景材料', completed: true },
                { name: '联系推荐人', completed: true }
            ]
        },
        {
            id: 2,
            title: '文书创作阶段',
            status: 'in-progress',
            progress: 75,
            tasks: [
                { name: '完成个人陈述初稿', completed: true },
                { name: '撰写推荐信要点', completed: true },
                { name: '完成简历优化', completed: true },
                { name: '完成各校文书定制化', completed: false },
                { name: '文书最终润色和校对', completed: false }
            ]
        }
    ]
};

// 初始化功能
function initializeDashboard() {
    updateStatistics();
    loadRecentActivity();
    setupEventListeners();
}

// 更新统计数据
function updateStatistics() {
    const totalApps = Object.keys(applicationData.universities).length;
    const completedTasks = getTotalCompletedTasks();
    const pendingDeadlines = getPendingDeadlines();
    const overallProgress = calculateOverallProgress();

    document.getElementById('totalApplications').textContent = totalApps;
    document.getElementById('completedTasks').textContent = completedTasks;
    document.getElementById('pendingDeadlines').textContent = pendingDeadlines;
    document.getElementById('overallProgress').textContent = overallProgress;
}

function getTotalCompletedTasks() {
    let completed = 0;
    Object.values(applicationData.universities).forEach(uni => {
        completed += uni.tasks.filter(task => task.completed).length;
    });
    return completed;
}

function getPendingDeadlines() {
    const today = new Date();
    const oneWeekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

    return Object.values(applicationData.universities).filter(uni => {
        const deadline = new Date(uni.deadline);
        return deadline >= today && deadline <= oneWeekFromNow;
    }).length;
}

function calculateOverallProgress() {
    const universities = Object.values(applicationData.universities);
    const totalProgress = universities.reduce((sum, uni) => sum + uni.progress, 0);
    return Math.round(totalProgress / universities.length);
}

// 里程碑操作
function toggleMilestone(milestoneId) {
    const milestone = applicationData.milestones.find(m => m.id === milestoneId);
    if (!milestone) return;

    showMilestoneDetail(milestone);
}

function showMilestoneDetail(milestone) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(10, 22, 40, 0.95);
        backdrop-filter: blur(15px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    const statusColors = {
        'completed': 'var(--accent-gold)',
        'in-progress': 'var(--accent-purple)',
        'pending': '#9ca3af'
    };

    modal.innerHTML = `
        <div class="hologram-container" style="max-width: 600px; max-height: 80vh; overflow-y: auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h2 style="font-family: var(--font-futuristic); color: ${statusColors[milestone.status]}; margin: 0;">
                    ${milestone.title}
                </h2>
                <button onclick="closeModal(this)" style="background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer;">×</button>
            </div>

            <div style="margin-bottom: 2rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span>完成进度</span>
                    <span style="color: ${statusColors[milestone.status]};">${milestone.progress}%</span>
                </div>
                <div style="width: 100%; height: 8px; background: rgba(55, 65, 81, 0.5); border-radius: 4px; overflow: hidden;">
                    <div style="width: ${milestone.progress}%; height: 100%; background: linear-gradient(90deg, ${statusColors[milestone.status]}, var(--accent-cyan)); border-radius: 4px; transition: width 0.3s ease;"></div>
                </div>
            </div>

            <div style="margin-bottom: 2rem;">
                <h4 style="color: var(--accent-cyan); margin-bottom: 1rem;">📋 任务清单</h4>
                <div style="max-height: 300px; overflow-y: auto;">
                    ${milestone.tasks.map((task, index) => `
                        <div style="display: flex; align-items: center; padding: 0.8rem; background: rgba(30, 58, 138, 0.1); border-radius: 8px; margin-bottom: 0.5rem;">
                            <div style="width: 20px; height: 20px; margin-right: 1rem; border: 2px solid ${task.completed ? 'var(--accent-gold)' : 'var(--accent-cyan)'}; border-radius: 4px; display: flex; align-items: center; justify-content: center; cursor: pointer; background: ${task.completed ? 'var(--accent-gold)' : 'transparent'}; color: ${task.completed ? 'var(--primary-deep-blue)' : 'transparent'};" onclick="toggleTask(${milestone.id}, ${index})">
                                ${task.completed ? '✓' : ''}
                            </div>
                            <span style="flex: 1; ${task.completed ? 'text-decoration: line-through; opacity: 0.6;' : ''}">${task.name}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div style="display: flex; gap: 1rem; justify-content: center;">
                <button class="quantum-btn" onclick="editMilestone(${milestone.id})">
                    ✏️ 编辑
                </button>
                <button class="quantum-btn" onclick="addTask(${milestone.id})">
                    ➕ 添加任务
                </button>
                <button class="quantum-btn" onclick="closeModal(this)">
                    关闭
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

// 任务操作
function toggleTask(milestoneId, taskIndex) {
    const milestone = applicationData.milestones.find(m => m.id === milestoneId);
    if (!milestone || !milestone.tasks[taskIndex]) return;

    milestone.tasks[taskIndex].completed = !milestone.tasks[taskIndex].completed;

    // 更新进度
    const completedTasks = milestone.tasks.filter(t => t.completed).length;
    milestone.progress = Math.round((completedTasks / milestone.tasks.length) * 100);

    // 更新状态
    if (milestone.progress === 100) {
        milestone.status = 'completed';
    } else if (milestone.progress > 0) {
        milestone.status = 'in-progress';
    } else {
        milestone.status = 'pending';
    }

    // 重新渲染
    showQuantumNotification('✨ 任务状态已更新！');
    closeModal(event.target);
    setTimeout(() => showMilestoneDetail(milestone), 300);
    updateStatistics();
}

// 大学详情
function showUniversityDetail(universityId) {
    const university = applicationData.universities[universityId];
    if (!university) return;

    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(10, 22, 40, 0.95);
        backdrop-filter: blur(15px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    const statusInfo = {
        'submitted': { color: '#10b981', text: '已提交', icon: '✅' },
        'review': { color: 'var(--accent-gold)', text: '审核中', icon: '🔍' },
        'draft': { color: 'var(--accent-purple)', text: '草稿中', icon: '📝' }
    };

    const status = statusInfo[university.status];
    const daysToDeadline = Math.ceil((new Date(university.deadline) - new Date()) / (1000 * 60 * 60 * 24));

    modal.innerHTML = `
        <div class="hologram-container" style="max-width: 650px; max-height: 85vh; overflow-y: auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h2 style="font-family: var(--font-futuristic); color: var(--accent-cyan); margin: 0;">
                    ${status.icon} ${university.name}
                </h2>
                <button onclick="closeModal(this)" style="background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer;">×</button>
            </div>

            <div style="margin-bottom: 2rem;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem;">
                    <div style="background: rgba(30, 58, 138, 0.1); padding: 1rem; border-radius: 10px; text-align: center;">
                        <div style="font-size: 1.5rem; color: ${status.color}; margin-bottom: 0.5rem;">${university.progress}%</div>
                        <div style="font-size: 12px; opacity: 0.8;">完成进度</div>
                    </div>
                    <div style="background: rgba(30, 58, 138, 0.1); padding: 1rem; border-radius: 10px; text-align: center;">
                        <div style="font-size: 1.5rem; color: ${daysToDeadline < 10 ? '#f43f5e' : 'var(--accent-cyan)'}; margin-bottom: 0.5rem;">${daysToDeadline}</div>
                        <div style="font-size: 12px; opacity: 0.8;">剩余天数</div>
                    </div>
                </div>

                <div style="background: rgba(139, 92, 246, 0.1); padding: 1rem; border-radius: 10px; margin-bottom: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <span style="font-weight: 600; color: var(--accent-purple);">📚 ${university.program}</span>
                        <span style="padding: 4px 12px; background: ${status.color}33; color: ${status.color}; border: 1px solid ${status.color}; border-radius: 12px; font-size: 12px;">${status.text}</span>
                    </div>
                    <div style="font-size: 12px; opacity: 0.8;">截止日期: ${university.deadline}</div>
                </div>
            </div>

            <div style="margin-bottom: 2rem;">
                <h4 style="color: var(--accent-gold); margin-bottom: 1rem;">📋 申请材料清单</h4>
                ${university.tasks.map((task, index) => `
                    <div style="display: flex; align-items: center; justify-content: space-between; padding: 0.8rem; background: rgba(30, 58, 138, 0.1); border-radius: 8px; margin-bottom: 0.5rem;">
                        <div style="display: flex; align-items: center;">
                            <div style="width: 18px; height: 18px; margin-right: 1rem; border: 2px solid ${task.completed ? 'var(--accent-gold)' : 'var(--accent-cyan)'}; border-radius: 3px; display: flex; align-items: center; justify-content: center; cursor: pointer; background: ${task.completed ? 'var(--accent-gold)' : 'transparent'}; color: ${task.completed ? 'var(--primary-deep-blue)' : 'transparent'}; font-size: 12px;" onclick="toggleUniversityTask('${universityId}', ${index})">
                                ${task.completed ? '✓' : ''}
                            </div>
                            <span style="${task.completed ? 'text-decoration: line-through; opacity: 0.6;' : ''}">${task.name}</span>
                        </div>
                        <button style="background: none; border: 1px solid var(--accent-cyan); color: var(--accent-cyan); padding: 4px 8px; border-radius: 4px; font-size: 10px; cursor: pointer;" onclick="editTask('${universityId}', ${index})">编辑</button>
                    </div>
                `).join('')}
            </div>

            ${daysToDeadline < 10 ? `
                <div style="background: rgba(244, 63, 94, 0.1); border: 1px solid #f43f5e; border-radius: 8px; padding: 1rem; margin-bottom: 1.5rem;">
                    <div style="color: #f43f5e; font-weight: 600; margin-bottom: 0.5rem;">⚠️ 截止日期提醒</div>
                    <div style="font-size: 14px;">距离申请截止还有 ${daysToDeadline} 天，请抓紧时间完成剩余任务！</div>
                </div>
            ` : ''}

            <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <button class="quantum-btn" onclick="editApplication('${universityId}')">
                    ✏️ 编辑申请
                </button>
                <button class="quantum-btn" onclick="viewApplicationHistory('${universityId}')">
                    📊 查看历史
                </button>
                <button class="quantum-btn" onclick="exportApplicationData('${universityId}')">
                    📤 导出数据
                </button>
                <button class="quantum-btn" onclick="closeModal(this)">
                    关闭
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

function toggleUniversityTask(universityId, taskIndex) {
    const university = applicationData.universities[universityId];
    if (!university || !university.tasks[taskIndex]) return;

    university.tasks[taskIndex].completed = !university.tasks[taskIndex].completed;

    // 更新进度
    const completedTasks = university.tasks.filter(t => t.completed).length;
    university.progress = Math.round((completedTasks / university.tasks.length) * 100);

    // 更新状态
    if (university.progress === 100 && university.status !== 'submitted') {
        university.status = 'review';
    } else if (university.progress < 100 && university.status === 'review') {
        university.status = 'draft';
    }

    showQuantumNotification('✨ 任务状态已更新！');
    closeModal(event.target);
    setTimeout(() => showUniversityDetail(universityId), 300);
    updateStatistics();
}

// 快速操作功能
function createNewApplication() {
    showQuantumNotification('🚀 正在打开申请创建向导...');
    setTimeout(() => {
        showApplicationWizard();
    }, 1500);
}

function openEditor() {
    showQuantumNotification('✍️ 正在打开文书编辑器...');
    setTimeout(() => {
        window.location.href = 'editor.html';
    }, 1000);
}

function checkDeadlines() {
    const upcomingDeadlines = getUpcomingDeadlines();
    showDeadlineModal(upcomingDeadlines);
}

function getUpcomingDeadlines() {
    const today = new Date();
    const twoWeeksFromNow = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000);

    return Object.entries(applicationData.universities)
        .filter(([id, uni]) => {
            const deadline = new Date(uni.deadline);
            return deadline >= today && deadline <= twoWeeksFromNow;
        })
        .sort(([, a], [, b]) => new Date(a.deadline) - new Date(b.deadline));
}

function showDeadlineModal(deadlines) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(10, 22, 40, 0.95);
        backdrop-filter: blur(15px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    const deadlinesList = deadlines.length > 0 ?
        deadlines.map(([id, uni]) => {
            const daysLeft = Math.ceil((new Date(uni.deadline) - new Date()) / (1000 * 60 * 60 * 24));
            const urgencyColor = daysLeft <= 3 ? '#f43f5e' : daysLeft <= 7 ? 'var(--accent-gold)' : 'var(--accent-cyan)';

            return `
                <div style="background: rgba(30, 58, 138, 0.1); padding: 1rem; border-radius: 10px; margin-bottom: 1rem; border-left: 4px solid ${urgencyColor};">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <span style="font-weight: 600; color: var(--accent-cyan);">${uni.name}</span>
                        <span style="color: ${urgencyColor}; font-weight: 600;">${daysLeft} 天</span>
                    </div>
                    <div style="font-size: 12px; opacity: 0.8; margin-bottom: 0.5rem;">${uni.program}</div>
                    <div style="font-size: 12px; color: ${urgencyColor};">截止日期: ${uni.deadline}</div>
                    <div style="margin-top: 0.5rem;">
                        <div style="width: 100%; height: 4px; background: rgba(55, 65, 81, 0.3); border-radius: 2px; overflow: hidden;">
                            <div style="width: ${uni.progress}%; height: 100%; background: linear-gradient(90deg, var(--accent-cyan), var(--accent-purple)); border-radius: 2px;"></div>
                        </div>
                        <div style="font-size: 10px; text-align: right; margin-top: 2px; opacity: 0.7;">${uni.progress}% 完成</div>
                    </div>
                </div>
            `;
        }).join('') :
        '<div style="text-align: center; padding: 2rem; opacity: 0.8;">🎉 暂无紧急截止日期！</div>';

    modal.innerHTML = `
        <div class="hologram-container" style="max-width: 500px; max-height: 70vh; overflow-y: auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h2 style="font-family: var(--font-futuristic); color: var(--accent-gold); margin: 0;">
                    ⏰ 近期截止日期
                </h2>
                <button onclick="closeModal(this)" style="background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer;">×</button>
            </div>

            <div style="margin-bottom: 2rem;">
                ${deadlinesList}
            </div>

            <div style="text-align: center;">
                <button class="quantum-btn" onclick="closeModal(this)">
                    了解完毕
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

function exportProgress() {
    showQuantumNotification('📊 正在生成进度报告...');

    setTimeout(() => {
        const report = generateProgressReport();
        downloadReport(report);
        showQuantumNotification('📥 报告导出完成！');
    }, 2000);
}

function generateProgressReport() {
    const universities = Object.entries(applicationData.universities);
    const totalProgress = calculateOverallProgress();
    const completedTasks = getTotalCompletedTasks();
    const totalTasks = Object.values(applicationData.universities).reduce((sum, uni) => sum + uni.tasks.length, 0);

    let report = `StudyVoyage 留学申请进度报告
==========================================

📊 总体统计
- 申请院校总数: ${universities.length}
- 整体进度: ${totalProgress}%
- 已完成任务: ${completedTasks}/${totalTasks}
- 近期截止日期: ${getPendingDeadlines()}个

🏫 院校申请详情
==========================================

`;

    universities.forEach(([id, uni]) => {
        const daysToDeadline = Math.ceil((new Date(uni.deadline) - new Date()) / (1000 * 60 * 60 * 24));
        report += `${uni.name} - ${uni.program}
状态: ${getStatusText(uni.status)}
进度: ${uni.progress}%
截止日期: ${uni.deadline} (剩余${daysToDeadline}天)
任务完成情况:
`;

        uni.tasks.forEach(task => {
            report += `  ${task.completed ? '✓' : '○'} ${task.name}\n`;
        });

        report += '\n';
    });

    report += `📅 重要里程碑
==========================================

`;

    applicationData.milestones.forEach(milestone => {
        report += `${milestone.title}
状态: ${getStatusText(milestone.status)}
进度: ${milestone.progress}%
任务列表:
`;

        milestone.tasks.forEach(task => {
            report += `  ${task.completed ? '✓' : '○'} ${task.name}\n`;
        });

        report += '\n';
    });

    report += `\n生成时间: ${new Date().toLocaleString('zh-CN')}
报告生成工具: StudyVoyage 留学文书助手`;

    return report;
}

function getStatusText(status) {
    const statusMap = {
        'completed': '已完成',
        'in-progress': '进行中',
        'pending': '待开始',
        'submitted': '已提交',
        'review': '审核中',
        'draft': '草稿中'
    };
    return statusMap[status] || status;
}

function downloadReport(content) {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `StudyVoyage-Progress-Report-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// 浮动菜单
function showAddMenu() {
    const menu = document.createElement('div');
    menu.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        background: linear-gradient(135deg, rgba(30, 58, 138, 0.9), rgba(10, 22, 40, 0.95));
        border: 1px solid var(--accent-cyan);
        border-radius: 15px;
        padding: 1rem;
        backdrop-filter: blur(15px);
        z-index: 1001;
        animation: slideInFromBottom 0.3s ease;
        box-shadow: 0 10px 30px rgba(0, 212, 255, 0.2);
    `;

    menu.innerHTML = `
        <div style="margin-bottom: 0.5rem;">
            <button class="quantum-btn w-full" style="margin-bottom: 0.5rem; font-size: 12px; padding: 8px 16px;" onclick="addNewUniversity()">
                🏫 添加院校
            </button>
            <button class="quantum-btn w-full" style="margin-bottom: 0.5rem; font-size: 12px; padding: 8px 16px;" onclick="addNewTask()">
                📝 添加任务
            </button>
            <button class="quantum-btn w-full" style="margin-bottom: 0.5rem; font-size: 12px; padding: 8px 16px;" onclick="addDeadlineReminder()">
                ⏰ 设置提醒
            </button>
            <button class="quantum-btn w-full" style="font-size: 12px; padding: 8px 16px;" onclick="closeAddMenu(this)">
                ❌ 关闭
            </button>
        </div>
    `;

    document.body.appendChild(menu);

    // 点击其他地方关闭菜单
    setTimeout(() => {
        document.addEventListener('click', function closeMenuOnClick(e) {
            if (!menu.contains(e.target) && !e.target.classList.contains('floating-add-btn')) {
                closeAddMenu(menu.querySelector('button:last-child'));
                document.removeEventListener('click', closeMenuOnClick);
            }
        });
    }, 100);
}

function closeAddMenu(button) {
    const menu = button.closest('div[style*="position: fixed"]');
    menu.style.animation = 'slideOutToBottom 0.3s ease';
    setTimeout(() => {
        if (document.body.contains(menu)) {
            document.body.removeChild(menu);
        }
    }, 300);
}

function addNewUniversity() {
    showQuantumNotification('🏫 正在打开院校添加向导...');
    // 这里可以实现添加院校的功能
    closeAddMenu(event.target);
}

function addNewTask() {
    showQuantumNotification('📝 正在打开任务添加界面...');
    // 这里可以实现添加任务的功能
    closeAddMenu(event.target);
}

function addDeadlineReminder() {
    showQuantumNotification('⏰ 正在设置截止日期提醒...');
    // 这里可以实现截止日期提醒功能
    closeAddMenu(event.target);
}

// 工具函数
function closeModal(button) {
    const modal = button.closest('div[style*="position: fixed"]');
    modal.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => {
        if (document.body.contains(modal)) {
            document.body.removeChild(modal);
        }
    }, 300);
}

function showQuantumNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(45deg, var(--secondary-blue), var(--dark-blue));
        border: 1px solid var(--accent-cyan);
        border-radius: 10px;
        padding: 1rem 1.5rem;
        color: white;
        font-size: 14px;
        box-shadow: 0 5px 15px rgba(0, 212, 255, 0.3);
        z-index: 10000;
        animation: slideInFromRight 0.3s ease;
    `;

    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutToRight 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 添加必要的CSS动画
const dashboardStyles = document.createElement('style');
dashboardStyles.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
    }

    @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.9); }
    }

    @keyframes slideInFromRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideOutToRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }

    @keyframes slideInFromBottom {
        from { transform: translateY(100%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }

    @keyframes slideOutToBottom {
        from { transform: translateY(0); opacity: 1; }
        to { transform: translateY(100%); opacity: 0; }
    }
`;
document.head.appendChild(dashboardStyles);

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();

    // 定期更新统计数据
    setInterval(updateStatistics, 30000); // 每30秒更新一次
});