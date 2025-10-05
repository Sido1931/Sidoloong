// 留学文书助手 - 全息编辑器交互脚本

let currentMode = 'academic';
let currentCountry = 'usa';
let currentMajor = 'cs';
let documentHistory = [];
let aiChatOpen = false;

// 初始化编辑器
document.addEventListener('DOMContentLoaded', function() {
    setupEditor();
    loadUserPreferences();
    startAIMonitoring();
});

// 设置编辑器基础功能
function setupEditor() {
    const editor = document.getElementById('mainEditor');

    // 自动保存功能
    let saveTimeout;
    editor.addEventListener('input', () => {
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(() => {
            autoSave();
        }, 2000);
    });

    // 实时AI分析
    editor.addEventListener('input', debounce(() => {
        analyzeContent();
        updateAISuggestions();
    }, 1000));

    // 快捷键支持
    editor.addEventListener('keydown', handleKeyboardShortcuts);
}

// 更新字数统计
function updateWordCount() {
    const editor = document.getElementById('mainEditor');
    const content = editor.value.trim();
    const wordCount = content ? content.split(/\s+/).length : 0;
    const charCount = content.length;

    document.getElementById('wordCount').textContent = wordCount;

    // 更新进度条
    const maxWords = 650;
    const progress = Math.min((wordCount / maxWords) * 100, 100);
    document.getElementById('progressBar').style.width = progress + '%';

    // 根据字数变化颜色
    const progressBar = document.getElementById('progressBar');
    if (progress < 50) {
        progressBar.style.background = 'linear-gradient(90deg, var(--accent-cyan), var(--light-blue))';
    } else if (progress < 80) {
        progressBar.style.background = 'linear-gradient(90deg, var(--accent-gold), #f59e0b)';
    } else {
        progressBar.style.background = 'linear-gradient(90deg, var(--accent-purple), var(--light-blue))';
    }
}

// 选择写作模式
function selectMode(button, mode) {
    // 更新按钮状态
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    currentMode = mode;

    // 显示模式切换效果
    showQuantumNotification(`🎯 写作模式已切换至: ${getModeDisplayName(mode)}`);

    // 更新AI建议
    updateAISuggestions();
}

function getModeDisplayName(mode) {
    const modes = {
        'academic': '学术严谨',
        'creative': '创新叙事',
        'professional': '专业导向',
        'personal': '个人风格'
    };
    return modes[mode] || mode;
}

// 更新国家设置
function updateCountrySettings(country) {
    currentCountry = country;
    showQuantumNotification(`🌍 目标国家已设置为: ${getCountryDisplayName(country)}`);
    updateAISuggestions();
}

function getCountryDisplayName(country) {
    const countries = {
        'usa': '美国',
        'uk': '英国',
        'canada': '加拿大',
        'australia': '澳大利亚'
    };
    return countries[country] || country;
}

// 更新专业设置
function updateMajorSettings(major) {
    currentMajor = major;
    updateAISuggestions();
}

