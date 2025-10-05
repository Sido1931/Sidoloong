// 留学文书助手 - 主页面交互脚本

// 初始化页面
document.addEventListener('DOMContentLoaded', function() {
    initializeStars();
    setupAnimations();
    setupNavigationHandlers();
});

// 创建星空背景
function initializeStars() {
    const starsContainer = document.getElementById('stars');
    const starCount = 100;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 4 + 's';
        star.style.animationDuration = (Math.random() * 3 + 2) + 's';
        starsContainer.appendChild(star);
    }
}

// 设置动画效果
function setupAnimations() {
    // 滚动视差效果
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.float-element');

        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // 鼠标跟随效果
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        const body = document.body;
        body.style.background = `
            radial-gradient(circle at ${mouseX * 100}% ${mouseY * 100}%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(0, 212, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(30, 58, 138, 0.2) 0%, transparent 50%),
            var(--primary-deep-blue)
        `;
    });
}

// 设置导航处理器
function setupNavigationHandlers() {
    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 环形轨道系统初始化
function initializeSystem() {
    const orbitalContainer = document.querySelector('.orbital-command-center');
    orbitalContainer.classList.add('system-activated');

    showQuantumAlert('⚡ 系统激活中...', '正在启动星际留学指挥系统...');

    // 激活序列动画
    setTimeout(() => {
        showQuantumAlert('🌌 系统在线', '所有模块已就绪，准备开始你的留学之旅！');

        // 显示轨道模块
        const orbitalModules = document.getElementById('orbitalModules');
        orbitalModules.style.opacity = '1';
        orbitalModules.style.pointerEvents = 'auto';

        // 启用交互
        enableOrbitalInteractions();
    }, 2000);
}

// 启用轨道交互
function enableOrbitalInteractions() {
    const modules = document.querySelectorAll('.orbital-module');

    modules.forEach((module, index) => {
        setTimeout(() => {
            module.style.animation += `, module-activate 1s ease-out`;
        }, index * 200);
    });
}

// 主要功能函数
function launchMission() {
    initializeSystem();
}

function navigateToEditor() {
    showQuantumTransition(() => {
        window.location.href = 'editor.html';
    });
}

function navigateToTemplates() {
    showQuantumTransition(() => {
        window.location.href = 'templates.html';
    });
}

function navigateToDashboard() {
    showQuantumTransition(() => {
        window.location.href = 'dashboard.html';
    });
}

function analyzeProfil() {
    showQuantumAlert('🎯 分析中...', '正在分析你的背景，匹配最佳院校...');
    setTimeout(() => {
        showQuantumAlert('✨ 分析完成！', '已为你找到8所匹配院校，建议重点关注前3所。');
    }, 3000);
}

function startPolishing() {
    showQuantumAlert('✨ 实验室启动中...', '语言润色实验室正在校准中...');
    setTimeout(() => {
        navigateToEditor();
    }, 2000);
}

function activateShield() {
    showQuantumAlert('🛡️ 防护系统激活', 'AI检测规避系统已启动，保护级别：最高');
}

function startFreeTrail() {
    showQuantumAlert('🎉 欢迎加入！', '免费试用已激活，开始探索无限可能！');
    setTimeout(() => {
        window.location.href = 'editor.html';
    }, 2000);
}

function viewDemo() {
    showQuantumAlert('📺 演示加载中...', '正在为你准备精彩演示...');
    setTimeout(() => {
        showDemoModal();
    }, 2000);
}

function showDemoModal() {
    const demoModal = document.createElement('div');
    demoModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(10, 22, 40, 0.95);
        backdrop-filter: blur(20px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.5s ease;
    `;

    demoModal.innerHTML = `
        <div class="hologram-container" style="max-width: 800px; text-align: center;">
            <h2 style="font-family: var(--font-futuristic); color: var(--accent-cyan); margin-bottom: 2rem;">
                🎬 StudyVoyage 系统演示
            </h2>

            <div style="background: rgba(30, 58, 138, 0.1); border-radius: 15px; padding: 2rem; margin-bottom: 2rem;">
                <div style="font-size: 4rem; margin-bottom: 1rem; animation: pulse 2s ease-in-out infinite;">🚀</div>
                <h3 style="color: var(--accent-purple); margin-bottom: 1rem;">沉浸式留学申请体验</h3>
                <p style="line-height: 1.6; opacity: 0.9; margin-bottom: 1.5rem;">
                    体验全球首个太空主题的留学文书助手，让AI为你的申请之旅保驾护航。
                    从模板选择到文书生成，从进度管理到院校匹配，一站式解决所有需求。
                </p>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 2rem 0;">
                    <div style="background: rgba(0, 212, 255, 0.1); padding: 1rem; border-radius: 10px;">
                        <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">🤖</div>
                        <div style="font-weight: 600; color: var(--accent-cyan);">AI智能生成</div>
                        <div style="font-size: 12px; opacity: 0.8;">3秒生成个性化文书</div>
                    </div>
                    <div style="background: rgba(139, 92, 246, 0.1); padding: 1rem; border-radius: 10px;">
                        <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">🌟</div>
                        <div style="font-weight: 600; color: var(--accent-purple);">模板星系</div>
                        <div style="font-size: 12px; opacity: 0.8;">多国家专业模板</div>
                    </div>
                    <div style="background: rgba(251, 191, 36, 0.1); padding: 1rem; border-radius: 10px;">
                        <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">📊</div>
                        <div style="font-weight: 600; color: var(--accent-gold);">进度追踪</div>
                        <div style="font-size: 12px; opacity: 0.8;">可视化任务管理</div>
                    </div>
                </div>
            </div>

            <div style="display: flex; gap: 1rem; justify-content: center;">
                <button class="quantum-btn" onclick="initializeSystem(); closeModal(this);">
                    🚀 立即体验
                </button>
                <button class="quantum-btn" onclick="closeModal(this);">
                    稍后再试
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(demoModal);
}

// 查看数据分析
function viewAnalytics() {
    showQuantumAlert('📈 数据分析中...', '正在生成你的申请数据洞察...');
    setTimeout(() => {
        window.location.href = 'dashboard.html#analytics';
    }, 2000);
}

// 显示帮助
function showHelp() {
    showQuantumAlert('❓ 帮助系统启动...', '正在加载使用指南...');
    setTimeout(() => {
        showHelpModal();
    }, 1500);
}

function showHelpModal() {
    const helpModal = document.createElement('div');
    helpModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(10, 22, 40, 0.95);
        backdrop-filter: blur(20px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.5s ease;
    `;

    helpModal.innerHTML = `
        <div class="hologram-container" style="max-width: 700px; max-height: 80vh; overflow-y: auto;">
            <h2 style="font-family: var(--font-futuristic); color: var(--accent-gold); margin-bottom: 2rem; text-align: center;">
                🚀 StudyVoyage 使用指南
            </h2>

            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--accent-cyan); margin-bottom: 1rem;">🌌 系统操作</h3>
                <div style="background: rgba(30, 58, 138, 0.1); padding: 1.5rem; border-radius: 10px; margin-bottom: 1rem;">
                    <strong style="color: var(--accent-cyan);">激活系统：</strong>
                    <p style="margin: 0.5rem 0; opacity: 0.9; font-size: 14px;">点击中央的"激活指挥系统"按钮来启动所有功能模块</p>
                </div>

                <div style="background: rgba(139, 92, 246, 0.1); padding: 1.5rem; border-radius: 10px; margin-bottom: 1rem;">
                    <strong style="color: var(--accent-purple);">轨道导航：</strong>
                    <p style="margin: 0.5rem 0; opacity: 0.9; font-size: 14px;">点击围绕中心旋转的功能模块来访问不同功能</p>
                </div>
            </div>

            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--accent-purple); margin-bottom: 1rem;">🛸 功能模块</h3>
                <div style="display: grid; gap: 1rem;">
                    <div style="display: flex; align-items: center; gap: 1rem; background: rgba(0, 212, 255, 0.1); padding: 1rem; border-radius: 8px;">
                        <div style="font-size: 1.5rem;">🤖</div>
                        <div>
                            <div style="font-weight: 600; color: var(--accent-cyan);">AI文书生成</div>
                            <div style="font-size: 12px; opacity: 0.8;">智能创作个性化文书内容</div>
                        </div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 1rem; background: rgba(139, 92, 246, 0.1); padding: 1rem; border-radius: 8px;">
                        <div style="font-size: 1.5rem;">🌟</div>
                        <div>
                            <div style="font-weight: 600; color: var(--accent-purple);">模板星系</div>
                            <div style="font-size: 12px; opacity: 0.8;">浏览多国家专业模板库</div>
                        </div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 1rem; background: rgba(251, 191, 36, 0.1); padding: 1rem; border-radius: 8px;">
                        <div style="font-size: 1.5rem;">📊</div>
                        <div>
                            <div style="font-weight: 600; color: var(--accent-gold);">进度追踪</div>
                            <div style="font-size: 12px; opacity: 0.8;">管理申请进度和截止日期</div>
                        </div>
                    </div>
                </div>
            </div>

            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--accent-gold); margin-bottom: 1rem;">💡 快速提示</h3>
                <ul style="list-style: none; padding: 0; font-size: 14px; line-height: 1.8;">
                    <li style="margin-bottom: 0.5rem;">• 鼠标悬停在模块上查看详细信息</li>
                    <li style="margin-bottom: 0.5rem;">• 使用底部快捷操作栏快速访问常用功能</li>
                    <li style="margin-bottom: 0.5rem;">• 查看顶部状态面板了解系统运行状况</li>
                    <li>• 所有数据都会自动保存到本地</li>
                </ul>
            </div>

            <div style="text-align: center;">
                <button class="quantum-btn" onclick="closeModal(this);">
                    开始探索
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(helpModal);
}

