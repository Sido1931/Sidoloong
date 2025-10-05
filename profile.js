// 留学文书助手 - 用户档案设置脚本

let userSettings = {
    general: {
        targetCountry: 'usa',
        language: 'zh',
        timezone: 'Asia/Shanghai',
        theme: 'deep-space',
        animations: true,
        starDensity: 60
    },
    notifications: {
        deadlines: true,
        aiSuggestions: true,
        progressUpdates: false
    },
    ai: {
        writingStyle: 'academic',
        proactivity: 70,
        grammarCheck: true,
        templateRecommendation: true,
        personalizedLearning: true,
        dataAnalysis: false
    },
    security: {
        twoFA: false,
        loginNotifications: true,
        sessionTimeout: 60,
        dataMinimization: true,
        contentEncryption: true,
        anonymousStats: false,
        dataRetention: 30
    },
    profile: {
        username: '太空探索者',
        joinDate: '2024-06',
        level: 5,
        applications: 8,
        completedEssays: 23,
        overallProgress: 95,
        qualityScore: 4.8
    }
};

// 初始化设置页面
function initializeProfile() {
    loadSettings();
    updateProfileStats();
    startAutoSave();
}

// 加载设置
function loadSettings() {
    const saved = localStorage.getItem('studyvoyage_settings');
    if (saved) {
        userSettings = { ...userSettings, ...JSON.parse(saved) };
    }
    applySettings();
}

function applySettings() {
    // 应用主题
    document.body.setAttribute('data-theme', userSettings.general.theme);

    // 应用星空密度
    updateStarDensity(userSettings.general.starDensity);

    // 更新所有开关状态
    updateAllSwitches();

    // 更新下拉框选择
    updateAllSelects();
}

// 标签页切换
function switchTab(tabName, button) {
    // 隐藏所有标签页内容
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.style.display = 'none';
    });

    // 显示目标标签页
    document.getElementById(tabName + '-tab').style.display = 'block';

    // 更新按钮状态
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    button.classList.add('active');

    // 记录当前标签页
    localStorage.setItem('studyvoyage_current_tab', tabName);
}

// 开关控制
function toggleSwitch(switchElement) {
    const isActive = switchElement.classList.contains('active');

    if (isActive) {
        switchElement.classList.remove('active');
    } else {
        switchElement.classList.add('active');
    }

    // 触发保存
    saveSettings();

    // 显示保存指示器
    showSaveIndicator();

    // 获取设置路径并更新数据
    updateSettingFromSwitch(switchElement, !isActive);
}

function updateSettingFromSwitch(switchElement, value) {
    // 这里需要根据开关元素确定对应的设置项
    // 简化实现，实际项目中需要更精确的映射
    const settingItem = switchElement.closest('.setting-item');
    const label = settingItem.querySelector('.setting-label').textContent;

    // 根据标签名称更新相应设置
    updateSettingByLabel(label, value);
}

function updateSettingByLabel(label, value) {
    const labelMappings = {
        '动画效果': () => userSettings.general.animations = value,
        '截止日期提醒': () => userSettings.notifications.deadlines = value,
        'AI建议通知': () => userSettings.notifications.aiSuggestions = value,
        '进度更新通知': () => userSettings.notifications.progressUpdates = value,
        '实时语法检查': () => userSettings.ai.grammarCheck = value,
        '智能模板推荐': () => userSettings.ai.templateRecommendation = value,
        '个性化学习': () => userSettings.ai.personalizedLearning = value,
        '使用数据分析': () => userSettings.ai.dataAnalysis = value,
        '登录通知': () => userSettings.security.loginNotifications = value,
        '数据收集最小化': () => userSettings.security.dataMinimization = value,
        '文书内容加密': () => userSettings.security.contentEncryption = value,
        '匿名使用统计': () => userSettings.security.anonymousStats = value
    };

    const updateFunction = labelMappings[label];
    if (updateFunction) {
        updateFunction();
    }
}

// 更新所有开关状态
function updateAllSwitches() {
    const switches = document.querySelectorAll('.quantum-switch');
    switches.forEach(switchEl => {
        const settingItem = switchEl.closest('.setting-item');
        if (settingItem) {
            const label = settingItem.querySelector('.setting-label').textContent;
            const shouldBeActive = getSwitchStateByLabel(label);

            if (shouldBeActive) {
                switchEl.classList.add('active');
            } else {
                switchEl.classList.remove('active');
            }
        }
    });
}