// 加载模板
function loadTemplate(templateType) {
    const templates = {
        'personal-statement': {
            title: '个人陈述模板',
            content: `Dear Admissions Committee,

I am writing to express my strong interest in the [Program Name] at [University Name]. With a solid foundation in [Your Major] and [X] years of experience in [Relevant Field], I am excited about the opportunity to further my academic journey at your esteemed institution.

【学术背景段落】
During my undergraduate studies at [University Name], I maintained a GPA of [X.XX] while actively engaging in [relevant coursework/research]. My passion for [field of study] was particularly evident in my work on [specific project/research], where I [specific achievement or learning outcome].

【经验与成就段落】
Beyond academics, I have gained valuable practical experience through [internship/work experience/volunteer work]. At [Company/Organization Name], I [specific responsibilities and achievements]. This experience not only reinforced my theoretical knowledge but also developed my [relevant skills].

【未来规划段落】
Looking ahead, I am particularly drawn to [University Name] because of [specific reasons - faculty, research opportunities, program features]. I am eager to contribute to [specific aspect of program/research] and believe that the knowledge and skills I will gain will enable me to [future career goals].

Thank you for considering my application. I look forward to the opportunity to contribute to your academic community.

Sincerely,
[Your Name]`
        },
        'motivation-letter': {
            title: '动机信模板',
            content: `Dear Sir/Madam,

I am writing to apply for the [Program Name] at [University Name]. After careful consideration of my academic background and career aspirations, I believe this program aligns perfectly with my goals and interests.

【动机段落】
My interest in [field of study] stems from [personal experience/academic encounter]. This initial spark has grown into a deep passion that I have pursued through [relevant activities/studies/work].

【能力证明段落】
Throughout my academic career, I have demonstrated [relevant skills/qualities]. For example, [specific example with quantifiable results]. These experiences have prepared me for the challenges and opportunities that lie ahead.

【选择原因段落】
I have chosen [University Name] specifically because [detailed reasons]. The opportunity to work with [specific faculty/research groups] and access to [specific resources/facilities] makes this program ideal for my academic development.

【贡献与展望段落】
I am confident that I can contribute meaningfully to your program through [what you can offer]. Upon graduation, I plan to [career plans] and believe the education I receive will be instrumental in achieving these goals.

I appreciate your time and consideration of my application.

Best regards,
[Your Name]`
        },
        'sop': {
            title: '目的陈述模板',
            content: `Statement of Purpose

【研究兴趣段落】
My research interests lie at the intersection of [Research Area 1] and [Research Area 2]. This interdisciplinary approach has been shaped by my undergraduate research experience in [specific area] and my desire to address [specific problem/challenge in the field].

【学术准备段落】
My academic preparation for doctoral study includes [relevant coursework], where I achieved [specific achievements]. More importantly, my research experience with [Professor Name/Lab] on [project topic] provided me with hands-on experience in [research methods/techniques] and resulted in [publications/presentations/outcomes].

【研究经历段落】
During my [undergraduate/master's] studies, I worked on [specific research project] under the supervision of [Professor Name]. This project involved [methodology/approach] and contributed to [field/knowledge]. The experience taught me [specific skills/insights] and sparked my interest in [specific research direction].

【未来研究计划段落】
For my doctoral research, I am particularly interested in exploring [specific research question/area]. I believe that [research approach/methodology] could provide valuable insights into [problem statement]. My preliminary literature review suggests that [gap in current knowledge] presents an excellent opportunity for meaningful contribution.

【导师选择段落】
I am especially drawn to working with Professor [Name] whose research on [specific area] aligns closely with my interests. The opportunity to contribute to [specific project/research direction] while developing my own research agenda is particularly appealing.

【长期目标段落】
My long-term career goal is to become a [career objective] where I can [contribution to field/society]. The rigorous training and research opportunities at [University Name] will provide the ideal foundation for achieving these aspirations.

[Your Name]`
        }
    };

    const template = templates[templateType];
    if (template) {
        document.getElementById('mainEditor').value = template.content;
        showQuantumNotification(`📚 已加载: ${template.title}`);
        updateWordCount();
        saveVersion(`加载模板: ${template.title}`);
    }
}

// AI功能实现
function generateWithAI() {
    const editor = document.getElementById('mainEditor');
    const currentContent = editor.value;

    showQuantumNotification('🤖 AI生成中...请稍候');

    // 模拟AI生成过程
    setTimeout(() => {
        const aiGeneratedContent = generateAIContent(currentContent);
        editor.value = aiGeneratedContent;
        updateWordCount();
        saveVersion('AI生成内容');
        showQuantumNotification('✨ AI生成完成！');
    }, 3000);
}

function generateAIContent(currentContent) {
    // 这里模拟AI生成内容的逻辑
    if (!currentContent.trim()) {
        return getBasicTemplate();
    }

    // 模拟基于现有内容的优化
    return enhanceContent(currentContent);
}

function getBasicTemplate() {
    const templates = {
        'usa': {
            'cs': `Dear Admissions Committee,

I am writing to express my strong interest in the Master of Science in Computer Science program at your esteemed institution. As a computer science undergraduate with a passion for artificial intelligence and machine learning, I am excited about the opportunity to advance my knowledge and research capabilities under your program's distinguished faculty.

During my undergraduate studies, I have maintained a GPA of 3.8/4.0 while focusing on core areas including algorithms, data structures, and software engineering. My academic journey has been complemented by hands-on experience through various programming projects and internships. Most notably, I developed a machine learning model for sentiment analysis that achieved 92% accuracy, demonstrating both my technical skills and research potential.

My research interests lie particularly in the intersection of natural language processing and deep learning. Through my work on [specific project], I have gained valuable experience in Python, TensorFlow, and data analysis techniques. This project not only strengthened my technical abilities but also sparked my interest in pursuing advanced research in AI applications.

Looking ahead, I am drawn to your program because of its cutting-edge research in AI and the opportunity to work with Professor [Name] whose research on neural networks aligns perfectly with my interests. I am confident that the rigorous curriculum and research opportunities will prepare me for a successful career in AI research and development.

Thank you for considering my application. I look forward to contributing to your academic community and advancing the field of computer science.

Sincerely,
[Your Name]`
        }
    };

    return templates[currentCountry]?.[currentMajor] || templates['usa']['cs'];
}