// 关闭模态框的通用函数
function closeModal(element) {
    const modal = element.closest('div[style*="position: fixed"]');
    modal.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => {
        if (document.body.contains(modal)) {
            document.body.removeChild(modal);
        }
    }, 300);
}

// 量子级弹窗效果
function showQuantumAlert(title, message) {
    // 创建弹窗容器
    const alertContainer = document.createElement('div');
    alertContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(10, 22, 40, 0.9);
        backdrop-filter: blur(10px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    // 创建弹窗内容
    const alertBox = document.createElement('div');
    alertBox.className = 'hologram-container';
    alertBox.style.cssText = `
        max-width: 400px;
        text-align: center;
        animation: hologram-float 2s ease-in-out infinite alternate;
    `;

    alertBox.innerHTML = `
        <h3 style="font-family: var(--font-futuristic); color: var(--accent-cyan); margin-bottom: 1rem; font-size: 1.5rem;">
            ${title}
        </h3>
        <p style="margin-bottom: 2rem; opacity: 0.9;">
            ${message}
        </p>
        <div class="loading-animation" style="margin: 1rem 0;">
            <div style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--accent-cyan); margin: 0 2px; animation: pulse 1.5s ease-in-out infinite;"></div>
            <div style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--accent-purple); margin: 0 2px; animation: pulse 1.5s ease-in-out infinite; animation-delay: 0.3s;"></div>
            <div style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--accent-gold); margin: 0 2px; animation: pulse 1.5s ease-in-out infinite; animation-delay: 0.6s;"></div>
        </div>
    `;

    alertContainer.appendChild(alertBox);
    document.body.appendChild(alertContainer);

    // 自动关闭
    setTimeout(() => {
        alertContainer.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(alertContainer);
        }, 300);
    }, 2500);
}

