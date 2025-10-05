// 留学文书助手 - 星系模板导航脚本

let currentZoom = 1;
let currentFilter = { country: 'all', degree: 'all', major: 'all' };
let selectedTemplate = null;

// 模板数据库
const templateDatabase = {
    'usa': {
        'personal-statement': {
            title: '🇺🇸 美国个人陈述',
            successRate: '95%',
            usageCount: '2,341',
            avgWords: '650',
            difficulty: '★★★',
            features: [
                '突出个人成就和经历',
                '强调未来规划和目标',
                '体现与目标院校的匹配度',
                '展现独特的个人特质'
            ],
            preview: `Dear Admissions Committee,

I am writing to express my strong interest in the Master of Science program in [Your Field] at [University Name]. Through my academic journey and professional experiences, I have developed a deep passion for [specific area] that I am eager to pursue at your esteemed institution.

During my undergraduate studies at [University], I maintained a GPA of [X.XX] while actively engaging in research projects that sparked my interest in [specific field]. My work on [project name] resulted in [specific outcome], demonstrating my commitment to advancing knowledge in this field...

Looking ahead, I am particularly drawn to [University Name] because of [specific reasons]. The opportunity to work with Professor [Name] and contribute to [specific research area] aligns perfectly with my academic and career aspirations...`,
            scenarios: '适用于美国大学硕士和博士申请，重点突出个人学术背景、研究经历和未来规划。'
        },
        'sop': {
            title: '🇺🇸 美国目的陈述',
            successRate: '93%',
            usageCount: '1,876',
            avgWords: '800',
            difficulty: '★★★★',
            features: [
                '详细阐述研究兴趣',
                '展示学术准备情况',
                '明确研究计划和方法',
                '体现对领域的深度理解'
            ],
            preview: `Statement of Purpose

My research interests lie at the intersection of [Field 1] and [Field 2]. This interdisciplinary approach has been shaped by my undergraduate research experience and my desire to address fundamental questions in [specific area].

My academic preparation includes coursework in [relevant courses], where I achieved [grades/honors]. More importantly, my research experience with [Professor/Lab] provided hands-on experience in [methods/techniques] and resulted in [publications/presentations].

For my graduate studies, I am particularly interested in exploring [specific research question]. I believe that [methodology] could provide valuable insights into [problem]. My preliminary literature review suggests that [gap in knowledge] presents an excellent opportunity for meaningful contribution...`,
            scenarios: '专门用于博士申请和研究型硕士项目，需要详细展示研究能力和学术规划。'
        },
        'cv': {
            title: '🇺🇸 美国学术简历',
            successRate: '97%',
            usageCount: '3,456',
            avgWords: '400',
            difficulty: '★★',
            features: [
                '突出学术成就',
                '详细列举研究经历',
                '展示获奖和荣誉',
                '体现领导能力'
            ],
            preview: `[Your Name]
[Contact Information]

EDUCATION
Ph.D. in [Field], [University], [Year]
Dissertation: "[Title]"
Advisor: Professor [Name]

M.S. in [Field], [University], [Year]
Thesis: "[Title]"

B.S. in [Field], [University], [Year]
Magna Cum Laude, GPA: X.XX/4.0

RESEARCH EXPERIENCE
Research Assistant, [Lab Name], [University] | [Dates]
• [Specific contribution or achievement]
• [Quantified result or impact]...`,
            scenarios: '适用于所有美国大学申请，展示完整的学术和专业背景。'
        },
        'recommendation': {
            title: '🇺🇸 美国推荐信',
            successRate: '91%',
            usageCount: '1,234',
            avgWords: '500',
            difficulty: '★★★',
            features: [
                '具体举例说明能力',
                '量化描述成就',
                '对比同龄人表现',
                '推荐特定项目匹配'
            ],
            preview: `To Whom It May Concern,

I am writing to provide my strongest recommendation for [Student Name], who has been one of my most outstanding students in [Course/Research Context]. I have known [him/her] for [time period] in my capacity as [your position].

[Student Name] consistently demonstrated exceptional [specific qualities]. For example, in [specific situation], [he/she] [specific achievement with quantifiable results]. This performance places [him/her] in the top 5% of students I have taught in my [X] years at [Institution].

What sets [Student Name] apart is [unique quality]. [Specific example demonstrating this quality]. This ability to [skill/trait] will serve [him/her] well in graduate studies, particularly in programs that value [relevant program features]...`,
            scenarios: '由教授或导师撰写，从第三方角度客观评价学生的学术能力和个人品质。'
        }
    },
    'uk': {
        'personal-statement': {
            title: '🇬🇧 英国个人陈述',
            successRate: '94%',
            usageCount: '2,156',
            avgWords: '600',
            difficulty: '★★★',
            features: [
                '强调学术兴趣',
                '展示相关经历',
                '体现独立思考能力',
                '说明选择原因'
            ],
            preview: `I am writing to apply for the [Programme Name] at [University Name]. My passion for [subject area] developed through [specific experience], leading me to pursue advanced study in this field.

During my undergraduate degree in [subject] at [university], I was particularly drawn to [specific area]. My dissertation on "[topic]" achieved a [grade] and explored [brief description]. This research experience confirmed my interest in [specific aspect] and highlighted areas I wish to explore further.

Beyond academics, I have gained practical experience through [work experience/internships]. At [organisation], I [specific responsibilities and achievements]. This experience not only applied my theoretical knowledge but also developed my [relevant skills] and understanding of [industry/field context].

I am particularly attracted to [University Name] because of [specific reasons - course structure, faculty, facilities]. The opportunity to [specific aspect of course] aligns perfectly with my academic interests and career aspirations...`,
            scenarios: '适用于英国大学本科和授课型硕士申请，重点展示学术兴趣和相关背景。'
        },
        'motivation': {
            title: '🇬🇧 英国动机信',
            successRate: '92%',
            usageCount: '1,789',
            avgWords: '550',
            difficulty: '★★★',
            features: [
                '明确动机和目标',
                '展示对专业的理解',
                '说明选择院校原因',
                '体现个人素质'
            ],
            preview: `Dear Admissions Committee,

I am writing to express my strong motivation to join the [Programme] at [University]. After careful consideration of my academic background and career aspirations, I am convinced that this programme represents the ideal next step in my academic journey.

My interest in [field] was first sparked by [initial experience/encounter]. This early exposure led me to pursue [relevant studies/activities], during which I discovered my particular passion for [specific area]. Through [specific experience], I developed both theoretical understanding and practical skills in [relevant areas].

What particularly attracts me to [University] is [specific aspects - research focus, methodology, faculty expertise]. The programme's emphasis on [specific feature] aligns perfectly with my academic interests and career goals. I am especially excited about the opportunity to [specific opportunity within the programme].

Looking ahead, I envision using the knowledge and skills gained from this programme to [career objectives]. I am confident that the rigorous training and diverse perspectives offered at [University] will prepare me for these challenges...`,
            scenarios: '适用于研究型项目和部分欧洲院校申请，强调申请动机和未来规划。'
        },
        'cv': {
            title: '🇬🇧 英国学术简历',
            successRate: '96%',
            usageCount: '2,891',
            avgWords: '350',
            difficulty: '★★',
            features: [
                '简洁专业格式',
                '突出学术成就',
                '详细教育背景',
                '展示研究能力'
            ],
            preview: `[Your Name]
[Address] | [Phone] | [Email] | [LinkedIn]

EDUCATION
MSc [Subject], [University], [Year]
Dissertation: "[Title]" (Grade: [Merit/Distinction])

BSc [Subject], [University], [Year]
First Class Honours, Overall Grade: [XX]%
Key Modules: [Relevant modules with grades]

ACADEMIC EXPERIENCE
Research Assistant | [Institution] | [Dates]
• Conducted research on [topic area]
• Analysed data using [methods/software]
• Contributed to [specific outcomes]

Undergraduate Dissertation | [University] | [Year]
• Investigated [research question]
• Utilised [methodology]
• Achieved [grade] and recommended for [recognition]

PUBLICATIONS & PRESENTATIONS
• [Author], "[Title]", [Conference/Journal], [Year]
• [Presentation title], [Conference name], [Location], [Date]...`,
            scenarios: '适用于英国大学申请，格式简洁清晰，重点突出学术背景和研究经历。'
        }
    },
    'canada': {
        'personal-statement': {
            title: '🇨🇦 加拿大个人陈述',
            successRate: '93%',
            usageCount: '1,543',
            avgWords: '675',
            difficulty: '★★★',
            features: [
                '展示多元文化理解',
                '强调实践经验',
                '体现社会责任感',
                '说明对加拿大的了解'
            ],
            preview: `Dear Admissions Committee,

I am writing to apply for the [Program Name] at [University Name]. As someone who values diversity and innovation, I am drawn to Canada's multicultural environment and [University]'s commitment to excellence in [field area].

My academic journey began with [background], where I developed a strong foundation in [relevant areas]. Through coursework in [specific subjects], I maintained a [GPA] while actively participating in [relevant activities]. My undergraduate thesis on "[topic]" received [recognition] and sparked my interest in pursuing advanced study.

What sets my application apart is my commitment to [relevant cause/field application]. Through my work with [organization/project], I have [specific contributions and outcomes]. This experience taught me the importance of [relevant skills/values] and reinforced my desire to contribute to [field/society] through advanced education.

I am particularly drawn to [University Name] because of its reputation for [specific strengths] and its commitment to [values that align with yours]. The program's emphasis on [specific features] aligns perfectly with my goal of [career objective]. I am especially excited about the opportunity to work with Professor [Name] on [specific research area]...`,
            scenarios: '适用于加拿大大学申请，强调多元文化适应性和社会贡献意识。'
        },
        'sop': {
            title: '🇨🇦 加拿大研究计划',
            successRate: '91%',
            usageCount: '987',
            avgWords: '750',
            difficulty: '★★★★',
            features: [
                '详细研究计划',
                '明确方法论',
                '体现创新性',
                '展示可行性'
            ],
            preview: `Research Proposal: [Title]

BACKGROUND AND MOTIVATION
The field of [your field] has seen significant advances in recent years, particularly in [specific area]. However, [gap in current knowledge/research] remains unexplored. This research gap presents an opportunity to contribute meaningful knowledge to the field while addressing [practical problem/theoretical question].

My interest in this area developed through [specific experience/coursework]. During my [previous research/project], I discovered [specific finding/interest] that highlighted the need for further investigation into [your research area].

RESEARCH OBJECTIVES
The primary objective of this research is to [main objective]. Specifically, this study aims to:
1. [Specific objective 1]
2. [Specific objective 2]
3. [Specific objective 3]

METHODOLOGY
This research will employ [research approach] to address the stated objectives. The study will be conducted in [X] phases:

Phase 1: [Description of first phase]
Phase 2: [Description of second phase]
Phase 3: [Description of final phase]

Data collection will involve [methods], while analysis will utilize [analytical approaches]...`,
            scenarios: '专门用于加拿大研究型项目申请，需要详细的研究计划和方法论。'
        },
        'cv': {
            title: '🇨🇦 加拿大学术简历',
            successRate: '95%',
            usageCount: '2,234',
            avgWords: '425',
            difficulty: '★★',
            features: [
                '包含多元经历',
                '突出社区贡献',
                '展示语言能力',
                '体现适应能力'
            ],
            preview: `[Your Name]
[Complete Contact Information]

EDUCATION
Master of [Degree], [University], [Province], Canada | Expected [Year]
Thesis: "[Title]" | Supervisor: Prof. [Name]

Bachelor of [Degree], [University], [Country] | [Year]
Major: [Subject] | Minor: [Subject] | GPA: X.XX/4.0
Honours: [Any honours received]

RESEARCH EXPERIENCE
Graduate Research Assistant | [University] | [Dates]
• Investigated [research topic] under supervision of Prof. [Name]
• Utilized [methods/techniques] to analyze [data type]
• Contributed to [outcome - publication, presentation, etc.]

Undergraduate Research Project | [University] | [Year]
• Conducted independent research on [topic]
• Presented findings at [venue]
• Received [recognition] for [achievement]

WORK EXPERIENCE
[Position] | [Organization] | [Location] | [Dates]
• [Achievement 1 with quantifiable results]
• [Achievement 2 with quantifiable results]

COMMUNITY INVOLVEMENT
Volunteer | [Organization] | [Dates]
• [Description of contribution to Canadian/local community]...`,
            scenarios: '适用于加拿大大学和移民申请，突出多元文化经历和社区参与。'
        }
    },
    'australia': {
        'personal-statement': {
            title: '🇦🇺 澳洲个人陈述',
            successRate: '92%',
            usageCount: '1,432',
            avgWords: '625',
            difficulty: '★★★',
            features: [
                '展示实践导向',
                '强调创新思维',
                '体现团队合作',
                '说明对澳洲的理解'
            ],
            preview: `Dear Selection Committee,

I am writing to apply for the [Course Name] at [University Name]. Australia's reputation for academic excellence and innovation, combined with [University]'s leadership in [field], makes this program the ideal choice for advancing my career in [specific area].

My academic background includes [degree] from [institution], where I achieved [results]. During this time, I was particularly engaged with [subjects/projects] that provided both theoretical knowledge and practical skills. My final year project on "[topic]" demonstrated my ability to [specific skills] and resulted in [outcome].

Professional experience has further developed my expertise and passion for [field]. At [company/organization], I [specific responsibilities and achievements]. This role taught me the importance of [relevant skills] and provided insights into [industry/field challenges]. I was particularly proud of [specific achievement], which [impact/result].

What attracts me to studying in Australia is [specific reasons related to Australian education/culture/opportunities]. [University Name]'s approach to [relevant program feature] aligns perfectly with my learning style and career goals. I am especially interested in [specific aspect of program] and the opportunity to [specific opportunity].

Upon completion of this program, I plan to [career goals]. I believe the combination of [University]'s academic rigor and Australia's multicultural environment will provide the ideal foundation for these aspirations...`,
            scenarios: '适用于澳大利亚大学申请，强调实用性和创新能力，体现对澳洲教育体系的了解。'
        },
        'motivation': {
            title: '🇦🇺 澳洲动机信',
            successRate: '90%',
            usageCount: '1,123',
            avgWords: '575',
            difficulty: '★★★',
            features: [
                '明确学习目标',
                '展示适应能力',
                '体现独立性',
                '说明回国计划'
            ],
            preview: `Dear Admissions Team,

I am writing to express my strong motivation to pursue [Program] at [University Name]. After extensive research into programs worldwide, I have concluded that your institution offers the perfect combination of academic excellence and practical application that aligns with my career objectives.

My journey toward this field began [background story]. Through [specific experiences], I developed both the knowledge base and passion necessary for success in [field]. My academic record, including [specific achievements], demonstrates my commitment and capability in this area.

The decision to study in Australia is driven by several factors. First, Australia's multicultural society and English-speaking environment provide an ideal setting for international students. Second, [specific aspects of Australian education system]. Finally, [University Name]'s particular strengths in [areas relevant to your goals] make it the optimal choice for my studies.

I am confident in my ability to adapt to the Australian academic environment. My previous experience with [relevant experiences] has prepared me for the independent learning style characteristic of Australian higher education. Additionally, my [language skills/cultural experiences] will help me integrate into the diverse student community.

Looking ahead, I plan to [post-graduation plans]. The knowledge and skills gained from this program will enable me to [specific contributions] when I return to [home country/career field]. This aligns with Australia's goal of building lasting international partnerships through education...`,
            scenarios: '适用于澳洲学生签证申请和部分大学要求，需要说明学习动机和未来规划。'
        },
        'cv': {
            title: '🇦🇺 澳洲学术简历',
            successRate: '94%',
            usageCount: '1,876',
            avgWords: '375',
            difficulty: '★★',
            features: [
                '突出实践经验',
                '展示跨文化能力',
                '体现问题解决能力',
                '说明英语能力'
            ],
            preview: `[Your Full Name]
[Address, Phone, Email]

EDUCATION
[Degree Title], [Institution], [Country] | [Year]
• Major: [Subject] | GPA: [X.XX]/4.0
• Relevant Coursework: [Key subjects]
• Thesis/Project: "[Title]" - [Brief description]

[Previous Degree], [Institution], [Country] | [Year]
• [Relevant details, honours, achievements]

PROFESSIONAL EXPERIENCE
[Position Title] | [Company/Organization] | [Location] | [Duration]
• [Achievement with quantifiable results]
• [Responsibility showing relevant skills]
• [Impact or outcome of your work]

[Position Title] | [Company/Organization] | [Location] | [Duration]
• [Key responsibilities and achievements]

RESEARCH/PROJECTS
[Project Title] | [Context] | [Year]
• [Description of project and your role]
• [Outcomes, skills demonstrated]
• [Any recognition received]

TECHNICAL SKILLS
• Software: [Relevant programs/applications]
• Programming: [Languages if applicable]
• Laboratory: [Techniques/equipment if relevant]

ENGLISH PROFICIENCY
• IELTS: [Score] ([Date]) OR
• TOEFL: [Score] ([Date]) OR
• [Other evidence of English proficiency]

ACHIEVEMENTS & AWARDS
• [Award/Recognition] | [Institution/Organization] | [Year]
• [Scholarship/Grant] | [Details] | [Year]...`,
            scenarios: '适用于澳洲大学申请和签证材料，注重实践经验和英语能力证明。'
        }
    }
};