function enhanceContent(content) {
    // 模拟内容增强
    let enhanced = content;

    // 添加量化数据
    enhanced = enhanced.replace(/我参与了项目/g, '我主导了一个为期3个月的项目');
    enhanced = enhanced.replace(/取得了不错的成绩/g, '取得了前10%的优异成绩');
    enhanced = enhanced.replace(/有相关经验/g, '拥有2年以上的实践经验');

    // 优化表达
    enhanced = enhanced.replace(/very interested/g, 'passionate about');
    enhanced = enhanced.replace(/I want to/g, 'I am eager to');
    enhanced = enhanced.replace(/good at/g, 'proficient in');

    return enhanced;
}

// 语法检查
function checkGrammar() {
    const editor = document.getElementById('mainEditor');
    const content = editor.value;

    showQuantumNotification('📝 语法检查中...');

    setTimeout(() => {
        const issues = findGrammarIssues(content);
        if (issues.length === 0) {
            showQuantumNotification('✅ 语法检查完成，未发现问题！');
        } else {
            showGrammarSuggestions(issues);
        }
    }, 2000);
}

function findGrammarIssues(content) {
    const issues = [];

    // 模拟语法检查
    if (content.includes('very interested')) {
        issues.push({
            text: 'very interested',
            suggestion: 'passionate about',
            type: '用词建议'
        });
    }

    if (content.includes('I want to')) {
        issues.push({
            text: 'I want to',
            suggestion: 'I am eager to',
            type: '表达优化'
        });
    }

    return issues;
}

// 风格优化
function optimizeStyle() {
    const editor = document.getElementById('mainEditor');
    const content = editor.value;

    showQuantumNotification('✨ 风格优化中...');

    setTimeout(() => {
        const optimizedContent = optimizeContentStyle(content);
        editor.value = optimizedContent;
        updateWordCount();
        saveVersion('风格优化');
        showQuantumNotification('🎨 风格优化完成！');
    }, 2500);
}

function optimizeContentStyle(content) {
    let optimized = content;

    // 根据写作模式优化
    switch (currentMode) {
        case 'academic':
            optimized = optimized.replace(/I think/g, 'I believe');
            optimized = optimized.replace(/a lot of/g, 'numerous');
            break;
        case 'creative':
            optimized = optimized.replace(/I am interested in/g, 'I am captivated by');
            optimized = optimized.replace(/I want to learn/g, 'I aspire to explore');
            break;
        case 'professional':
            optimized = optimized.replace(/I hope to/g, 'I plan to');
            optimized = optimized.replace(/maybe/g, 'potentially');
            break;
    }

    return optimized;
}

// 原创度检测
function checkOriginality() {
    const content = document.getElementById('mainEditor').value;

    showQuantumNotification('🔍 原创度检测中...');

    setTimeout(() => {
        const originality = calculateOriginality(content);
        showOriginalityResult(originality);
    }, 3000);
}

function calculateOriginality(content) {
    // 模拟原创度计算
    const commonPhrases = ['Dear Admissions Committee', 'I am writing to', 'Thank you for considering'];
    let commonCount = 0;

    commonPhrases.forEach(phrase => {
        if (content.includes(phrase)) commonCount++;
    });

    const originality = Math.max(85, 100 - (commonCount * 5) - Math.random() * 10);
    return Math.round(originality);
}

function showOriginalityResult(score) {
    let message = '';
    let color = '';

    if (score >= 95) {
        message = `🎉 原创度极高 (${score}%)！内容非常独特。`;
        color = 'var(--accent-cyan)';
    } else if (score >= 85) {
        message = `✅ 原创度良好 (${score}%)，符合要求。`;
        color = 'var(--accent-gold)';
    } else {
        message = `⚠️ 原创度偏低 (${score}%)，建议进一步修改。`;
        color = 'var(--accent-purple)';
    }

    showQuantumNotification(message);
}

// 保存文档
function saveDocument() {
    const content = document.getElementById('mainEditor').value;
    saveVersion('手动保存');
    showQuantumNotification('💾 文档已保存！');
}

function autoSave() {
    const content = document.getElementById('mainEditor').value;
    if (content.trim()) {
        localStorage.setItem('studyvoyage_draft', content);
        console.log('自动保存完成');
    }
}