// 量子转场效果
function showQuantumTransition(callback) {
    const transitionOverlay = document.createElement('div');
    transitionOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(45deg, var(--primary-deep-blue), var(--secondary-blue));
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: slideInFromBottom 0.5s ease;
    `;

    const transitionContent = document.createElement('div');
    transitionContent.innerHTML = `
        <div style="text-align: center;">
            <h2 style="font-family: var(--font-futuristic); color: var(--accent-cyan); font-size: 2rem; margin-bottom: 1rem;">
                🌌 正在跳跃到新星系...
            </h2>
            <div class="quantum-loader">
                <div style="width: 200px; height: 4px; background: rgba(96, 165, 250, 0.3); border-radius: 2px; overflow: hidden;">
                    <div style="width: 100%; height: 100%; background: linear-gradient(90deg, var(--accent-cyan), var(--accent-purple)); border-radius: 2px; animation: loadingBar 1.5s ease;"></div>
                </div>
            </div>
        </div>
    `;

    transitionOverlay.appendChild(transitionContent);
    document.body.appendChild(transitionOverlay);

    setTimeout(() => {
        callback();
    }, 1500);
}

// 添加CSS动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }

    @keyframes slideInFromBottom {
        from { transform: translateY(100%); }
        to { transform: translateY(0); }
    }

    @keyframes loadingBar {
        from { width: 0; }
        to { width: 100%; }
    }
`;
document.head.appendChild(style);

// 页面卸载前的动画
window.addEventListener('beforeunload', () => {
    document.body.style.animation = 'fadeOut 0.3s ease';
});