// 初始化功能
function startExploration() {
    document.getElementById('controlCenter').style.display = 'none';
    document.getElementById('filterControls').style.display = 'block';
    document.getElementById('galaxyMap').style.display = 'block';
    document.getElementById('zoomControls').style.display = 'flex';

    // 启动动画
    setTimeout(() => {
        showQuantumNotification('🌌 欢迎来到星系模板导航中心！点击任意星球开始探索。');
    }, 500);
}

// 过滤功能
function filterByCountry(country) {
    updateFilterButton('country', country);
    currentFilter.country = country;
    applyFilters();
}

function filterByDegree(degree) {
    updateFilterButton('degree', degree);
    currentFilter.degree = degree;
    applyFilters();
}

function filterByMajor(major) {
    updateFilterButton('major', major);
    currentFilter.major = major;
    applyFilters();
}

function updateFilterButton(type, value) {
    // 更新按钮状态
    const buttons = document.querySelectorAll(`[onclick*="filter${type.charAt(0).toUpperCase() + type.slice(1)}"]`);
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

function applyFilters() {
    const systems = document.querySelectorAll('.solar-system');

    systems.forEach(system => {
        const countryMatch = currentFilter.country === 'all' || system.dataset.country === currentFilter.country;

        if (countryMatch) {
            system.style.display = 'block';
            system.style.opacity = '1';
            system.style.animation = 'fadeIn 0.5s ease';
        } else {
            system.style.opacity = '0.3';
        }
    });
}

// 显示星系信息
function showSystemInfo(country) {
    const countryNames = {
        'usa': '美国🇺🇸',
        'uk': '英国🇬🇧',
        'canada': '加拿大🇨🇦',
        'australia': '澳大利亚🇦🇺'
    };

    const countryInfo = {
        'usa': {
            description: '美国高等教育体系以其灵活性和研究导向著称。申请材料通常包括个人陈述、推荐信、标准化考试成绩等。',
            requirements: ['TOEFL/IELTS成绩', 'GRE/GMAT考试', '3封推荐信', '个人陈述', '成绩单认证'],
            tips: '美国院校重视申请者的个性化表达和独特经历，建议在文书中展现你的特色和潜力。'
        },
        'uk': {
            description: '英国教育注重学术严谨性和专业深度。申请流程相对标准化，重视学术背景和专业匹配度。',
            requirements: ['IELTS成绩', '学位证明', '推荐信', '个人陈述', '作品集(艺术类)'],
            tips: '英国申请需要明确的专业方向，建议在个人陈述中详细说明学术兴趣和相关经历。'
        },
        'canada': {
            description: '加拿大教育体系融合了英美两种传统，注重多元文化和实践应用。签证政策相对友好。',
            requirements: ['IELTS/TOEFL成绩', '学历认证', '推荐信', '个人陈述', '资金证明'],
            tips: '加拿大院校欣赏有社会责任感和多元文化理解的申请者，建议突出相关经历。'
        },
        'australia': {
            description: '澳洲教育以实用性和创新性闻名，提供优质的国际学生服务和就业机会。',
            requirements: ['IELTS成绩', '学历证明', '个人陈述', 'CV', '语言要求'],
            tips: '澳洲申请相对直接，重视实践经验和英语能力，建议展现你的适应能力。'
        }
    };

    const info = countryInfo[country];
    const modal = createInfoModal(countryNames[country], info);
    document.body.appendChild(modal);
}

function createInfoModal(title, info) {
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
        <div class="hologram-container" style="max-width: 500px;">
            <h2 style="font-family: var(--font-futuristic); color: var(--accent-cyan); margin-bottom: 1rem; text-align: center;">
                ${title} 留学指南
            </h2>

            <div style="margin-bottom: 1.5rem;">
                <h4 style="color: var(--accent-purple); margin-bottom: 0.5rem;">📚 教育体系特点</h4>
                <p style="line-height: 1.6; opacity: 0.9; font-size: 14px;">${info.description}</p>
            </div>

            <div style="margin-bottom: 1.5rem;">
                <h4 style="color: var(--accent-gold); margin-bottom: 0.5rem;">📋 申请要求</h4>
                <ul style="list-style: none; padding: 0;">
                    ${info.requirements.map(req => `<li style="margin-bottom: 0.3rem; font-size: 14px; opacity: 0.9;">• ${req}</li>`).join('')}
                </ul>
            </div>

            <div style="margin-bottom: 2rem;">
                <h4 style="color: var(--accent-cyan); margin-bottom: 0.5rem;">💡 申请建议</h4>
                <p style="line-height: 1.6; opacity: 0.9; font-size: 14px; background: rgba(0, 212, 255, 0.1); padding: 0.8rem; border-radius: 8px; border-left: 3px solid var(--accent-cyan);">${info.tips}</p>
            </div>

            <div style="text-align: center;">
                <button class="quantum-btn" onclick="closeModal(this)">了解完毕</button>
            </div>
        </div>
    `;

    return modal;
}

// 显示模板详情
function showTemplateDetail(country, templateType) {
    const template = templateDatabase[country]?.[templateType];
    if (!template) return;

    selectedTemplate = { country, templateType, data: template };

    // 更新面板内容
    document.getElementById('templateTitle').textContent = template.title;
    document.getElementById('successRate').textContent = template.successRate;
    document.getElementById('usageCount').textContent = template.usageCount;
    document.getElementById('avgWords').textContent = template.avgWords;
    document.getElementById('difficulty').textContent = template.difficulty;

    // 更新特点列表
    const featuresContainer = document.getElementById('templateFeatures');
    featuresContainer.innerHTML = template.features.map(feature =>
        `<li style="margin-bottom: 0.3rem; opacity: 0.9;">• ${feature}</li>`
    ).join('');

    // 更新预览内容
    document.getElementById('templatePreview').textContent = template.preview;

    // 更新适用场景
    document.getElementById('templateScenarios').textContent = template.scenarios;

    // 显示面板
    document.getElementById('templatePanel').classList.add('active');

    // 高亮选中的星球
    document.querySelectorAll('.template-planet').forEach(planet => {
        planet.style.transform = planet.style.transform.replace('scale(1.2)', 'scale(1)');
        planet.style.boxShadow = '';
    });

    const targetPlanet = event.target;
    targetPlanet.style.transform += ' scale(1.2)';
    targetPlanet.style.boxShadow = '0 0 30px currentColor';
}

function closeTemplatePanel() {
    document.getElementById('templatePanel').classList.remove('active');

    // 重置星球高亮
    document.querySelectorAll('.template-planet').forEach(planet => {
        planet.style.transform = planet.style.transform.replace('scale(1.2)', 'scale(1)');
        planet.style.boxShadow = '';
    });

    selectedTemplate = null;
}

// 模板操作功能
function useTemplate() {
    if (!selectedTemplate) return;

    showQuantumNotification('🚀 正在加载模板到编辑器...');

    setTimeout(() => {
        localStorage.setItem('selected_template', JSON.stringify(selectedTemplate));
        window.location.href = 'editor.html';
    }, 1500);
}

function previewTemplate() {
    if (!selectedTemplate) return;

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
        z-index: 10001;
        animation: fadeIn 0.3s ease;
    `;

    modal.innerHTML = `
        <div class="hologram-container" style="max-width: 700px; max-height: 80vh; overflow-y: auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <h2 style="font-family: var(--font-futuristic); color: var(--accent-cyan); margin: 0;">
                    📖 ${selectedTemplate.data.title} - 详细预览
                </h2>
                <button onclick="closeModal(this)" style="background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer;">×</button>
            </div>

            <div style="background: rgba(30, 58, 138, 0.1); border: 1px solid var(--accent-cyan); border-radius: 10px; padding: 1.5rem; font-family: 'Courier New', monospace; font-size: 13px; line-height: 1.6; white-space: pre-line;">
                ${selectedTemplate.data.preview}
            </div>

            <div style="margin-top: 1.5rem; text-align: center;">
                <button class="quantum-btn" onclick="useTemplate(); closeModal(this);" style="margin-right: 0.5rem;">
                    🚀 使用此模板
                </button>
                <button class="quantum-btn" onclick="closeModal(this)">
                    关闭预览
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

function downloadTemplate() {
    if (!selectedTemplate) return;

    const content = `${selectedTemplate.data.title}\n\n${selectedTemplate.data.preview}\n\n---\n适用场景：${selectedTemplate.data.scenarios}\n\n模板特点：\n${selectedTemplate.data.features.map(feature => `• ${feature}`).join('\n')}`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedTemplate.country}-${selectedTemplate.templateType}-template.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showQuantumNotification('📥 模板下载完成！');
}

function shareTemplate() {
    if (!selectedTemplate) return;

    const shareText = `我在 StudyVoyage 找到了一个很棒的${selectedTemplate.data.title}模板！成功率${selectedTemplate.data.successRate}，已被使用${selectedTemplate.data.usageCount}次。`;

    if (navigator.share) {
        navigator.share({
            title: selectedTemplate.data.title,
            text: shareText,
            url: window.location.href
        });
    } else {
        // 复制到剪贴板
        navigator.clipboard.writeText(shareText + ' ' + window.location.href);
        showQuantumNotification('📤 分享链接已复制到剪贴板！');
    }
}

// 缩放控制
function zoomIn() {
    currentZoom = Math.min(currentZoom * 1.2, 2);
    applyZoom();
}

function zoomOut() {
    currentZoom = Math.max(currentZoom / 1.2, 0.5);
    applyZoom();
}

function resetZoom() {
    currentZoom = 1;
    applyZoom();
}

function applyZoom() {
    const galaxyMap = document.getElementById('galaxyMap');
    galaxyMap.style.transform = `scale(${currentZoom})`;
    galaxyMap.style.transformOrigin = 'center center';
}

// 工具函数
function closeModal(button) {
    const modal = button.closest('[style*="position: fixed"]');
    modal.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => {
        document.body.removeChild(modal);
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
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

// 添加必要的CSS动画
const templateStyles = document.createElement('style');
templateStyles.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-20px); }
    }

    @keyframes slideInFromRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideOutToRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(templateStyles);

// 初始化模板页面时检查是否有预选模板
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const preselectedCountry = urlParams.get('country');
    const preselectedType = urlParams.get('type');

    if (preselectedCountry && preselectedType) {
        setTimeout(() => {
            startExploration();
            setTimeout(() => {
                showTemplateDetail(preselectedCountry, preselectedType);
            }, 1000);
        }, 500);
    }
});