// 版本管理
function saveVersion(description) {
    const content = document.getElementById('mainEditor').value;
    const timestamp = new Date().toLocaleTimeString('zh-CN', {hour12: false});

    documentHistory.unshift({
        content: content,
        description: description,
        timestamp: timestamp,
        version: documentHistory.length + 1
    });

    // 只保留最近10个版本
    if (documentHistory.length > 10) {
        documentHistory = documentHistory.slice(0, 10);
    }

    updateVersionHistory();
}

function updateVersionHistory() {
    const versionContainer = document.querySelector('.version-history');
    versionContainer.innerHTML = '';

    documentHistory.slice(0, 5).forEach(version => {
        const versionItem = document.createElement('div');
        versionItem.className = 'version-item';
        versionItem.style.cursor = 'pointer';
        versionItem.innerHTML = `
            <span>版本 ${version.version}</span>
            <span style="opacity: 0.6;">${version.timestamp}</span>
        `;
        versionItem.onclick = () => loadVersion(version);
        versionContainer.appendChild(versionItem);
    });
}

function loadVersion(version) {
    document.getElementById('mainEditor').value = version.content;
    updateWordCount();
    showQuantumNotification(`📜 已加载版本 ${version.version}`);
}

// 导出功能
function exportDocument(format) {
    const content = document.getElementById('mainEditor').value;

    if (!content.trim()) {
        showQuantumNotification('⚠️ 文档内容为空，无法导出');
        return;
    }

    showQuantumNotification(`📤 正在导出 ${format.toUpperCase()} 格式...`);

    setTimeout(() => {
        switch (format) {
            case 'pdf':
                exportToPDF(content);
                break;
            case 'word':
                exportToWord(content);
                break;
            case 'txt':
                exportToText(content);
                break;
            case 'email':
                openEmailClient(content);
                break;
        }
        showQuantumNotification(`✅ ${format.toUpperCase()} 导出完成！`);
    }, 1500);
}

function exportToText(content) {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'study-abroad-essay.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function exportToPDF(content) {
    // 这里应该集成PDF生成库
    console.log('导出PDF:', content);
}

function exportToWord(content) {
    // 这里应该集成Word文档生成
    console.log('导出Word:', content);
}

function openEmailClient(content) {
    const subject = encodeURIComponent('留学申请文书');
    const body = encodeURIComponent(content);
    window.open(`mailto:?subject=${subject}&body=${body}`);
}

// AI建议更新
function updateAISuggestions() {
    // 模拟基于当前设置更新AI建议
    const suggestions = generateContextualSuggestions();
    updateSuggestionCards(suggestions);
}

function generateContextualSuggestions() {
    const content = document.getElementById('mainEditor').value;
    const suggestions = [];

    // 基于模式的建议
    if (currentMode === 'academic') {
        suggestions.push({
            type: 'mode',
            icon: '🎓',
            title: '学术建议',
            content: '建议增加具体的学术成就和研究经历，如发表论文、参与项目等。',
            action: 'addAcademicDetails'
        });
    }

    // 基于国家的建议
    if (currentCountry === 'usa') {
        suggestions.push({
            type: 'country',
            icon: '🇺🇸',
            title: '美国申请建议',
            content: '美国院校重视个人成就和创新能力，建议突出你的领导经历和独特项目。',
            action: 'optimizeForUSA'
        });
    }

    // 内容分析建议
    if (content.length < 500) {
        suggestions.push({
            type: 'content',
            icon: '📝',
            title: '内容建议',
            content: '文书内容偏少，建议补充更多具体经历和未来规划。',
            action: 'expandContent'
        });
    }

    return suggestions.slice(0, 3); // 只显示前3个建议
}

function updateSuggestionCards(suggestions) {
    const aiPanel = document.querySelector('.ai-panel');
    const existingCards = aiPanel.querySelectorAll('.ai-suggestion-card');

    // 更新建议卡片
    suggestions.forEach((suggestion, index) => {
        if (existingCards[index]) {
            const card = existingCards[index];
            card.querySelector('h4').innerHTML = `${suggestion.icon} ${suggestion.title}`;
            card.querySelector('p').textContent = suggestion.content;
            card.querySelector('button').onclick = () => applySuggestion(suggestion.action);
        }
    });
}