function getSwitchStateByLabel(label) {
    const stateMappings = {
        '动画效果': userSettings.general.animations,
        '截止日期提醒': userSettings.notifications.deadlines,
        'AI建议通知': userSettings.notifications.aiSuggestions,
        '进度更新通知': userSettings.notifications.progressUpdates,
        '实时语法检查': userSettings.ai.grammarCheck,
        '智能模板推荐': userSettings.ai.templateRecommendation,
        '个性化学习': userSettings.ai.personalizedLearning,
        '使用数据分析': userSettings.ai.dataAnalysis,
        '登录通知': userSettings.security.loginNotifications,
        '数据收集最小化': userSettings.security.dataMinimization,
        '文书内容加密': userSettings.security.contentEncryption,
        '匿名使用统计': userSettings.security.anonymousStats
    };

    return stateMappings[label] || false;
}

// 更新所有下拉框
function updateAllSelects() {
    // 更新目标国家
    const countrySelect = document.querySelector('select[onchange*="updateCountry"]');
    if (countrySelect) {
        countrySelect.value = userSettings.general.targetCountry;
    }

    // 更新其他下拉框...
}

// 设置更新函数
function updateCountry(value) {
    userSettings.general.targetCountry = value;
    saveSettings();
    showSaveIndicator();

    // 根据国家更新相关设置
    showQuantumNotification(`🌍 目标国家已更新为: ${getCountryName(value)}`);
}

function getCountryName(code) {
    const countries = {
        'usa': '美国',
        'uk': '英国',
        'canada': '加拿大',
        'australia': '澳大利亚',
        'multiple': '多个国家'
    };
    return countries[code] || code;
}

function updateStarDensity(value) {
    userSettings.general.starDensity = parseInt(value);

    // 动态调整星星数量
    const starsContainer = document.getElementById('stars');
    const currentStars = starsContainer.children.length;
    const targetStars = Math.floor(value * 1.5); // 最多150颗星星

    if (targetStars > currentStars) {
        // 添加星星
        for (let i = currentStars; i < targetStars; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 4 + 's';
            starsContainer.appendChild(star);
        }
    } else if (targetStars < currentStars) {
        // 移除星星
        for (let i = currentStars - 1; i >= targetStars; i--) {
            starsContainer.removeChild(starsContainer.children[i]);
        }
    }

    saveSettings();
}

function updateAIProactivity(value) {
    userSettings.ai.proactivity = parseInt(value);
    saveSettings();
    showSaveIndicator();
}

// 头像更换
function changeAvatar() {
    const avatars = ['🚀', '🛸', '🌟', '⭐', '🌙', '🪐', '☄️', '🌌'];
    const currentAvatar = document.querySelector('.holographic-avatar').textContent.trim();
    const currentIndex = avatars.indexOf(currentAvatar);
    const nextIndex = (currentIndex + 1) % avatars.length;

    document.querySelector('.holographic-avatar').textContent = avatars[nextIndex];
    showQuantumNotification(`✨ 头像已更换为: ${avatars[nextIndex]}`);

    saveSettings();
}

// 成就徽章详情
function showBadgeDetail(badgeId) {
    const badges = {
        'first-essay': {
            title: '📝 文书新手',
            description: '完成你的第一篇留学文书',
            earned: '2024年6月15日',
            rarity: 'common'
        },
        'five-schools': {
            title: '🎓 申请达人',
            description: '同时申请5所以上院校',
            earned: '2024年10月20日',
            rarity: 'rare'
        },
        'quality': {
            title: '⭐ 质量专家',
            description: '文书质量评分达到4.5分以上',
            earned: '2024年11月1日',
            rarity: 'uncommon'
        },
        'persistent': {
            title: '📅 坚持不懈',
            description: '连续使用30天',
            earned: '2024年11月15日',
            rarity: 'uncommon'
        },
        'ai-expert': {
            title: '🤖 AI协作专家',
            description: '采纳AI建议超过1000次',
            earned: '2024年12月1日',
            rarity: 'rare'
        },
        'time-master': {
            title: '⏰ 时间管理大师',
            description: '所有申请都在截止日期前完成',
            earned: '2024年12月5日',
            rarity: 'legendary'
        }
    };

    const badge = badges[badgeId];
    if (!badge) return;

    const rarityColors = {
        'common': '#9ca3af',
        'uncommon': '#10b981',
        'rare': '#3b82f6',
        'epic': '#8b5cf6',
        'legendary': '#f59e0b'
    };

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

    modal.innerHTML = `
        <div class="hologram-container" style="max-width: 400px; text-align: center;">
            <div style="font-size: 4rem; margin-bottom: 1rem; animation: badge-glow 2s ease-in-out infinite alternate;">${badge.title.split(' ')[0]}</div>

            <h2 style="font-family: var(--font-futuristic); color: ${rarityColors[badge.rarity]}; margin-bottom: 0.5rem;">
                ${badge.title}
            </h2>

            <div style="padding: 4px 12px; background: ${rarityColors[badge.rarity]}33; color: ${rarityColors[badge.rarity]}; border: 1px solid ${rarityColors[badge.rarity]}; border-radius: 12px; font-size: 12px; margin-bottom: 1.5rem; display: inline-block;">
                ${badge.rarity.toUpperCase()}
            </div>

            <p style="margin-bottom: 1.5rem; line-height: 1.6; opacity: 0.9;">
                ${badge.description}
            </p>

            <div style="margin-bottom: 2rem; padding: 1rem; background: rgba(30, 58, 138, 0.1); border-radius: 8px;">
                <div style="font-size: 12px; opacity: 0.7; margin-bottom: 0.3rem;">获得时间</div>
                <div style="color: var(--accent-cyan);">${badge.earned}</div>
            </div>

            <button class="quantum-btn" onclick="closeModal(this)">
                关闭
            </button>
        </div>
    `;

    document.body.appendChild(modal);
}

