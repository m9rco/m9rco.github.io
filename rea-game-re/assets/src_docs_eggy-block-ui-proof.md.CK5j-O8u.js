import{bV as s,aL as n,u as e,G as p}from"./chunks/framework.j23JX6Fn.js";const b=JSON.parse('{"title":"蛋仔工坊积木面板 · 实机 UI 取证报告","description":"","frontmatter":{},"headers":[],"relativePath":"src/docs/eggy-block-ui-proof.md","filePath":"src/docs/eggy-block-ui-proof.md","lastUpdated":1796194109000}'),t={name:"src/docs/eggy-block-ui-proof.md"};function d(l,a,o,i,c,r){return n(),e("div",null,[...a[0]||(a[0]=[p(`<h1 id="蛋仔工坊积木面板-·-实机-ui-取证报告" tabindex="-1">蛋仔工坊积木面板 · 实机 UI 取证报告 <a class="header-anchor" href="#蛋仔工坊积木面板-·-实机-ui-取证报告" aria-label="Permalink to &quot;蛋仔工坊积木面板 · 实机 UI 取证报告&quot;">​</a></h1><blockquote><p>前一份 <code>eggy-block-palette.md</code> 是从运行时注册表（<code>_APIs</code> / <code>_BUILTIN_EVENTS</code>）反推「玩家能拖到什么」。 本报告是<strong>进入真机编辑器截图逐项核对</strong>的结果：积木的中文显示名、分组归属、以及注册表里看不出的对象分类体系。 取证时间：2026-12-01 · 设备：<code>emulator-5554</code>（Android 31 / arm64 / 1280×720）· 账号等级 5 级 · 编辑模式=普通（高级）</p></blockquote><hr><h2 id="_0-进入编辑器的真实链路-四道门-缺一不可" tabindex="-1">0. 进入编辑器的真实链路（四道门，缺一不可） <a class="header-anchor" href="#_0-进入编辑器的真实链路-四道门-缺一不可" aria-label="Permalink to &quot;0. 进入编辑器的真实链路（四道门，缺一不可）&quot;">​</a></h2><p>这一步之前卡了很久，四个门槛都是硬性的，按顺序过：</p><table tabindex="0"><thead><tr><th>#</th><th>门槛</th><th>表现</th><th>处理</th></tr></thead><tbody><tr><td>1</td><td><strong>登录</strong></td><td>游客号强制实名；手机号登录可复用已有实名</td><td>手机号 + 短信验证码</td></tr><tr><td>2</td><td><strong>蛋仔等级 ≥ 5</strong></td><td>乐园页左下角「乐园工坊」显示 <code>5级解锁</code>，点了无反应</td><td>打局升级：3→4→5，每局结算 +5 分（<strong>未通关、被淘汰也给</strong>）</td></tr><tr><td>3</td><td><strong>工坊分包</strong></td><td>点「新建地图」弹「需要下载分包：工坊分包、人形生物2.0分包」</td><td>游戏设置 › 下载 › 工坊分包 / 人形生物2.0，各点一次云下载即完成</td></tr><tr><td>4</td><td><strong>编辑模式</strong></td><td>进图后先弹「选择编辑模式」：精简 / 普通</td><td>选<strong>普通模式</strong>（高级，完整功能），点「确认」</td></tr></tbody></table><blockquote><p>等级门槛的关键发现：<strong>升级不要求通关</strong>。跑图 → 淘汰 → 「退出观战」→「确认」→ 结算，<code>加分汇总 +5 / 过关奖励 +5</code>，一局升一级。</p></blockquote><hr><h2 id="_1-蛋码-eca-编辑器结构" tabindex="-1">1. 蛋码（ECA）编辑器结构 <a class="header-anchor" href="#_1-蛋码-eca-编辑器结构" aria-label="Permalink to &quot;1. 蛋码（ECA）编辑器结构&quot;">​</a></h2><p>入口：编辑器 › 左侧「更多」› 高级功能 › <strong>蛋码</strong>。</p><p><em>[图片：蛋码画布]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>┌─────────────────────────────────────────────────────────────┐</span></span>
<span class="line"><span>│ [教学]  [游戏初始化 ▾]  [临时变量]              [说明 ○]    │</span></span>
<span class="line"><span>├────┬───────────────────────────────────────────────┬────────┤</span></span>
<span class="line"><span>│物件│                                               │ 事件   │ ← 黄</span></span>
<span class="line"><span>│组件│            ECA 画布（积木拖放区）              │ 动作   │ ← 蓝</span></span>
<span class="line"><span>│    │                                               │ 控制   │ ← 紫</span></span>
<span class="line"><span>│撤销│                                               │ 条件   │ ← 橙</span></span>
<span class="line"><span>│重做│                                               │ 取值   │ ← 绿</span></span>
<span class="line"><span>│    │                                               │ 变量   │ ← 粉</span></span>
<span class="line"><span>│试玩│                                               │ AI     │</span></span>
<span class="line"><span>│    │  [新触发器组 ▾]                               │ 搜索   │</span></span>
<span class="line"><span>└────┴───────────────────────────────────────────────┴────────┘</span></span></code></pre></div><ul><li>画布默认带一个 <strong>「游戏初始化」</strong> 触发器组，内容就是官方示例：<code>选取[获取所有玩家]，并执行动作</code> → <code>如果[遍历到的玩家]是否是乐园会员</code> → <code>执行 给所有玩家发送跑马灯消息</code> → <code>否则执行</code>。</li><li>颜色即语义：<strong>黄=事件，蓝=动作，紫=控制，橙=条件，绿=取值，粉=变量</strong>。</li><li>点右侧图标后，<strong>再弹一列「对象分类」</strong>（通用 / 游戏 / 组件 / 角色 / 生物 / 逻辑体 / 触发区域 / 玩家 / 阵营 / 技能），选分类才出具体积木。</li><li>长按/点击画布上的积木会弹出操作条：<code>复制 / 弹出 / 替换 / 注释 / 添加断点 / 禁用 / 删除</code>。</li></ul><hr><h2 id="_2-事件面板-·-真实条目" tabindex="-1">2. 事件面板 · 真实条目 <a class="header-anchor" href="#_2-事件面板-·-真实条目" aria-label="Permalink to &quot;2. 事件面板 · 真实条目&quot;">​</a></h2><h3 id="_2-1-通用" tabindex="-1">2.1 通用 <a class="header-anchor" href="#_2-1-通用" aria-label="Permalink to &quot;2.1 通用&quot;">​</a></h3><p><em>[图片：事件-通用]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>接收自定义事件（附带玩家）</span></span>
<span class="line"><span>关卡初始化</span></span>
<span class="line"><span>指定对象接收自定义事件</span></span>
<span class="line"><span>当玩家结束麦克风监听时</span></span>
<span class="line"><span>游戏初始化</span></span>
<span class="line"><span>游戏结束</span></span>
<span class="line"><span>…</span></span></code></pre></div><h3 id="_2-2-游戏" tabindex="-1">2.2 游戏 <a class="header-anchor" href="#_2-2-游戏" aria-label="Permalink to &quot;2.2 游戏&quot;">​</a></h3><p><em>[图片：事件-游戏]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>时间戳到期</span></span>
<span class="line"><span>天空环境变化</span></span>
<span class="line"><span>玩家拍照</span></span>
<span class="line"><span>剧情动画开始播放 / 结束播放</span></span>
<span class="line"><span>简易子弹击中任意对象</span></span>
<span class="line"><span>简易子弹到达目标点</span></span></code></pre></div><blockquote><p>「简易子弹」是一套<strong>封装好的弹道系统</strong>，含「击中任意对象」「到达目标点」两个事件 —— 这是原方案里没预料到的现成能力。</p></blockquote><h3 id="_2-3-组件" tabindex="-1">2.3 组件 <a class="header-anchor" href="#_2-3-组件" aria-label="Permalink to &quot;2.3 组件&quot;">​</a></h3><p><em>[图片：事件-组件]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>指定组件互动按钮被按下</span></span>
<span class="line"><span>指定组件被松开</span></span>
<span class="line"><span>指定组件被点击</span></span>
<span class="line"><span>指定组件受到伤害</span></span>
<span class="line"><span>指定组件创建</span></span>
<span class="line"><span>指定组件销毁</span></span>
<span class="line"><span>指定组件被举起</span></span>
<span class="line"><span>指定组件被放下</span></span>
<span class="line"><span>指定组件发生碰撞</span></span>
<span class="line"><span>指定组件的家具互动成功触发</span></span></code></pre></div><p><strong>这一屏直接改动弹弓方案</strong>：<code>指定组件互动按钮被按下</code> / <code>指定组件被松开</code> / <code>指定组件被点击</code> 是三个独立事件，拖拽的起手与松手不靠「被点击开始/结束」猜。</p><h3 id="_2-4-角色-生物" tabindex="-1">2.4 角色 / 生物 <a class="header-anchor" href="#_2-4-角色-生物" aria-label="Permalink to &quot;2.4 角色 / 生物&quot;">​</a></h3><p><em>[图片：事件-角色生物]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>指定角色/生物创建</span></span>
<span class="line"><span>指定角色/生物销毁</span></span>
<span class="line"><span>指定角色/生物开始移动 / 移动结束</span></span>
<span class="line"><span>指定角色/生物前扑</span></span>
<span class="line"><span>指定角色/生物滚动开始 / 滚动结束</span></span>
<span class="line"><span>指定角色/生物跳跃</span></span>
<span class="line"><span>指定角色/生物举起</span></span>
<span class="line"><span>指定角色/生物下载具</span></span>
<span class="line"><span>指定角色/生物施放技能</span></span>
<span class="line"><span>指定角色/生物升级</span></span>
<span class="line"><span>指定角色/生物获得经验</span></span>
<span class="line"><span>指定角色/生物造成伤害前 / 造成伤害后</span></span>
<span class="line"><span>指定角色/生物受到伤害前</span></span></code></pre></div><h3 id="_2-5-触发区域-碰撞检测的正规入口" tabindex="-1">2.5 触发区域（碰撞检测的正规入口） <a class="header-anchor" href="#_2-5-触发区域-碰撞检测的正规入口" aria-label="Permalink to &quot;2.5 触发区域（碰撞检测的正规入口）&quot;">​</a></h3><p><em>[图片：事件-触发区域]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>指定触发区域互动按钮被按下</span></span>
<span class="line"><span>物品进出指定触发区域</span></span>
<span class="line"><span>角色/生物 进出指定触发区域</span></span></code></pre></div><blockquote><p><strong>这是本次最关键的修正</strong>。原方案假设靠「任意组件发生碰撞」做破坏判定 —— 编辑器里根本没有广播式碰撞事件，只有<strong>指定</strong>实例的 <code>指定组件发生碰撞</code>。真正的通用碰撞检测要用<strong>触发区域</strong>：在目标位置放一个触发区域组件，监听 <code>物品进出指定触发区域</code> / <code>角色/生物进出指定触发区域</code>。</p></blockquote><hr><h2 id="_3-动作面板-·-组件分类-物理相关全量" tabindex="-1">3. 动作面板 · 组件分类（物理相关全量） <a class="header-anchor" href="#_3-动作面板-·-组件分类-物理相关全量" aria-label="Permalink to &quot;3. 动作面板 · 组件分类（物理相关全量）&quot;">​</a></h2><p>对象分类：通用 / 游戏 / 信息 / 组件 / 角色·生物 / 角色 / 生物。</p><h3 id="_3-1-创建与销毁" tabindex="-1">3.1 创建与销毁 <a class="header-anchor" href="#_3-1-创建与销毁" aria-label="Permalink to &quot;3.1 创建与销毁&quot;">​</a></h3><p><em>[图片：动作-组件1]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>创建组件</span></span>
<span class="line"><span>以动画方式创建组件</span></span>
<span class="line"><span>创建组件组</span></span>
<span class="line"><span>销毁组件</span></span>
<span class="line"><span>以动画方式销毁组件</span></span>
<span class="line"><span>添加冲击力的作用给组件</span></span></code></pre></div><h3 id="_3-2-状态开关" tabindex="-1">3.2 状态开关 <a class="header-anchor" href="#_3-2-状态开关" aria-label="Permalink to &quot;3.2 状态开关&quot;">​</a></h3><p><em>[图片：动作-组件2]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>设置公告牌字体大小</span></span>
<span class="line"><span>设置组件所属玩家</span></span>
<span class="line"><span>设置组件可点击</span></span>
<span class="line"><span>设置组件是否可拖动     ← 拖拽开关</span></span>
<span class="line"><span>设置组件拖动平面</span></span>
<span class="line"><span>设置麻将/扑克显示</span></span>
<span class="line"><span>设置组件可攀爬</span></span>
<span class="line"><span>设置场景排行榜分数     ← 计分</span></span>
<span class="line"><span>设置组件当前健康值</span></span></code></pre></div><h3 id="_3-3-变换与物理" tabindex="-1">3.3 变换与物理 <a class="header-anchor" href="#_3-3-变换与物理" aria-label="Permalink to &quot;3.3 变换与物理&quot;">​</a></h3><p><em>[图片：动作-组件3]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>设置组件坐标           ← 松手落位</span></span>
<span class="line"><span>设置组件旋转</span></span>
<span class="line"><span>设置物体是否可抓举</span></span>
<span class="line"><span>设置组件模型显示/隐藏</span></span>
<span class="line"><span>设置组件物理碰撞开启/关闭</span></span>
<span class="line"><span>设置缩放大小</span></span>
<span class="line"><span>修改缩放大小</span></span>
<span class="line"><span>造成伤害</span></span></code></pre></div><h3 id="_3-4-运动器-施力核心" tabindex="-1">3.4 运动器（施力核心） <a class="header-anchor" href="#_3-4-运动器-施力核心" aria-label="Permalink to &quot;3.4 运动器（施力核心）&quot;">​</a></h3><p><em>[图片：动作-组件4]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>激活表现器 / 禁用表现器</span></span>
<span class="line"><span>添加力的作用给组件</span></span>
<span class="line"><span>添加直线运动器</span></span>
<span class="line"><span>添加直线运动给受力组件</span></span>
<span class="line"><span>添加圆周运动给受力组件</span></span>
<span class="line"><span>添加圆周运动器</span></span></code></pre></div><blockquote><p>对应注册表里的 <code>apply_impact_force</code> / <code>add_linear_motor</code> / <code>add_circle_motor</code> / <code>enable_motor</code>。UI 有「给组件」和「给<strong>受力</strong>组件」两套措辞 —— 后者才是对物理体生效的。</p></blockquote><h3 id="_3-5-皮肤与染色" tabindex="-1">3.5 皮肤与染色 <a class="header-anchor" href="#_3-5-皮肤与染色" aria-label="Permalink to &quot;3.5 皮肤与染色&quot;">​</a></h3><p><em>[图片：动作-组件5]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>设置组件皮肤ID / 设置组件槽位皮肤ID / 设置组件多槽位皮肤开关</span></span>
<span class="line"><span>设置组件染色区域颜色 / 设置组件槽位染色区域颜色</span></span></code></pre></div><hr><h2 id="_4-条件面板" tabindex="-1">4. 条件面板 <a class="header-anchor" href="#_4-条件面板" aria-label="Permalink to &quot;4. 条件面板&quot;">​</a></h2><h3 id="_4-1-通用" tabindex="-1">4.1 通用 <a class="header-anchor" href="#_4-1-通用" aria-label="Permalink to &quot;4.1 通用&quot;">​</a></h3><p><em>[图片：条件-通用]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>拥有标签</span></span>
<span class="line"><span>非 / 或 / 与</span></span>
<span class="line"><span>比较</span></span>
<span class="line"><span>对象存在</span></span>
<span class="line"><span>自定义属性存在</span></span>
<span class="line"><span>当前是否处于录音状态</span></span>
<span class="line"><span>是否被击败</span></span>
<span class="line"><span>是否可以复活</span></span>
<span class="line"><span>游玩环境判断</span></span></code></pre></div><h3 id="_4-2-组件" tabindex="-1">4.2 组件 <a class="header-anchor" href="#_4-2-组件" aria-label="Permalink to &quot;4.2 组件&quot;">​</a></h3><p><em>[图片：条件-组件]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>组件是否可点击</span></span>
<span class="line"><span>组件是否可拖动</span></span>
<span class="line"><span>是否在强制运动</span></span>
<span class="line"><span>是否可以无限复活</span></span>
<span class="line"><span>是否显示模型</span></span>
<span class="line"><span>是否开启物理</span></span>
<span class="line"><span>是否处于魂蛋模式</span></span>
<span class="line"><span>是否乘坐载具</span></span></code></pre></div><hr><h2 id="_5-取值面板" tabindex="-1">5. 取值面板 <a class="header-anchor" href="#_5-取值面板" aria-label="Permalink to &quot;5. 取值面板&quot;">​</a></h2><h3 id="_5-1-通用" tabindex="-1">5.1 通用 <a class="header-anchor" href="#_5-1-通用" aria-label="Permalink to &quot;5.1 通用&quot;">​</a></h3><p><em>[图片：取值-通用]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>组件皮肤ID / 获取标签</span></span>
<span class="line"><span>获取路径中的路点向量 / 获取路径</span></span>
<span class="line"><span>列表取值 / 复制列表 / 列表中随机取值（动画预设等）</span></span>
<span class="line"><span>权重池中随机取一个值 / 权重池中随机取值</span></span></code></pre></div><h3 id="_5-2-组件-几何量" tabindex="-1">5.2 组件（几何量） <a class="header-anchor" href="#_5-2-组件-几何量" aria-label="Permalink to &quot;5.2 组件（几何量）&quot;">​</a></h3><p><em>[图片：取值-组件]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>获取组件当前健康值 / 获取组件最大健康值</span></span>
<span class="line"><span>获取组件位置        ← 弹弓算向量必用</span></span>
<span class="line"><span>获取无实体单位位置</span></span>
<span class="line"><span>获取组件缩放</span></span>
<span class="line"><span>获取组件旋转</span></span>
<span class="line"><span>获取组件指定朝向</span></span>
<span class="line"><span>获取射线检测首个组件  ← 射线检测可用</span></span>
<span class="line"><span>获取绑定父组件 / 获取角色绑定的所有子组件</span></span>
<span class="line"><span>获取组件名称 / 获取组件所属玩家</span></span></code></pre></div><hr><h2 id="_6-控制面板" tabindex="-1">6. 控制面板 <a class="header-anchor" href="#_6-控制面板" aria-label="Permalink to &quot;6. 控制面板&quot;">​</a></h2><p><em>[图片：控制]</em></p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>重复执行</span></span>
<span class="line"><span>如果/否则</span></span>
<span class="line"><span>如果/否则（多分支）</span></span>
<span class="line"><span>遍历列表</span></span>
<span class="line"><span>遍历整数</span></span>
<span class="line"><span>遍历表格的行 / 遍历表格的列</span></span></code></pre></div><hr><h2 id="_7-与注册表的三处对账差异" tabindex="-1">7. 与注册表的三处对账差异 <a class="header-anchor" href="#_7-与注册表的三处对账差异" aria-label="Permalink to &quot;7. 与注册表的三处对账差异&quot;">​</a></h2><table tabindex="0"><thead><tr><th>项</th><th>注册表推断</th><th>UI 实测</th><th>结论</th></tr></thead><tbody><tr><td>碰撞事件</td><td><code>任意组件发生碰撞开始</code>（按 455 事件列表推测）</td><td>只有 <code>指定组件发生碰撞</code>；通用检测靠 <code>触发区域</code> 的「进出」事件</td><td><strong>修正</strong>：P0 必须改用触发区域</td></tr><tr><td>拖拽起止</td><td><code>指定组件被点击开始 / 结束</code></td><td><code>指定组件互动按钮被按下</code> / <code>指定组件被松开</code> / <code>指定组件被点击</code></td><td><strong>修正</strong>：用前两个做拖拽</td></tr><tr><td>施力</td><td><code>apply_impact_force</code> / <code>apply_force_at_world_point</code></td><td><code>添加力的作用给组件</code> / <code>添加冲击力的作用给组件</code> / <code>添加直线运动给受力组件</code></td><td><strong>一致</strong>，且 UI 区分「组件 / 受力组件」</td></tr></tbody></table><p>其余关键结论<strong>全部得到验证</strong>：</p><ul><li>没有「运行时改材质」积木（材质仍只能在组件属性里设）。</li><li>没有「关节断裂回调」积木。</li><li>有「简易子弹」封装事件（击中任意对象 / 到达目标点），可作为弹弓之外的备选发射方案。</li><li><code>设置场景排行榜分数</code> 与 <code>设置组件当前健康值</code> 可直接做计分与破坏。</li></ul><hr><h2 id="_8-对-p0-操作卡的直接改写" tabindex="-1">8. 对 P0 操作卡的直接改写 <a class="header-anchor" href="#_8-对-p0-操作卡的直接改写" aria-label="Permalink to &quot;8. 对 P0 操作卡的直接改写&quot;">​</a></h2><p>原来的 <code>T_Shoot</code> / <code>T_Hit</code> 两组按下表替换（<code>workshop-p0-card.md</code> 已同步更新）：</p><table tabindex="0"><thead><tr><th>原写法</th><th>改为</th></tr></thead><tbody><tr><td>事件：组件被松开（弹弓模型）</td><td>事件：<strong>指定组件被松开</strong>（绑定弹弓模型）</td></tr><tr><td>取值：取松开坐标</td><td>取值：<strong>获取组件位置</strong>（弹弓模型）− 常量锚点坐标 = 拉伸向量</td></tr><tr><td>动作：施加力</td><td>动作：<strong>添加力的作用给组件</strong>（方向=拉伸反方向，力度=拉伸长度×系数）</td></tr><tr><td>事件：任意组件发生碰撞开始</td><td>事件：<strong>物品进出指定触发区域</strong>（塔块区）/ <strong>角色/生物进出指定触发区域</strong>（猪区）</td></tr><tr><td>动作：destroy_unit</td><td>动作：<strong>造成伤害</strong> 或 设置组件当前健康值→0，配合 <strong>销毁组件</strong></td></tr></tbody></table><hr><h2 id="_9-环境侧踩坑-复现用" tabindex="-1">9. 环境侧踩坑（复现用） <a class="header-anchor" href="#_9-环境侧踩坑-复现用" aria-label="Permalink to &quot;9. 环境侧踩坑（复现用）&quot;">​</a></h2><table tabindex="0"><thead><tr><th>现象</th><th>原因</th><th>处理</th></tr></thead><tbody><tr><td>进编辑器瞬间闪退回桌面，日志 <code>livelock: Z 600.000s … [kill]</code></td><td>Android 的 <strong>llkd</strong>（<code>/system/bin/llkd</code>）把卡在不可中断态的进程杀掉</td><td><code>adb root</code> 后 <code>kill -STOP &lt;llkd pid&gt;</code>，把守护进程挂起（<code>ps</code> 状态变 <code>TL</code>）；否则每次加载编辑器 10 分钟内必被杀</td></tr><tr><td>登录页静置约 10 分钟被踢</td><td>同一 llkd 机制</td><td>同上</td></tr><tr><td>frida-server 常驻 27042 端口</td><td>网易反作弊在进对局时检测，直接杀进程</td><td>采集阶段结束后 <code>kill -9 frida-server</code></td></tr><tr><td>每次崩溃后需重新登录</td><td>会话未持久化</td><td>登录面板有「常用」账号，点红色「登录」可直接复用</td></tr></tbody></table><hr><h2 id="_10-证据索引" tabindex="-1">10. 证据索引 <a class="header-anchor" href="#_10-证据索引" aria-label="Permalink to &quot;10. 证据索引&quot;">​</a></h2><p>全部截图在 <code>out/shots/workshop-ui/</code>（24 张，1280×720 原始分辨率）：</p><table tabindex="0"><thead><tr><th>文件</th><th>内容</th></tr></thead><tbody><tr><td><code>01-create-map.png</code></td><td>创建地图：模板分类与「空白地图」详情</td></tr><tr><td><code>02-edit-mode.png</code></td><td>选择编辑模式：精简 / 普通</td></tr><tr><td><code>03-editor-main.png</code></td><td>编辑器主界面（工具栏 + 左右侧栏）</td></tr><tr><td><code>04-more-menu.png</code></td><td>「更多」面板：蛋码 / 事件管理 / 规则设置 / 表格编辑器</td></tr><tr><td><code>05-dancode-canvas.png</code></td><td>蛋码画布与默认「游戏初始化」示例</td></tr><tr><td><code>06</code>–<code>10</code></td><td>事件面板：通用 / 游戏 / 组件 / 角色生物 / 触发区域</td></tr><tr><td><code>11</code>–<code>16</code></td><td>动作面板：通用 / 组件 5 屏</td></tr><tr><td><code>17</code>–<code>19</code></td><td>条件面板</td></tr><tr><td><code>20</code>–<code>23</code></td><td>取值面板</td></tr><tr><td><code>24</code></td><td>控制面板</td></tr></tbody></table>`,88)])])}const g=s(t,[["render",d]]);export{b as __pageData,g as default};