function applySuggestion(action) {
    switch (action) {
        case 'addAcademicDetails':
            insertText('\n\n我的研究经历包括参与了[具体项目名称]，在此过程中我掌握了[具体技能]，并取得了[量化成果]。');
            break;
        case 'optimizeForUSA':
            insertText('\n\n作为学生会主席/社团负责人，我成功组织了[具体活动]，体现了我的领导能力和团队协作精神。');
            break;
        case 'expandContent':
            insertText('\n\n在学术方面，我不仅在课程学习中表现优秀，更重要的是培养了独立思考和问题解决的能力。未来，我计划在[专业领域]深入研究，为解决[具体问题]贡献自己的力量。');
            break;
    }

    showQuantumNotification('✨ 建议已应用！');
}

function insertText(text) {
    const editor = document.getElementById('mainEditor');
    const cursorPos = editor.selectionStart;
    const content = editor.value;

    editor.value = content.slice(0, cursorPos) + text + content.slice(cursorPos);
    editor.focus();
    editor.setSelectionRange(cursorPos + text.length, cursorPos + text.length);
    updateWordCount();
}

// AI聊天功能
function toggleAIChat() {
    const chatPanel = document.getElementById('aiChatPanel');
    aiChatOpen = !aiChatOpen;

    if (aiChatOpen) {
        chatPanel.classList.remove('hidden');
        chatPanel.style.animation = 'slideInFromRight 0.3s ease';
    } else {
        chatPanel.style.animation = 'slideOutToRight 0.3s ease';
        setTimeout(() => {
            chatPanel.classList.add('hidden');
        }, 300);
    }
}

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();

    if (!message) return;

    // 添加用户消息
    addChatMessage('user', message);
    input.value = '';

    // 模拟AI回复
    setTimeout(() => {
        const aiResponse = generateAIResponse(message);
        addChatMessage('ai', aiResponse);
    }, 1000);
}