// 数据导出功能
function exportProfile() {
    showQuantumNotification('📊 正在生成档案报告...');

    setTimeout(() => {
        const profileData = generateProfileReport();
        downloadProfileData(profileData);
        showQuantumNotification('📥 档案导出完成！');
    }, 2000);
}

function generateProfileReport() {
    const report = {
        基本信息: {
            用户名: userSettings.profile.username,
            等级: `Level ${userSettings.profile.level}`,
            加入时间: userSettings.profile.joinDate,
            总申请数: userSettings.profile.applications,
            完成文书: userSettings.profile.completedEssays,
            整体进度: `${userSettings.profile.overallProgress}%`,
            质量评分: userSettings.profile.qualityScore
        },
        使用统计: {
            总使用时长: '127小时',
            AI建议采纳: '1,234次',
            文书完成率: '89%',
            平均修改轮数: '4.2轮'
        },
        设置配置: {
            目标国家: getCountryName(userSettings.general.targetCountry),
            界面语言: userSettings.general.language === 'zh' ? '中文' : 'English',
            主题风格: userSettings.general.theme,
            AI写作风格: userSettings.ai.writingStyle,
            AI主动性: `${userSettings.ai.proactivity}%`
        },
        成就徽章: [
            '📝 文书新手',
            '🎓 申请达人',
            '⭐ 质量专家',
            '📅 坚持不懈',
            '🤖 AI协作专家',
            '⏰ 时间管理大师'
        ]
    };

    return JSON.stringify(report, null, 2);
}

function downloadProfileData(data) {
    const blob = new Blob([data], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `StudyVoyage-Profile-${userSettings.profile.username}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// 分享成就
function shareProfile() {
    const shareText = `我在 StudyVoyage 已经完成了 ${userSettings.profile.completedEssays} 篇文书，申请了 ${userSettings.profile.applications} 所院校，整体进度 ${userSettings.profile.overallProgress}%！🚀`;

    if (navigator.share) {
        navigator.share({
            title: 'StudyVoyage 成就分享',
            text: shareText,
            url: window.location.origin
        });
    } else {
        navigator.clipboard.writeText(shareText);
        showQuantumNotification('📤 成就内容已复制到剪贴板！');
    }
}

// AI对话
function chatWithAI() {
    showQuantumNotification('🤖 正在唤醒AI助手ARIA...');

    setTimeout(() => {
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

        modal.innerHTML = `
            <div class="hologram-container" style="max-width: 500px; height: 600px; display: flex; flex-direction: column;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid rgba(255,255,255,0.1);">
                    <h2 style="font-family: var(--font-futuristic); color: var(--accent-purple); margin: 0;">🤖 AI助手 ARIA</h2>
                    <button onclick="closeModal(this)" style="background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer;">×</button>
                </div>

                <div style="flex: 1; overflow-y: auto; padding: 1rem; background: rgba(30, 58, 138, 0.1); border-radius: 10px; margin-bottom: 1rem;" id="aiChatArea">
                    <div style="background: rgba(139, 92, 246, 0.1); padding: 0.8rem; border-radius: 8px; margin-bottom: 0.5rem;">
                        <strong style="color: var(--accent-purple);">ARIA:</strong> 你好！我是你的专属AI助手。有什么关于留学申请的问题需要帮助吗？
                    </div>
                </div>

                <div style="display: flex; gap: 0.5rem;">
                    <input type="text" placeholder="输入你的问题..." style="flex: 1; padding: 0.8rem; background: rgba(30, 58, 138, 0.2); border: 1px solid var(--accent-cyan); border-radius: 8px; color: white;" id="aiChatInput" onkeypress="handleAIChatInput(event)">
                    <button class="quantum-btn" onclick="sendAIMessage()" style="padding: 0.8rem 1.2rem;">发送</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        document.getElementById('aiChatInput').focus();
    }, 1500);
}