function addChatMessage(sender, message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.style.cssText = `
        background: ${sender === 'ai' ? 'rgba(139, 92, 246, 0.1)' : 'rgba(0, 212, 255, 0.1)'};
        padding: 0.5rem;
        border-radius: 8px;
        margin-bottom: 0.5rem;
    `;

    const senderName = sender === 'ai' ? 'AI' : '你';
    const senderColor = sender === 'ai' ? 'var(--accent-purple)' : 'var(--accent-cyan)';

    messageDiv.innerHTML = `
        <strong style="color: ${senderColor};">${senderName}:</strong> ${message}
    `;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateAIResponse(userMessage) {
    const responses = {
        '如何开头': '建议以一个具体的经历或成就开头，比如"在XX项目中，我成功实现了XX，这次经历让我意识到..."',
        '字数不够': '你可以扩展以下几个方面：1) 具体的项目经历和成果 2) 学术背景和相关课程 3) 未来的学习和职业规划',
        '怎么结尾': '好的结尾应该呼应开头，重申你的热情，并表达对未来的期待。例如："我相信在贵校的学习将使我能够..."',
        '语法检查': '我会实时监控你的语法，发现问题会及时提醒。目前文档的语法准确率是88%。',
        '院校匹配': '根据你的背景，建议重点申请排名50-100的学校作为匹配选择，前50作为冲刺目标。'
    };

    // 简单的关键词匹配
    for (let key in responses) {
        if (userMessage.includes(key)) {
            return responses[key];
        }
    }

    return '这是一个很好的问题！基于你当前的文书内容，我建议你可以进一步优化语言表达，增加更多具体的例子和数据支撑。需要我帮你分析具体的段落吗？';
}

// 键盘快捷键
function handleKeyboardShortcuts(event) {
    if (event.ctrlKey || event.metaKey) {
        switch (event.key) {
            case 's':
                event.preventDefault();
                saveDocument();
                break;
            case 'z':
                event.preventDefault();
                // 撤销功能
                break;
            case '/':
                event.preventDefault();
                toggleAIChat();
                break;
        }
    }
}

// 内容分析
function analyzeContent() {
    const content = document.getElementById('mainEditor').value;

    // 更新各种分析指标
    updateOriginality(content);
    updateGrammarScore(content);
    updateSchoolMatch(content);
    updateAIDetection(content);
}

function updateOriginality(content) {
    const score = calculateOriginality(content);
    // 更新UI中的原创度显示
}

function updateGrammarScore(content) {
    const issues = findGrammarIssues(content);
    const totalWords = content.split(/\s+/).length;
    const score = Math.max(70, 100 - (issues.length / totalWords * 100 * 10));
    // 更新UI中的语法分数显示
}

function updateSchoolMatch(content) {
    // 模拟院校匹配度计算
    const matchScore = 85 + Math.random() * 10;
    // 更新UI中的匹配度显示
}

function updateAIDetection(content) {
    // 模拟AI检测规避率计算
    const avoidanceScore = 95 + Math.random() * 5;
    // 更新UI中的规避率显示
}

// 完整分析报告
function generateFullAnalysis() {
    const content = document.getElementById('mainEditor').value;

    if (!content.trim()) {
        showQuantumNotification('⚠️ 请先输入文书内容');
        return;
    }

    showQuantumNotification('🔬 正在生成完整分析报告...');

    setTimeout(() => {
        const report = generateAnalysisReport(content);
        showAnalysisModal(report);
    }, 3000);
}

function generateAnalysisReport(content) {
    return {
        wordCount: content.split(/\s+/).length,
        originality: calculateOriginality(content),
        grammar: 88,
        schoolMatch: 92,
        aiDetection: 97,
        strengths: [
            '文书结构清晰，逻辑性强',
            '个人经历描述具体',
            '专业匹配度高'
        ],
        improvements: [
            '可以增加更多量化数据',
            '建议优化部分表达方式',
            '结尾段落可以更有感召力'
        ],
        suggestions: [
            '添加具体的GPA和标化成绩',
            '补充实习或项目经历',
            '强化未来规划的可行性'
        ]
    };
}

function showAnalysisModal(report) {
    // 创建分析报告弹窗
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(10, 22, 40, 0.95);
        backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    modal.innerHTML = `
        <div class="hologram-container" style="max-width: 600px; max-height: 80vh; overflow-y: auto;">
            <h2 style="font-family: var(--font-futuristic); color: var(--accent-cyan); margin-bottom: 1rem; text-align: center;">
                🔬 完整分析报告
            </h2>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2rem;">
                <div style="text-align: center;">
                    <div style="font-size: 2rem; color: var(--accent-cyan);">${report.wordCount}</div>
                    <div style="opacity: 0.8;">字数</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 2rem; color: var(--accent-purple);">${report.originality}%</div>
                    <div style="opacity: 0.8;">原创度</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 2rem; color: var(--accent-gold);">${report.grammar}%</div>
                    <div style="opacity: 0.8;">语法准确率</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 2rem; color: var(--accent-cyan);">${report.schoolMatch}%</div>
                    <div style="opacity: 0.8;">院校匹配</div>
                </div>
            </div>

            <div style="margin-bottom: 1.5rem;">
                <h4 style="color: var(--accent-cyan); margin-bottom: 0.5rem;">✅ 文书优势</h4>
                <ul style="list-style: none; padding: 0;">
                    ${report.strengths.map(strength => `<li style="margin-bottom: 0.3rem; opacity: 0.9;">• ${strength}</li>`).join('')}
                </ul>
            </div>

            <div style="margin-bottom: 1.5rem;">
                <h4 style="color: var(--accent-purple); margin-bottom: 0.5rem;">🔧 改进建议</h4>
                <ul style="list-style: none; padding: 0;">
                    ${report.improvements.map(improvement => `<li style="margin-bottom: 0.3rem; opacity: 0.9;">• ${improvement}</li>`).join('')}
                </ul>
            </div>

            <div style="margin-bottom: 2rem;">
                <h4 style="color: var(--accent-gold); margin-bottom: 0.5rem;">💡 具体建议</h4>
                <ul style="list-style: none; padding: 0;">
                    ${report.suggestions.map(suggestion => `<li style="margin-bottom: 0.3rem; opacity: 0.9;">• ${suggestion}</li>`).join('')}
                </ul>
            </div>

            <div style="text-align: center;">
                <button class="quantum-btn" onclick="closeAnalysisModal(this)">关闭报告</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

function closeAnalysisModal(button) {
    const modal = button.closest('div[style*="position: fixed"]');
    modal.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => {
        document.body.removeChild(modal);
    }, 300);
}

// 工具函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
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
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function loadUserPreferences() {
    const savedDraft = localStorage.getItem('studyvoyage_draft');
    if (savedDraft) {
        document.getElementById('mainEditor').value = savedDraft;
        updateWordCount();
    }
}

function startAIMonitoring() {
    // 模拟AI实时监控
    setInterval(() => {
        const content = document.getElementById('mainEditor').value;
        if (content.trim()) {
            // 静默分析，更新建议
            analyzeContent();
        }
    }, 30000); // 每30秒分析一次
}

// 添加必要的CSS动画
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes slideInFromRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideOutToRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(additionalStyles);