function handleAIChatInput(event) {
    if (event.key === 'Enter') {
        sendAIMessage();
    }
}

function sendAIMessage() {
    const input = document.getElementById('aiChatInput');
    const message = input.value.trim();

    if (!message) return;

    // 添加用户消息
    addAIChatMessage('user', message);
    input.value = '';

    // 模拟AI回复
    setTimeout(() => {
        const aiResponse = generateAIResponse(message);
        addAIChatMessage('ai', aiResponse);
    }, 1000);
}

function addAIChatMessage(sender, message) {
    const chatArea = document.getElementById('aiChatArea');
    const messageDiv = document.createElement('div');
    messageDiv.style.cssText = `
        background: ${sender === 'ai' ? 'rgba(139, 92, 246, 0.1)' : 'rgba(0, 212, 255, 0.1)'};
        padding: 0.8rem;
        border-radius: 8px;
        margin-bottom: 0.5rem;
        font-size: 14px;
        line-height: 1.4;
    `;

    const senderName = sender === 'ai' ? 'ARIA' : '你';
    const senderColor = sender === 'ai' ? 'var(--accent-purple)' : 'var(--accent-cyan)';

    messageDiv.innerHTML = `
        <strong style="color: ${senderColor};">${senderName}:</strong> ${message}
    `;

    chatArea.appendChild(messageDiv);
    chatArea.scrollTop = chatArea.scrollHeight;
}

function generateAIResponse(userMessage) {
    const responses = {
        '设置': '你可以在这个页面调整各种设置。有什么具体想要修改的设置吗？',
        '文书': '关于文书写作，我建议你可以从个人陈述开始。需要我为你推荐合适的模板吗？',
        '申请': '申请流程比较复杂，我可以帮你制定一个详细的时间规划。你想申请哪个国家呢？',
        '模板': '我们有丰富的模板库，涵盖美英加澳四国。你可以到模板页面查看详细信息。',
        '帮助': '我是你的专属留学助手，可以帮你解答关于文书写作、申请流程、院校选择等问题。',
        '谢谢': '不客气！随时为你服务。还有其他需要帮助的吗？'
    };

    // 简单的关键词匹配
    for (let key in responses) {
        if (userMessage.includes(key)) {
            return responses[key];
        }
    }

    return '这是一个很好的问题！基于你的情况，我建议你可以先完善个人档案信息，然后选择合适的文书模板开始创作。需要我为你详细介绍吗？';
}

// 安全设置功能
function setup2FA() {
    showQuantumNotification('🔐 正在设置双重身份验证...');

    setTimeout(() => {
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

        modal.innerHTML = `
            <div class="hologram-container" style="max-width: 450px; text-align: center;">
                <h2 style="font-family: var(--font-futuristic); color: var(--accent-gold); margin-bottom: 1.5rem;">
                    🔐 双重身份验证设置
                </h2>

                <div style="background: rgba(30, 58, 138, 0.1); padding: 1.5rem; border-radius: 12px; margin-bottom: 1.5rem; text-align: left;">
                    <h4 style="color: var(--accent-cyan); margin-bottom: 1rem;">选择验证方式:</h4>

                    <div style="margin-bottom: 1rem;">
                        <label style="display: flex; align-items: center; gap: 0.8rem; cursor: pointer; padding: 0.8rem; border-radius: 8px; background: rgba(139, 92, 246, 0.1);">
                            <input type="radio" name="2fa-method" value="sms" style="accent-color: var(--accent-cyan);">
                            <div>
                                <div style="font-weight: 600;">📱 短信验证</div>
                                <div style="font-size: 12px; opacity: 0.8;">通过手机短信接收验证码</div>
                            </div>
                        </label>
                    </div>

                    <div style="margin-bottom: 1rem;">
                        <label style="display: flex; align-items: center; gap: 0.8rem; cursor: pointer; padding: 0.8rem; border-radius: 8px; background: rgba(0, 212, 255, 0.1);">
                            <input type="radio" name="2fa-method" value="app" checked style="accent-color: var(--accent-cyan);">
                            <div>
                                <div style="font-weight: 600;">📲 认证应用</div>
                                <div style="font-size: 12px; opacity: 0.8;">推荐使用Google Authenticator</div>
                            </div>
                        </label>
                    </div>
                </div>

                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <button class="quantum-btn" onclick="enable2FA()">
                        ✅ 启用验证
                    </button>
                    <button class="quantum-btn" onclick="closeModal(this)">
                        取消
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
    }, 1000);
}

function enable2FA() {
    userSettings.security.twoFA = true;
    saveSettings();
    showQuantumNotification('🔐 双重身份验证已启用！');
    closeModal(event.target);
}

function downloadData() {
    showQuantumNotification('📥 正在准备数据下载...');

    setTimeout(() => {
        const userData = {
            profile: userSettings.profile,
            settings: userSettings,
            exportDate: new Date().toISOString(),
            dataVersion: '1.0'
        };

        const blob = new Blob([JSON.stringify(userData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `StudyVoyage-UserData-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showQuantumNotification('📥 用户数据下载完成！');
    }, 2000);
}

function deleteAccount() {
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

    modal.innerHTML = `
        <div class="hologram-container" style="max-width: 450px; text-align: center;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">⚠️</div>
            <h2 style="font-family: var(--font-futuristic); color: #f43f5e; margin-bottom: 1.5rem;">
                危险操作确认
            </h2>

            <p style="margin-bottom: 1.5rem; line-height: 1.6;">
                删除账户将永久移除所有数据，包括：<br>
                • 所有文书和草稿<br>
                • 申请进度记录<br>
                • 个人设置和偏好<br>
                • 成就和统计数据
            </p>

            <div style="background: rgba(244, 63, 94, 0.1); border: 1px solid #f43f5e; border-radius: 8px; padding: 1rem; margin-bottom: 1.5rem;">
                <strong style="color: #f43f5e;">此操作不可撤销！</strong>
            </div>

            <div style="display: flex; gap: 1rem; justify-content: center;">
                <button class="quantum-btn" onclick="closeModal(this)" style="background: linear-gradient(45deg, var(--accent-cyan), var(--light-blue));">
                    取消
                </button>
                <button class="quantum-btn" onclick="confirmDeleteAccount()" style="background: linear-gradient(45deg, #f43f5e, #dc2626);">
                    确认删除
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

function confirmDeleteAccount() {
    showQuantumNotification('🗑️ 正在删除账户数据...');

    setTimeout(() => {
        // 清除本地存储
        localStorage.removeItem('studyvoyage_settings');
        localStorage.removeItem('studyvoyage_draft');
        localStorage.removeItem('studyvoyage_username');

        showQuantumNotification('✅ 账户已成功删除');

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }, 3000);
}

// 保存设置
function saveSettings() {
    localStorage.setItem('studyvoyage_settings', JSON.stringify(userSettings));
}

function showSaveIndicator() {
    // 移除已存在的指示器
    const existing = document.querySelector('.floating-save-indicator');
    if (existing) {
        existing.remove();
    }

    const indicator = document.createElement('div');
    indicator.className = 'floating-save-indicator';
    indicator.textContent = '💾 设置已保存';
    document.body.appendChild(indicator);

    setTimeout(() => {
        if (document.body.contains(indicator)) {
            document.body.removeChild(indicator);
        }
    }, 3000);
}

// 自动保存
function startAutoSave() {
    setInterval(() => {
        saveSettings();
    }, 30000); // 每30秒自动保存
}

// 更新档案统计
function updateProfileStats() {
    // 这里可以从API或其他数据源更新统计数据
    // 暂时使用模拟数据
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
const profileStyles = document.createElement('style');
profileStyles.textContent = `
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

    @keyframes badge-glow {
        0% { filter: drop-shadow(0 0 10px currentColor); }
        100% { filter: drop-shadow(0 0 20px currentColor); }
    }
`;
document.head.appendChild(profileStyles);

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeProfile();

    // 恢复上次访问的标签页
    const lastTab = localStorage.getItem('studyvoyage_current_tab') || 'general';
    const tabButton = document.querySelector(`[onclick*="${lastTab}"]`);
    if (tabButton) {
        switchTab(lastTab, tabButton);
    }
});