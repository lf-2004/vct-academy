/* ============================================================
   无畏契约教学攻略网站 - 主脚本
   模块数据管理 · 交互逻辑 · 导航控制
   ============================================================ */

(function () {
  'use strict';

  /* ==================== 教学模块数据 ====================
     每个模块包含:
     - id: 唯一标识 (用于路由/锚点)
     - name: 模块名称
     - icon: emoji/SVG 图标
     - category: 分类 (basic / advance / system / game-sense)
     - desc: 简短描述
     - tags: 标签列表
     - sections: 预留的子章节 (后期填充内容时扩展)
     - contentPlaceholder: 面板内显示的占位提示
     ======================================================= */
  var MODULES = [
    {
      id: 'peripherals',
      name: '外设选择',
      icon: '🖱️',
      category: 'basic',
      desc: '显示器、鼠标、鼠标垫、键盘、耳机的选择标准与推荐，找到最适合你的装备组合',
      tags: ['显示器', '鼠标', '鼠标垫', '键盘', '耳机'],
      sections: [
        { title: '显示器选择', content: '<p>无畏契约作为竞技FPS，显示器直接决定了你的视觉信息输入质量。2025-2026年显示器技术更新迅速，选对显示器就是给自己加硬件Buff。核心指标优先级：刷新率 > 响应时间 > 面板类型 > DyAc/插黑帧技术。</p><h4>一、刷新率：越高越好，但有阶梯</h4><p>刷新率=每秒画面更新次数，直接决定画面流畅度和你的反应窗口。越高，敌人移动越平滑，拉枪时越容易看清目标。</p><ul><li><strong>144Hz</strong> — 竞技入门级。如果你还在用60Hz/75Hz，升级到144Hz是质的飞跃，画面流畅度提升非常明显。</li><li><strong>240Hz</strong> — 当前主流竞技选择。性价比最高的高刷方案，流畅度和响应速度已经能满足绝大多数玩家的需求。代表型号：<strong>ZOWIE XL2546X</strong>，DyAc 2技术加持，动态清晰度极强。</li><li><strong>360Hz</strong> — 高分段进阶选择。240Hz到360Hz的提升不如144到240明显，但在快速拉枪时仍能感受到更清晰的运动画面。代表：ROG PG248QP。</li><li><strong>540Hz/600Hz</strong> — 目前刷新率天花板，适合追求极致帧率的高端玩家。代表型号：<strong>ZOWIE XL2586X+（600Hz）</strong>，但对显卡和CPU压力巨大，需要高端配置才能驱动。</li></ul><p>注意：600Hz不是你跑600帧才有用，只要帧率高于显示器刷新率就有收益，300帧在600Hz上比300帧在240Hz上流畅。刷新率越高，屏幕撕裂越不可感知。</p><h4>二、响应时间</h4><p>GTG响应时间越低，拖影越少。厂家标注的"1ms"通常是MPRT（插黑帧实现的视觉1ms），<strong>实际GTG灰阶响应才是真指标</strong>。TN面板可以做到0.5ms GTG，OLED可以做到0.03ms，IPS顶级型号大概2-3ms GTG。响应速度直接关系到快速拉枪时画面是否干净。</p><h4>三、面板类型：竞技优先级</h4><ul><li><strong>TN（Twisted Nematic）</strong> — 响应速度之王。最新的600Hz/750Hz面板都是TN，因为只有TN能在极限刷新率下保持超低响应。代表：ZOWIE XL2586X+（600Hz DyAc 2）。色彩一般、可视角度窄，但纯竞技场景无人能及。职业选手首选。</li><li><strong>OLED</strong> — 0.03ms响应碾压一切。对比度无限、黑色纯净、色彩顶级。但当前OLED最高刷新率在480Hz左右，纯Hz竞赛不如现阶段旗舰TN。代表：LG 27GX790A（480Hz OLED）、ROG PG27AQDP（480Hz OLED）。刷新率追上TN之前，纯竞技极限略逊。</li><li><strong>Fast IPS / Nano IPS</strong> — 全球普及率最高的面板。色彩好、可视角度广、技术成熟。超高刷IPS目前能做到360Hz-480Hz，响应速度进步巨大但追不上TN和OLED。适合日常+游戏兼顾。</li><li><strong>VA</strong> — 直接跳过。响应慢，拖影多，打竞技就是给自己加难度。</li></ul><h4>四、TN vs OLED：现阶段怎么选</h4><p>这是个热门争议。聊清楚：如果你的目标是打到高分段甚至职业，<strong>现阶段选顶级TN（240Hz+ DyAc 2）</strong>。如果娱乐+竞技兼顾、偶尔玩3A，那就OLED。TN在这个阶段唯一的劣势是观感体验不够漂亮，但在动态清晰度、延迟表现上依然是王者。OLED未来可期，只要刷新率追上TN，OLED会是最优解。</p><h4>五、DyAc / ULMB 2 / ELMB：背光频闪技术</h4><p>ZOWIE的DyAc 2是目前FPS圈公认最强的动态画面清晰技术。原理是在每帧画面之间插入黑帧，大幅降低视觉残影。ULMB 2（NVIDIA）和ELMB（ASUS）同理。开启后画面会变暗一些，但运动清晰度的提升是肉眼可见的——对跟枪、预瞄有巨大帮助。如果你买带这些技术的显示器（如XL2586X+），<strong>一定要开DyAc 2的高档模式</strong>。</p><h4>六、尺寸与分辨率</h4><p>竞技答案不变：<strong>24-25寸 + 1080P</strong>。这个组合保证了视野集中、无需大幅转头、帧率最高。27寸2K是兼顾日用和3A的选择，但对显卡要求更高、整块屏幕信息量更大需要更多眼动。职业选手99%用24-25寸1080P。</p><h4>七、最后总结</h4><ul><li>想上分就别犹豫，搞一台高刷TN，ZOWIE XL2546X（240Hz）或XL2586X+（600Hz）都是竞技利器</li><li>预算充足想尝鲜，600Hz旗舰TN代表了当前面板技术天花板</li><li>日常+游戏都玩，高端OLED或Fast IPS是更均衡的选择</li><li>不管买什么，到手第一件事：关闭FreeSync/G-Sync（竞技场景不适用），开启DyAc/ULMB（如果有）</li></ul>' },
        { title: '鼠标选择', content: '<p>鼠标是FPS玩家最重要的外设，没有之一。你的所有瞄准意图最终都要通过鼠标传递到屏幕上。选错鼠标，再好的天赋也发挥不出来。选鼠标的优先级：模具形状 > 重量 > 传感器 > 其他。</p><h4>一、模具形状：最重要，没有之一</h4><p>鼠标模具直接决定你的握姿能否自然发力。一款模具适合别人不一定适合你，因为每个人的手长、手宽、握姿都不同。判断标准很简单——握上去之后手指和手掌没有不自然的挤压感或架空感，就是对的模具。</p><p>三种握姿对应的模具特征：</p><ul><li><strong>趴握（Palm Grip）</strong> — 手掌完全贴合鼠标背面，适合高背、饱满的右手人体工学鼠。代表：ZOWIE EC系列、Razer DeathAdder V3 Pro、VXE R1 Pro。</li><li><strong>抓握（Claw Grip）</strong> — 手掌根部接触鼠标，指尖和掌根形成夹持。适合中等高度、尾部有一定支撑的对称鼠。代表：Logitech G Pro X Superlight、Endgame Gear OP1、ZOWIE ZA系列。</li><li><strong>指握（Fingertip Grip）</strong> — 仅指尖接触鼠标，手掌完全不碰。适合短小低背的鼠标，极致灵活但稳定性依赖指力。代表：Razer Viper Mini、WLmouse Beast X、G-Wolves Hati。</li></ul><p>不知道怎么选的，去实体店摸，或者买来试。模具不对，一切白搭。</p><h4>二、传感器：别再看DPI数字了</h4><p>2025-2026年主流旗舰传感器性能已经严重过剩，你根本用不到极限。认准这几颗就够：</p><ul><li><strong>PAW3950 / PAW3950 Ultra</strong> — 目前无线鼠标的顶级传感器，速度750IPS、加速度50G、DPI最高42000。代表型号：ATK X1、VXE R1、Lamzu Maya X。绝大多数国产3395/3950鼠标性能已追平甚至超越大厂。</li><li><strong>PAW3395</strong> — 前代旗舰，依然够用。大部分国产高性价比鼠标都在用这颗。</li><li><strong>Logitech HERO 2</strong> — Logitech自研，功耗控制极强，续航碾压。性能参数不如3950但实际使用中感知不到差异。代表：GPW4、G Pro X Superlight 2。</li><li><strong>Razer Focus Pro 35K</strong> — Razer订制，性能顶级。代表：DeathAdder V3 Pro、Viper V3 Pro。</li></ul><p><strong>结论：3395以上随便买，传感器不是瓶颈。</strong></p><h4>三、重量：轻不是信仰，适合才是</h4><p>2024-2026年鼠标轻量化是绝对趋势，但不代表越轻越好。无畏契约这种需要微控和稳定性的游戏，极轻鼠标可能导致过度修正：</p><ul><li><strong>40-50g</strong> — 极致轻量。指握玩家首选，手腕负担最小。但趴握玩家可能会觉得飘。代表：WLmouse Beast X（39g）、Finalmouse ULX。</li><li><strong>50-65g</strong> — 甜区。绝大多数职业选手都在这个区间。轻但不飘，稳但不重。代表：GPX Superlight 2（60g）、Viper V3 Pro（54g）、ATK X1（49g）。</li><li><strong>65-80g</strong> — 控制型。趴握/手臂流玩家可以考虑偏重一点的鼠标获得更稳定的控制力。代表：ZOWIE EC-CW系列（约75g）、VXE R1 Pro Max。</li></ul><p>我个人的建议：无畏契约玩家优先选 <strong>50-65g区间</strong>。太轻容易微控过度，太重影响大范围拉枪。</p><h4>四、无线 vs 有线：2026年不用纠结</h4><p>2.4G无线延迟已经做到和有线无差异。主流鼠标都支持4K甚至8K回报率，延迟低到微秒级别。唯一需要注意的是无线充电底座/充电线的便利性。ZOWIE依然坚持有线（XL系列鼠标），但那是因为部分职业选手的习惯偏好，不代表有线更强。推荐无脑选无线。</p><h4>五、回报率：必须开高</h4><p>1000Hz回报率已经是最低标准。如果你的鼠标支持4K（4000Hz），<strong>直接开到4K</strong>。配合你的高刷显示器（360Hz+），光标轨迹更平滑、输入延迟更低。8K回报率目前CPU占用较大，稳定性不如4K，暂不建议。</p><h4>六、脚贴和鼠标垫的配合</h4><p>脚贴材质直接决定滑动阻力。PTFE（特氟龙）是标配，玻璃脚贴更滑但磨损快。控制型鼠标垫配滑脚贴、速度型鼠标垫配涩脚贴是常见搭配。后面鼠标垫章节会详细展开。</p><h4>七、具体推荐</h4><p>按预算直给，不废话：</p><ul><li>预算充足一步到位：<strong>Logitech GPX Superlight 2</strong> 或 <strong>Razer Viper V3 Pro</strong>，不会错的选择，职业选手使用率最高。</li><li>性价比之王：<strong>ATK X1 系列</strong> 或 <strong>VXE R1 Pro</strong>，国产卷王，200-300块给你旗舰体验。PAW3950 + 4K接收器一步到位。</li><li>人体工学趴握专用：<strong>ZOWIE EC2-CW</strong>（无线版）或 <strong>Razer DeathAdder V3 Pro</strong>，右手人体工学标杆。</li><li>对称抓握/指握：<strong>Endgame Gear OP1 8K</strong>、<strong>WLmouse Beast X</strong>（镁合金镂空，39g极致轻量）。</li><li>预算有限入门：<strong>VXE R1</strong>（99元起）、<strong>Darmoshark M3</strong>，3395传感器不到200元。</li></ul><p>最后强调一句：鼠标是非常个人的设备，别人的推荐只是缩小你的选择范围。真正适合你的鼠标，握上去就知道。</p>' },
        { title: '鼠标垫搭配', content: '<p>鼠标垫是鼠标的"舞台"，直接决定你滑动时的阻力和制动距离。无畏契约这种需要精确定位、频繁急停的竞技FPS，鼠标垫选对了，微调手感提升立竿见影。</p><h4>一、材质分类：三大类，手感完全不同</h4><p><strong>1. 布垫（Cloth Pad）— 绝对主流</strong></p><p>布垫分为粗面（糙面）和细面（顺滑面）两种。编织工艺和表面纹理决定滑度和控制力：</p><ul><li><strong>粗面垫（糙面/Textured）</strong> — 表面有明显的编织纹理，指尖划过能感觉到颗粒感。优点是启动摩擦力清晰，控制力强，微调时不容易滑过头。缺点是顺滑度不如细面，皮肤摩擦大、长时间使用手腕可能不适。代表：ZOWIE G-SR-SE（细粗面偏向）、LGG Saturn Pro、Artisan 零（粗面偏中性）。</li><li><strong>细面垫（Smooth）</strong> — 表面细腻平整，滑动手感顺滑均匀。启动和制动之间过渡自然，皮肤摩擦小。缺点是寿命不如粗面垫，汗手影响大。代表：Artisan 雷电（Raiden）、LGG Neptune Pro、X-raypad AC Pro。</li></ul><p><strong>2. 玻璃垫（Glass Pad）— 速度天花板</strong></p><p>玻璃垫是近年FPS圈最热的品类。表面完全平滑，摩擦力极低，启动几乎零阻力。优点：速度快到离谱、不受湿度影响、一擦就干净、寿命永久。缺点：脚贴磨损极快（几周就得换）、需要极强的手指微控能力、冬天手冷时贴上去酸爽、价格贵。代表：Pulsar Superglide、Razer Atlas、Wraith Cosmic Glass。</p><p>玻璃垫适合谁？指握+轻量鼠标+高灵敏度玩家，追求极致灵活和最小阻力。无畏契约玩家慎重——微调容易滑过头，需要适应期。</p><p><strong>3. 涂层垫 / 混合垫（Hybrid）— 夹在中间</strong></p><p>在布垫表面覆涂特殊涂层（或采用Cordura等非传统面料），滑度一般高于普通布垫但低于玻璃垫。缺点：涂层会磨损，手感随使用时间变化。代表：ZOWIE G-SR-SE（涂层布垫）、Endgame Gear MPC（Cordura）。</p><h4>二、滑度分级：从涩到滑完整排列</h4><p>以下按启动摩擦力从大到小（涩→滑）排列，帮你快速定位适合自己的滑度：</p><table style="width:100%;border-collapse:collapse;margin:8px 0;font-size:0.85rem;"><tr style="background:rgba(255,70,85,0.08);"><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">级别</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">滑度</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">启动阻力</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">制动距离</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">适合场景</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">代表型号</th></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">1</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>极涩垫</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">大</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">最短</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">纯控制、大范围手臂流</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">ZOWIE G-SR、LGG Jupiter Pro</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">2</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>涩垫</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">较大</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">短</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">精确微控、低灵敏度</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">ZOWIE G-SR II、Vaxee PA</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">3</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>中性偏涩</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">中等偏大</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">中短</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">控制为主兼顾小范围流畅</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">LGG Saturn Pro、Artisan 零 Soft</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">4</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>中性垫</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">中等</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">中等</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">启动与制动均衡，万金油</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">Artisan 零 Mid、Razer Gigantus V2</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">5</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>中性偏滑</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">中等偏小</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">中长</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">流畅拉枪兼顾一定控制</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">LGG Neptune Pro、Artisan 雷电 XSoft</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">6</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>滑垫</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">小</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">长</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">高速拉枪、跟枪、高灵敏度</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">Artisan 雷电 Mid、X-raypad AC Pro</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">7</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>极滑垫</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">极小</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">最长</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">极致灵活、指尖微控高手</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">Pulsar Superglide（玻璃）、Razer Atlas（玻璃）</td></tr></table><h4>三、无畏契约怎么选？按灵敏度来</h4><p>无畏契约以精确爆头为准，控制力是第一优先级。根据你的灵敏度(eDPI)快速定位：</p><ul><li><strong>低灵敏度（eDPI < 250）</strong> — 手臂流大范围拉枪。推荐<strong>中性偏涩到中性垫</strong>（级别3-4）。启动快、制动短，大范围转身后用微控定位。代表：LGG Saturn Pro、Artisan 零 Soft。</li><li><strong>中等灵敏度（eDPI 250-400）</strong> — 手腕+手臂混合。推荐<strong>涩垫到中性垫</strong>（级别2-4）。提供足够的制动支撑，又不阻碍手腕灵活微调。代表：ZOWIE G-SR II、Vaxee PA。</li><li><strong>高灵敏度（eDPI > 400）</strong> — 纯手腕/指握微控。推荐<strong>涩垫或极涩垫</strong>（级别1-2），利用高摩擦力抑制高灵敏度带来的过度移动。代表：ZOWIE G-SR。</li></ul><p>如果你是高灵敏度（>400 eDPI）就别碰滑垫和玻璃垫了，微控根本刹不住。</p><h4>四、底胶硬度：软底 vs 硬底</h4><p>同样表面滑度，底胶硬度也会改变手感：</p><ul><li><strong>XSoft / Soft</strong> — 软底。下压鼠标时鼠标会轻微陷入垫面，增加接触面积，带来额外制动力。喜欢"按下去停住"手感的选择软底。</li><li><strong>Mid / Firm</strong> — 硬底。表面一致性更好，滑度更均匀。追求手感稳定的选手首选。</li></ul><p>Artisan系列通过Soft/Mid/XSoft区分硬度，买的时候注意后缀。</p><h4>五、湿度与耐用性</h4><p>布垫最大的敌人是湿度。南方潮湿地区，布垫吸湿后滑度明显下降，手感发黏。解决方案：</p><ul><li>选抗湿性好的垫子：Artisan系列、LGG Pro系列、Cordura材质垫</li><li>直接上玻璃垫（完全不受湿度影响）</li><li>定期清洗布垫（温水+中性洗涤剂，阴干）</li></ul><p>玻璃垫的缺点反过来——脚贴磨损飞快，可能两到三周就要换一副。</p><h4>六、最终推荐</h4><ul><li><strong>无畏契约入门首选</strong>：LGG Saturn Pro（中性偏涩，万能垫，性价比极高）或 Artisan 零 Soft（日系顶配，最受职业选手欢迎的垫子之一）</li><li><strong>控制优先</strong>：ZOWIE G-SR II 或 Vaxee PA，经典涩垫，瓦区老派选手最爱</li><li><strong>追求极致速度</strong>：Artisan 雷电 Mid 或 Pulsar Superglide 玻璃垫——前提是你有足够的手指控制力</li><li><strong>国产高性价比</strong>：ESP Tiger QingSui / LingLong 系列、X-raypad AC Pro，百元价位体验接近Artisan</li></ul>' },
        { title: '键盘选择', content: '<p>键盘在FPS外设中优先级低于鼠标和鼠标垫，但无畏契约频繁的急停、技能释放、静步控制对键盘响应有明确要求。核心指标：触发机制 > 按键手感 > 尺寸布局。</p><h4>一、磁轴（Rapid Trigger）：2026年无畏契约标配</h4><p>磁轴（霍尔效应轴）是当前键盘领域最大的技术变革。传统机械轴需要按键回弹到固定触发点才能再次触发，而磁轴通过磁场感应按键位置，支持 <strong>Rapid Trigger（快速触发）</strong>——按键开始回弹的瞬间就能再次按下触发，无需回到固定复位点。</p><p>这对无畏契约意味着什么？急停效率直接上一个台阶。传统机械轴急停（松开A按D）存在微小的时间窗口损耗，磁轴几乎消除了这个窗口。职业选手已经在全面切换磁轴。</p><p><strong>推荐型号：</strong></p><ul><li><strong>Wooting 80HE / 60HE+</strong> — 磁轴鼻祖，驱动最成熟（Wootility），Rappy Snappy按键优先级功能独一档。80HE是75%布局，60HE+是小布局。价格偏贵但无可替代。</li><li><strong>ATK RS7 / RS6</strong> — 国产磁轴卷王，性能和Wooting差距极小，价格直接砍半。Rapid Trigger + 可调触发点 + 8K回报率。性价比首选。</li><li><strong>DrunkDeer A75 / G65</strong> — 另一个国产品牌，磁轴调教成熟，价格更亲民。</li></ul><h4>二、传统机械轴：不是不能用</h4><p>磁轴是趋势，但一把好的机械键盘完全够打瓦。核心关注两点：</p><ul><li><strong>线性轴 > 段落轴</strong> — 竞技FPS选线性轴（红轴、银轴、黄轴），直上直下没有段落感，快速连按更顺畅。段落轴（青轴、茶轴）适合打字不适合游戏。</li><li><strong>短键程触发</strong> — 触发键程越短越好，银轴（1.2mm触发）优于红轴（2mm触发），能让你急停响应快几毫秒。</li></ul><p>传统机械轴推荐：Cherry MX Speed Silver、Gateron 银轴 Pro、TTC 快银轴。</p><h4>三、键盘尺寸：越小越好（给鼠标留空间）</h4><p>无畏契约是低灵敏度游戏，手臂流玩家鼠标移动范围大。键盘必须给鼠标让出空间：</p><ul><li><strong>75% / 80%（TKL）</strong> — 最佳尺寸。保留F区和方向键，去掉了小键盘区，给鼠标腾出充足空间。代表：Wooting 80HE、Razer Huntsman V3 Pro TKL。</li><li><strong>60% / 65%</strong> — 极致小尺寸。更宽的鼠标移动空间，但缺少F区（技能快捷键可能受影响）。无畏契约技能按键不多，完全可行。代表：Wooting 60HE+、ATK RS6。</li><li><strong>全尺寸（100%）</strong> — 不推荐。小键盘区挤压鼠标空间，左侧到右侧跨度太大，斜键仙另算。</li></ul><h4>四、回报率</h4><p>和鼠标一样，键盘回报率越高输入延迟越低。选支持4000Hz或8000Hz回报率的键盘，在驱动里开到最高。Wooting和ATK都支持8K。</p><h4>五、键帽与高度</h4><p>原厂高度或OEM高度的PBT键帽即可。不建议用SA/XDA等过高或过平的键帽——过高增加手指移动距离，过平容易误触。PBT材质比ABS耐打油，手感持久。</p><h4>六、最终推荐</h4><ul><li><strong>不差钱一劳永逸</strong>：Wooting 80HE，磁轴天花板，用三年不过时</li><li><strong>高性价比</strong>：ATK RS7 Pro，国产磁轴标杆，一半价格八成功力</li><li><strong>预算入门</strong>：任意Cherry银轴/Gateron银轴机械键盘，200-300元够用</li><li><strong>机械轴时代遗老</strong>：如果你习惯传统机械键盘不想换，继续用就行，磁轴是锦上添花不是必需品</li></ul>' },
      { title: '耳机选择', content: '<p>无畏契约的音频系统是FPS中最复杂的之一——脚步声、技能音效、枪声方向都需要精确的声场还原。选对耳机等于开了合法透视。</p><h4>一、核心指标：声场与结像 > 音质</h4><p>游戏耳机不看音质曲线，看的是空间定位能力：</p><ul><li><strong>声场（Soundstage）</strong> — 你能感知到的声音空间范围。声场大，你能听出敌人是在近点还是远点。开放式耳机声场天然优于封闭式。</li><li><strong>结像（Imaging）</strong> — 声音方向的精确度。结像好，你能准确判断敌人是在左前方还是左后方45度。这是听脚步的关键。</li><li><strong>分离度</strong> — 多个声音同时出现时（枪声+脚步+技能），你能分辨出每个声源的位置。</li></ul><h4>二、入耳式 vs 头戴式</h4><p><strong>头戴式：</strong>声场大、佩戴舒适、长时间使用不累。游戏耳机首选。开放式声场更好但会漏音（周围人听得到），封闭式隔音好但声场偏小。竞技推荐开放式。</p><p><strong>入耳式（IEM）：</strong>隔音极好，细节丰富，声场不如头戴式但定位精度极高。无畏契约职业圈使用率越来越高——赛事现场噪音大，入耳+隔音耳罩是标准配置。日常游戏头戴式更舒服，深夜或嘈杂环境入耳是神器。</p><h4>三、具体推荐</h4><p><strong>职业选手同款IEM：</strong></p><ul><li><strong>Truthear x Crinacle Zero：Blue / Red</strong> — 目前无畏契约职业圈普及率最高的入耳。双动圈，声场在IEM中算宽大，定位精准。两三百块，性价比碾压。</li><li><strong>Moondrop LAN</strong> — 声场规整、分离度好，听脚步非常清晰。佩戴舒适度高。</li><li><strong>7Hz Timeless</strong> — 平板振膜，细节极强，结像顶级。价格高一些但物有所值。</li></ul><p><strong>头戴式游戏耳机：</strong></p><ul><li><strong>Sennheiser HD 560S</strong> — 开放式，声场巨大、结像精准、戴着轻到忘记存在。非游戏耳机但打游戏极强。没有麦克风，需要另配。</li><li><strong>Beyerdynamic DT 900 Pro X</strong> — 德国老牌监听耳机，声场规整、细节变态。无畏契约职业圈头戴式标杆之一。</li><li><strong>HyperX Cloud III</strong> — 游戏耳机中的经典，封闭式，佩戴舒适、声音均衡不轰头。入门不踩雷。</li><li><strong>Razer BlackShark V2 Pro</strong> — 无线游戏耳机，THX空间音频，麦克风素质在游戏耳机中最好。</li></ul><h4>四、要不要"游戏耳机"？</h4><p>大部分"游戏耳机"把钱花在了RGB灯和虚拟7.1音效上，声音素质不如同价位监听/HiFi耳机。无畏契约不需要虚拟环绕——游戏引擎自带3D音频。你真正需要的是声场大、结像准的耳机。所以推荐清单里监听耳机的比例远高于游戏耳机。</p><h4>五、声卡/DAC</h4><p>如果你买了高阻抗监听耳机（如DT 900 Pro X），主板声卡可能推不动，需要外接DAC。入门选：FiiO KA5（便携）、Schiit Fulla（桌面）。如果你买的IEM或低阻抗耳机（如HD 560S），主板直推完全够用。</p><h4>六、HRTF与游戏内音频设置</h4><p>无畏契约内置HRTF音频，建议<strong>开启</strong>。HRTF模拟人耳接收声音的方式，提升前后方向的辨别能力。游戏内音频输出选"立体声"而不是"环绕声"，让HRTF做所有空间化处理。</p><h4>七、最终推荐</h4><ul><li><strong>想体验职业选手同款听声辩位</strong>：Truthear Zero：Blue 入耳，两百多块买不了吃亏</li><li><strong>头戴式竞技首选</strong>：Sennheiser HD 560S 或 Beyerdynamic DT 900 Pro X</li><li><strong>无线+麦克风一步到位</strong>：Razer BlackShark V2 Pro</li><li><strong>预算有限</strong>：7Hz Zero（50元价位入门IEM，听脚步已有质的提升）</li></ul><p>最后提醒：耳机只是硬件基础，真正让你"预判敌人位置"的是地图理解和游戏经验。别买了顶级耳机就以为能听全图——耳朵练出来才是真的。</p>' },
      ],
      contentPlaceholder: '从传感器类型、握持方式、重量、脚贴等多维度拆解外设选择逻辑，帮你找到最适合个人手型和操作习惯的装备搭配。'
    },
    {
      id: 'posture',
      name: '坐姿规范',
      icon: '🪑',
      category: 'basic',
      desc: '桌椅高度、屏幕距离、身体角度的科学规范，从源头减少疲劳和伤病',
      tags: ['桌椅高度', '屏幕距离', '身体角度', '人体工学'],
      sections: [
        { title: '桌椅高度标准', content: '<p>桌椅高度是坐姿的基石，调错了全身代偿，打久了腰酸背痛手腕疼。调整顺序：先调椅子，再调桌子，最后调屏幕。</p><h4>椅子高度</h4><p>坐下去，双脚平放地面（不要悬空、不要踮脚），大腿与地面平行或略向下倾斜。膝盖弯曲约90度，膝盖窝离椅子前缘2-3指宽。如果你的椅子没法调高度，脚踩不到地就垫个脚踏，这是硬需求。</p><h4>桌面高度</h4><p>手臂自然下垂，前臂平放在桌面上时，手肘弯曲角度应在<strong>90-100度</strong>之间。前臂与桌面平行，手腕不向上翘也不向下弯。桌面太高——耸肩膀，斜方肌紧张，手腕被迫上翘。桌面太低——弯腰驼背，颈椎前伸。电竞桌建议高度在<strong>68-75cm</strong>之间，可调高度桌最好，固定桌就调椅子来匹配。</p><h4>核心原则</h4><p>你坐着的时候，身体各关节应该呈现"开放角度"——骨盆略高于膝盖、腰背挺直有支撑、肩膀下沉放松、头部中立位。任何关节出现锐角（比如手腕弯着、脖子低着），都是长期伤病的隐患。每天打几个小时游戏，姿势不对就是慢性自杀。</p>' },
        { title: '屏幕距离与角度', content: '<p>屏幕的摆放位置直接影响你的视觉反应速度和颈部健康。无畏契约这种需要高度集中注意力的游戏，屏幕摆放对了等于变相提升反应时间。</p><h4>距离</h4><p>眼睛到屏幕的距离 = <strong>一臂距离（约50-70cm）</strong>。坐直后伸直手臂，指尖刚好碰到屏幕就是合适的距离。24寸1080P在这个距离下视野最集中，不需要转头就能覆盖整个屏幕。27寸可以适当拉远到60-80cm，但需要更多眼动。</p><h4>高度</h4><p>屏幕中心（或你瞄准时的视线焦点）应在<strong>眼睛水平线下方5-10度</strong>。人眼的自然注视方向是略向下倾斜的，让视线微微向下看屏幕中心是最舒服的状态。屏幕太高——抬头导致颈椎后侧紧张、眼睛干涩。屏幕太低——低头导致颈椎前屈、"乌龟脖"。</p><h4>角度</h4><p>屏幕<strong>垂直放置</strong>，略向后仰0-10度即可。不要大幅倾斜屏幕——无畏契约的水平面瞄准不需要特殊角度。确保屏幕正对脸部，不要歪着坐斜着看。</p><h4>环境光</h4><p>屏幕后方不要有强光源（别让屏幕背对窗户），屏幕前方不要有灯光直射眼睛。环境光应来自侧面，亮度不宜太暗——暗室看亮屏眼睛疲劳最快。建议屏幕后方放一盏灯条或台灯提供背景光。</p>' },
        { title: '手臂与手腕姿态', content: '<p>手臂和手腕的姿态是坐姿中最直接影响瞄准的环节。位置不对，你的瞄准上限就被姿势锁死了。</p><h4>前臂放置</h4><p>前臂的<strong>三分之一到二分之一</strong>应搭在桌面上，提供稳定支撑。整条手臂悬空——肩部持续发力会抖，定位不稳定。整条手臂全放桌上——活动范围受限，大角度拉枪转不过来。</p><h4>手腕高度</h4><p>手腕与桌面之间应有<strong>轻微空隙或刚好轻触</strong>，不要把手腕死死压在桌面上当支撑点。手腕压死——腕管压力增大，长期导致腕管综合征，且手腕活动范围被限制。最佳状态是前臂作为支撑，手腕悬空微浮，靠手指和前臂协同控制鼠标。</p><h4>手臂角度</h4><p>以鼠标为圆心，前臂与桌面形成的水平夹角应接近<strong>直线（170-180度）</strong>。如果你的键盘区挤压了鼠标空间导致手臂需要向外打开（远离身体），角度变小后肩膀外侧会持续紧张，拉枪时也容易受限。这就是为什么推荐小尺寸键盘——让手臂自然垂直放在身前。</p><h4>双肩平衡</h4><p>左手（键盘手）和右手（鼠标手）双肩应保持等高。很多玩家右肩比左肩低（因为右手要延伸到桌面右侧操作鼠标），导致脊柱侧弯。确保椅子扶手与桌面等高，或桌面足够大让双臂对称放置。双肩放松、下沉，不要耸肩。</p>' },
        { title: '常见错误坐姿', content: '<p>以下错误坐姿排名不分先后，每一条都是我亲眼见过无数玩家在犯的。你中几条？</p><h4>1. 翘二郎腿</h4><p>骨盆歪斜→腰椎侧弯→肩膀不等高→左右手操作不对称。打竞技必须双脚平放地面，骨盆稳定是全身的基座。</p><h4>2. 脖子前伸（乌龟脖）</h4><p>屏幕太远或太小，不自觉把头往前凑。颈椎承受的压力是正常姿态的3-5倍。长期后果：颈后大包（富贵包）、头痛、手臂发麻。</p><h4>3. 弯腰驼背</h4><p>椅子没腰靠或坐姿松懈，整个脊柱呈C形弯曲。腰椎间盘压力骤增，几小时后腰就酸到坐不住。解决方法：椅背调直，腰后垫一个腰靠，保持腰椎自然前凸。</p><h4>4. 手腕压死/手腕悬空过高</h4><p>两个极端——手腕死死压在桌面上磨来磨去（腕管压力爆表），或手腕悬空太高像弹钢琴（前臂疲劳，定位不稳）。正确做法：前臂支撑，手腕轻触或微浮。</p><h4>5. 椅子太高/太矮</h4><p>椅子太高→脚悬空→大腿后侧受压→下肢循环变差→腿麻。椅子太矮→手肘角度过小→手臂酸。调整到双脚平踩地面、膝盖90度。</p><h4>6. 屏幕偏左或偏右</h4><p>显示器没正对脸的中央，导致长期轻微转头。颈椎一侧肌肉持续紧张，可能诱发偏头痛。</p><h4>7. 长时不动（最容易被忽略）</h4><p>再完美的坐姿，连续3小时不动也会出问题。每45-60分钟站起来活动2分钟，转动脖子、耸肩、伸展手腕。身体是革命的本钱——你打一辈子游戏，别让伤病提前结束你的竞技生涯。</p>' }
      ],
      contentPlaceholder: '科学坐姿是长期竞技的基础保障。本模块详细讲解桌椅调节标准、身体各部位的正确角度，以及如何避免长期游戏带来的慢性损伤。'
    },
    {
      id: 'grip',
      name: '握姿技巧',
      icon: '✋',
      category: 'basic',
      desc: '详解趴握、前抓握、后抓握、抓趴、指握五种握姿，找到最适合你手型和发力习惯的鼠标控制方式',
      tags: ['趴握', '前抓握', '后抓握', '抓趴', '指握'],
      sections: [
        { title: '五种握姿详解', content: '<p>握姿是你和鼠标之间最直接的交互方式。卓威（ZOWIE）基于多年电竞外设研究和职业选手数据，将握姿归纳为五种基本类型。参照卓威那五张经典握姿图对号入座。</p><h4>第一种：趴握（Palm Grip）</h4><p><strong>特征：</strong>手掌从掌根到指尖<strong>完全贴合</strong>鼠标背面，掌心与鼠标背之间无空隙。手指自然舒展放在按键上，整只手"包裹"住鼠标。</p><p><strong>发力：</strong>手臂为主，手腕为辅。手指几乎不主动发力——只是固定鼠标，不负责移动。</p><p><strong>优点：</strong>稳定性天花板。长期使用疲劳度最低。定位一致性极好——手和鼠标是铁板一块。</p><p><strong>缺点：</strong>灵活性最低——手指被鼠标背撑住无法独立运动。垂直微调靠手腕/手臂。</p><p><strong>适合：</strong>低灵敏度手臂流（eDPI < 250），防守型/架枪型。代表选手：yay（瓦）、Boaster（瓦）、ZywOo（CS）。</p><h4>第二种：前抓握（Forward Claw Grip）</h4><p><strong>特征：</strong>手在鼠标上的位置<strong>整体靠前</strong>。手指弯曲幅度较小（偏舒展），指尖落在按键偏前端。手掌接触集中在鼠标中前部，尾部与掌根接触少甚至悬空。</p><p><strong>发力：</strong>手指微弯发力，手臂辅助。手指比趴握自由、比后抓握舒展。</p><p><strong>优点：</strong>手指相对舒展，长时间使用比后抓握舒服。手腕活动空间大。按键触发位置靠前，力臂长、反馈强。</p><p><strong>缺点：</strong>尾部支撑少，鼠标容易前后位移。对鼠标长度要求高——太短手指伸出鼠标前缘。</p><p><strong>适合：</strong>手偏大、喜欢手指舒展的玩家。需要长模具鼠标。代表型号：ZOWIE FK系列、Razer Viper系列。</p><h4>第三种：后抓握（Back Claw Grip）</h4><p><strong>特征：</strong>手在鼠标上的位置<strong>整体靠后</strong>。手指弯曲幅度最大（高弓形），指尖接近垂直按压按键。鼠标尾部深深嵌入掌根，手掌接触面积大。</p><p><strong>发力：</strong>手指高弓发力，爆发力最强。拉枪手臂移动，定位靠手指瞬间发力。</p><p><strong>优点：</strong>抓握中稳定性最高。手指独立性强但又不失控制力。是"灵活性与稳定性的最佳平衡点"。微控精度极高。flick爆发力五种握姿中最强。</p><p><strong>缺点：</strong>手指弓得厉害，疲劳最快。对鼠标尾部翘度要求高——尾部不够翘掌根无处安放。</p><p><strong>适合：</strong>追求控制力和精确定位的玩家。无畏契约"先瞄后射"风格完美适配。代表选手：TenZ（瓦）、s1mple（CS）、aspas（瓦）。代表型号：ZOWIE ZA系列、Endgame Gear OP1。</p><h4>第四种：抓趴（Palm-Claw Hybrid）</h4><p><strong>特征：</strong>介于趴握和后抓握之间。手掌中后部大面积贴合鼠标背，手指呈<strong>轻微弯曲</strong>（不像后抓握那么弓，也不像趴握那么平）。这是<strong>使用人数最多的握姿</strong>——很多人以为自己是趴握其实偏抓趴，以为自己是抓握其实也是抓趴。</p><p><strong>发力：</strong>手臂+手指混合发力。拉枪手臂主导，定位手指参与微调，不极端依赖任何单一部位。</p><p><strong>优点：</strong>趴握的稳定性 + 抓握的灵活性，两边都沾。门槛最低、最自然的握姿。长时间使用疲劳度适中。容错率最高——状态好状态差差距不大。</p><p><strong>缺点：</strong>两边都不极致——灵活不如后抓握，稳定不如趴握。如果你觉得自己"定位刚好差那么一点"又找不到原因，可能是抓趴的混合模型导致控制模式不够纯粹。</p><p><strong>适合：</strong>绝大多数玩家。不确定自己握姿的，大概率是抓趴。中等灵敏度（eDPI 200-350）。代表：大多数职业选手的握姿都在这个区间内的某种变体。</p><h4>第五种：指握（Fingertip Grip）</h4><p><strong>特征：</strong>仅<strong>五个指尖</strong>接触鼠标，手掌完全不碰鼠标。拇指和无名指/小指从两侧捏住，食指中指搭按键，整只手掌悬浮。</p><p><strong>发力：</strong>纯手指控制。所有移动靠手指推拉捏鼠标完成。自由度最高——鼠标可在手掌下方任意方向微动。</p><p><strong>优点：</strong>灵活性天花板。垂直定位最快——手指伸缩即调整。配合极轻鼠标（<50g），物理上限最高。</p><p><strong>缺点：</strong>稳定性最差——仅五个触点，高速拉枪脱手风险最大。疲劳最快。对鼠标尺寸重量最苛刻。</p><p><strong>适合：</strong>高灵敏度（>350 eDPI），追求极致灵活。轻量鼠标党。代表选手：Demon1（瓦）、nAts（瓦）。</p><h4>快速自判</h4><p>拍一张侧面照看三处：①手掌完全贴鼠标背→趴握；②手靠前+手指微弯→前抓握；③手靠后+手指高弓→后抓握；④手掌大部分贴+手指微弯→抓趴；⑤手掌完全不碰→指握。中间态很常见，不需要是"纯种"，找到接近的类型就行。</p>' },
        { title: '握姿与鼠标模具匹配', content: '<p>选鼠标的本质是让模具适配你的握姿：</p><h4>趴握 → 高背人体工学鼠</h4><p>鼠标背又高又饱满，填满掌心。右手人体工学最优。推荐：ZOWIE EC2-CW / EC3-CW、Razer DeathAdder V3 Pro、VXE R1 Pro。关键词：高背、饱满、右手工学。</p><h4>前抓握 → 长模具低背对称鼠</h4><p>手靠前需鼠标够长，低背不顶掌心。推荐：ZOWIE FK2-C / FK1-C、Razer Viper V3 Pro。关键词：长、低背、对称。</p><h4>后抓握 → 高尾部对称鼠</h4><p>尾部必须翘起来顶住掌根。ZA系列专门为此设计——最高点在尾部而非中部。推荐：ZOWIE ZA13-C / ZA12-C、Endgame Gear OP1 8K。关键词：高尾部、紧凑。</p><h4>抓趴 → 中高背对称鼠（百搭）</h4><p>最百搭的握姿，大多数对称鼠都能用。推荐：Logitech G Pro X Superlight 2、ATK X1、Lamzu Maya X。关键词：均衡、百搭。</p><h4>指握 → 短小低背极轻鼠</h4><p>越小越短越好，背高了碍事。推荐：WLmouse Beast X（39g）、G-Wolves Hati-S。关键词：短、低、极轻。</p><h4>自测法</h4><p>闭眼自然握鼠标30秒，睁眼看手的位置——这就是你的默认握姿。带着握姿去选模具，不要先买鼠标再拧手适应。</p>' },
        { title: '握姿对瞄准的影响与常见误区', content: '<p><strong>五种握姿在无畏契约中的表现：</strong></p><ul><li><strong>垂直微调（爆头线）</strong>：指握 ≈ 后抓握 > 抓趴 > 前抓握 > 趴握</li><li><strong>水平跟枪</strong>：趴握 > 抓趴 > 后抓握 > 前抓握 > 指握</li><li><strong>甩枪 flick</strong>：后抓握 > 抓趴 > 前抓握 ≈ 指握 > 趴握</li><li><strong>长时间稳定性</strong>：趴握 > 抓趴 > 前抓握 > 后抓握 > 指握</li></ul><h4>五个常见误区：</h4><p><strong>1. "某握姿最强，我要练成那样"</strong>——握姿是身体结构+多年习惯决定的，强行改等于重学瞄准。除非疼痛或麻木，否则别改。</p><p><strong>2. "职业选手都抓握"</strong>——趴握的yay拿过冠军，指握的Demon1也是顶级。五种握姿都有世界级选手。</p><p><strong>3. "指握上限最高"</strong>——上限高但稳定性最差。多数指握玩家实际表现不如同水平后抓握/抓趴稳定。</p><p><strong>4. "换个鼠标就能换握姿"</strong>——手会自动用最习惯的方式握新鼠标。模具适配握姿，不改变握姿。</p><p><strong>5. "手腕流/手臂流=握姿"</strong>——不。发力部位和握姿是两个独立维度，趴握可以是手腕流，指握可以是手臂流。</p>' }
      ],
      contentPlaceholder: '深入拆解五种握姿的发力方式、适用场景和优劣势对比，参考卓威握姿分类体系，帮你找到最自然的鼠标控制方式。'
    },
    {
      id: 'body-mechanics',
      name: '发力方式',
      icon: '💪',
      category: 'basic',
      desc: '手臂、手腕、手指的分级发力体系，鼠标垫滑度与发力部位匹配，张力管理——高手和普通玩家的分水岭',
      tags: ['手臂发力', '手腕微调', '手指控制', '鼠标垫匹配', '张力管理'],
      sections: [
        { title: '手臂大范围移动', content: '<p>手臂是整个发力体系的"底盘"。负责大幅度移动和水平面定位，是所有瞄准动作的基础。</p><h4>手臂负责什么？</h4><ul><li><strong>大角度转身（>45度）</strong>——遇到侧身、背身、需要快速转点。手臂是整个上肢中移动范围最大的部位，只有手臂能高效完成大角度拉枪。</li><li><strong>水平面扫射转移</strong>——从击杀一个目标到下一个目标之间的横向移动到另一个目标，手臂提供速度和力量。</li><li><strong>初始定位</strong>——看到敌人后的第一段移动（从准星当前位置到目标附近），由手臂启动。后面精确定位交给手腕和手指。</li></ul><h4>手臂发力的正确方式</h4><p>手臂发力不是"甩胳膊"。发力点在<strong>肩部和上臂</strong>，前臂和手放松，让鼠标跟着手臂自然移动。关键是——手臂启动后，肘部是<strong>滑动支点</strong>而不是固定支点。小幅度移动时肘部微移，大幅度移动时肘部跟随。</p><p>手臂流玩家（低灵敏度 eDPI<250）手臂移动幅度大，需要足够的桌面空间。建议鼠标垫宽度至少<strong>45cm以上</strong>。</p><h4>常见错误</h4><ul><li>手臂僵硬——肩部紧张导致移动不流畅。手臂应该像"导杆"一样平滑移动。</li><li>手臂悬空——前臂没有桌面支撑，全靠肩部悬吊。几分钟后肩膀就酸了，定位也不稳。</li><li>以手腕为轴大幅度甩——低灵敏度下用手腕做大角度甩枪，精度低且伤手腕。</li></ul>' },
        { title: '手腕精确微调', content: '<p>手腕是瞄准的"微调器"。手臂把你带到目标附近，手腕完成最后的几毫米定位。</p><h4>手腕负责什么？</h4><ul><li><strong>水平微调（5-15度范围）</strong>——准星离目标头只差一点点时，手腕发力微调到位。</li><li><strong>垂直方向大部分调整</strong>——爆头线高度的上下微调主要由手腕完成。手腕的上下活动范围比手臂大得多。</li><li><strong>压枪和跟枪的精细修正</strong>——目标是移动中的敌人时，手腕持续微调跟踪。</li></ul><h4>手腕发力的正确方式</h4><p>手腕发力点在<strong>前臂肌群</strong>——手腕本身不主动发力，是前臂肌肉带动手腕运动。手腕要保持<strong>放松但不松垮</strong>的状态：不僵硬（否则微调不精细），不软塌（否则失去控制力）。手掌根部轻轻接触鼠标垫或微微悬空，以手腕为圆心小幅移动。</p><h4>手腕 vs 前臂的边界</h4><p>移动幅度小于10度→手腕。移动幅度10-45度→手腕+前臂小范围联动。移动幅度大于45度→手臂启动。这个边界不是僵硬的——实际游戏中流畅切换，高手靠肌肉记忆自动判断。</p><h4>常见错误</h4><ul><li>手腕压死在鼠标垫上——腕管压力剧增，微调范围受限。手腕应轻触或微浮。</li><li>纯手腕流无视灵敏度——高灵敏度纯手腕流虽然灵活，但容错率低，状态波动大。</li></ul>' },
        { title: '手指握力控制', content: '<p>手指是瞄准的"最后一毫米"。职业选手和普通玩家在手指控制上的差距，是技术分水岭中最大的。</p><h4>手指负责什么？</h4><ul><li><strong>垂直方向精确微调（<5度）</strong>——爆头线差几个像素时，手指轻微伸缩或屈伸完成。这是手指独有的能力——手臂和手腕做不到如此精微的调整。</li><li><strong>鼠标在手中的微位移</strong>——鼠标可以在手掌内做小范围的上下左右微动（不移动整只手），靠手指推拉实现。</li><li><strong>按键触发控制</strong>——手指对按键的压力控制，不影响鼠标位置的前提下完成点击。</li></ul><h4>手指发力的关键——握力管理</h4><p>拇指和无名指/小指从两侧捏住鼠标，这个"捏力"是所有手指微调的基础。捏力太大→鼠标被锁死，手指无法微调→变成纯手臂/手腕瞄准。捏力太小→鼠标在手中打滑，快速拉枪时脱手。正确的捏力：<strong>刚好能固定鼠标，但不会阻碍任何方向的手指微动</strong>。术语叫"最小有效握力"——用最少的力量达到控制目的。</p><h4>手指与握姿的关系</h4><ul><li>指握——手指参与度最高，移动鼠标基本靠手指。捏力控制是最核心的技术。</li><li>抓握/后抓握——手指弯曲提供爆发力，微调时手指伸缩实现精确控制。</li><li>趴握——手指参与度最低，主要起固定作用，移动靠手臂和手腕。</li></ul><h4>常见错误</h4><ul><li>紧张时捏力不自觉增大——一局打到最后手指捏得发白，微调全部失效。这就是"紧张手硬"的生理原因。</li><li>手指完全不动——有些人手臂手腕做完定位后，手指不会微调，差几个像素就重新移动整只手。效率低且不稳定。</li></ul>' },
        { title: '鼠标垫滑度与发力匹配', content: '<p>这是被绝大多数人忽略的关键问题。鼠标垫的滑涩度会直接改变"哪个部位最适合发力"。选错搭配，等于你一直在用错误的部位瞄准。</p><h4>核心原理</h4><p>涩垫摩擦大→启动需要的力大→小肌群（手指、手腕）力量不够→被迫用大肌群（手臂）启动→微调精度下降。滑垫摩擦小→启动需要的力小→大肌群容易"推过头"→被迫用小肌群控制→稳定性下降。所以：<strong>涩垫配手臂流，滑垫配手指/手腕流。</strong></p><h4>匹配表</h4><table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:0.82rem;"><tr style="background:rgba(255,70,85,0.08);"><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">鼠标垫类型</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">滑度级别</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">主导发力部位</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">辅助部位</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">推荐灵敏度</th></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">极涩垫（G-SR）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">1-2级</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>手臂 > 手腕</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">手指微调</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><200 eDPI</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">中性偏涩（Saturn Pro / 零 Soft）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">3级</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>手臂+手腕协同</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">手指辅助</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">180-300 eDPI</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">中性垫（零 Mid）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">4级</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>手腕 > 手臂</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">手指参与</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">250-400 eDPI</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">中性偏滑（Neptune Pro / 雷电）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">5级</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>手指+手腕</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">手臂启动</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">350-500 eDPI</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">极滑垫/玻璃垫</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">6-7级</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>手指主导</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">手腕微控</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">>450 eDPI</td></tr></table><h4>反直觉的一条</h4><p>如果你喜欢涩垫（控制型），但灵敏度偏高（>350 eDPI）——你会很难受。涩垫的高启动摩擦力需要更大的力量，高灵敏度意味着你每次移动都是小幅度，小幅度+大摩擦力=手腕和手指被迫使大力→微调精度直线下降。同样的逻辑，如果你用滑垫但灵敏度很低（<200 eDPI），大范围拉枪时刹车距离过长，定位会飘。所以换鼠标垫不调灵敏度=给自己找罪受。</p><h4>实战建议</h4><p>无畏契约以精确爆头定位为核心，推荐涩垫到中性垫（1-4级）+ 手臂手腕协同发力。这是整个职业圈的主流搭配。如果你不是极端指握高灵敏度选手，不要碰6级以上的滑垫或玻璃垫。</p>' },
        { title: '张力管理：高手的分水岭', content: '<p>如果你看过那个FPS教学视频——"FPS游戏高手的秘籍：张力管理"，你就知道这词有多重要。张力管理，就是把不同肌群的发力强度分成"多级档位"，根据游戏场景实时切换。这是普通玩家和高手之间最隐蔽但最致命的差距。</p><h4>什么是张力？</h4><p>张力=肌肉的收缩程度。握鼠标时，你的手指、手腕、前臂、上臂、肩膀都有不同程度的张力。这些张力不是"有"或"无"，而是从0到10的连续档位。高手能精确控制每个部位分别在几档，普通玩家只会"全紧"或"全松"。</p><h4>多级张力模型</h4><p>把你的上肢想象成五个独立的张力通道：</p><ul><li><strong>手指张力（0-10）</strong>——捏鼠标的力量。0=鼠标从手中滑落，5=刚好固定住，10=捏到关节发白。理想状态：日常4-5，开火瞬间降到3（防止点按时鼠标位移）。</li><li><strong>手腕张力（0-10）</strong>——手腕的僵硬程度。0=完全放松，5=有控制的弹性，10=锁死。理想状态：架枪时3-4（保持弹性准备微调），拉枪时短暂到6-7（快速移动阶段），定位瞬间回到3-4。</li><li><strong>前臂张力（0-10）</strong>——前臂肌群的状态。影响手腕和手指的精细控制。前臂张力>7时，手指微调直接报废——因为手指的精细肌群被前臂大肌群的紧张"锁住"了。</li><li><strong>上臂/肩部张力（0-10）</strong>——大范围移动的引擎。日常应保持在2-3（放松但不松垮）。常见问题：紧张时肩部不自觉上提到7-8（耸肩），导致整个上肢僵硬，所有微调失效。</li><li><strong>颈部/背部张力（0-10）</strong>——张力最高的部位决定了全身的紧张基线。颈背紧张→肩部紧张→手臂紧张→手指僵硬。张力传导链是自上而下的。</li></ul><h4>游戏场景 vs 理想张力配比</h4><table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:0.81rem;"><tr style="background:rgba(255,70,85,0.08);"><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">场景</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">手指</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">手腕</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">前臂</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">肩部</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">要点</th></tr><tr><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">静步架枪</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">4</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">3</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">2</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">2</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">全身最低张力状态，随时准备反应</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">清点/预瞄移动</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">4</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">4-5</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">3-4</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">2-3</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">手腕有弹性的控制，保持预瞄线平滑</td></tr><tr><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">看到敌人瞬间</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">4</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">5-6</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">4-5</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">3</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">微幅提张力准备定位，但不要暴紧</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">大角度拉枪 flick</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">5-6</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">4</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">6-7</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">5-6</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">手臂高速移动需要一定张力，但定位瞬间必须降下来</td></tr><tr><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">跟枪/泼水</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">3-4</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">3-4</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">3</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">2-3</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">需要持续平滑跟踪，张力越低越流畅</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">残局/关键枪</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">⚠️6-8</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">⚠️6-7</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">⚠️5-6</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">⚠️5-7</td><td style="padding:6px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">紧张自动升张力！这就是"关键时刻打不中人"的生理原因</td></tr></table><h4>最致命的错误——紧张时张力飙升</h4><p>残局1v1、关键击杀、连胜之后的压力局——你的身体会自动进入"战斗模式"：肾上腺素飙升→肩部不自觉上提→手臂整体张力从3升到7→手指捏力从4升到8→手腕僵住→微调全部失效。这就是为什么很多玩家在关键局"枪法突然没了"。不是枪法没了，是张力失控把枪法锁死了。</p><h4>如何训练张力管理？</h4><ul><li><strong>第一步：感知。在靶场练枪时，</strong> 有意识地扫描自己的张力状态。手指捏多紧？肩膀有没有耸？手腕僵硬吗？先学会感知，才能管理。</li><li><strong>第二步：场景化练习。</strong>在死斗模式中刻意练习不同场景的张力切换——架枪时主动放松全身。看到人时提张力到战斗档。打完一个目标后立即回到放松档。循环练习。</li><li><strong>第三步：高压复盘。</strong>录下自己的排位对局，专门在残局和关键枪时刻暂停，观察自己当时的状态。手有没有突然变紧？肩膀有没有提？如果有，下次遇到类似场景有意识放松。</li><li><strong>第四步：呼吸配合。</strong>深呼吸是最快的降张力方法。架枪等待时深呼一口气，肩膀自然下沉，全身张力下降。这个技巧在CS/瓦职业圈非常普及。</li></ul><p>张力管理就是把"自动挡"换成"手动挡"。普通玩家被情绪控制肌肉，高手用意识控制肌肉。做到这一步，你的枪法稳定性会上一个全新的台阶——因为你终于不再被自己的身体所限制了。</p>' }
      ],
      contentPlaceholder: '身体各部位的协同配合是高水平瞄准的核心秘密。本模块讲解手臂、手腕、手指的分级发力体系，鼠标垫滑度与发力部位匹配，以及高手的分水岭——张力管理。'
    },
    {
      id: 'system-settings',
      name: '电脑系统设置',
      icon: '⚙️',
      category: 'system',
      desc: 'Windows系统优化、显卡驱动调校、鼠标驱动设置，榨干每一帧性能',
      tags: ['系统优化', '显卡设置', '鼠标驱动', '帧率优化'],
      sections: [
        { title: 'Windows 游戏优化', content: '<p>系统层面的优化直接决定你的帧率下限和输入延迟。以下设置每一项都有实测收益。</p><h4>电源计划</h4><p><strong>控制面板 → 电源选项 → 选择"高性能"或"卓越性能"</strong>。平衡模式和节能模式会动态降频CPU，导致游戏帧率波动。如果你的Windows版本没有"卓越性能"，用管理员PowerShell执行：<code>powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61</code>，然后去电源选项里选它。</p><h4>游戏模式 & GPU加速</h4><p><strong>设置 → 游戏 → 游戏模式 → 开。</strong>减少Windows Update和通知对游戏的干扰。<strong>设置 → 系统 → 屏幕 → 显示卡 → 更改默认图形设置 → 硬件加速GPU计划 → 开。</strong>降低输入延迟，配合高刷显示器效果明显。</p><h4>后台应用 & 启动项</h4><p>任务管理器 → 启动 → 禁用所有不需要开机自启的程序（保留声卡驱动、杀毒软件即可）。打瓦的时候关闭浏览器（Chrome吃内存大户）、关闭Discord/YY语音的硬件加速、关闭任何会弹通知的软件。</p><h4>鼠标加速 → 关</h4><p><strong>控制面板 → 鼠标 → 指针选项 → 取消勾选"提高指针精确度"。</strong>这个选项是Windows鼠标加速——你鼠标移得快指针就飞得更远。对于建立了肌肉记忆的FPS玩家这是毁灭性的。关了之后你每次移动的距离和指针的对应关系才稳定。</p><h4>全屏优化</h4><p>右键无畏契约启动程序（VALORANT-Win64-Shipping.exe）→ 属性 → 兼容性 → 勾选"禁用全屏优化"。这个设置能减少Windows对全屏游戏的缓冲处理，降低输入延迟。</p><h4>高DPI设置</h4><p>同一个属性窗口 → 更改高DPI设置 → 勾选"替代高DPI缩放行为"→ 选择"应用程序"。防止Windows缩放导致游戏内鼠标感觉不跟手。</p><h4>系统还原点</h4><p>在做以上所有改动之前，建一个系统还原点。万一改出问题能回滚。</p>' },
        { title: 'NVIDIA/AMD 显卡调校', content: '<p>显卡驱动设置直接决定画面流畅度和延迟。无畏契约是CPU密集型游戏，显卡负担不大，所以设置的核心思路是<strong>低延迟优先，画质可以牺牲</strong>。</p><h4>NVIDIA 控制面板设置</h4><p>右键桌面 → NVIDIA控制面板 → 管理3D设置 → 程序设置 → 添加 VALORANT-Win64-Shipping.exe：</p><ul><li><strong>低延迟模式 → Ultra（超）</strong>——最重要的一项。减少渲染队列中的预渲染帧，大幅降低输入延迟。</li><li><strong>电源管理模式 → 最高性能优先</strong>——防止显卡降频。</li><li><strong>垂直同步 → 关</strong>——锁定关闭。垂直同步会增加巨大延迟。</li><li><strong>最大帧速率 → 关</strong>——不要在驱动里锁帧。游戏内锁或在后面讲。</li><li><strong>纹理过滤质量 → 高性能</strong>——减少纹理处理的延迟。</li><li><strong>线程优化 → 开</strong>——让NVIDIA驱动利用多核CPU。</li></ul><h4>AMD 控制面板设置</h4><ul><li><strong>Radeon Anti-Lag → 开</strong>——AMD的低延迟技术，对等NVIDIA Reflex。</li><li><strong>Radeon Chill → 关</strong>——不要用，会增加延迟。</li><li><strong>增强同步 → 关</strong>——无畏契约不需要。</li><li><strong>纹理过滤质量 → 性能</strong>。</li><li><strong>曲面细分模式 → 覆盖应用程序设置 → 关</strong>——无畏契约不用曲面细分。</li></ul><h4>显卡驱动更新</h4><p>保持驱动更新到最新Game Ready版本，但不要在比赛前当天更新——万一新驱动有问题你没法回退。大版本更新后等两三天看社区反馈。</p><h4>Reflex / Anti-Lag</h4><p>无畏契约游戏内支持 <strong>NVIDIA Reflex</strong>。设置 → 视频 → 常规 → NVIDIA Reflex低延迟 → 选择 <strong>开 + 增强</strong>。这是无畏契约内置的降低延迟功能，比驱动层面的更直接。</p>' },
        { title: '鼠标驱动配置', content: '<p>鼠标驱动中的几个参数直接影响操作手感。不管你用什么品牌的鼠标，核心配置项都一样。</p><h4>DPI 设置</h4><p>DPI不是越高越好。无畏契约职业选手的eDPI（DPI × 游戏内灵敏度）集中在<strong>200-400</strong>之间。推荐鼠标DPI设在<strong>800或1600</strong>，然后通过游戏内灵敏度微调。为什么不用400 DPI？因为800/1600下鼠标轨迹更平滑——高DPI意味着每移动一英寸采集更多数据点，光标轨迹更细腻。用1600 DPI的人越来越多。</p><h4>回报率（Polling Rate）</h4><p>设到鼠标支持的最高档——<strong>4000Hz或8000Hz</strong>。这直接影响输入延迟。1000Hz=每1ms向电脑报告一次位置，8000Hz=每0.125ms报告一次。配合360Hz+显示器效果显著。如果你的鼠标不支持4K+回报率，1000Hz也能用，但在2026年买新鼠标必须带4K。</p><h4>LOD（静默距离 / Lift-off Distance）</h4><p>LOD指的是鼠标抬离鼠标垫多高后传感器停止追踪。推荐设到<strong>最低档（1mm或低）</strong>。低LOD的好处：抬起鼠标重新放置时，光标不会因为残留追踪而漂移。无畏契约手臂流玩家频繁抬鼠，LOD必须低。</p><h4>按键去抖（Debounce Time）</h4><p>设到<strong>最低档（0ms或1ms）</strong>。去抖时间越低，点击响应越快。但极低去抖可能导致双击——如果出现双击问题稍微调高一点。</p><h4>Motion Sync</h4><p>部分鼠标支持Motion Sync（鼠标和电脑的采样时钟同步）。<strong>推荐开</strong>——轨迹一致性更高。极少数鼠标开Motion Sync会增加延迟，如果你不确定自己的鼠标有没有影响，google搜"鼠标型号 + Motion Sync latency"。</p>' },
        { title: '音频与网络优化', content: '<p>这两个容易被忽略，但对竞技体验影响极大。</p><h4>音频优化</h4><p>无畏契约的HRTF音频非常依赖系统的音频链路干净。以下设置减少延迟和失真：</p><ul><li><strong>关闭所有音效增强</strong>——Windows声音设置 → 播放设备 → 属性 → 增强 → 禁用所有增强。任何均衡器、虚拟环绕、响度均衡都会破坏HRTF的空间定位精度。</li><li><strong>音频格式设到最高</strong>——同一窗口 → 高级 → 默认格式 → 选你设备支持的最高采样率（24bit 48000Hz或更高）。</li><li><strong>独占模式</strong>——勾选"允许应用程序独占控制该设备"。无畏契约可以直接控制声卡，绕过Windows音频层。</li><li><strong>关闭蓝牙音频</strong>——蓝牙耳机有巨大延迟（100-200ms）。竞技用有线耳机或2.4G无线耳机（延迟<20ms）。</li></ul><h4>网络优化</h4><p>无畏契约的服务器tick rate是128，网络波动直接影响命中判断。以下是能做的优化：</p><ul><li><strong>用有线网，不要用WiFi</strong>——这是唯一最重要的网络优化。WiFi的延迟抖动在竞技FPS中是致命的。</li><li><strong>关闭后台网络占用</strong>——Steam/Epic自动更新、Windows Update、OneDrive同步——在打排位之前关掉。它们会在后台偷偷占用带宽。</li><li><strong>网络缓冲设置</strong>——无畏契约设置 → 视频 → 常规 → 网络缓冲 → 推荐<strong>最少</strong>。如果你网络很好（光纤+低延迟），选最少能降低延迟。如果网络不稳定出现卡顿，调回中等。</li><li><strong>DNS优化</strong>——把DNS改成 1.1.1.1（Cloudflare）或 8.8.8.8（Google），比默认的运营商DNS解析更快。</li><li><strong>关闭防火墙/杀毒软件的实时扫描</strong>——不是关掉杀毒，是关掉它对游戏流量的实时扫描。部分杀毒软件（如Windows Defender实时保护、一些国内杀软）会拦截网络包检查，增加微小延迟。</li></ul><h4>系统时间校准</h4><p>Windows时间如果和服务器时间偏差较大，会影响一些网络同步机制。设置 → 时间和语言 → 日期和时间 → 同步时钟。</p>' }
      ],
      contentPlaceholder: '从系统层面消除一切影响游戏体验的因素。包括Windows性能选项、显卡控制面板、鼠标DPI/回报率、音频网络等全链路优化指南。'
    },
    {
      id: 'game-settings',
      name: '游戏内参数设置',
      icon: '🎮',
      category: 'system',
      desc: '灵敏度、准星、画面设置、键位绑定等核心参数的深度调校指南',
      tags: ['灵敏度', '准星', '画面设置', '键位', '小地图'],
      sections: [
        { title: '灵敏度系统讲解', content: '<p>灵敏度是所有FPS游戏中最个人化、最重要的参数。选对了，你的枪法才能在稳定和灵活之间找到最佳平衡点。无畏契约是"先瞄准后射击"的精准定位游戏，灵敏度的选择逻辑与CS类似，但又因为技能系统的存在而有自己的特殊性。</p><h4>一、eDPI：唯一跨游戏可比的指标</h4><p>eDPI = 鼠标DPI × 游戏内灵敏度。不同游戏的内置灵敏度含义不同，但eDPI是通用的。一个人说"我灵敏度0.35"，你不知道他的DPI，根本没法比。必须用eDPI。</p><p>无畏契约职业选手的eDPI分布：</p><ul><li><strong>超低灵敏度 — eDPI 150-200</strong>：极致控制型。代表选手：nAts（约160 eDPI）、Boaster。优点是定位极度稳定，状态差时下限也高。缺点是大角度转身需要大幅挥臂，近身遭遇战天然吃亏。</li><li><strong>低灵敏度 — eDPI 200-280</strong>：职业圈主流区间。大量职业选手落在这个范围。手臂负责大范围移动，手腕做微调。无畏契约的"正确答案"区间。代表：aspas（约256 eDPI）、Derke（约280 eDPI）。</li><li><strong>中等灵敏度 — eDPI 280-400</strong>：手腕+手臂混合，兼具灵活性和稳定性。适合需要频繁技能释放和快速转向的玩家。代表：TenZ（约352 eDPI）、f0rsakeN（约376 eDPI）。</li><li><strong>高灵敏度 — eDPI > 400</strong>：极致灵活型。纯手腕或指握+高灵敏度。代表：Demon1（约430 eDPI，但配合指握+玻璃垫，控制力极强）。高灵敏度在高分段比例较小，但并非不可行。</li></ul><h4>二、如何找到你自己的灵敏度</h4><p>不是去抄职业选手的eDPI然后硬练。每个人的手臂长度、鼠标垫大小、握姿、发力习惯都不同。以下是经过验证的找灵敏度方法：</p><p><strong>方法一：PSA法（Perfect Sensitivity Approximation）</strong></p><ol><li>进靶场，选一个固定目标</li><li>先用极高灵敏度（eDPI 500+）打5分钟，感受过度灵活的"飘"感</li><li>再用极低灵敏度（eDPI 150-）打5分钟，感受过度控制的"钝"感</li><li>然后取中间值（约300 eDPI）开始打10分钟</li><li>微调：如果觉得定位时老是"推过头"→降低灵敏度；如果觉得跟枪时"拖不动"→提高灵敏度</li><li>每次调整幅度约10-20 eDPI，调整后打至少10分钟再判断</li></ol><p><strong>方法二：180度转头法</strong></p><p>从鼠标垫最左端滑到最右端，你的视角旋转角度应该是<strong>180-270度</strong>。如果一次滑完能转超过360度，灵敏度太高；如果一次滑完不到180度，灵敏度太低（近身转角无法应对）。</p><h4>三、无畏契约的灵敏度特殊考量</h4><ul><li><strong>爆头线精度优先</strong>：无畏契约的TTK（击杀时间）极短，爆头一枪带走是常态。灵敏度必须支持你在不同距离下能稳在爆头线上。所以相比守望先锋或Apex，无畏契约灵敏度的推荐区间天然偏低。</li><li><strong>技能释放不影响灵敏度选择</strong>：有些玩家觉得"灵敏度高一点方便放技能"，但技能释放的准确度远不如枪法重要。枪法是基线，灵敏度为枪法服务。</li><li><strong>开镜灵敏度</strong>：无畏契约中仅有少数枪械（狙击、Guardian等）可以开镜。开镜灵敏度建议设为<strong>1.0（与不开镜一致）</strong>，或略低（0.8-0.9）。这样开镜后的肌肉记忆不与不开镜冲突。</li></ul><h4>四、灵敏度要不要经常换？</h4><p>稳定压倒一切。选定一个灵敏度后，<strong>至少用一个月再考虑调整</strong>。肌肉记忆需要时间固化，频繁换灵敏度等于每次都在重建瞄准体系。大神们说"别换灵敏度"是这个意思——不是说灵敏度永远不能换，而是在形成稳定肌肉记忆前别乱动。</p><p>换灵敏度的合理时机：①你发现自己在特定场景下系统性过调/欠调（不是偶尔，是持续性问题）。②外设发生了重大变化（换了不同滑度的鼠标垫、不同重量的鼠标）。③你现在的灵敏度导致了明确的身体不适（手腕疼→可能要降灵敏用手臂分担）。</p><h4>五、灵敏度与鼠标垫的联动</h4><p>换鼠标垫=变相换灵敏度。涩垫换滑垫后，同样灵敏度下移动更快，感觉像提高了灵敏度。滑垫换涩垫后，同样灵敏度下移动变慢。所以换鼠标垫后不要立即调灵敏度——给肌肉一周适应期，如果还是不习惯再调。</p>' },
        { title: '准星自定义方案', content: '<p>准星是你屏幕上唯一无时无刻不在看的元素。一个好的准星应该让你快速确认中心位置而不遮挡目标。无畏契约的准星自定义系统非常强大，几乎可以做出任何你想要的形状。</p><h4>一、准星设计四原则</h4><p><strong>1. 可见但不遮挡</strong>——准星必须在任何背景下都能被眼睛快速锁定，但不能挡住敌人头部。远距离对枪时敌人头可能只有几个像素宽，准星太大直接盖住目标。</p><p><strong>2. 中心点明确</strong>——你的眼睛需要在100毫秒内定位到准星中心。无论用了什么线条或形状，最终告诉你子弹落点的必须是清晰的中心。</p><p><strong>3. 信息不冗余</strong>——准星不需要显示射速、子弹数、技能冷却——这些信息HUD已经给你了。准星唯一的任务是指示射击中心。</p><p><strong>4. 不受背景干扰</strong>——准星颜色必须与地图色调形成高对比度。纯黑色准星在没有阴影的场景会丢失，纯白色准星在亮光区域会看不清。</p><h4>二、颜色选择：最重要的一步</h4><p>无畏契约地图色调复杂（暗色室内+亮色室外+各种技能特效），选错颜色等于给眼睛增加不必要的负担。</p><ul><li><strong>青色（#00FFFF / Cyan）</strong>——最热门准星颜色，没有之一。原因是青色在大多数自然场景中都极少出现，与地图颜色天然形成高对比。TenZ、aspas等大量职业选手都用青色。唯一缺点：部分技能特效（如水面/天空）会短暂吃准星。</li><li><strong>绿色（#00FF00）</strong>——ScreaM经典绿色。在暗色背景下可见度极高，但在草地/植被区域会丢失。</li><li><strong>白色（#FFFFFF）</strong>——最简洁，高亮但不够鲜明。加黑边（Outline）后可用性大幅提升。</li><li><strong>红色/粉色（#FF0000 / #FF4655）</strong>——高对比度但容易与敌人高亮（红色高亮）混淆，不推荐。</li><li><strong>黄色</strong>——部分玩家用，但在暖色调场景（如亚海悬城中门、源工重镇的沙地）容易融入背景。</li></ul><p><strong>快速验证法</strong>：在自定义房间进每张你常玩的地图，站不同位置看准星在各种背景（天空、墙壁、地面、阴影区）下的可见度。一张图过一遍只需要几分钟。</p><h4>三、准星参数量化</h4><p><strong>中心点（Center Dot）</strong>——建议<strong>开启</strong>，厚度设为1-2。中心点让你在任何情况下都不会丢失准星中心。即使十字线在某些背景下变模糊，一个清晰的小点就能保住定位精度。点准星玩家则只用点。</p><p><strong>十字线长度</strong>——推荐<strong>2-4像素</strong>（Lines → Inner Lines → Length）。太长了干扰视线且遮挡目标，太短了失去十字线辅助瞄准的意义。十字线的核心作用是<strong>在眼睛余光中提供水平/垂直参考线</strong>，帮你感知绝对水平和垂直。</p><p><strong>十字线间距（Gap / Offset）</strong>——推荐<strong>1-3像素</strong>。间距为零（线条连接到中心）=中心周围视觉信息过密，反而不利。适当留一个小间隙让中心点"浮"在线条之间，大脑处理中心位置更快。</p><p><strong>线条粗细</strong>——推荐<strong>1-2像素</strong>。粗了遮挡目标。</p><p><strong>外线（Outer Lines）</strong>——绝大多数职业选手<strong>关闭外线</strong>（不透明度设为0）。外线分散注意力且增加视觉杂乱度。你不需要"更大"的准星——你需要"更清晰"的准星。</p><p><strong>准星偏移（Fade / Movement Error / Firing Error）</strong>——推荐<strong>全部关闭</strong>。移动误差和射击误差会动态改变准星形态（Firing Error开→射击时准星扩大，Movement Error开→移动时准星扩大）。这个功能看似合理，实际上干扰你对实际弹道散布的判断。无畏契约急停后准星是复位到精准状态的，你不需要系统在你移动时扩大准星来告诉你"不精准"——你心里应该知道。</p><h4>四、三种主流准星风格</h4><p><strong>1. 十字准星（Cross）</strong>——最传统也是使用人数最多的准星。有水平线和竖直线提供方向参考。适合：爆头线强调、预瞄练习阶段。优点：余光中的十字线能帮你感知镜头是否水平。缺点：在线多的地图场景（栅栏、围栏、窗户框）中与背景线条重叠时会短暂迷失。</p><p><strong>2. 点准星（Dot）</strong>——只有中心一个点。无冗余信息，极致干净。适合：自信定位已经不需要十字线辅助的玩家、指握高灵敏度选手。优点：绝对不遮挡目标。缺点：没有水平/垂直参考线，新手可能感觉"找不到准星在哪"。</p><p><strong>3. 十字+点（Cross + Dot）</strong>——十字线中心加一个点。结合两者优点——方向参考+明确的中心。目前职业圈使用人数最多的方案。</p><h4>五、准星颜色进阶：多层结构</h4><p>无畏契约的准星系统支持双层结构——主层（Primary）和副层（ADS/Aim Down Sights）。你可以在主准星外面加一个更细更淡的描边/轮廓层，这样无论背景多复杂，准星在视觉上都有高对比度的边缘。Demon1的准星就是这个原理——深蓝主层+深绿轮廓层，在任何背景下都清晰可见。</p><h4>六、迭代流程</h4><p>不要在排位中测试新准星。正确流程：自定义靶场→死斗模式（至少3局）→普通匹配→排位。每一阶段感觉不对就回去调整。准星调整一次后至少打一周再决定是否继续调整。</p><p>附录：本网站的准星专栏收集了大量职业选手同款准星代码，可以直接复制导入。但职业选手的准星是"参考"不是"标准答案"——最适合你的准星是在实践中迭代出来的。</p>' },
        { title: '画面与画质设置', content: '<p>无畏契约是用虚幻引擎4开发的，优化在FPS中属于第一梯队——低配电脑也能跑高帧率。但画面设置的目的不是"好看"，而是在"保证帧率稳定的前提下获得尽可能清晰的画面信息"。</p><h4>一、核心思维：高帧率 > 高画质</h4><p>帧率不直接等于"看起来流畅"，而是=输入延迟。360 FPS比144 FPS的输入延迟低了约7ms。配合360Hz及以上显示器，这7ms在FPS中是可感知的差距。所以画面设置的核心思路：<strong>能用最低就最低，只在会影响敌人可见度的地方保持质量</strong>。</p><h4>二、各画面设置逐项拆解</h4><table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:0.8rem;"><tr style="background:rgba(255,70,85,0.08);"><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">设置项</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">推荐值</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">原因</th></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">显示模式</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>全屏</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">全屏独占GPU输出，输入延迟最低。全屏窗口化/窗口化会增加延迟。</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">分辨率</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>1920×1080（原生）</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">用你显示器的原生分辨率。无畏契约不鼓励拉伸/黑边——跑满显示器物理像素最高。</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">帧率限制</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>不限制或设为显示器刷新率+50</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">不锁帧让GPU输出尽可能多的帧，即使显示器刷新率到不了也能降低延迟（高帧率→更新的帧信息→更低的显示延迟）。如果你CPU/GPU发热严重可锁在显示器刷新率+50。</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">NVIDIA Reflex低延迟</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>开 + 增强</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">无畏契约内置Reflex支持，降低渲染延迟。"开+增强"比"开"多降低一点点延迟。AMD显卡用户用Anti-Lag。</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">材质质量</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>低或中</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">低和中对敌人可见度没有影响。设为低可提帧率。</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">纹理质量</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>低或中</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">同材质质量——对游戏体验无影响。</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">细节质量</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>低</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">减少草、碎屑等装饰物。这些东西不仅吃帧，还会在你瞄人时干扰视线。</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">界面质量（UI Quality）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>低</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">对HUD清晰度无影响，降低后HUD文字仍然可读。</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">虚化（Vignette）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>关</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">屏幕四角暗角效果——纯视觉效果，暗角处出现敌人时影响判断。</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">垂直同步</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>关</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">垂直同步=巨量输入延迟，绝对关掉。</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">抗锯齿</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>MSAA 2x 或 4x</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">少数值得开的选项。抗锯齿让边缘更平滑，远处敌人轮廓更清晰。不用开太高，2x-4x足够。</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">各向异性过滤</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>2x 或 4x</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">改善倾斜视角下的纹理清晰度。对帧率影响极小。</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">提高清晰度（Sharpen）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>开（5-7级）</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">无畏契约默认有一定模糊感。清晰度增强让敌人边缘更锐利，方便远距离辨识。不要拉满——拉满画面颗粒感太重反而干扰。</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">泛光（Bloom）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>关</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">让亮光产生光晕。纯粹装饰效果，亮光区域的敌人会变模糊。</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">失真（Distortion）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>关</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">技能效果产生的画面扭曲。视觉干扰且吃帧率。</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">投射阴影（Cast Shadows）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>关</strong></td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">动态阴影吃性能严重。虽然阴影有时能提供敌人位置线索（如远处投射的敌人影子），但帧率收益远大于这个微弱的战术收益。</td></tr></table><h4>三、分辨率：1080P 还是 1440P？</h4><p>竞技场景下<strong>1080P是最优解</strong>。1440P（2K）在24寸屏幕上对敌人辨识度的提升极小，但对显卡的要求翻倍。如果显卡够强（RTX 4070以上且帧率经常跑满你的显示器刷新率），2K也可以——但前提是帧率不会因此显著下降。如果帧率从400掉到250，你就亏了。目前职业选手的显示器几乎全部是24-25寸1080P。</p><p><strong>宽屏/21:9</strong>——无畏契约不支持原生21:9游戏内渲染（竞技公平性考量），超宽屏显示器会被裁切成16:9。没必要为瓦买带鱼屏。</p><h4>四、颜色设置（数字振动/饱和度）</h4><p>无畏契约本身风格偏淡，许多玩家在NVIDIA控制面板 → 调整桌面颜色设置 → 数字振动调到<strong>65%-75%</strong>，增加颜色饱和度。不会影响帧率，但能让敌人高亮更加突出。AMD用户对应在Radeon设置中调饱和度。个人偏好成分较大，建议用几周看看眼睛是否疲劳。</p><h4>五、画面设置逻辑总结</h4><p>两开（抗锯齿+清晰度）、其余全低、关所有特效、开Reflex、不锁帧。这就是标准竞技设置模板。不要被"画面好看"诱惑——竞技画面的唯一功能是让你更快更准地发现和处理目标。</p>' },
        { title: '键位与快捷键优化', content: '<p>键位是你在游戏中的"输入界面"。好的键位让你在极限时刻无须思考就能按到目标按键，差的键位则让你在每一个技能释放、每一次切枪时都多浪费几十毫秒。</p><h4>一、键位设计三原则</h4><p><strong>1. 最小手指位移</strong>——任何高频操作键位，手指从WASD移动到按键再回来的距离应最短。移动距离越大，操作空窗期越长——你没法同时按移动键和技能键。</p><p><strong>2. 减少同指冲突</strong>——同一个手指承担的操作越少越好。如果你用食指既按D右移又按E技能，那右移时你就无法同时放E技能。高频技能键应该分配给不同手指。</p><p><strong>3. 按压力度差异化</strong>——容易误触的操作（如大招）用需要刻意施力的键位（如鼠标侧键或键盘远处按键），防止关键时刻误按。</p><h4>二、移动键位：WASD不可撼动</h4><p>WASD是骨骼，必须在不变的前提下讨论其他键位。摆键盘时WASD应正对你的身体中线。如果键盘歪斜（像某些"斜键仙"），整个键位体系会跟着变形。手臂前臂与WASD行成舒适直线是理想状态。</p><p><strong>静步键</strong>——无畏契约的静步（Shift / Walk）是高频键。左手小指控制Shift，不影响WASD的三根手指。原厂设定Shift静步是正确的，不要改。如果小指疲劳——可以用<strong>静步设为切换（Toggle）代替按住（Hold）</strong>，减少长时间按压。</p><h4>三、技能键位：核心定制区域</h4><p>无畏契约有四个技能槽（C / Q / E / X），默认键位对亚洲手型来说有些并不合理：</p><table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:0.82rem;"><tr style="background:rgba(255,70,85,0.08);"><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">技能</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">默认键</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">使用频率</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">推荐方案</th></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">技能1（招牌技能）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">C</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">高</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>鼠标侧键（前进键）</strong> 或 <strong>C</strong>。C键用拇指（从空格移开）或食指（从D移开）。大部分职业选手把高频技能放在鼠标侧键上。</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">技能2（默认槽位）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">Q</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">中-高</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>Q 或 E</strong>（如果技能3不在E）。Q用无名指上移触发，位移极小。</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">技能3（默认槽位）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">E</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">取决于特工</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>E 或 鼠标侧键（后退键）</strong>。E键用食指右移触发——但食指也负责D键（右移），所以如果你主玩高机动性特工（Jett/Raze/Neon），把E技能放鼠标侧键能保持移动不中断。</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">技能4（大招）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">X</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">极低</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);"><strong>X 或 F</strong>。大招使用频率低，键位不需要特别优化，但需防止误触。</td></tr></table><p><strong>鼠标侧键的力量</strong>——大多数游戏鼠标都有至少两个侧键（前进/后退）。侧键由右手拇指控制，不占用左手任何手指，且拇指在游戏过程中一直放在侧键上方。把一到两个高频技能放在侧键上，释放技能时不会中断移动（因为你不需要把左手任何手指从WASD移开）。移动+技能同时进行的能力在高端局非常关键。</p><h4>四、武器切换</h4><ul><li><strong>主武器</strong>——默认 1，用无名指上移触发。高频操作，但每次切枪都有冷却动画，1-2-3键的位移不是瓶颈。</li><li><strong>副武器（手枪）</strong>——默认 2。</li><li><strong>近战武器（刀）</strong>——默认 3。建议额外绑定<strong>鼠标侧键</strong>或<strong>V</strong>。跑位时快速拔刀跑速度更快，用拇指侧键一键拔刀比移动手指到3快得多。</li><li><strong>最后使用的武器（快速切换）</strong>——默认 Q（游戏中"上一把武器"）。按Q在大枪和刀子之间快速切换是经典CS操作习惯，瓦中同样有效。撤狙后摇、跑位拿刀都靠这个。</li></ul><h4>五、其他关键键位</h4><ul><li><strong>下蹲（Ctrl）</strong>——小指控制，Shift的上方。下蹲是高频操作（蹲射、低头过窗），小指同时控制Shift和Ctrl没问题，但需要练习两键之间的快速切换。</li><li><strong>跳跃（空格）</strong>——拇指控制。默认没问题。如果要绑跳蹲（Crouch-Jump），在设置中打开"将蹲伏与跳跃绑定"。</li><li><strong>互动/拆除炸弹（F）</strong>——食指控制。高频操作但不需要同时移动（拆弹时本来就是站定的）。F是标准选择。部分玩家改到鼠标侧键以实现拆弹时快速回头反击。</li><li><strong>标记/信号（Z / 鼠标中键）</strong>——推荐用<strong>鼠标中键</strong>或侧键。比默认Z快得多。信息分享越快，队友反应越快。</li><li><strong>地图切换（M 或 Caps Lock）</strong>——拉大地图看全局时用。推荐<strong>Caps Lock</strong>，无名指或小指轻松触达。</li><li><strong>计分板（Tab）</strong>——默认。不改。</li></ul><h4>六、职业选手常见键位参考</h4><p>以下是一些经过验证的键位模板：</p><p><strong>模板一：鼠标侧键优先（推荐）</strong></p><ul><li>技能1（C）= 鼠标侧键前进</li><li>技能2（Q）= Q 保留</li><li>技能3（E）= E 保留 或 鼠标侧键后退</li><li>大招（X）= X 保留</li><li>拔刀 = 鼠标侧键后退 或 V</li></ul><p><strong>模板二：纯键盘流</strong></p><ul><li>C / Q / E / X 全部保留默认</li><li>额外训练无名指（Q）+食指（E）从WASD快速位移并返回</li></ul><h4>七、键位调整的操作原则</h4><p>一次只改一个键位——改太多肌肉记忆全部重建，排位直接爆炸。改一个键后用<strong>至少3天死斗+匹配</strong>适应，完全适应后再改下一个。新键位的选择标准：手指从WASD移动到该键的路径上不经过其他常用键，且回到WASD同样顺畅。</p>' },
        { title: '小地图与HUD设置', content: '<p>小地图是无畏契约中最被低估的信息源。很多玩家打了上百小时，小地图设置还是默认值。没有经过优化的小地图等于地图信息砍了一半。</p><h4>一、小地图：你的第二双眼睛</h4><p>在任何一局游戏中，你视野正前方只能看到大约90-100度的信息。小地图补全了余下的2760度世界（加上队友的视野）。一个好的小地图设置让你在不转动视角的情况下获取全局态势感知。</p><h4>二、小地图核心参数调校</h4><p><strong>小地图缩放（Minimap Zoom）</strong>——推荐<strong>0.7-0.85</strong>。调低缩放值=小地图显示更大范围。默认值下小地图显示的区域太小，你只能看到身边几米的队友位置。把缩放调到0.8左右，你一眼就能看到整个包点区域、所有队友的分布、以及远处敌人的最后出现标记。</p><p><strong>小地图大小（Minimap Size）</strong>——推荐<strong>0.9-1.1</strong>。太小看不清细节，太大会遮挡游戏画面。1.0左右是视觉信息密度与遮挡之间的平衡点。不要为了多看地图信息把它拉到1.3——你的屏幕上已经有很多信息了，再多一层遮挡反而不利于专注。</p><p><strong>小地图旋转</strong>——建议<strong>旋转（Rotate）</strong>而不是固定（Fixed）。旋转小地图=你面对的方向始终朝上，方便快速判断"队友在我左边还是右边"。固定小地图=北方始终朝上，适合需要记绝对方向的玩家。绝大部分人应该用旋转——因为你的真实操作坐标是以自身为原点的，"左边有人"比"西边有人"更快被大脑处理。</p><p><strong>保持玩家居中（Keep Player Centered）</strong>——建议<strong>开</strong>。你的位置始终在小地图中心，不需要去小地图上找自己。关了之后小地图能显示更远范围但不能快速定位自己——得不偿失。</p><h4>三、小地图上你要看什么</h4><ul><li><strong>队友分布</strong>——每一秒瞄一眼小地图，看队友在防/攻哪些位置。如果看到某个区域没有队友覆盖，那就是你该去的地方。</li><li><strong>队友死亡位置</strong>——队友死亡会在地图上留下标记（X）。这是最重要的信息——告诉你"这里有敌人"。队友死了你还在若无其事地看别处，这是信息盲症。</li><li><strong>敌人标记（问号）</strong>——队友标点（黄色?）和敌人最后已知位置（红色轮廓）。红色轮廓只停留一瞬，但那是你现在需要关注的方向。</li><li><strong>技能区域</strong>——队友的烟雾、墙体、探测技能范围会在小地图上显示。知道队友烟的位置决定你的站位和瞄准方向。</li><li><strong>炸弹位置（攻方）</strong>——带包队友在地图上是特殊图标。包掉了全队必须第一时间知道。</li></ul><h4>四、小地图检查频率</h4><p>高手不是"不需要看小地图"，而是"更快地扫一眼就获得需要的信息"。训练方法：</p><ul><li>每次换弹时扫小地图（换弹间隙有约1.5-2秒，正好扫一眼）</li><li>每次放完技能后扫小地图</li><li>听到枪声/技能声但没看到人时扫小地图</li><li>队友语音报点后扫小地图确认位置</li></ul><p>每局游戏大约要扫50-100次小地图。把这个行为训练成肌肉记忆。</p><h4>五、观战时的小地图</h4><p>死后观战队友时，小地图是你唯一能帮队伍的地方。留意队友没注意到的方向，在语音中报信息。死了不代表这一回合你出局了——信息位死后依然是信息位。</p><h4>六、其他HUD设置</h4><ul><li><strong>准星选项（内置）</strong>——参考本章第二节"准星自定义方案"和准星专栏。</li><li><strong>显示子弹轨迹</strong>——建议<strong>开</strong>。让你看到自己压枪时的子弹落点，对学习弹道散布非常有帮助。</li><li><strong>显示队友技能范围指示器</strong>——建议<strong>开</strong>。看到队友烟/墙/探测技能的放置预览，避免站到不该站的地方。</li><li><strong>第一人称视野（FOV）</strong>——无畏契约的FOV固定在<strong>103°</strong>（16:9），不可更改。不要试图通过修改配置文件改FOV——会被Vanguard反作弊检测。</li><li><strong>显示帧率</strong>——设置 → 视频 → 状态 → 显示帧率。建议开启"仅显示文字"——你会实时看到帧率波动，及时发现掉帧问题。不影响游戏画面。</li><li><strong>显示网络状态</strong>——帧率统计同时打开网络延迟和丢包显示。网络问题是导致命中不反馈的首要原因（你打中了但服务器判定没中），能看到延迟和丢包数意味着你能判断问题是枪法还是网络。</li><li><strong>色盲模式</strong>——即使你不是色盲，部分色盲模式也能改变敌人高亮颜色。紫色高亮在无畏契约的暗色调地图中比红色更显眼。这是个人偏好，可以去靶场切换测试。</li><li><strong>尸体/血迹</strong>——设置 → 视频 → 常规 → 显示尸体 → 关。尸体不提供任何战术信息，关掉后画面更干净、略微提升帧率。显示血迹同理——关。</li><li><strong>子弹孔</strong>——建议<strong>关</strong>。墙上弹孔是纯粹视觉污染，降低画面清晰度，无任何实用价值。</li></ul><h4>七、画面外的"界面"——你的听觉界面</h4><p>无畏契约的音频是最重要的"隐藏HUD"。音频设置参考模块5第四节（音频与网络优化）。这里补充游戏内音频选项：</p><ul><li>音频输出配置选<strong>立体声</strong>（不是环绕声）</li><li>HRTF——<strong>开</strong></li><li>语音聊天音量——<strong>75%-85%</strong>（比游戏声音略低但能听清）</li><li>开局/回合结束音乐——<strong>关</strong>（干扰注意力）</li></ul><p>最后提醒：信息过载和信息不足同样危险。你的HUD应该给你"刚好需要的信息"。如果你发现自己盯着小地图而不是准星，说明你的小地图太大了或者你看得太频繁了。信息的目的是帮助你更快地做出正确决策，不是让你分心。</p>' }
      ],
      contentPlaceholder: '游戏内参数是操作体验的直接决定因素。本模块深度讲解灵敏度选择逻辑、准星设计原则、画面最优配置以及高效键位布局。'
    },
    {
      id: 'aim-training',
      name: '练枪方法',
      icon: '🎯',
      category: 'advance',
      desc: '从靶场基础练习到第三方训练软件，构建系统化的日常练枪体系',
      tags: ['靶场', '练枪软件', '日常训练', '定位', '跟枪'],
      sections: [
        { title: '靶场基础训练流程', content: '<p>无畏契约内置的靶场（The Range）是所有练枪的起点。别急着去第三方软件——先把游戏内的靶场用到极致。</p><h4>一、靶场的独特优势</h4><ul><li><strong>引擎一致</strong>——靶场和实际游戏使用完全相同的弹道、移动速度、受击反馈。第三方练枪软件可以100%还原弹道但还原不了一个游戏的"手感"。</li><li><strong>靶场机器人有碰撞体积</strong>——第三方软件的球/方块和目标英雄的身体轮廓不同。无畏契约的Hitbox和视觉模型不是100%对齐的，只有在靶场打真实特工模型才能建立正确的瞄准参考。</li><li><strong>即时反馈</strong>——不需要加载任何外部程序，排位间隙就能进靶场打5分钟。</li></ul><h4>二、靶场标准训练流程</h4><p><strong>第一阶段：静态定位（5-10分钟）</strong></p><ol><li>进靶场 → 射击测试 → 选择"练习"模式</li><li>靶子设为<strong>静止</strong>，距离设为<strong>10m-30m</strong></li><li>用<strong>Guardian（半自动步枪）</strong>或<strong>Sheriff（左轮）</strong>——禁用连发，每发子弹都有后果</li><li>专注一件事：从靶子A移动到靶子B，做到"平滑启动 → 快速移动 → 精确定位 → 确认射击"。不要追求速度，追求定位精度——准星到达目标头上的那一刻才能开枪</li><li>靶子出现在屏幕不同位置，训练你不同角度下的定位能力</li></ol><p><strong>第二阶段：动态跟枪（5分钟）</strong></p><ol><li>靶子设为<strong>移动（Strafe）</strong>，速度从慢到快逐步增加</li><li>用步枪（Phantom / Vandal），目标是<strong>在靶子移动过程中保持准星贴头</strong></li><li>不追求击杀数量，只追求准星与目标头部轨迹的贴合度</li><li>这个训练直接提升你实战中对移动目标的爆头率</li></ol><p><strong>第三阶段：100靶消灭（日常检验）</strong></p><ol><li>靶场 → 射击测试 → 消灭100个靶子</li><li>记录完成时间。每天做一次，记录你的进步曲线</li><li>中分段玩家通常需要80-100秒，高分段可做到50-70秒</li><li>关键不是刷新纪录，而是<strong>观察自己的定位模式</strong>——哪些角度定位比较慢？是不是每次大角度甩枪后恢复准星时间太长？</li></ol><p><strong>第四阶段：急停+射击融合（5分钟）</strong></p><ol><li>靶场自由模式</li><li>按A移动 → 松A同时按D急停 → 急停瞬间开枪 → 确认击杀 → 重复</li><li>把急停和第一发子弹的触发时间压缩到最小间隔</li><li>常见问题：急停后停顿太久才开枪（因为你还在确认"准星在头上吗"），或还没完全停下来就开枪（子弹散了）</li></ol><h4>三、靶场训练的频率</h4><p>每天排位前<strong>至少15分钟靶场</strong>，这不是"练枪"而是"热身"。你不需要在热身期间提升技术——你需要在热身期间把你的肌肉和神经系统唤醒到最佳状态。热身不足直接进排位，前两三局大概率低温发挥。</p>' },
        { title: '第三方练枪软件使用', content: '<p>靶场练基础，第三方软件练专项。业界最主流的练枪软件是Aim Lab和Kovaak\'s，两者各有特色。你需要的是有目的的训练，不是无脑打格子。</p><h4>一、Aim Lab vs Kovaak\'s</h4><p><strong>Aim Lab</strong>——免费，Steam好评如潮。优势：内置无畏契约专用训练列表，弹道和灵敏度可直接从游戏同步。图形界面友好，数据分析强大（能追踪你在各个角度/距离的命中率热力图）。入门推荐。</p><p><strong>Kovaak\'s</strong>——付费（约30元），老牌练枪软件。优势：任务类型极度丰富（10000+创意工坊地图），参数自定义程度极高。可以精确模拟无畏契约的FOV、灵敏度、武器后坐力。资深玩家首选。</p><p>两者选一个就够了，别两个都装——分散精力。</p><h4>二、无畏契约专用训练场景</h4><p>以下场景名称在Aim Lab和Kovaak\'s中都可以搜到：</p><ul><li><strong>Microshot / Microflex</strong>——小范围微调定位。靶子出现在准星附近，训练你最终定位的手指/手腕微控。无畏契约爆头线微调的核心能力。</li><li><strong>Spidershot / Reflex Flick</strong>——反应速度+甩枪。靶子随机出现，训练看到目标后第一段快速定位的速度和精度。从视觉识别到鼠标移动的神经传导时间。</li><li><strong>Strafetrack / MotionTrack</strong>——移动目标跟枪。靶子不规则水平移动，训练平滑跟枪能力。对无畏契约中打移动中的敌人（Neon滑铲、Jett浮空、Raze跳雷）非常重要。</li><li><strong>Sixshot / 1wall6targets</strong>——多目标快速定位。这是最接近无畏契约实际对枪场景的训练——在多个角度之间快速切换定位。</li><li><strong>Gridshot</strong>——知名但<strong>不推荐</strong>。靶子太大，训练的是速度而不是精度，容易养成"甩到附近就开枪"的坏习惯。在无畏契约中，"附近"不等于爆头。</li></ul><h4>三、训练频率与时长</h4><p>每天打第三方软件<strong>20-30分钟</strong>就够了。超过40分钟的练枪效益递减——你的注意力和神经系统会疲劳，后面的训练是无效训练。保持高频（每天）比保持长时间（偶尔两小时）重要一百倍。一周六天每天20分钟 > 周末集中练4小时。</p><h4>四、灵敏度在练枪软件中必须完全一致</h4><p>在Aim Lab/Kovaak\'s中确保：FOV = 103（无畏契约16:9标准FOV）、灵敏度与游戏eDPI一致。大部分练枪软件支持直接选"Valorant"预设，自动同步FOV和灵敏度计算方式。</p>' },
        { title: '定位能力专项训练', content: '<p>定位能力（Click Timing）是无畏契约最核心的枪法维度。定位=你在看到敌人后，用最短时间把准星精确移动到敌人头部并点击的能力。这可以拆成三个子技能分别训练。</p><h4>一、定位的三个阶段</h4><p><strong>阶段1：视觉辨识（约150-200ms）</strong>——眼睛在屏幕上检测到敌人出现 → 大脑确认"那是敌人"→ 判断距离和方向。训练方法：死斗模式中刻意注意自己从"看到人"到"开始移动鼠标"之间的间隔。反应速度上限由生理决定，但可以通过睡眠充足和咖啡因适度改善。</p><p><strong>阶段2：快速接近（Ballistic Phase）</strong>——手臂/手腕发起的快速大范围移动，把准星从当前位置移动到目标附近。这是初始速度最快的阶段，但精度最低——结束时准星会在目标外围停下（误差约5-15像素）。训练方法：1wall6targets（小靶版）、Reflex Flick场景。</p><p><strong>阶段3：精密修正（Correction Phase）</strong>——手指/手腕的微调阶段，把准星从目标外围精确定位到头上。约30-80ms。这是高手和普通玩家最大的差距所在。训练方法：Microshot场景，只打小范围靶。</p><h4>二、专项训练方法</h4><p><strong>速度定位训练（Speed）</strong>：大靶子（比头大一圈）、短时间窗口。目标只有1个——在有时间限制的压力下把准星移动到靶子上。先练速度，再练精度。</p><p><strong>精度定位训练（Precision）</strong>：小靶子（比头小）、无时间压力。目标——每一次定位都必须精确到靶子中心。追求100%命中率，而不是数量。完成时间无所谓。</p><p><strong>融合训练（Speed + Precision）</strong>：正常头部大小靶子、正常时间压力。速度和精度并重。</p><p>推荐节奏：精度练5分钟 → 速度练5分钟 → 融合练5分钟。</p><h4>三、死斗模式——不可替代的实战定位训练</h4><p>死斗（Deathmatch）是唯一把真实玩家移动+无畏契约弹道+真实地图结合的练枪环境。每天排位前打<strong>2-3局死斗</strong>。死斗中不要关心K/D，只关心：①第一发子弹命中率（是否定位到头上了再开枪），②不同距离下的定位效率（近中远）。死斗中死掉没关系——你是在训练定位模式，不是在比赛。</p><h4>四、定位能力的衰减与维护</h4><p>定位能力如果不练每天约衰减3-5%。休假一周回来，第一天排位感觉"枪法没了"——不是幻觉。恢复到之前水平的所需时间大约是休息天数的一半（休一周→练3天恢复）。所以每天哪怕只练10分钟靶场也比完全不练好。</p>' },
        { title: '跟枪与压枪练习', content: "<p>无畏契约的枪械体系中，大部分步枪在远距离需要点射（Tap / Burst），中近距离则需要压枪（Spray Control）和跟枪（Tracking）。这两种技能与定位互为补充。</p><h4>一、无畏契约的弹道机制</h4><p>无畏契约的弹道与CS有本质区别：<strong>Valorant的弹道不是完全固定的</strong>。每把枪有一个弹道\"包线\"——前几发（通常5-6发）相对可控，之后弹道开始随机偏向。这意味着：</p><ul><li><strong>前6发</strong>——可以通过练习掌握方向修正，做到大致精准</li><li><strong>6发以后</strong>——弹道随机化开始，不能像CS那样全程靠\"压枪图案\"控制</li><li>所以无畏契约的压枪核心是<strong>前5-8发的控制和后面的泼水过渡</strong></li></ul><h4>二、Vandal vs Phantom 弹道差异</h4><ul><li><strong>Vandal</strong>——弹道散布比Phantom大，后坐力恢复更慢，但每发伤害更高（全距离一枪头带走）。适合：精准点射 + 短泼水（3-5发）。连射6发以上弹道急速失控。</li><li><strong>Phantom</strong>——弹道更紧凑，后坐力恢复更快，连射可控性更强。但远距离伤害衰减（15m+不能一枪头）。适合：中近距离点射+连射。泼水时弹道比Vandal更友好。</li></ul><h4>三、压枪训练步骤</h4><p><strong>第一步：墙面弹道记忆</strong></p><p>进靶场 → 找一面墙 → 不动鼠标，只按住左键打满一梭子 → 观察弹道上跳和偏移的轨迹。Vandal弹道约在第4-5发开始显著上跳并随机左右偏移，Phantom稍晚（6-7发）。记住\"弹道在哪个点开始失控\"——那是你泼水的极限长度。</p><p><strong>第二步：下压补偿</strong></p><p>在墙面练习中，向弹道偏移的反方向轻微移动准星——弹道上跳→准星微下移；弹道右偏→准星微左移。目标是让前8发的弹着点集中在一个头部大小的区域内。不要追求完美集中（做不到），但要控制在\"能打死人\"的程度。</p><p><strong>第三步：动态目标压枪</strong></p><p>靶场选移动靶，练习边走/边急停 + 泼水 + 压枪的组合。实战中很少有\"站撸一梭子\"的理想情况，更多的是\"急停→开枪→敌人移动→调整→继续开枪\"的动态过程。</p><h4>四、跟枪（Tracking）训练</h4><p>跟枪在无畏契约中的重要性被严重低估。实际上每一枪打在移动目标上的情况都需要跟枪能力：</p><ul><li>敌人Peek出来瞬间的头部跟枪</li><li>敌人跳在空中时的轨迹跟踪</li><li>敌人使用位移技能（Jett Dash、Raze跳雷、Neon滑铲）时的追踪</li></ul><p>训练方法：</p><ol><li>靶场选移动靶，只跟不射。把准星贴在移动靶头上保持连续跟踪至少5秒不脱离。速度从慢到快。</li><li>死斗模式中拿Phantom，看到人不急于爆头，而是保持准星贴头0.5秒再开枪。训练\"确认跟上了再打\"的习惯。</li><li>第三方软件中练Strafetrack等跟枪场景。</li></ol><h4>五、常见错误</h4><ul><li><strong>看到人就一口气打光弹匣</strong>——无畏契约的弹道随机化决定了30发连射的收益极低。打完10发还没击杀→停火→重新定位→再打。泼水10发以上命中率已经降到50%以下。</li><li><strong>压枪纯靠肌肉记忆拉到底</strong>——CS可以记弹道图案压到底，瓦不行。瓦的压枪是你和RNG的博弈，必须在第6-8发时判断当前弹道偏了多少并调整。</li><li><strong>从来不练跟枪</strong>——只练甩枪定位的人，遇到快速横移的敌人命中率直接从80%跌到30%。跟枪和定位一样重要。</li></ul>" },
        { title: '每日训练计划模板', content: "<p>知道练什么但不知道怎么安排时间？以下是根据不同目标和可用时间设计的训练模板。坚持比强度重要。</p><h4>每日最低配（15-20分钟）——保持手感</h4><ol><li><strong>靶场热身（5分钟）</strong>——静态靶定位 + 100靶消灭一次</li><li><strong>死斗模式（10分钟）</strong>——2局死斗，专注爆头线和第一发命中率</li><li><strong>靶场收尾（3分钟）</strong>——Guardian/Sheriff静态靶精度收尾</li></ol><p>适合只有碎片时间的玩家。能保证每天最低训练量，防止枪法退化。</p><h4>标准日常（40-50分钟）——稳步提升</h4><ol><li><strong>靶场热身（5分钟）</strong>——静态靶 + 动态跟枪</li><li><strong>第三方练枪软件（20分钟）</strong>——Microshot 5分钟 + Sixshot 5分钟 + Strafetrack 5分钟 + Spidershot 5分钟</li><li><strong>死斗模式（15分钟）</strong>——3局死斗，每局换不同武器（步枪→手枪→步枪）</li><li><strong>靶场收尾（5分钟）</strong>——急停+射击融合练习</li></ol><p>每天坚持这个量，一个月定位精度明显提升。适合黄金到钻石分段想系统提升的玩家。</p><h4>强化训练日（60-90分钟）——周末专项</h4><ol><li><strong>第三方练枪（30分钟）</strong>——精度定位15分钟 + 速度定位10分钟 + 跟枪5分钟</li><li><strong>死斗（20分钟）</strong>——4局死斗，每局设定一个主题（如：只打爆头线/只用Sheriff/只打移动目标）</li><li><strong>靶场专项（20分钟）</strong>——急停射击 + 移动靶跟踪 + 100靶计时（记录对比）</li><li><strong>自定义地图（20分钟）</strong>——选一张当天要打的地图，单人跑图练预瞄路线</li></ol><p>适合周末有充足时间时进行。一周1-2次强化训练即可。</p><h4>排位前热身（10-15分钟）——必须做</h4><ol><li>靶场静态靶3分钟</li><li>死斗2局（用当天排位要用的武器）</li><li>靶场急停射击2分钟收尾</li></ol><p>不要跳过这个步骤。热身和不热身的差距至少是你当天水平的10-15%。</p><h4>训练日志</h4><p>用一个简单的笔记或Excel记录：日期、训练时间、100靶完成时间、第三方场景的分数、今天训练感觉（1-10分）。追踪一个月的趋势才能看到真正的进步方向。不要被单次的坏成绩打击——看趋势。</p><h4>休息与恢复</h4><p>每周至少休息<strong>1天</strong>完全不练枪（排位可以打但要接受当天枪法可能稍差）。手部肌肉和神经系统需要恢复期。休息日后第一天的反应速度和定位通常比连续训练一周后更好——这就是恢复的意义。</p>" }
      ],
      contentPlaceholder: '告别盲目练枪。本模块提供从靶场到第三方软件的系统化练枪方案，包含定位、跟枪、压枪等专项训练及每日训练计划模板。'
    },
    {
      id: 'crosshair-placement',
      name: '预瞄技巧',
      icon: '🔍',
      category: 'advance',
      desc: '准星放置的核心原则、爆头线控制、不同地图的预瞄点位详解',
      tags: ['爆头线', '预瞄点位', '清点顺序', '角度优势'],
      sections: [
        { title: '爆头线的核心概念', content: "<p>爆头线（Crosshair Placement / Head Level）是预瞄的物理基础。预瞄的终极目标：你看到敌人的瞬间，准星已经在他头上——你只需要点一下鼠标。</p><h4>一、什么是爆头线？</h4><p>爆头线=地图上所有站立敌人头部高度连成的\"虚拟水平线\"。无论你在走廊、楼梯、窗口还是坡道，敌人头部都在一个相对固定的高度（站立时）。你的准星任何时候都应该贴在这个高度上移动。</p><p>为什么爆头线是最重要的枪法基础？因为横向定位（瞄准→目标头部）需要的时间和精度取决于你初始准星离目标头有多远。如果你的准星已经在爆头线上，你只需要横向移动——移动路径从\"斜线\"变成\"水平线\"，所需距离减少约30-40%。这就是预瞄的核心价值：<strong>把二维定位简化为一维定位</strong>。</p><h4>二、爆头线的视觉参考</h4><p>每张地图都有自然参考线帮你校准爆头线高度：</p><ul><li><strong>箱子/箱体边缘</strong>——大部分掩体的顶部边缘接近或等于爆头线高度</li><li><strong>门框横梁</strong></li><li><strong>墙壁装饰线/纹理横向接缝</strong></li><li><strong>队友的头（作为实时高度参考）</strong></li></ul><p>跑图时注意寻找这些参考标记。职业选手对每张图都有自己的爆头线地标。</p><h4>三、爆头线的三个层次</h4><p><strong>层次1：准星永远在头线高度</strong>——无论你在做什么（走路、技能、换弹），准星高度不变。新手最常见的问题是走路时准星对着地板或对着天。准星对地=看到人时要抬30度+横移=两段费时操作。这是\"预瞄\"最基础的含义。</p><p><strong>层次2：准星在敌人最可能出现的位置</strong>——不只是高度对，横向位置也要\"贴\"在掩体边缘或通路中心。这是\"预瞄\"的进阶——你的准星不仅高度对，还<strong>预判敌人会从哪里出现</strong>。</p><p><strong>层次3：结合地图知识与节奏</strong>——知道这张图、这个回合、这个时间段敌人最可能用什么姿势（站/蹲/跳）、从哪个角度Peek。这不是反应训练——这是知识储备。打到这个层次，你大部分击杀都不需要大幅移动准星。</p><h4>四、常见爆头线问题</h4><ul><li><strong>斜坡上准星高度失准</strong>——上坡/下坡时敌人头线高度相对于你来说是变化的（上坡敌人偏高、下坡敌人偏低）。需要根据坡度动态调整。</li><li><strong>不同特工身高差异</strong>——无畏契约所有特工模型的头部高度几乎完全一致（这是Riot刻意设计的竞技公平性考量），所以你不需要针对不同特工调整爆头线。唯一的例外是蹲姿和技能造成的姿态改变。</li><li><strong>长时间不走动后准星下垂</strong>——手自然放松时准星会微微下移。需要训练自己保持主动维持准星高度的意识。</li></ul><h4>五、如何训练爆头线</h4><ol><li><strong>自定义跑图</strong>——关闭Bot，单人进地图，沿着标准攻防路线行走。在每一个掩体边缘、转角、入口处，把准星精确对准你认为的爆头线上，然后开自定义Bot（设成静止）验证——准确度有多少？反复校准。</li><li><strong>死斗模式专注爆头线</strong>——打一局死斗，这次不关心击杀，只关心：我每次看到人时准星离他的头有多远？如果超过一个头的距离，说明预瞄不准。</li><li><strong>Guardian/Sheriff强制训练</strong>——用半自动武器强制自己\"必须爆头才能速杀\"，身体会自然学习把准星放到头线。</li></ol>" },
        { title: '清点预瞄路线', content: "<p>清点（Clearing Angles）= 以最高效率逐一把所有可能藏人的位置检查完，同时保持每个位置被检查时你都是有利的一方。</p><h4>一、角度优先级原则</h4><p>进入一个区域时，敌人可能藏匿的角度（Angles）不是平等的关系。角度之间有天然的优先级：</p><ul><li><strong>先清近点，再清远点</strong>——最近的敌人对你的威胁最大（他离你一步之遥，反应时间最短）。先把身边的角落清干净再瞄远处。</li><li><strong>先清常见位，再清非常见位</strong>——每一张地图都有\"默认架枪位\"（大部分人会站的位置）。优先预瞄这些位置，因为概率最高。</li><li><strong>先清右边再清左边（或反之）</strong>——清点的方向应形成连续的S形或Z形路线，不反复、不回头。这样你不会漏掉任何位置。</li></ul><h4>二、切片清点法（Slicing The Pie）</h4><p>这是来自现实CQB战术的FPS清点技巧。原理：把进入一个区域时能看到的所有角度想象成一个扇形\"饼\"，你沿着弧线移动，一次只暴露给一个\"切片\"角度。</p><p>具体操作：站在掩体边缘，<strong>沿着掩体弧线外侧移动</strong>（不是垂直切出去），每次只让一个潜在角度进入视野。确认该角度安全后再继续移动暴露下一个角度。循环直到清完整个扇形。</p><p>这样做的好处：你永远不会同时暴露给两个角度——不会出现\"清左边时被右边打死\"的情况。</p><h4>三、预瞄路线的核心原则</h4><ol><li><strong>准星始终贴在掩体边缘</strong>——你移动时，准星保持在可能敌人出现的掩体边缘前方一个头宽的位置。敌人Peek出来，你的准星已经在那个位置了。</li><li><strong>移动+预瞄同步</strong>——你边移动，准星边从上一个清点位置滑向下一个。不要停下来再调整准星。</li><li><strong>反方向预瞄</strong>——如果你在清右边，身体贴着右边墙，准星对着左边可能出来的位置——因为你正在利用右边掩体保护右侧，左侧是未覆盖区域。很多玩家反过来（贴着右边墙却瞄着右边），结果左边开放区域被白打。</li><li><strong>速度和精度平衡</strong>——清太快=预瞄走样、漏位置。清太慢=队友等到不耐烦、对方已经换位。死斗中练习找到自己的清点节奏。</li></ol><h4>四、实战清点示例</h4><p>以亚海悬城A点进攻为例：A门进点 → 先清左边近角（箱子后）→ 准星滑向A点楼梯（常见架枪位）→ 再滑向A点后方的Hands（天堂）位置 → 再扫向右边Generator（发电机）→ 最后清A点后方的深处。整个过程准星画一个从左到右的弧线，每个停顿都是一个预瞄位。</p><h4>五、训练方法</h4><p>自定义房间单人跑图，沿着进攻路线从起点到终点，在每个转角、每个掩体前停下来问自己：这里有几个角度？优先级是什么？我的准星应该贴在哪？然后实际操作。做完后用慢动作回放自己的画面（录屏），观察：有几次你的准星直接对着空白墙壁而不是掩体边缘？有几次你同时暴露给两个角度？</p>" },
        { title: '角度优势与Peeker优势', content: "<p>在无畏契约中，两个玩家互相对枪时，决定胜负的不仅是枪法——你站的位置和对方站的位置之间的几何关系，天生就有一方占优。</p><h4>一、角度优势（Angle Advantage）</h4><p>角度优势=你与掩体边缘的距离决定了你看到敌人时的时间差异。</p><p><strong>核心规则：离掩体边缘越远的人，越先看到对方。</strong></p><p>原因：你离掩体边缘远→你的视角在更远处与敌人的视角线相交→你的视野范围比他大→他还没看到你时你已经看到了他肩膀的一小部分。</p><p>实战应用：架枪时<strong>远离掩体边缘</strong>架。如果你站在墙角紧紧贴着墙，你和墙角距离为零——你的视野最窄，你会最晚看到拐角过来的敌人。退后两步再架同一个角度，你看到敌人的时间能提前几十到一百多毫秒。</p><h4>二、Peeker优势（Peeker's Advantage）</h4><p>Peeker优势=在在线FPS中，主动拉出来的人（Peeker）相对于架枪者（Holder），有一个<strong>网络延迟造成的先手优势</strong>。</p><p>原因：无畏契约是客户端-服务器架构。Peeker从掩体后出来→他的客户端把移动信息发给服务器→服务器更新他的位置→服务器把新位置发给架枪者→架枪者的客户端渲染出Peeker。在这一整个链路中，Peeker已经在自己的客户端上看到了架枪者并且可以开始射击，而架枪者需要等服务器更新后才能看到Peeker。</p><p>这个延迟通常约<strong>30-80ms</strong>（取决于双方网络），在128 Tick服务器上比64 Tick小一些，但依然存在。这意味着：<strong>主动Peek的人有约0.03-0.08秒的先手优势</strong>。</p><h4>三、Peeker优势能抵消吗？</h4><p>不能完全抵消，但可以缩小：</p><ul><li><strong>角度优势可以部分对冲Peeker优势</strong>——你站得远→对方拉出来之前你就看到了他肩膀的一小段→你提前开始射击→他的Peeker优势被你的角度优势吃掉一部分。</li><li><strong>不要站在对方预期你的位置架枪</strong>——对方知道你在X位置架枪，他Peek时准星已经预瞄在你位置附近了。你把位置偏移一个身位，他预瞄落空，需要重新定位，时间优势就没了。</li><li><strong>近墙不架枪</strong>——贴着墙角架=角度劣势+被Peeker优势最大化。站在墙后面适当距离，最大化你的角度优势。</li></ul><h4>四、几何优势的实战应用</h4><ul><li><strong>大角度架枪（Wide Hold）</strong>——离预判Peek位置偏离多一些，给对方一个他不预期的角度。风险是你也被暴露给更多其他角度。</li><li><strong>小角度架枪（Tight Hold）</strong>——只暴露一个非常窄的缝隙，对方经过时你只有极短窗口可以开枪。风险是命中率低。</li><li><strong>偏移架枪（Off-Angle Hold）</strong>——站在对方不太可能预瞄的位置（非默认位），利用对方查默认位时的注意盲区。这是最有效的防守策略之一。前提：你能在其他角度保护自己。</li></ul><h4>五、你自己Peek时的最佳实践</h4><ol><li><strong>不要走路Peek</strong>——静步Peek是自己放弃了Peeker优势（移动太慢，对方看到你时你还在慢悠悠移出来）。Peek必须是<strong>全速跑出去</strong>，利用移动速度最大化Peeker优势。</li><li><strong>Peek + 急停 + 开枪 = 一套动作</strong>——拉出去→反方向急停→准星定位→开枪。这四个步骤之间的间隔越小，你的击杀效率越高。</li><li><strong>Jiggle Peek（晃身）</strong>——快速A-D-A-D小幅度晃动，只暴露头部一瞬间。用来获取信息（确认位置）和诱使对方开枪（暴露位置）。不要用Jiggle Peek去对枪——配合角度劣势+Peeker优势被稀释，你几乎必输。</li><li><strong>宽Peek vs 窄Peek</strong>——宽Peek=大幅度拉出来，暴露给多个角度，适合主动进攻。窄Peek=小幅度拉出来只对一个角度，适合清特定位置。</li></ol>" },
        { title: '各地图预瞄要点', content: "<p>以下列出无畏契约当前12张地图的预瞄关键区域。每张图都有几个\"预瞄定胜负\"的位置。</p><h4>亚海悬城（Ascent）</h4><ul><li><strong>A门入口</strong>——进门后第一时间预瞄A楼梯（天堂下方），这是最常见的防守站位。其次扫向Generator</li><li><strong>B点市场（Market）</strong>——进入B点前要先清Market窗口（左侧高窗）和B点后方角落。防守方经常从这个窗口架枪</li><li><strong>中路（Mid）</strong>——中路是亚海悬城的灵魂。控制中路的团队控制地图信息流。预瞄中路对面上方的Top Mid和下方的Bottom Mid</li></ul><h4>源工重镇（Bind）</h4><ul><li><strong>传送门出口</strong>——两个传送门是源工重镇的核心。传送到另一侧前，准星预瞄在传送门出口方向。传过去后即刻检查最近的两个角落</li><li><strong>A点淋浴间（Shower）</strong>——防守方可以在多个角度（Shower内部、Shower门口、A点后方）架枪。清Shower时切片法非常关键</li><li><strong>B点水烟馆（Hookah）</strong>——Hookah窗口是B点最热门的交火点。进攻方进入B点前必须先清Hookah</li></ul><h4>隐世修所（Haven）</h4><ul><li><strong>三包点特性</strong>——隐世修所是唯一的三包点图。防守方通常2-1-2或2-2-1分配。进攻方需要利用人数优势集中打一个点</li><li><strong>A点长廊（Long A）</strong>——最长的进攻路线，攻击方需要清多个角度才能进入A点。A点后方的Tower是防守方常见位置</li><li><strong>C点车库（Garage）</strong>——车库是攻防双方的必争之地。控制车库等于控制C点的信息</li><li><strong>中门（Mid）</strong>——隐世修所中门信息量巨大，控制中门的人可以支援A和C</li></ul><h4>霓虹町（Split）</h4><ul><li><strong>B点绳索（Ropes）</strong>——B点绳索是进攻方的噩梦。从绳索上来需要清上方、前方、左侧三个方向</li><li><strong>中下水道（Vent / Sewer）</strong>——中下水道是攻防转换的核心通道</li><li><strong>A点坡道/拐角（Ramps / Elbow）</strong>——A点进攻路线狭窄，预瞄必须高度精确</li></ul><h4>深海明珠（Pearl）</h4><ul><li><strong>B点长廊（Long B）</strong>——深海明珠的长走廊需要远距离预瞄能力</li><li><strong>A点艺术区/掩体（Art / Dugout）</strong>——A点结构复杂，多个层次的高度差需要动态调整爆头线</li><li><strong>中门（Mid Doors）</strong>——中门是PVP最频繁的区域，同时防守方B连接的架枪需要留意</li></ul><h4>微风岛屿（Breeze）</h4><ul><li><strong>A点大厅（A Hall）</strong>——进攻A点需要先控制A大厅，清理多个近点角落后再向包点推进。防守方常在A桥（A Bridge）和包点后方架枪</li><li><strong>B点隧道（B Tunnel）</strong>——B隧道狭窄且拐角多，进攻方需要步步为营。出隧道后预瞄B点左侧小房间和右侧深处</li><li><strong>中路（Mid）</strong>——微风岛屿中路极其开阔，适合狙击枪。控制中路意味着可以快速支援A或B</li></ul><h4>森寒冬港（Icebox）</h4><ul><li><strong>A点高台（A Site Rafters / Nest）</strong>——高低差是森寒冬港的核心。进攻方清A点必须先清上方Nest和Rafters，再清下方角落</li><li><strong>B点厨房（B Kitchen）</strong>——B厨房是防守方的核心站位，连接B点和中路。进攻方必须清掉厨房才能安全下包</li><li><strong>中路管道（Mid Tube / Boiler）</strong>——中路的管道和锅炉房是攻防双方争夺最激烈的区域，控制此处等于控制转点线路</li></ul><h4>莲华古城（Lotus）</h4><ul><li><strong>三包点独特布局</strong>——莲华古城是第二个三包点地图。A点、B点、C点呈三角形分布，旋转门（Rotating Doors）连接各区域</li><li><strong>A点树根（A Root / Tree）</strong>——A点树根区域是防守方天然掩体，进攻方需要先清树根后再推进</li><li><strong>C点水区（C Waterfall / Mound）</strong>——C点地形复杂，瀑布音效会掩盖脚步声。防守方常在土丘（Mound）后架枪</li></ul><h4>日落之城（Sunset）</h4><ul><li><strong>A点小巷（A Alley）</strong>——A小巷是进攻A点的主路线，拐角密集需要切片清点。防守方常在A点后方（CT Spawn方向）架枪</li><li><strong>B点市场（B Market）</strong>——B市场是B点的核心争夺区。控制市场等于切断防守方的转点路线</li><li><strong>中路庭院（Mid Courtyard）</strong>——中路庭院连接A和B，是信息枢纽。控制中路后可以灵活选择进攻方向</li></ul><h4>裂变峡谷（Fracture）</h4><ul><li><strong>双向进攻路线</strong>——裂变峡谷的独特之处在于防守方在地图中央、进攻方从两侧夹击。进攻方需要注意来自背后的防守方绕后</li><li><strong>A点天桥（A Bridge / Walkway）</strong>——A点上方的天桥是防守方优势位，进攻方进入A点必须先清天桥</li><li><strong>B点塔楼（B Tower / Arcade）</strong>——B塔楼居高临下，控制B点大部分区域。进攻方需要用烟雾遮挡塔楼视野后再下包</li></ul><h4>幽邃地窟（Abyss）</h4><ul><li><strong>A点悬崖（A Cliff / Drop）</strong>——地图边缘的悬崖是即死区域，技能推人（如Raze跳雷、Breach震荡）威胁巨大。预瞄需要注意悬崖边缘的非常规站位</li><li><strong>B点遗迹（B Ruins）</strong>——B点遗迹区域掩体分散，多个高低层次需要动态调整预瞄高度</li><li><strong>中路天桥（Mid Bridge）</strong>——连接A和B的高架桥是狙击手的天堂，控制天桥可以俯瞰大片地图区域</li></ul><h4>盐海矿镇（Corrode）</h4><ul><li><strong>A点矿道（A Mine / Tunnel）</strong>——狭窄的矿道是进攻A点的主路线，拐角密集且照明昏暗，防守方常利用阴影架枪。清点时需要格外留意角落暗处</li><li><strong>B点堡垒（B Fortress / Ramp）</strong>——B点采用多层结构，防守方可利用高低差从多个层次架枪。进攻方需要从下往上逐层清点</li><li><strong>中路天井（Mid Atrium）</strong>——中央天井连接A、B两路，是信息争夺的核心。控制天井可以俯瞰两条主要进攻路线</li></ul><h4>预瞄要点总结</h4><p>每张图跑图时应标记出：①所有\"默认架枪位\"（敌人最可能在的位置）②所有\"非默认位\"（出奇制胜的位置）③所有高度差明显的位置（影响爆头线校准）。带着这三点去死斗和排位中实践，预瞄才会从理论变成肌肉记忆。</p>" }
      ],
      contentPlaceholder: '预瞄是降低反应时间的最有效手段。本模块讲解爆头线控制原理、清点标准路线、角度优势理论以及各张地图的关键预瞄点位。'
    },
    {
      id: 'map-knowledge',
      name: '地图理解',
      icon: '🗺️',
      category: 'game-sense',
      desc: '每张地图的攻防路线、关键位置、技能配合点位与战术要点深度分析',
      tags: ['地图', '攻防', '技能点位', '路线', '道具'],
      sections: [
        { title: '地图基础架构分析', content: "<p>无畏契约的地图设计遵循严格的竞技逻辑。每一张地图都可以拆成三个基本架构层：空间结构、通道网络、控制区域。理解这些架构，你就理解了\"为什么这张图这么打\"。</p><h4>一、空间结构：三层模型</h4><p>几乎每张无畏契约地图都可以分为三层：</p><ul><li><strong>进攻方出生区（Attacker Spawn）</strong>——安全区域，进攻方准备阶段在此购买和制定战术。通常有2-3条路线通往地图中部。</li><li><strong>争夺区（Contested Zone / Mid）</strong>——地图中央的开放区域，攻防双方在此争夺信息和控制权。控制争夺区的团队拥有更高的转点和包夹能力。</li><li><strong>防守方包点区（Defender Site）</strong>——炸弹点的防守阵地。通常有2-3个入口，防守方需要在入口处构建防线。</li></ul><h4>二、通道网络：路线即战术</h4><p>每张地图的路线都有命名（通常是社区约定俗成的），这些命名决定了信息传递的效率。线路类型决定战术类型：</p><ul><li><strong>长线（Long）</strong>——开阔、射程远、适合狙击和长枪对枪。进攻方需要更多烟雾和时间。</li><li><strong>短线（Short）</strong>——紧凑、近距、适合冲锋和快速进点。</li><li><strong>中路线（Mid）</strong>——连接长线和短线的\"交通枢纽\"。控制它等于切断了对方的信息流动。</li></ul><h4>三、控制区域（Map Control）：信息为王</h4><p>无畏契约不是占领面积大的游戏——是占领\"关键位置\"的游戏。一张地图上真正决定胜负的区域可能有3-5个：</p><ul><li><strong>中路控制</strong>——控制中路可以在进攻/防守之间快速转点</li><li><strong>终极球（Ult Orb）</strong>——每张地图有2个终极球，控制球区可以加速己方大招经济</li><li><strong>默认架枪位</strong>——防守方在特定位置架枪可以覆盖2-3个入口。进攻方必须先用技能（烟/闪/探测）清掉这些位置</li></ul><h4>四、地图平衡性指标</h4><p>游戏设计师衡量地图平衡的关键数据：攻防胜率比。理想状态是攻击方48-52%胜率（防守方略微占优）。如果一张图攻击方胜率超过55%，说明防守方需要更多天然优势；如果防守方胜率超过60%，攻击方很难受。</p><p>作为玩家要理解：有些图天然偏防守（霓虹町是典型防守图），有些图偏进攻（深海明珠进攻胜率偏高）。选特工时考虑地图特性。</p>" },
        { title: '进攻与防守路线', content: "<p>进攻与防守是同一张地图的两面。理解双方的路线和选择，才能预判对手的行动。</p><h4>一、进攻路线设计原则</h4><p>每回合的进攻路线由三个因素决定：经济（能买什么技能/武器）、信息（知道对面在哪）、时间（还剩多少秒）。标准进攻路线模式：</p><p><strong>默认推进（Default）</strong>——进攻方散开到不同路线收集信息、清控图、消耗防守方技能。不急于进点。通常花费30-50秒。目标：获得中路的控制权或某个关键位置的信息，然后根据防守方的反应决定打哪个点。</p><p><strong>快攻（Rush）</strong>——五个人用最短时间、沿一条路线快速冲进一个包点。优势：速度碾压、防守方来不及调整站位。劣势：如果被预判到或被一颗好烟挡住，冲进去的五人全部暴露在不利位置。</p><p><strong>慢攻/假打（Slow / Fake）</strong>——一个或两个人制造假象（丢技能、制造脚步声），吸引防守方注意力，主力队员迅速转移到另一边进攻。假打的精髓在于\"像真的\"——如果你只在另一个点丢了一颗技能就走，防守方不会上当。</p><h4>二、防守阵型配置</h4><p>五个人守三个点（隐世修所和莲华古城例外），天然兵力不足。防守靠的是站位配置减少人力需求：</p><ul><li><strong>2-1-2（标准防守）</strong>——两个点各2人，连接位1人（或点内2人+点外2人+中1人）。最均衡的防守配置。</li><li><strong>3-2（偏重一侧）</strong>——根据对方的经济、阵容和历史偏好，预测对方可能打哪个点后集中3人防守。</li><li><strong>1-3-1（中重防）</strong>——1人守A、3人守中区域、1人守C（隐世修所）。中路3人可以在A和C之间灵活支援。</li><li><strong>Stack（堆点）</strong>——4-5人同时守一个点。高风险高回报——赌对方一定会打这个点。</li></ul><h4>三、转点（Rotation）</h4><p>防守方在确认对方要打哪个点之后，其他点的防守者需要\"转点\"去支援。转点速度决定了防守方是否来得及守包。转点的关键原则：</p><ul><li><strong>确认了再转</strong>——没确认对方意图就提前转点，暴露其他点空虚</li><li><strong>保持至少一人留守原位</strong>——防止对方调虎离山</li><li><strong>转点路线要安全</strong>——转点途中有敌军可能截断，需要先清路线</li></ul><h4>四、回防（Retake）</h4><p>对方已经下包，你作为防守方需要\"回防\"清除包点敌人并拆弹。回防的核心战术：</p><ul><li><strong>数人头</strong>——确认对方还剩几个人。回防前通过队友死亡信息和最后位置推断对方存活人数和可能位置</li><li><strong>协同入口</strong>——两个以上队员从不同入口同时进入包点（不要一个接一个送）</li><li><strong>时间管理</strong>——拆弹需要7秒（4秒+3秒后半段）。确认时间够再执行拆弹，必要时空拆（假拆引诱对方Peek）</li></ul>" },
        { title: '关键控制区域', content: "<p>每张地图都有3-5个\"谁控制谁就掌握主动\"的区域。这些关键位置决定了地图的节奏。</p><h4>一、什么是关键控制区域</h4><p>关键控制区域满足以下至少两个条件：</p><ol><li><strong>视野辐射范围大</strong>——站在这个位置能看到多条路线/多个入口</li><li><strong>转点效率高</strong>——从这个位置出发能在最短时间内到达两个包点</li><li><strong>限制对方走位</strong>——控制这个位置=对方不敢走某条路线</li></ol><h4>二、各图关键区域速查</h4><p><strong>亚海悬城（Ascent）— 中路</strong>：亚海悬城中路是兵家必争。上方Top Mid控制对A点的视野，下方Bottom Mid通向B点Market。控制中路的团队可以随时威胁两个包点。中路控制权决定了至少60%的回合走向。</p><p><strong>源工重镇（Bind）— 传送门</strong>：两个传送门让攻防双方都能瞬间跨越半张地图。传送门附近是最关键的区域。B点水烟馆（Hookah）窗口对于压制B点入口至关重要。</p><p><strong>隐世修所（Haven）— 中路</strong>：隐世修所的中路连接A、B、C三个包点。控制中路的防守方可以从一个位置对两个包点进行支援。中路失守后防守方被动。</p><p><strong>霓虹町（Split）— 绳索/中下水道</strong>：霓虹町的中层结构让控制中层的团队可以在A点和B点之间灵活切换。</p><p><strong>深海明珠（Pearl）— 中门/B连接</strong>：深海明珠的中门是攻防双方最初的信息争夺点。B连接是防守方连接A和B的生命线。</p><p><strong>微风岛屿（Breeze）— 中路大厅</strong>：微风岛屿中路极其开阔，适合狙击枪。控制中路大厅可以快速支援A点或B点。</p><p><strong>森寒冬港（Icebox）— 中路管道/锅炉房</strong>：中路的管道和锅炉房是攻防争夺最激烈的区域，控制此处等于控制转点线路。</p><p><strong>莲华古城（Lotus）— 旋转门</strong>：连接三个包点的旋转门系统是莲华古城独有机制。控制旋转门附近的区域可以在A、B、C之间快速转点。</p><p><strong>日落之城（Sunset）— 中路庭院</strong>：中路庭院连接A和B，是信息枢纽。控制中路后可以灵活选择进攻方向。</p><p><strong>裂变峡谷（Fracture）— 防守方出生区两侧</strong>：裂变峡谷的独特双向进攻设计让进攻方从两侧夹击。控制两侧入口是防守方生命线。</p><p><strong>幽邃地窟（Abyss）— 中路天桥</strong>：连接A和B的高架桥可俯瞰大片地图区域。控制天桥等于控制全局信息。</p><p><strong>盐海矿镇（Corrode）— 中路天井</strong>：中央天井连接A、B两路，多层结构让控制天井的团队可以俯瞰两条主要进攻路线，快速支援任一包点。</p><h4>三、控制区域的阶层</h4><p>不是所有控制区域都同等重要：</p><ul><li><strong>一级区域（Tier 1）</strong>——中路的最高点或最核心位置，控制它=控制全局信息流</li><li><strong>二级区域（Tier 2）</strong>——包点入口附近的控制位，控制它=限制那条路线的攻防选择</li><li><strong>三级区域（Tier 3）</strong>——次级角度和非常规站位，用来出其不意</li></ul><p>在比赛中，你应该清楚地知道自己当前在哪个阶层的控制区域活动，以及你的特工在这个区域的优势是什么（哨兵适合守Tier 2入口，决斗者适合争夺Tier 1中路）。</p>" },
        { title: '技能与道具点位', content: "<p>无畏契约中技能（烟、闪、探测、墙体）的放置点位是地图理解的关键一环。好的技能点位=用最少资源获得最大视野限制。</p><h4>一、烟雾点位原则</h4><p>烟雾是无畏契约最重要的战术道具。好的烟雾能自动\"切割\"地图，限制防守方视野。烟点位的评价标准：</p><ul><li><strong>覆盖面</strong>——烟能否完全遮住目标入口/位置，不给对方留缝隙</li><li><strong>不可被轻易绕过</strong>——烟雾太浅→对方一个跳就能越过烟看到后面</li><li><strong>配合队友角度</strong>——烟雾放下后，队友可以在安全位置等对方出来</li></ul><p>每张地图每个包点入口都有几个\"标准烟位\"，学习这些是玩好控制者（Controller）的基本功。</p><h4>二、闪光/探测点位</h4><p>闪光弹（Flash）和探测技能（Recon）的关键：<strong>让队友在敌人被致盲/暴露的瞬间Peek出去</strong>。闪光不是你自己用的——是你闪了之后队友出去打。好的闪光点位：</p><ul><li>队友能看到闪光爆了但自己不被致盲</li><li>爆在敌人视线正前方而不是侧面（侧面致盲效果差）</li><li>不会闪到正在前推的己方队友（Pop Flash=在掩体后闪完再拉出去，避免闪到队友）</li></ul><h4>三、墙体/屏障点位</h4><p>Sage的冰墙、Deadlock的屏障、其他特工的墙体技能——好的墙体能在敌人预料之外切断路线、延缓推进、创造临时掩体。</p><h4>四、技能点位学习法</h4><p>不要只看视频记点位坐标——进自定义模式，站在标准位置上反复练习丢技能。目标是让每一颗烟/闪都能重复、稳定地落在同一位置。因为竞技中你没有第二次机会：烟没封好，队友进去死了，这回合就没了。每个控制者（Controller）玩家都<strong>必须</strong>在自定义中练习过所有地图的基本烟位。</p>" },
        { title: '地图更新追踪', content: "<p>无畏契约的地图池（Map Pool）是动态轮换的。Riot每个赛季会调整地图池（通常7张地图在池中），进行平衡性调整（移动掩体位置、改变入口宽度、增减箱子）。</p><h4>一、地图版本的重要性</h4><p>地图的一个小改动可能让之前最强站位变成最弱站位。一个箱子被移动到旁边两米→之前你在它后面架枪是无敌位，现在它不遮住关键角度了→你还站在原来位置→被爆打爆。所以每次新赛季更新日志必须仔细阅读地图改动部分。</p><h4>二、如何追踪地图变动</h4><ul><li><strong>官方补丁说明</strong>——每赛季/每幕更新日志中详细列出地图改动</li><li><strong>社区分析视频</strong>——更新后24小时内会有大量创作者分析地图改动对战术的影响</li><li><strong>职业比赛观察</strong>——VCT赛事中职业战队如何根据新版本调整站位和战术，是最权威的参考</li></ul><h4>三、地图从\"学会\"到\"精通\"</h4><p>学会：知道每条路叫啥、包点在哪。精通：</p><ul><li>知道每个位置的爆头线参考标记</li><li>知道从任一点走到另一点的最短时间和最快路线</li><li>知道每个入口的最佳烟位、最佳闪位</li><li>知道对方ECO（没钱）时和对方满配时防御方会站哪些不同位置</li><li>能根据队友的位置和状态自主判断应该去哪个区域</li></ul><p>精通一张地图至少需要在这张图上有20-30小时的排位经验。</p>" }
      ],
      contentPlaceholder: '地图是一切战术的载体。本模块深入分析每张地图的架构逻辑、关键控制区域、进攻/防守标准路线以及技能配合的最佳落点。'
    },
    {
      id: 'movement',
      name: '身法操作',
      icon: '💨',
      category: 'advance',
      desc: '急停、大跳、旋转跳、空中控制、技能位移等身法技巧的系统化训练',
      tags: ['急停', '大跳', '旋转跳', '技能位移', 'peek'],
      sections: [
        { title: '急停与反方向急停', content: "<p>急停（Counter-Strafing / Stutter-Step）是FPS中最基础的移动技术，也是无畏契约中从低分段到高分段必须跨过的一道坎。</p><h4>一、急停的物理原理</h4><p>在无畏契约中，移动中的子弹是不精准的（移动误差）。要让子弹精准，你的角色移动速度必须降低到接近零。急停的原理：当你按住A向左移动时，松开A并瞬间<strong>轻点D（反方向键）</strong>——角色获得向右的加速度，与原有的向左速度对消，角色在极短时间内降速到零。</p><p>这个\"降到零\"的时间窗口就是你开枪的窗口。按得太早（还在向左移动）→子弹散了。按得太晚（角色已经因为松A而自然停下来了）→你浪费了时间。</p><h4>二、急停的正确操作</h4><p>以向左移动（A键）为例：</p><ol><li>按住A向左移动</li><li>看到敌人→松开A</li><li>同时（几乎是瞬间）轻点D键</li><li>角色速度归零的瞬间→开枪（左键）</li><li>开枪后可以选择继续移动（继续AD移动）或保持架枪</li></ol><p>注意：是<strong>\"轻点\"</strong>反方向键，不是按住。按住D会让你反向移动。轻点的时间约<strong>0.05-0.1秒</strong>，足够抵消惯性但不会让你反向走。</p><h4>三、急停的节奏感</h4><p>急停是一种节奏感，不是精确计时。训练时用节拍：按住A（2-3拍）→轻点D（半拍）→开枪（一拍）。在靶场和死斗中反复练习这个A-D-Shoot的节奏，直到变成不需要思考的肌肉记忆。</p><h4>四、斜向急停</h4><p>如果你按住W+A（前左），你需要轻点S+D（后右）来急停。斜向急停的难度更大因为需要同时按两个方向键。实战中尽量用纯A/D的横向移动，因为A/D急停最简单最可靠。</p><h4>五、死斗急停强化训练</h4><p>死斗模式中强制自己遵守规则：<strong>每次开枪前必须急停</strong>。如果你发现自己在移动中开枪（没急停），就惩罚自己——停止射击重新定位。前三天会觉得束缚，一周后急停会自动内化。</p><h4>六、常见错误</h4><ul><li><strong>按反方向键太重/太久</strong>——角色直接反向走了。急停点一下就够</li><li><strong>先开枪后急停</strong>——前几发子弹是散的，浪费了急停的定位时间</li><li><strong>按住Shift（静步）移动中开枪</strong>——静步速度虽然慢但依然高于\"精准速度\"，静步中开枪仍有误差</li><li><strong>只用松键自然停</strong>——不按反方向键，让能量自然衰减。降速到零需要的距离比急停长得多</li></ul>" },
        { title: '大跳与旋转跳', content: "<p>大跳（Bunny Hop / BHop）和旋转跳（Air Strafe）是源自Source引擎时代的经典移动技术。无畏契约对这两项技术做了限制（不能像CS那样无限连跳加速），但掌握它们仍然能给你明显的走位优势。</p><h4>一、大跳（Bunny Hop）</h4><p>大跳=在空中按住跳跃键，落地瞬间再次起跳，实现连续跳跃。连续跳跃时配合<strong>空中转向（Air Strafe）</strong>可以改变方向并保持速度。</p><p>在无畏契约中的实际应用：</p><ul><li><strong>快速跑位</strong>——开局阶段大跳配合空中转向可以比纯跑步快一小段距离（尽管增益不如CS明显）</li><li><strong>越过拐角</strong>——来到一个转角，预判对面有人在架枪→跳出去而不是走出去→对方预瞄在站姿头线高度→你跳在空中时在他的预瞄上方→他需要调整瞄准→你获得了额外时间和机会</li><li><strong>走位不可预测性</strong>——直线跑步的轨迹可以被精确预判，跳跃让轨迹变化更难被命中</li></ul><h4>二、旋转跳（Air Strafe）</h4><p>在空中按住A或D并同步旋转鼠标方向，可以让空中轨迹弯曲。操作：</p><ol><li>起跳</li><li>空中按住A（左移）的同时，鼠标<strong>平滑向左转</strong></li><li>或按住D（右移）的同时，鼠标<strong>平滑向右转</strong></li><li>角色轨迹会变成向左/右弯曲的弧线</li></ol><p>关键：<strong>鼠标转向方向和按键方向必须一致</strong>（按A时鼠标左转，按D时鼠标右转）。不一致则无效。</p><p>应用场景：跳过拐角后立即改变方向，避免直线暴露给预瞄。</p><h4>三、无畏契约的跳蹲（Crouch-Jump）</h4><p>跳跃最高点+蹲下可以让你跳到更高的平台（比纯跳跃高约一个头的距离）。部分地图的特定位置（如霓虹町绳索区的平台、亚海悬城中路箱子）需要跳蹲才能上去。操作：空中按住蹲（Ctrl），落地时释放。</p><p>设置中有\"将蹲伏与跳跃绑定\"选项——如果你不习惯手动跳蹲可以开启，但建议手动学，因为不是所有跳都需要蹲。</p><h4>四、实用跳跃总结</h4><ul><li><strong>跑位跳</strong>——正常跑步+空中转向优化路线</li><li><strong>晃身跳</strong>——跳出去看到信息后在空中转向跳回来（获取信息+躲避子弹）</li><li><strong>跳蹲上高台</strong>——需要上特殊位置时</li><li><strong>Jump Peek（跳探）</strong>——在掩体后跳起来窥视对面，比站姿Peek更难被爆头（因为头线不在预期高度）</li></ul>" },
        { title: '空中身法控制', content: "<p>无畏契约中有多位拥有空中位移能力的特工（Jett、Raze、Neon、Omen等）。空中的轨迹管理是这些特工的核心技术。</p><h4>一、Jett — 浮空与Dash</h4><p>Jett的被动让她可以按住跳跃键滑翔。在空中，Jett可以：</p><ul><li><strong>浮空转向</strong>——跳起后按住跳跃键浮空，配合A/D+鼠标转向来调整空中位置。在空中画弧线躲避地面子弹。</li><li><strong>Dash（E技能）</strong>——在空中Dash可以瞬间水平位移，改变敌人预判的落点。</li><li><strong>Updraft（Q技能）</strong>——向上飞起后可以浮空、Dash、或两者组合。浮空后保持移动——静止浮空的Jett是活靶子。</li></ul><p>Jett的浮空是主动技能中最强的空中控制能力，但也是最高风险的——在空中没有掩体，需要你对敌人的位置有精确判断。</p><h4>二、Raze — 跳雷与飞行</h4><p>Raze的Blast Pack（Q技能）可以把她弹飞到空中。核心控制：</p><ul><li><strong>双跳雷</strong>——先用第一个雷弹起，在空中使用第二个雷二次加速，获得超远距离的空中位移。</li><li><strong>空中转向</strong>——在跳雷弹飞后，A/D+鼠标控制空中轨迹和落点。</li><li><strong>结合大招</strong>——跳雷弹飞后在空中发射大招（火箭炮），利用高空角度打击掩体后的敌人。</li></ul><h4>三、Neon — 滑铲与冲刺</h4><p>Neon的独特之处在于她的地面滑铲配合冲刺：</p><ul><li><strong>滑铲</strong>——冲刺中按蹲=滑铲。滑铲过程中你可以开枪，且角色身体高度极低，对方需要重新调整瞄准。</li><li><strong>滑铲+跳跃</strong>——滑铲后立即跳跃可以延长低姿态位移的距离</li></ul><h4>四、全局空中原则</h4><ul><li><strong>空中不要直线</strong>——不管你是谁，在空中保持A/D交替+鼠标转动产生曲线轨迹。直线在空中等于手枪靶。</li><li><strong>空中预瞄</strong>——即使在空中也要保持准星在敌人位置附近。Jett浮空+精准瞄准是顶级Jett和普通Jett的区别。</li><li><strong>知道什么时候不跳</strong>——空中无法急停、无法改变方向。如果对方已经在架你，跳起来是送人头。</li></ul>" },
        { title: '技能位移配合', content: "<p>位移技能不是用来\"躲子弹然后跑掉\"的——是用来<strong>创造有利对枪角度</strong>的。位移的最高境界是在位移中完成瞄准和击杀。</p><h4>一、位移+预瞄的协同</h4><p>使用位移技能前，你已经知道对面的大概位置（通过小地图、队友信息、脚步声）。位移的起始点和终点都应该在你的预瞄覆盖下。操作流程：</p><ol><li>预瞄对面可能位置</li><li>判断位移方向——哪边能提供最佳射击角度</li><li>启动位移</li><li>位移过程中<strong>保持准星在敌人位置附近</strong></li><li>位移结束/过程中开枪</li></ol><h4>二、各特工位移协同</h4><p><strong>Jett Dash + 瞄准</strong>——Dash方向应该与瞄准方向协调。如果你Dash到右边，你的准星应该在Dash过程中同步从原来的位置滑动到新位置的敌人预判位置。Dash结束瞬间就是击杀窗口。</p><p><strong>Raze 跳雷 + 空中瞄准</strong>——跳雷弹起的路径中调整准星，在最高点或落点前完成击杀。Raze最可怕的地方不是她能跳——是她能在跳的过程中爆你的头。</p><p><strong>Yoru 传送（Gatecrash）</strong>——传送前让传送信标（tp）走不可预测的路线（弹墙、拐角）。传送的瞬间对面不知道你传到了哪里——利用这0.5秒的迷惑完成反杀。</p><p><strong>Chamber 传送（Rendezvous）</strong>——和Yoru类似但更快，Chamber可以Peek开枪后立即传送回安全位置。这是\"Peek优势\"的极致应用。</p><p><strong>Omen 暗影步（Shrouded Step）</strong>——传送距离短但有短暂延迟，传送前确认对面看不到你传送的位置（如果对面能看到你的传送终点，你传过去就是活靶子）。</p><h4>三、位移不是逃生工具</h4><p>低分段常见的错误：把位移技能当成\"快死的时候按一下救自己\"。位移的真正价值是<strong>创造击杀窗口</strong>：移动到对面预瞄没覆盖的角度，在那个角度上你已经完成了瞄准。逃生是位移的第二用途，不是第一用途。</p>" },
        { title: 'Peek技巧全解', content: "<p>Peek（探头/拉出身位）=你从掩体后移动到敌人可见范围的过程。Peek的质量直接决定了谁在这段对枪中占有先手。</p><h4>一、Jiggle Peek（晃身探）</h4><p>操作：极快速的 A-D 或 D-A 交替按键，角色只暴露一个肩膀或半个头。目的<strong>不是对枪</strong>，而是：①获取信息（确认位置有/没有人）②诱使对方开枪（暴露位置/消耗子弹）③扰乱对方预瞄节奏。</p><p>Jiggle Peek的暴露时间应控制在约<strong>0.1-0.2秒</strong>之间——够长让对面开枪或让你看到对方位置，但不长到对方能爆你头。如果你Jiggle出去被爆了，说明你的暴露时间太长或你的Peek轨迹太容易预判。</p><h4>二、Wide Peek（宽拉）</h4><p>操作：按住A/D大幅度从掩体后走出来，完全暴露给对方（同时也给你全部视野）。目的：<strong>主动对枪</strong>。配合：急停+定位+开枪。</p><p>Wide Peek的关键——利用Peeker优势。你是主动方，你先看到对方（网络优势），所以你要在对方反应过来之前完成\"急停→定位→开枪\"。Wide Peek后如果在0.5秒内没完成击杀，对方会定位到你的位置反击，你的先手优势就没了。</p><h4>三、Shoulder Peek（肩膀探）</h4><p>比Jiggle Peek暴露得略多，暴露半个身体，用途是<strong>勾引</strong>——让对方误以为你要Wide Peek对枪（对方会提前开火），你实际上只是露了一下肩膀就缩回去了。对方的信息暴露了（位置、架枪角度），你的位置仅部分暴露。</p><h4>四、Crouch Peek（蹲Peek）</h4><p>操作：蹲着拉出来。对方预瞄在站姿头线——你蹲着出来时对方需要向下调整准星——你在调整期间开枪。蹲Peek的优势：改变头线高度、提高首发射击精度（蹲姿精度加成）。缺点：移动速度极慢，对面的Peeker优势在蹲Peek时几乎消失。蹲Peek适合用在对方已知你位置且架着站姿头线的情况。</p><h4>五、Jump Peek（跳探）</h4><p>操作：跳起来窥视一瞬即落回掩体后。对面预瞄在站姿头线，你跳起来时头线变化了。跳探主要用于<strong>获取高处信息</strong>（如跳过矮掩体看对面）和<strong>规避站姿架枪</strong>。</p><h4>六、Ferrari Peek（法拉利Peek）</h4><p>操作：按住W+Shift（静步前移）从墙角对角拉出来，拉出来的速度比静步快但比跑步慢。这种Peek的暴露面比跑步Peek小但比Jiggle大。优点是不像跑步Peek那样有明显的脚步声——对方听不到你在接近墙角。缺点：会被Jiggle Peek的人先看到（你速度慢，Peeker优势小）。</p><h4>七、选择Peek类型的决策树</h4><ul><li>不确定对面在不在→Jiggle Peek</li><li>知道对面在哪但不确定在哪个角度→Shoulder Peek勾引</li><li>知道对面在哪，你要主动对枪→Wide Peek</li><li>对面架着你，你知道他瞄站姿头线→Crouch Peek</li><li>你需要越过高掩体看对面→Jump Peek</li></ul>" }
      ],
      contentPlaceholder: '身法是枪法与意识的桥梁。本模块系统讲解从基础急停到高级Peek技巧的全部身法操作，让你的移动真正服务于瞄准。'
    },
    {
      id: 'game-sense',
      name: '游戏思路',
      icon: '🧠',
      category: 'game-sense',
      desc: '决策框架、信息处理、经济管理、团队配合等高阶游戏理解能力培养',
      tags: ['决策', '信息', '经济', '团队', '心理'],
      sections: [
        { title: '决策框架建立', content: "<p>枪法决定你能打什么分段的排位，决策决定你能在什么分段保持稳定。决策框架=在每一秒的游戏内，你都清楚地知道自己在做什么、为什么这么做、接下来要做什么。</p><h4>一、OODA循环：从反应到预判</h4><p>OODA循环（Observe-Orient-Decide-Act）是战术决策的经典框架：</p><ul><li><strong>观察（Observe）</strong>——当前发生了什么。小地图上的信息、队友的语音、敌人的枪声方向、技能效果。</li><li><strong>定向（Orient）</strong>——这些信息对你意味着什么。对面在中路投了烟+听到了三个人的脚步声=对面可能打中路。</li><li><strong>决策（Decide）</strong>——基于定向，你应该做什么。对面打中路，我在A点，我应该转点支援还是留守A防止绕后？</li><li><strong>行动（Act）</strong>——执行决策。</li></ul><p>高分段和低分段在OODA上的差异：低分段玩家在\"观察\"和\"定向\"上花费时间太长（甚至跳过定向直接应激反应），高分段玩家OODA循环极快——一轮循环约1-3秒就能完成。</p><h4>二、即时决策清单</h4><p>每回合你脑中应该有一套自问自答：</p><ol><li><strong>对方经济如何？</strong>——赢了两回合？可能满配（步枪+全甲+满技能）。输了两回合？可能ECO或半起（冲锋枪/手枪+半甲+少技能）。这决定了他们这回合会怎么打（ECO时更激进，满配时打得更严谨）。</li><li><strong>对方这回合有多少大招？</strong>——比分板上可以看到每个敌人的大招状态（绿色=有大）。对方多个大招时打法会改变，准备应对大招组合技。</li><li><strong>这回合我们什么策略？</strong>——默认推进？快攻？慢攻诱导？我的特工在这个策略中是什么角色？</li><li><strong>队友在做什么？</strong>——不要埋头做自己的事。每几秒看一眼小地图，看队友位置和状态变化。</li></ol><h4>三、决策优先级</h4><p>任何时候你的选择应该按以下优先级排序：</p><ol><li><strong>死 > 一切</strong>——活着才有输出。除非你是为了救四个人而牺牲，否则别做无意义的死亡交换</li><li><strong>回合目标 > 个人数据</strong>——攻方下包/守方拆包是第一目标。杀了人但没时间下包=这回合输了</li><li><strong>信息 > 击杀</strong>——确定了对方五人在哪个点，比单独杀两个人更有价值（因为信息分享后全队受益）</li><li><strong>K/D</strong>——排在最后。KDA好看但胜率低的玩家，问题就在于把优先级第四的事当成了第一</li></ol>" },
        { title: '信息收集与处理', content: "<p>无畏契约中60%的胜负决定在信息层面就已经形成了。\"看到\"信息不难，难的是\"处理\"信息并据此做出正确决策。</p><h4>一、信息来源层级</h4><p><strong>第一层：直接信息（自己看到/听到的）</strong>——你直接看到敌人、听到脚步/枪声/技能。最可靠但范围最小（仅你的视野和听力范围）。</p><p><strong>第二层：间接信息（队友提供的）</strong>——队友语音报点、小地图上队友的视野标记。最丰富但需要快速筛选和信任判断。</p><p><strong>第三层：推导信息（推断出的）</strong>——你没看到也没人报，但从已知信息推断出来的。比如：五个敌人应该有四个在A点附近（因为B点只有一个在守），那么中路应该没人——可以安全转中。</p><p>高手处理第三层信息的能力远超普通玩家。你的目标是增加第三层信息的比重——不是因为队友不给信息，而是因为信息总是不完整的，推理能力填补空白。</p><h4>二、高效信息处理</h4><ol><li><strong>过滤噪音</strong>——队友\"啊啊啊啊我死了\"不是信息，\"Jett A点默认位死了\"是信息。在嘈杂的语音中只提取\"哪个特工、在哪个位置、做了什么\"。</li><li><strong>拼接碎片</strong>——你看到A点出现两个敌人+队友报B点一个敌人+中路有脚步声=对方5人位置你掌握了4个。第5个人大概率在剩下那个区域。</li><li><strong>时效性判断</strong>——信息是3秒前还是10秒前的？信息会过期——一个5秒前在A点的敌人现在可能已经走到B了。</li></ol><h4>三、\"静默信息\"——没有信息也是一种信息</h4><p>如果你在某个区域等了15秒完全没有任何动静（没脚步、没技能、没交火），这个区域<strong>可能</strong>是安全的。但\"可能\"不等于\"一定\"——对方可能在静步清点。判断静默的意义需要结合其他线索。</p><h4>四、信息共享原则</h4><p>你获得的信息如果不分享出去，那只有你一个人受益。高效信息分享：</p><ul><li><strong>简短标准报点</strong>——\"Jett A点天堂位置\"而不是\"那个Jett在A点上面那个地方就是在那个A点后面那个高台\"</li><li><strong>报特工名称而不是\"那个人\"</strong>——知道对面什么特工在哪，决定了队友能不能放心Peek（看到Sage和看到Jett的反应完全不同）</li><li><strong>报伤害量</strong>——\"Vandal打中Viper 140\"意味着Viper只剩10血，队友看到她只需打一枪</li></ul>" },
        { title: '经济系统管理', content: "<p>无畏契约的经济系统是回合制胜负的底层逻辑。很多玩家枪法不差但胜率低——因为每回合都在劣势装备打优势装备。</p><h4>一、经济基础数值</h4><ul><li><strong>击杀奖励</strong>：200 credits/杀</li><li><strong>下包奖励</strong>：300 credits（包放下的那个人）</li><li><strong>回合胜利</strong>：3000 credits</li><li><strong>回合失败</strong>：1900 credits（累计失败奖励递增：1900→2400→2900）</li><li><strong>拆包胜利</strong>：3000 + 拆弹者额外奖励</li></ul><h4>二、经济管理原则</h4><p><strong>团队经济同步</strong>——五个人的经济应该是同频的。不要四个人满配一个人没钱——没钱的人买不了枪也买不了技能，等于少一个人。需要同步时：全队SAVE（不买）或全队BUY（买满）。</p><p><strong>SAVE回合（ECO / 省钱局）</strong>——故意不买东西（或只买手枪+技能），目的是下一回合全队满配。SAVE回合的目标不是赢——是<strong>打掉对方尽可能多的枪和经济</strong>。如果你在SAVE回合用手枪打掉对面一把Vandal，对面的经济受伤>你们的SAVE代价。</p><p><strong>FORCE BUY（半起 / 强制购买）</strong>——在本来该SAVE的回合买东西（如对方赛点、你需要赢这回合）。半起意味着你们装备劣势但战术上需要赌一把。半起的武器选择：Marshal（狙击枪副选）、Spectre（冲锋枪）、Sheriff（左轮）配合技能。</p><p><strong>FULL BUY（满配）</strong>——步枪（Vandal/Phantom）+ 全甲（Heavy Shields）+ 满技能。</p><h4>三、经济节奏</h4><ul><li>手枪局赢了→第二回合可以买满配（对方在SAVE）→大概率赢</li><li>手枪局输了但下了包→第二回合FORCE BUY（因为下包给额外的300）</li><li>赢了两回合后被翻盘→对方的失败奖励累积到了2900+可能下过包→对方也有能力半起甚至满配</li></ul><h4>四、大招经济</h4><p>每个特工的大招点数（Ult Points）是独立的\"第二经济\"。大招点数的获取：击杀（不同特工不同点数）+ 拾取终极球（1点）+ 下包/拆包。大招点数的管理：</p><ul><li>赛点之前尽量攒大招</li><li>不要为了大招收人头而冒险——死了比没大招更糟</li><li>多个队友同时有大招时，协调使用（不要一把开局全放了）</li></ul>" },
        { title: '团队协作与沟通', content: "<p>无畏契约是团队游戏。五个枪法顶级的单人玩家不一定打得过五个配合默契的中等分段玩家。</p><h4>一、高效语音通讯</h4><p><strong>质量 > 数量</strong>。全程在说话的人不是好队友——是噪音源。有用的通讯内容仅限于：①敌人位置+特工+血量②自己接下来要做什么（让队友知道你的意图）③关键技能状态（\"我有大\"\"烟还有5秒\"）④需要队友配合的信息（\"闪一下我进去\"）。</p><p><strong>死亡后通讯</strong>——你死了不代表这个回合你结束了。观战队友、给存活队友报信息、提醒他们没注意的方向。死后最有价值的是你从不同视角看到的信息。</p><h4>二、角色分工</h4><p>无畏契约为不同特工类型（决斗者、控制者、先锋、守卫）设定了明确的团队角色：</p><ul><li><strong>决斗者（Duelist）</strong>——第一入点、创造空间、寻求击杀。你的任务是帮队伍<strong>进入包点</strong>，而不是蹲在后面等队友进去。决斗者的KD不是最重要的——你的入点效率才是。</li><li><strong>控制者（Controller）</strong>——烟雾覆盖、切割地图、限制敌方视野。你的烟决定了队伍能从哪些角度安全移动。</li><li><strong>先锋（Initiator）</strong>——用闪/探测/击退帮决斗者开辟路径。先锋和决斗者的配合是进攻的灵魂。</li><li><strong>守卫（Sentinel）</strong>——防守核心，守住角度、延缓推进、提供侧后方保护。守卫不应该主动寻求击杀——你的价值在于让队友不用担心背后。</li></ul><h4>三、配合的黄金法则</h4><ul><li><strong>Trading（补枪）</strong>——队友死了，在0.5秒内补掉打死他的敌人。不要让队友白白牺牲——他拉出来死了，你紧跟其后把对方杀掉，这就是Trading。Trading率是衡量团队协作最高的指标。</li><li><strong>Double Peek（双拉）</strong>——两个人同时从不同位置Peek一个角度。对方只能打其中一个，另一个能轻松击杀对方。</li><li><strong>不要五个手指打一个蚊子</strong>——五个人的枪口都对着同一个入口是浪费。方向分散才能在空间上形成交叉火力。</li></ul>" },
        { title: '心理博弈技巧', content: "<p>当双方枪法接近时，胜负取决于谁能更好地操纵对方心理。</p><h4>一、建立\"模式\"然后打破它</h4><p>人类大脑天生会找规律。如果你连续三回合从A点进攻，对方防守方会开始往A点多堆兵力。第四回合你改变路线打B——对方的防御体系因为过度准备A而被惩罚。这就叫\"建立模式后打破模式\"。</p><p>但你也需要留意自己在被建立什么模式。如果对面发现你总是站同一个位置，下一回合换个位置等你。</p><h4>二、压力管理</h4><p>残局（1v1、1v2）是高压力场景。关键在于：</p><ul><li><strong>接受压力，不排斥它</strong>——心跳加速、手微汗是正常的生理反应，不是异常。高手和普通玩家的区别不是高手不紧张，而是高手在紧张时仍然能正常操作。</li><li><strong>简化决策</strong>——残局中不要想太多，选择最安全的路线一步步执行。残局输赢不光看枪法——看心态。</li><li><strong>利用对方压力</strong>——残局中对方也紧张。对方追着你找的时候容易犯错——利用他们的急躁。</li></ul><h4>三、Tilt管理</h4><p>Tilt（心态爆炸）是排位最大的敌人。连输几局后大脑进入\"情绪驱动\"模式，决策质量骤降。Tilt的信号：你开始觉得\"队友全是傻子\"、\"这游戏不公平\"、\"系统在搞我\"。一旦出现这些念头，就说明你已经在Tilt了。</p><p>Tilt应对：①意识到自己在Tilt（第一步最难）②暂停排位，做5分钟其他事情③回去打一局死斗检验状态④如果死斗仍然暴躁→今天不打了。</p><h4>四、\"声音\"管理</h4><p>排位中不可避免会遇到喷子。应对喷子的最佳策略：<strong>不回应、不解释、直接静音</strong>。喷子想要的不是解决问题——是发泄情绪。你回复=你提供更多素材=战局变成打字频道。静音之后你失去了一个信息源，但这个信息源本来也没给你有用信息。</p>" }
      ],
      contentPlaceholder: '枪法决定下限，思路决定上限。本模块帮你建立完整的决策框架，学会高效处理信息、管理经济和在团队中找到自己的定位。'
    },
    {
      id: 'pov-review',
      name: 'POV 复盘',
      icon: '📹',
      category: 'game-sense',
      desc: '通过逐帧分析自己的对局录像，精准定位问题并制定针对性改进方案',
      tags: ['录像分析', '问题定位', '改进方案', '数据追踪'],
      sections: [
        { title: '复盘方法论', content: "<p>复盘（VOD Review）是提升最快的学习方式。自己打一盘可能只意识到30%的问题，但录下来回放能看到70%。</p><h4>一、为什么要复盘</h4><p>游戏中的你和观战中的你是两个人。游戏中的你被反应时间、情绪、压力包围，无法客观判断自己的决策。观战中的你有无限时间可以暂停、回放、从不同角度分析每一个决策。</p><p>复盘最核心的价值：<strong>发现问题模式</strong>。一次操作失误是偶然，同一类操作反复失误是系统性问题。只有通过复盘才能识别自己的\"问题模式\"。</p><h4>二、复盘的两个维度</h4><p><strong>操作维度（Mechanics）</strong>——枪法、身法、技能使用。每一枪打在哪里？急停做对了吗？技能放的效果如何？这些问题可以通过慢放（0.5x或0.25x速度）逐帧查看。</p><p><strong>决策维度（Decision-Making）</strong>——我当时为什么去那个位置？为什么Peek那个角度？有没有更好的选择？决策复盘的难点是\"当时的信息环境\"——你需要还原自己在那个时间点知道什么信息（而不是事后诸葛亮的全局信息）。</p><h4>三、复盘的黄金问题</h4><p>每次死亡时问自己三个问题：</p><ol><li><strong>我死之前知道对方在哪吗？</strong>——如果不知道→信息收集有问题。如果知道→那为什么要Peek那个对枪？</li><li><strong>这回合我做了什么有用的事？</strong>——如果答案是\"什么也没做就死了\"→站位或路线有问题</li><li><strong>如果可以重来，我会改变哪个决定？</strong>——不要回答\"我会打得更准\"。打得更准不是决定——是执行。改变站位、改变时机、改变路线才是决定。</li></ol>" },
        { title: '自我复盘流程', content: "<p>复盘不是\"看一遍录像\"。有结构的复盘才有效果。</p><h4>一、复盘工具</h4><ul><li><strong>OBS Studio</strong>——免费开源录屏软件，可以录下游戏画面+你的声音（复盘时听自己的语音判断是否有用信息）</li><li><strong>NVIDIA ShadowPlay / AMD ReLive</strong>——显卡自带录屏，性能影响较小</li><li><strong>Outplayed / Insights.gg</strong>——第三方自动录制工具，自动标记击杀、死亡、回合等关键时刻，节省手动跳转的时间</li></ul><h4>二、标准复盘流程（45-60分钟）</h4><p><strong>步骤1：快速浏览（10分钟）</strong>——2倍速过一遍整局，标记你认为有问题的回合（写下来回合编号）。不需要分析，先收集待分析回合列表。</p><p><strong>步骤2：逐回合分析（30分钟）</strong>——对每个标记的回合暂停回放，逐帧分析：</p><ul><li>回合计时器在你做每个决策时的剩余时间</li><li>小地图上的信息格局</li><li>你的准星位置 vs 敌人的实际位置</li><li>死亡时的对枪细节（慢放0.25x看定位轨迹、急停时机）</li></ul><p><strong>步骤3：模式识别（10-15分钟）</strong>——对比本轮所有标记的回合，寻找重复出现的模式。比如：三次死亡都是因为清了右边没看左边？两次因为太早Peek被多人集火？一次因为站得太靠前被对面跳出来干掉？</p><p><strong>步骤4：记录行动项（5分钟）</strong>——把发现的模式写成\"下次注意\"清单，记录在随手可查的地方（手机备忘录、桌面便签）。清单限制在3-5条以内——多了记不住。</p><h4>三、复盘频率</h4><p>一周复盘<strong>2-3局排位</strong>就够了。不需要每局都复盘——过度复盘会产生\"分析瘫痪\"（过度思考导致操作犹豫）。良好的节奏：打5-7局排位→复盘2-3局→下一周专注改进发现的问题。</p>" },
        { title: '常见问题分类', content: "<p>以下是各分段复盘中最常见的问题类型和对应的解决方向。</p><h4>一、操作层问题</h4><p><strong>定位不准（微调过冲/不足）</strong>——准星总是停在目标头旁边而不是头上。原因：手腕/手指微调精度不足或张力管理有问题（太紧张）。解决：Microshot场景训练+张力管理意识训练。</p><p><strong>急停不到位（移动中开枪）</strong>——第一发子弹经常飘。原因：急停节奏还没内化为肌肉记忆。解决：靶场急停专项训练、死斗强制急停。</p><p><strong>技能释放不精确</strong>——烟雾/闪光没有落在指定位置。原因：练习不足。解决：自定义中重复练习每个烟位直到肌肉记忆固化。</p><p><strong>反应慢半拍</strong>——看到人能做出反应但总在对方之后。原因：可能是信息过载（关注了太多东西），也可能是真的慢。解决：减少屏幕上的冗余注意力分散（关掉不必要的HUD元素），确保充足睡眠。</p><h4>二、决策层问题</h4><p><strong>Peek时机不当</strong>——总是在对方多人架枪时Peek，进去就被集火。原因：不确认对方人数和位置就Peek。解决：Peek前先问\"我知道对面几个人在吗\"——不知道就不Peek。</p><p><strong>位置感差</strong>——经常处于被多人同时打到的位置（暴露给多个角度）。原因：站位时没有考虑角度覆盖范围。解决：站位前确认自己最多被几个角度看到——不应该暴露给两个以上。</p><p><strong>技能浪费</strong>——前期用光技能后面没技能可用，或技能一直留着没发挥价值。原因：缺乏技能节奏感。解决：回顾每回合技能使用时机，记录哪些技能发挥了作用、哪些浪费了。</p><p><strong>经济决策失误</strong>——不该买的时候买了导致下一回合装备断档。原因：不清楚经济状态。解决：每回合购买前看团队经济。</p><h4>三、心态层问题</h4><p><strong>Tilt后的崩溃</strong>——一次失误/输局后连续输6局。原因：Tilt状态下决策质量断崖式下降。解决：建立Tilt识别机制+暂停策略。</p><p><strong>过度保守</strong>——怕死导致全程蹲在后面，不参与队伍行动。原因：不信任自己、过分怕被骂。解决：认识到\"保护K/D不是赢比赛的方法\"，主动增加参与度。</p><p><strong>过度激进</strong>——每回合都冲在最前面不看局势，经常独自被秒。原因：高估个人能力、\"英雄主义\"。解决：强制自己在Peek前三秒等待队友位置。</p>" },
        { title: '改进方案制定', content: "<p>复盘找到的问题如果不落地成改进方案，等于白复盘。</p><h4>一、SMART改进目标</h4><p>每个改进项都必须是SMART的：</p><ul><li><strong>S（Specific / 具体）</strong>——不是\"提高枪法\"，而是\"减少左手边定位过冲的问题\"</li><li><strong>M（Measurable / 可衡量）</strong>——不是\"多练练\"，而是\"每天15分钟微控训练\"</li><li><strong>A（Achievable / 可达到）</strong>——不是\"一周提升到职业水平\"，而是\"一周减少20%的定位误差\"</li><li><strong>R（Relevant / 相关）</strong>——改进项必须和你的主要问题直接相关</li><li><strong>T（Time-bound / 有时间限制）</strong>——\"一周后重新复盘检验这项是否改善\"</li></ul><h4>二、改进优先级</h4><p>一次只专注<strong>1-2个改进项</strong>。同时改5件事=每件事都改不到。改进优先级：</p><ol><li>导致死亡的问题（高死亡率模式）</li><li>导致团队损失的问题（技能浪费、信息不报）</li><li>导致效率低下的问题（定位慢、转点慢）</li><li>锦上添花的优化（极限操作）</li></ol><p>先解决1和2，3和4等前两个稳定后再加。</p><h4>三、改进周期</h4><p>每个改进周期建议为<strong>一周</strong>。一周后重新复盘2-3局，对比之前的问题是否减少了。如果改善了→保持习惯→下周加新改进项。如果没改善→分析为什么（是训练量不够？训练方式不对？还是根本原因判断错了？）。</p>" },
        { title: '进度追踪方法', content: "<p>进步不是线性的，也不是每天都能感知到的。你需要客观数据来追踪长期趋势。</p><h4>一、数据追踪维度</h4><ul><li><strong>排位分段（RR值）</strong>——这是最粗颗粒度的进步指标。波动期是正常的（±200 RR的区间震荡），看的是季度趋势</li><li><strong>战斗记录（ACS / Combat Score）</strong>——攻击力不是唯一指标但能反映你的战斗效率</li><li><strong>Headshot %（爆头率）</strong>——这才是衡量枪法进步的核心指标。步枪爆头率提升1%是大进步</li><li><strong>First Bloods（首杀）</strong>——首杀率+首杀死亡率。高首杀率低首死率是高质量决斗者的标志</li><li><strong>K/D比与KAST%</strong>——KAST（击杀/助攻/存活/交易）比KD更全面地反映你的回合贡献</li></ul><h4>二、训练数据追踪</h4><p>和排位数据同样重要的是训练数据：</p><ul><li>100靶消灭时间（每周记录一次最好成绩和平均成绩）</li><li>Aim Lab/Kovaak's核心场景分数趋势</li><li>训练频率（天/周），记录哪天没练</li></ul><h4>三、建立\"进步日志\"</h4><p>不需要写长篇大论。一个简单的表格：日期 | 排位RR变化 | 复盘问题 | 改进目标 | 训练时长 | 备注。每周花10分钟填一次。一个月后回看，你会清晰地看到自己的成长轨迹。没有记录的时候进步感是模糊的——有了记录，进步曲线就清楚了。</p><h4>四、心态校正</h4><p>进步不是每天都能看到的。你可能会连续两周在同一个分段震荡，觉得自己没进步。但这时候回头看一个月前的复盘记录——你会发现之前犯的那些明显错误已经很少出现了。进步是积累的，不是每天的。保持耐心。</p>" }
      ],
      contentPlaceholder: '复盘是进步的加速器。本模块教你如何系统化地分析自己的对局，从操作失误到决策偏差全面定位问题，并制定可执行的改进计划。'
    }
  ];

  /* ==================== 分类定义 ==================== */
  var CATEGORIES = [
    { id: 'all', label: '全部模块' },
    { id: 'basic', label: '基础篇' },
    { id: 'advance', label: '进阶篇' },
    { id: 'system', label: '系统设置' },
    { id: 'game-sense', label: '意识篇' }
  ];

  /* ==================== 准星数据 - 图片展示 ==================== */
  var CROSSHAIRS = [
    { code: '0;s;1;P;u;FF1000FF;o;1;d;1;f;0;0t;4;0l;1;0v;1;0o;0;0a;1;0f;0;1b;0;S;s;1.0', file: '0;s;1;P;u;FF1000FF;o;1;d;1;f;0;0t;4;0l;1;0v;1;0o;0;0a;1;0f;0;1b;0;S;s;1.0.png' },
    { code: '0;P;h;0;f;0;0l;3;0v;3;0o;0;0a;1;0f;0;1b;0', file: '0;P;h;0;f;0;0l;3;0v;3;0o;0;0a;1;0f;0;1b;0.png' },
    { code: '0;P;c;7;o;1;f;0;0t;1;0l;3;0v;3;0g;1;0o;2;0a;1;0f;0;1b;0', file: '0;P;c;7;o;1;f;0;0t;1;0l;3;0v;3;0g;1;0o;2;0a;1;0f;0;1b;0.png' },
    { code: '0;s;1;P;o;0;f;0;0l;2;0v;2;0g;1;0o;1;0a;1;0f;0;1b;0;S;o;1', file: '0;s;1;P;o;0;f;0;0l;2;0v;2;0g;1;0o;1;0a;1;0f;0;1b;0;S;o;1.png' },
    { code: '0;P;c;1;o;1;0l;5;0v;5;0a;1;0f;0;1b;0', file: '0;P;c;1;o;1;0l;5;0v;5;0a;1;0f;0;1b;0.png' },
    { code: '0;s;1;P;h;0;0l;3;0v;3;0o;2;0a;1;0f;0;1b;0;S;o;1', file: '0;s;1;P;h;0;0l;3;0v;3;0o;2;0a;1;0f;0;1b;0;S;o;1.png' },
    { code: '0;s;1;P;o;1;d;1;0b;0;1b;0;S;c;0;o;1', file: '0;s;1;P;o;1;d;1;0b;0;1b;0;S;c;0;o;1.png' }
  ];

  /* ==================== DOM 引用 ==================== */
  var $ = function (sel) { return document.querySelector(sel); };
  var $$ = function (sel) { return document.querySelectorAll(sel); };

  var header = $('#header');
  var menuToggle = $('#menuToggle');
  var headerNav = $('#headerNav');
  var moduleTabs = $('#moduleTabs');
  var moduleGrid = $('#moduleGrid');
  var moduleScrollLeft = $('#moduleScrollLeft');
  var moduleScrollRight = $('#moduleScrollRight');
  var moduleOverlay = $('#moduleOverlay');
  var modulePanelInner = $('#modulePanelInner');
  var modulePanelClose = $('#modulePanelClose');
  var scrollHint = $('#scrollHint');
  var crosshairGrid = $('#crosshairGrid');

  /* ==================== 当前选中的分类 ==================== */
  var currentCategory = 'all';

  /* ==================== 渲染模块选项卡 ==================== */
  function renderTabs() {
    var html = '';
    CATEGORIES.forEach(function (cat) {
      var isActive = cat.id === currentCategory;
      html += '<button class="module-tab' + (isActive ? ' module-tab--active' : '') +
        '" data-category="' + cat.id + '">' + cat.label + '</button>';
    });
    moduleTabs.innerHTML = html;

    // 绑定事件
    $$('.module-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        currentCategory = this.getAttribute('data-category');
        renderTabs();
        renderModuleGrid();
      });
    });
  }

  /* ==================== 渲染模块网格 ==================== */
  function renderModuleGrid() {
    var filtered = MODULES;
    if (currentCategory !== 'all') {
      filtered = MODULES.filter(function (m) { return m.category === currentCategory; });
    }

    // 获取分类对应的数字前缀
    var moduleIndexMap = {};
    MODULES.forEach(function (m, i) {
      moduleIndexMap[m.id] = i + 1;
    });

    var html = '';
    filtered.forEach(function (mod) {
      var num = moduleIndexMap[mod.id];
      var numStr = num < 10 ? '0' + num : String(num);

      var tagsHtml = '';
      mod.tags.forEach(function (t) {
        tagsHtml += '<span class="module-card__tag">' + t + '</span>';
      });

      html +=
        '<div class="module-card" data-module-id="' + mod.id + '" tabindex="0" role="button" aria-label="查看' + mod.name + '详情">' +
          '<span class="module-card__number">' + numStr + '</span>' +
          '<div class="module-card__icon">' + mod.icon + '</div>' +
          '<h3 class="module-card__title">' + mod.name + '</h3>' +
          '<p class="module-card__desc">' + mod.desc + '</p>' +
          '<div class="module-card__tags">' + tagsHtml + '</div>' +
          '<button class="module-card__cta">' +
            '查看详情' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</button>' +
        '</div>';
    });

    moduleGrid.innerHTML = html;

    // 绑定卡片点击 + 键盘事件
    $$('.module-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var moduleId = this.getAttribute('data-module-id');
        openModuleDetail(moduleId);
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          var moduleId = this.getAttribute('data-module-id');
          openModuleDetail(moduleId);
        }
      });
    });

    setTimeout(updateScrollArrows, 50);
  }

  /* ==================== 模块横向滚动 ==================== */
  var scrollCardWidth = 300; // 280px card + 20px gap

  function scrollModules(direction) {
    if (!moduleGrid) return;
    var scrollAmount = direction === 'left' ? -scrollCardWidth : scrollCardWidth;
    moduleGrid.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  }

  function updateScrollArrows() {
    if (!moduleGrid || !moduleScrollLeft || !moduleScrollRight) return;
    var tolerance = 4;
    moduleScrollLeft.style.opacity = moduleGrid.scrollLeft <= tolerance ? '0.3' : '1';
    moduleScrollLeft.style.pointerEvents = moduleGrid.scrollLeft <= tolerance ? 'none' : 'auto';
    var atEnd = moduleGrid.scrollLeft + moduleGrid.clientWidth >= moduleGrid.scrollWidth - tolerance;
    moduleScrollRight.style.opacity = atEnd ? '0.3' : '1';
    moduleScrollRight.style.pointerEvents = atEnd ? 'none' : 'auto';
  }

  if (moduleScrollLeft) {
    moduleScrollLeft.addEventListener('click', function () { scrollModules('left'); });
  }
  if (moduleScrollRight) {
    moduleScrollRight.addEventListener('click', function () { scrollModules('right'); });
  }
  if (moduleGrid) {
    moduleGrid.addEventListener('scroll', updateScrollArrows, { passive: true });
    // 鼠标滚轮横向滚动
    moduleGrid.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        moduleGrid.scrollBy({ left: e.deltaY > 0 ? scrollCardWidth : -scrollCardWidth, behavior: 'smooth' });
      }
    }, { passive: false });
  }

  /* ==================== 专题数据 ==================== */
  var TOPICS = [
    {
      id: 'aim-guide',
      name: '练枪终极指南',
      desc: '从每日热身到专项突破，构建属于你自己的练枪体系',
      iconSvg: '<svg width="48" height="48" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.5"/><line x1="12" y1="3" x2="12" y2="6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="12" y1="18" x2="12" y2="21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="3" y1="12" x2="6" y2="12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="18" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
      sections: [
        { title: '练枪核心理念', content: '<p>很多玩家练枪最大的误区：<strong>练得多 = 变强</strong>。实际情况是——错误的练习方式重复一千遍，只会把错误的肌肉记忆越刻越深。</p><h4>练枪三原则</h4><ol><li><strong>质量 > 数量</strong>：30分钟高质量专注练习 > 2小时无脑打靶。每一次开枪都要思考：准星为什么偏了？是定位不准还是确认过快？</li><li><strong>循序渐进</strong>：不要一上来就练最难的项目。先打静态靶，再打移动靶，最后打实战模拟。每个阶段稳定后再进入下一阶段。</li><li><strong>量化进步</strong>：用数据说话。"我感觉变强了"没有意义。记录每天的训练成绩（平均反应时间、命中率、击杀时间），用数据验证进步。</li></ol><h4>无谓契约枪法金字塔（从底到顶）</h4><p><strong>第一层 — 鼠标控制力</strong>：能否精确地把鼠标移动到你想要的位置？这是所有枪法的地基。控制力不够，后面都是空中楼阁。</p><p><strong>第二层 — 定位（Flicking）</strong>：从A点快速准确地移动到B点。分为静态定位（打固定靶）和动态定位（打移动靶）。</p><p><strong>第三层 — 跟枪（Tracking）</strong>：持续跟踪移动目标。无畏契约中跟枪不如定位重要，但冲锋枪/机枪泼水、追踪跳跃目标时必不可少。</p><p><strong>第四层 — 预瞄（Crosshair Placement）</strong>：在敌人出现之前把准星放在正确的位置。这是区分好玩家和顶尖玩家的分水岭。预瞄好的人看起来"反应快"，其实是准星已经在了。</p><p><strong>第五层 — 实战应用</strong>：把以上所有技能融入真实对局。包括移动急停、技能配合、信息判断等。</p>' },
        { title: '每日热身流程（15分钟）', content: '<p>每天排位前必做的标准热身，不多不少刚好15分钟。不要跳过热身直接排位——前几把状态不佳等于白掉分。</p><h4>阶段一：手腕激活（2分钟）</h4><p>在靶场自由移动，不要开枪。只做一件事：<strong>把准星对准一个固定点，左右移动、跳跃、蹲下，保持准星始终锁定那个点</strong>。这个练习唤醒你的手腕控制力，让大脑进入"准星管理"模式。</p><h4>阶段二：静态定位（5分钟）</h4><p>靶场选简单/普通难度机器人，站桩打。要求：<strong>每次击杀后准星回到屏幕中心</strong>（默认爆头线高度）。不是打了就跑，而是打完一个目标准星回到原点，再打下一个。把你的准星运动想象成"中心→目标→中心→目标"的钟摆运动。</p><p>关键指标：不要追求速度，追求<strong>每次定位的一致性</strong>。如果你打10个靶子，准星移动的轨迹各有不同，说明控制力还不够。理想状态：每次准星移动的轨迹几乎一样。</p><h4>阶段三：动态跟枪（3分钟）</h4><p>靶场选移动靶（中等难度），用冲锋枪（Spectre或Stinger）跟枪泼水。要求：<strong>全程保持准星在目标身上，不要超前也不要滞后</strong>。打到你感觉手指和手腕的微调变得自然为止。</p><h4>阶段四：急停+定位（5分钟）</h4><p>靶场模拟实战移动：移动→急停→定位→开枪→再移动→急停→定位→开枪。左右移动，每次急停后立刻定位击杀一个机器人。这是无畏契约最核心的实战枪法动作——死斗模式代替也可以。</p>' },
        { title: '定位训练详解', content: '<p>定位（Flicking）是无畏契约最核心的枪法技能。90%的对枪都是在定位——看到敌人→准星移过去→爆头。</p><h4>一、什么是好的定位？</h4><p>好定位的三个标准：<strong>快 · 准 · 稳</strong></p><ul><li><strong>快</strong>：从看到目标到准星到位的时间越短越好。顶级选手在150-200ms内完成定位。</li><li><strong>准</strong>：准星到达目标时不要超越或欠位。超越后需要回拉（overshoot），浪费反应窗口。</li><li><strong>稳</strong>：每次定位的轨迹一致，不是偶然打中的。肌肉记忆是可复现的。</li></ul><h4>二、定位的分类</h4><p><strong>近距定位（&lt; 30度）</strong>：手腕为主。准星离目标不远，微调即可。这是无畏契约中最常见的定位类型——预瞄已经接近，只需微调爆头。</p><p><strong>中距定位（30-90度）</strong>：手腕+前臂协同。需要一定的移动距离，但仍在可控范围。转身遇到侧面敌人的场景。</p><p><strong>远距定位（&gt; 90度）</strong>：手臂为主。大角度甩枪，身后突然出现的敌人。这种定位最依赖鼠标控制力。</p><h4>三、训练方法</h4><p><strong>1. 定点定位（Aim Lab / Kovaak\'s）</strong></p><p>推荐场景：</p><ul><li><strong>Gridshot Ultimate</strong> — 经典定位练习。不要追求高分（高分靠速度不是精度），追求<strong>每次命中都在目标中心</strong>。建议把分数目标设为90%+精度而不是看总分。</li><li><strong>Sixshot</strong> — 小目标定位。目标越小，对精度的要求越高。极好的微控练习。</li><li><strong>Microshot Speed</strong> — 反应+定位。目标出现时间极短，逼你快速定位。</li></ul><p><strong>2. 靶场练习</strong></p><p>无畏契约自带靶场是性价比最高的练习工具：</p><ul><li><strong>消除模式</strong>：打100个机器人，计时。记录每次的成绩，目标是稳定提升而不是刷PB。</li><li><strong>爆头限定</strong>：只打头。身体命中不算。这个练习让你养成瞄头线的习惯。</li><li><strong>护甲模式</strong>：开重甲机器人。模拟真实TTK——如果你只打身体，击杀时间会很长。</li></ul><p><strong>3. 练习节奏</strong></p><p>定位训练的核心不是无限重复，而是<strong>刻意练习</strong>：</p><ul><li>打5-10分钟 → 休息30秒 → 分析问题（是不是往某个方向定位特别差？）→ 针对性练习那个方向</li><li>如果你经常 overshoot（甩过头），降低灵敏度或加强微控练习</li><li>如果你经常 undershoot（甩不够），提高灵敏度或加强大角度定位</li></ul>' },
        { title: '预瞄体系', content: '<p>预瞄（Crosshair Placement）是无畏契约中最被低估的技能。高手和新手最大的分水岭不是反应速度，而是<strong>准星是否已经在对的地方</strong>。</p><h4>一、预瞄的核心原则</h4><p><strong>准星永远放在敌人最可能出现的头线位置</strong>。这意味着：</p><ul><li>走路时准星贴墙走，不是看地板也不是看天空</li><li>转角提前把准星架在转角边缘</li><li>不同地图、不同高度差，头线高度不同</li></ul><h4>二、头线高度</h4><p>每个特工的身高相同，所以头线高度在不同地图是一致的。训练方法：</p><ul><li>自定义房间，站在平地上，瞄队友的头，记住那个<strong>屏幕上的视觉高度</strong></li><li>在墙上找参照物——很多地图的纹理、海报、标记线恰好就在头线高度</li><li>不同地形（上坡/下坡/楼梯）头线高度不同，需要逐张地图适应</li></ul><h4>三、预瞄的四个层次</h4><p><strong>第一层 — 基础头线</strong>：走路时准星保持在头线高度（不是胸部、不是身体中线）。最基本的要求，但大约60%的玩家做不到。</p><p><strong>第二层 — 贴墙走</strong>：移动时准星贴着墙角/掩体边缘走，敌人从掩体后露出的瞬间你已经在瞄着那个位置。</p><p><strong>第三层 — 地图知识预瞄</strong>：知道每个地图常见的对枪位置，在进入那些区域之前已经架好准星。例如：源工重镇的B点传送点上方、亚海悬城的中路、霓虹町的B点阁楼。</p><p><strong>第四层 — 信息预瞄</strong>：结合队友信息、脚步、技能效果，预判敌人的准确位置并提前架枪。这是职业选手的水平——看起来像"透视"，其实是信息处理+预瞄的结合。</p><h4>四、训练方法</h4><p><strong>靶场基础练习</strong>：在靶场走路，保持准星始终对准一个固定机器人（模拟头线）。变换移动节奏——走、停、蹲、跳——准星不离目标。</p><p><strong>自定义地图练习</strong>：开自定义，每张地图走一遍，在每个转角检查你的准星是否在正确的头线位置。如果不在，修正并记住。重复直到变成肌肉记忆。</p><p><strong>死斗模式</strong>：这是最好的预瞄实战练习。在死斗中刻意关注自己的准星位置——你死的时候，回放看自己的准星是不是在头线。如果不是，下次注意调整。</p>' },
        { title: '灵敏度设置指南', content: '<p>灵敏度是新手最容易纠结、也最容易被误导的话题。先说结论：<strong>没有"最好的灵敏度"，只有最适合你的灵敏度。抄职业选手的设置没有意义——你们的手不一样。</strong></p><h4>一、eDPI是什么？</h4><p><strong>eDPI = 鼠标DPI × 游戏内灵敏度</strong></p><p>它是衡量你实际灵敏度的统一标准。比如：</p><ul><li>800 DPI × 0.3 游戏内 = 240 eDPI</li><li>1600 DPI × 0.15 游戏内 = 240 eDPI</li></ul><p>两种设置在实际移动距离上完全相同。优先用更高的DPI+更低游戏灵敏度（如1600 DPI × 0.15），因为更高的DPI提供更细的输入精度。</p><h4>二、无畏契约推荐eDPI范围</h4><p>职业选手eDPI分布：</p><ul><li><strong>低灵敏度（&lt; 220 eDPI）</strong>：约占15%。代表人物：yay（约180 eDPI）。极稳、定位精确，但大角度转身慢。</li><li><strong>中等灵敏度（220-320 eDPI）</strong>：约占60%。这是职业圈最集中的区间。代表人物：TenZ（约260 eDPI）、Aspas。平衡灵活与稳定。</li><li><strong>高灵敏度（&gt; 320 eDPI）</strong>：约占25%。代表人物：f0rsakeN（约400 eDPI）。灵活、反应快，但微控要求极高。</li></ul><p>如果你是新手，建议从<strong>240-280 eDPI</strong>开始，用一两周适应，再根据感觉微调。</p><h4>三、找到你的灵敏度（PSA Method）</h4><p>Perfect Sensitivity Approximation（完美灵敏度逼近法），FPS圈公认最科学的找灵敏度方法：</p><ol><li>在靶场选一个固定靶（中等距离）</li><li>从一个较高的灵敏度开始（比如320 eDPI），再试一个较低的（比如200 eDPI）</li><li>比较两者哪个让你更舒服，淘汰不舒服的那个</li><li>取中值再试（320和200的中值是260），再淘汰</li><li>不断二分逼近，最终你会锁定在一个非常精确的范围内</li></ol><p>关键：<strong>不要在一天内决定</strong>。每个灵敏度至少打半小时再判断。你的手需要时间适应新的移动距离。</p><h4>四、灵敏度与你的操作风格</h4><p>灵敏度不只是个人偏好，它影响你的整个操作方式：</p><ul><li><strong>低灵敏度（&lt; 220 eDPI）</strong>：必须用手臂转身。定位精确、稳定性高，但连续大角度拉枪累。适合架点型、控制型打法。</li><li><strong>中等灵敏度（220-320 eDPI）</strong>：手腕+手臂混合。近距手腕微调，远距手臂转身。最通用的选择。</li><li><strong>高灵敏度（&gt; 320 eDPI）</strong>：纯手腕或指握就能转身。灵活性极高，但微控精度取决于你的手指控制力。配合涩垫使用效果更好。</li></ul><h4>五、灵敏度常见误区</h4><ul><li><strong>抄职业选手的灵敏度</strong>：别人的手不是你的手。参考eDPI范围可以，直接复制没用。</li><li><strong>打不好就调灵敏度</strong>：频繁调整是最坏的习惯。你的大脑刚适应一个灵敏度你就换了，永远建立不了肌肉记忆。选定一个灵敏度后至少坚持2周不换。</li><li><strong>觉得低灵敏度一定更好</strong>：低灵敏度确实更稳，但不是所有人都适合。如果你天生指握+高敏更适合你，那就用高敏。适合自己的才是最好的。</li><li><strong>追逐"更快"的高灵敏度</strong>：无畏契约不是守望先锋，不需要频繁高速转身。稳定性 > 灵活性。</li></ul>' },
        { title: '进阶训练计划', content: '<p>当你已经打好了基础（定位稳定、预瞄准确、急停流畅），下面是进阶训练方案。这不是每天必做的热身，而是<strong>有针对性攻克弱点</strong>的训练计划。</p><h4>周训练表（约每周5-6小时）</h4><table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:0.85rem;"><tr style="background:rgba(255,70,85,0.08);"><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">周几</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">内容</th><th style="padding:8px 10px;text-align:left;border-bottom:1px solid var(--color-border);">时长</th></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">周一</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">静态定位 + 靶场消除模式</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">45分钟</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">周二</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">动态跟枪 + 死斗模式</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">45分钟</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">周三</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">预瞄专项 + 自定义地图走位</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">45分钟</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">周四</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">休息 或 轻松死斗</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">15分钟</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">周五</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">综合训练（急停+定位+跟枪）</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">60分钟</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">周六</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">实战排位 + 复盘</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">90分钟+</td></tr><tr><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">周日</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">休息 或 看职业选手POV学习</td><td style="padding:6px 10px;border-bottom:1px solid rgba(255,255,255,0.04);">随意</td></tr></table><h4>关键习惯</h4><ul><li><strong>记录数据</strong>：每次训练后记录一个关键指标（如消除100个机器人的时间），看趋势</li><li><strong>录像回看</strong>：每周至少回看一次自己的死斗或排位录像，重点检查：准星位置、急停时机、定位是否有overshoot</li><li><strong>睡眠和运动</strong>：练枪效果在你睡觉时才算真正"写入"大脑。睡不好白练。每周至少2-3次有氧运动（跑步/游泳），手眼协调能力和反应时间有明确的正相关</li><li><strong>心态</strong>：进步不是线性的。会有平台期、甚至退步期。正常现象，坚持训练就能突破</li></ul>' },
        { title: '常见练枪误区', content: '<p>以下是练枪中最容易犯的错误，每一条都可能导致你的进步停滞甚至倒退：</p><h4>1. 只打靶场不打实战</h4><p>在靶场百发百中不代表实战也一样。靶场没有压力、没有移动、没有技能干扰。靶场是练习基础，死斗是练习应用，排位是检验成果。三者缺一不可。</p><h4>2. 练枪时间过长</h4><p>超过1小时的高强度瞄准训练，收益递减非常严重。大脑的注意力和学习能力有限，超过阈值后的练习都是无效重复。建议单次训练不超过60分钟，分多次进行。</p><h4>3. 忽略身体状态</h4><p>累了就别硬练。手腕酸痛、眼睛疲劳、精神不集中时继续练枪，不仅无益反而有害——你在强化错误模式。状态不好时不如休息。</p><h4>4. 频繁切换练习项目</h4><p>今天练定位、明天换跟枪、后天练预瞄——每个都浅尝辄止。建议在一个训练周期（2-4周）内主攻一个弱项，等有明确进步再切换。</p><h4>5. 过度关注分数</h4><p>Aim Lab的Gridshot分数高不代表你枪法好。Gridshot的目标巨大（相当于游戏中的身体大小），高分靠的是速度而不是精度。无畏契约需要的是小目标（头）高精度。用精度指标代替总分来评估进步。</p><h4>6. 练枪时不动</h4><p>站桩打定位很强，一动起来就全废。实战中你几乎不会站桩开枪——永远在移动、急停、开枪、再移动。练枪时必须加入移动元素。</p><h4>7. 不停换灵敏度</h4><p>（前面说过了，但值得再强调一遍）选定一个灵敏度后至少坚持2周。你这周换了灵敏度感觉自己变强了？那不是灵敏度对了，是你的大脑在补偿新设置带来的不适，短暂提升了注意力。真正的肌肉记忆需要数周才能稳定。</p>' }
      ]
    },
    {
      id: 'game-sense',
      name: '游戏意识培养',
      desc: '学会像职业选手一样思考，建立完整的决策框架',
      sections: [
        { title: '游戏意识的核心理念', content: '<p>很多玩家把"枪法"当成唯一重要的东西，但无畏契约是一个<strong>信息+决策+执行</strong>的游戏。枪法只是"执行"这一环。</p><h4>什么是游戏意识？</h4><p>游戏意识（Game Sense）是综合了<strong>信息收集、局势判断、风险预判、团队配合</strong>等能力的总称。一个枪法普通但意识顶尖的玩家，可以稳定上到超凡甚至神话段位。一个枪法极好但意识全无的玩家，可能在钻石就开始卡段。</p><h4>枪法 vs 意识的比重</h4><p>低分段（黑铁-白金）：枪法60% 意识40%。这个阶段枪法差距大，练好预瞄和定位就能上分。</p><p>中分段（钻石-超凡）：枪法40% 意识60%。大家枪法差距不大，谁的决定更正确谁就赢。</p><p>高分段（神话-辐能）：枪法30% 意识70%。枪法已经趋近极限，细节判断和团队配合决定一切。</p><h4>意识培养的四大支柱</h4><ol><li><strong>信息收集</strong>：小地图、脚步、技能效果、队友报点——每一个信息源都要利用。</li><li><strong>局势分析</strong>：综合所有信息，判断敌人的位置、意图、以及可能的下一步动作。</li><li><strong>风险评估</strong>：每一个决策都有风险/回报比。高手不是不冒险，而是只在回报远大于风险时才冒险。</li><li><strong>执行纪律</strong>：想到但做不到等于没想。意识的终极体现是把判断转化为正确的行动。</li></ol>' },
        { title: '信息收集 — 你的第六感', content: '<p>无畏契约给了你无穷的信息源，但大部分玩家只用到了其中的10%。</p><h4>1. 小地图 — 最重要的信息来源</h4><p>每5-10秒瞟一眼小地图。小地图告诉你：</p><ul><li>队友在看哪里？——没有被覆盖的角度就是你的责任</li><li>哪个队友被消灭了？——敌人就在附近</li><li>技能标记（探测箭、无人机、陷阱触发）——敌人的准确位置</li><li>地图控制范围——哪些区域安全、哪些可能有敌人</li></ul><h4>2. 声音信息</h4><p>戴好耳机！无畏契约的音效设计非常精确——脚步的方向、距离、甚至地面材质都能听出来。</p><ul><li><strong>轻重脚步</strong>：快跑脚步响且急促，慢走脚步轻。敌人慢走时说明他们知道附近有人。</li><li><strong>技能音效</strong>：每个特工的技能都有独特的音效。听到Raze手雷的"嘀嘀"声，就知道她在附近。</li><li><strong>拆包/下包声音</strong>：炸弹安装和解除的声音全图可闻——马上判断敌人在哪个点位。</li></ul><h4>3. 视觉信息</h4><ul><li><strong>技能效果</strong>：烟雾位置、探测箭轨迹、传送门激活——都是敌人的意图信号</li><li><strong>弹道痕迹</strong>：敌人开火时的弹道告诉你方向</li><li><strong>尸体位置</strong>：队友倒下的位置 = 敌人曾在那里</li><li><strong>打开的门/传送点</strong>：环境变化说明有人经过</li></ul><h4>4. 队友信息</h4><p>听队友的报点，也主动报点。高效报点格式：<strong>"位置+数量+状态"</strong></p><p>错误报点："有人！" ——完全没用<br>正确报点："A短路两个，一个残一个满血，我死了"——清晰、可行动</p>' },
        { title: '经济系统 — 别让钱成为你的敌人', content: '<p>无畏契约的经济系统是整个游戏策略的核心。不理解经济，等于在打另一款游戏。</p><h4>一、基础经济表</h4><table style="width:100%;border-collapse:collapse;margin:10px 0;font-size:0.82rem;"><tr style="background:rgba(255,70,85,0.08);"><th style="padding:6px 8px;text-align:left;border-bottom:1px solid var(--color-border);">行为</th><th style="padding:6px 8px;text-align:left;border-bottom:1px solid var(--color-border);">金币</th></tr><tr><td style="padding:5px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">击杀</td><td style="padding:5px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">200</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:5px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">获胜（回合）</td><td style="padding:5px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">3,000</td></tr><tr><td style="padding:5px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">失败（回合）</td><td style="padding:5px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">1,900</td></tr><tr style="background:rgba(255,255,255,0.01);"><td style="padding:5px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">连续失败+1</td><td style="padding:5px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">+500/次（最高2,900）</td></tr><tr><td style="padding:5px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">下包（攻击方）</td><td style="padding:5px 8px;border-bottom:1px solid rgba(255,255,255,0.04);">300</td></tr></table><h4>二、全起 vs ECO vs 半起</h4><p><strong>全起（Full Buy）</strong>：所有人都有足够金币购买<strong>重甲+步枪+必要技能</strong>。这是你的最强状态，目标就是拿下这回合。如果队友有人起不了，考虑全ECO。</p><p><strong>ECO（经济局）</strong>：主动放弃购买装备，保钱为下一回合全起。ECO的目标不是赢（虽然偶尔能偷），而是：</p><ul><li>消耗敌人的技能和装备</li><li>尽可能击杀敌人（每个击杀-200对方金币）</li><li>如果能下包（攻击方），争取额外经济</li></ul><p><strong>半起（Light Buy）</strong>：购买部分装备——掠影/执法官+轻甲+必要技能。通常在你还差1000-1500金币就能全起时选择。目标是拼一把：赢了就赚，输了ECO。</p><h4>三、经济节奏</h4><p>攻击方：一般节奏是 全起→全起（赢了继续）→ECO/半起（输了攒钱）→全起<br>防守方：同理，但防守方ECO时更容易偷到击杀（架点 + 短枪偷袭）</p><h4>四、关键经济判断</h4><ul><li><strong>上半场最后两回合</strong>：不要留钱，全花掉。钱带不进下半场。</li><li><strong>下半场开局</strong>：每人800金币。手枪局的重要性怎么强调都不为过。</li><li><strong>赛点</strong>：对方赛点时你有钱就全起，没钱也借队友枪——这是最后的机会。</li><li><strong>队友经济</strong>：查看计分板上的队友金币，确保全队的起枪节奏一致。一个人全起其他人ECO，这个人等于白给。</li></ul>' },
        { title: '站位与地图控制', content: '<p>站位是无畏契约中最被低估的技术。同一个位置，高手和新手架出来的效果天差地别。</p><h4>一、站位的基本原则</h4><p><strong>1. 只暴露最小身形</strong>：利用掩体边缘架枪，露出尽可能少的身影。理想的架枪位置是<strong>你只能看到一个方向的敌人，但你能随时退回掩体</strong>。</p><p><strong>2. 不要站在开阔地</strong>：如果你能从三个角度被打到，说明你的站位极差。好的站位让你只需要关注1-2个角度。</p><p><strong>3. 保持掩体在身旁</strong>：开完枪立刻退回掩体。无畏契约中站桩开枪 = 送死。节奏是：<strong>探头→开枪→退回→探头→开枪→退回</strong>。</p><p><strong>4. 利用高度差</strong>：高打低占优势（头部先暴露出来）。低打高（身体先暴露）处于劣势。</p><h4>二、不同位置的站位策略</h4><p><strong>防守方：</strong></p><ul><li><strong>正面架枪</strong>：直接架住一个入口。优势是反应快，劣势是敌人知道你在那里。适合有掩体的窄口。</li><li><strong>斜向架枪（Off-Angle）</strong>：不站在敌人预期的位置。预瞄你的对手会瞄错地方，给你额外的反应时间。但不要每次都用相同的斜角——敌人会学到。</li><li><strong>后退架枪</strong>：不在第一线，而是在后退位置。如果前线队友被突破，你是第二道防线。</li><li><strong>游走站位</strong>：不固定在一个位置，而是在两个或多个点位之间移动。让敌人摸不准你在哪。</li></ul><p><strong>攻击方：</strong></p><ul><li><strong>默认站位</strong>：5人散开控制地图不同区域，收集信息、消耗对方技能。</li><li><strong>集结站位</strong>：决定打某个点位后，所有人集结但不堆在一起（避免被一发穿）。</li><li><strong>切入+掩护</strong>：决斗者先进，控场者放烟雾，哨卫看后路。</li></ul><h4>三、地图控制</h4><p>无畏契约的地图控制是动态的——每一秒都在变化。</p><p><strong>攻击方目标</strong>：控制通往包点的关键通道。比如Bind的A短路、B花园。控制了通道你就能自由选择进点时机。</p><p><strong>防守方目标</strong>：保持对包点核心区域的控制。不要让攻击方轻松进入包点。但也不要为了控制外围而牺牲站位（死了等于送控制权）。</p>' },
        { title: '技能使用 — 别把技能当装饰', content: '<p>很多中低分段玩家有一个共同问题：<strong>技能留着不用，死了都没放过</strong>。技能不是装饰品，它是你除了枪之外的第二个武器。</p><h4>一、技能使用的核心原则</h4><p><strong>1. 技能服务于战术，不是战术服务于技能</strong>：你是因为"需要信息"才放Sova探测箭，而不是因为"探测箭CD好了"就随便放。每次使用技能前问自己："这个技能能达到什么战术目的？"</p><p><strong>2. 技能配合大于单独使用</strong>：单个技能效果有限，技能组合才能创造机会。例如：Raze手雷炸出掩体 + 队友架枪收割。Breach闪 + 决斗者跟进。</p><p><strong>3. 不要在没人跟的情况下一个人放技能</strong>：如果你放了烟雾但没人进点，烟雾等于白放。技能必须形成压力，施加在敌人身上。</p><h4>二、不同位置技能的职责</h4><p><strong>控场者（Controller）— 烟雾为核心</strong>：</p><ul><li>攻击方：烟雾封住关键防守位置，制造安全进点通道</li><li>防守方：烟雾拖延进攻节奏，把敌人逼入不利位置</li><li>做好烟雾位置标记——每次放在同一个位置，保证一致性</li></ul><p><strong>决斗者（Duelist）— 切入为核心</strong>：</p><ul><li>利用位移技能（Jett Dash, Raze Jump）创造空间</li><li>配合队友的闪/烟切入，不要一个人莽进去</li><li>你的任务是打开局面，不是拿最多的击杀</li></ul><p><strong>先锋（Initiator）— 信息为核心</strong>：</p><ul><li>先用探测/无人机收集信息，确定敌人位置再决定打哪</li><li>闪光弹配合决斗者切入——闪了人就要有人跟</li><li>不要闪到自己人！注意闪的角度</li></ul><p><strong>哨卫（Sentinel）— 防守为核心</strong>：</p><ul><li>陷阱/摄像头布置在关键通道，用于信息收集和拖延</li><li>防守方守点时，你的技能是第一道防线</li><li>攻击方下包后，你的技能是防拆包的关键</li></ul><h4>三、技能经济性</h4><p>每人每回合有固定数量的技能（通常是1-2个核心技能+1个大招）。管理技能的使用节奏：</p><ul><li><strong>开局不要把所有技能丢完</strong>：留至少一个技能给关键对枪时刻</li><li><strong>大招不是留着生利息的</strong>：能赢一回合就放，不要等到"完美的时机"</li><li><strong>注意对方的技能消耗</strong>：如果对方刚用完核心技能（Killjoy的大招、Jett的烟雾），这回合就是进攻的好时机</li></ul>' },
        { title: '残局处理', content: '<p>残局（Clutch）是最考验意识的场景。你处于劣势（人数少、信息少、时间紧），如何在压力下做出正确的决策？</p><h4>一、残局心态</h4><p><strong>冷静 > 一切</strong>。残局中最致命的不是能力不够，而是紧张导致判断失误。深呼吸，保持冷静——你不是在1v5，是在打五个1v1。</p><h4>二、残局的核心思路</h4><p><strong>1v1（均势）</strong>：比拼信息和时机。谁先获取对方位置、谁先架好枪谁赢。利用脚步诱饵（假脚步骗对方反应）、利用技能获取信息。</p><p><strong>1vX（少打多）</strong>：必须<strong>逐个击破</strong>。你不能同时打两个，所以要创造连续的1v1局面。利用掩体分割敌人视野，打完一个立刻换个位置。</p><p><strong>Xv1（多打少）</strong>：不要一个个上！<strong>两个人一起拉</strong>（Trade Kill）。第一个人打残，第二个人收割。一个人莽上去被反杀是最蠢的送。</p><h4>三、残局流程</h4><ol><li><strong>快速评估</strong>：还剩多少时间？敌我人数？队友有没有报点？包下了吗？</li><li><strong>确定目标</strong>：攻击方残局——目标是下包/保包。防守方残局——目标是拆包/防守。目标不同决策完全不同。</li><li><strong>收集信息</strong>：利用最后可用的技能、小地图、声音，尽可能判断敌人的位置。</li><li><strong>建立先后顺序</strong>：如果不能逐个击破就输了。确定先打谁后打谁。</li><li><strong>执行+灵活调整</strong>：计划赶不上变化。如果新信息出现了，立刻调整策略。</li></ol><h4>四、常见残局场景</h4><p><strong>攻击方1v2，包已下</strong>：找一个能同时看到包和至少一个入口的位置。不要站在狭窄角落（容易被技能逼出来）。利用时间压力——防守方必须拆包，你不需要主动找人。</p><p><strong>防守方1v2，包未下</strong>：先确保自己不被打到，然后逐渐压向可能的包点。脚步声是关键——你听到了下包声音，就知道该往哪走。</p><p><strong>1v1，包已下，时间不多</strong>：不要急着拆包！先确认敌人在哪。很多防守方残局死在拆包时被偷。先清场再拆包。</p><p><strong>0秒残局</strong>：包在滴。攻击方——躲在包附近但不会被搜到的位置。防守方——必须马上拆包，否则就输了。</p>' },
        { title: '常见意识误区', content: '<p>以下是阻碍你进步的最常见意识误区，每个都可能让你卡在当前的段位：</p><h4>1. 不看小地图</h4><p>解决方案：刻意训练自己，每次换弹、每次退掩体都瞟一眼小地图。用10场游戏专门练习"每5-10秒看一次小地图"。</p><h4>2. 信息不够就做决定</h4><p>"我感觉他们在B点"——感觉不是信息。没有信息的时候不要做全力投入的决定。用技能收集信息，或者等队友的信息。</p><h4>3. ECO局当全起局打</h4><p>ECO局的目标不是赢，是消耗和对敌方造成经济损伤。不要ECO局冲出去跟全起敌人对枪。</p><h4>4. 赢了就乱冲</h4><p>拿到一个击杀后不要立刻冲上去找下一个。先确认安全，重新定位，再做下一步。很多1v3变成全灭就是因为第一个人被杀后剩下的人一个个上来送。</p><h4>5. 技能留着不用</h4><p>"这回合可能用不到技能"——那就说明你站位有问题。技能每一回合都应该有它的用途。如果你经常死后技能还是满的，说明你可以更积极地利用它们。</p><h4>6. 忽略团队经济</h4><p>只看自己的金币，不看队友的。你全起而队友ECO=你一个人白给。用计分板看队伍经济，协调起枪节奏。</p><h4>7. 重复同样的错误</h4><p>每死一次都应该思考：我为什么死了？是站位不好？是信息不够？还是枪法拼不过？如果同样的死法反复出现，说明你没有在思考。每次死亡后花5秒反思，远远好过立刻下一回合继续同样的问题。</p>' }
      ]
    },
    {
      id: 'map-guide',
      name: '全地图深度解析',
      desc: '逐张地图拆解攻防路线、关键点位与战术配合',
      sections: [
        { title: '地图通用原则', content: '<p>在学习具体地图之前，先理解适用于所有地图的核心原则。无论你打哪张图，以下原则都不会变。</p><h4>一、地图基本结构</h4><p>无畏契约的每张地图都有以下共同结构：</p><ul><li><strong>两个包点（A和B）</strong>：攻击方的目标区域</li><li><strong>中间区域（Mid/Middle）</strong>：连接A和B的核心通道，通常是双方争夺的焦点</li><li><strong>防守方出生点到包点的通道</strong>：每个包点通常有1-2条防守方通道</li><li><strong>攻击方出生点到包点的通道</strong>：通常有1条主路+1条中路转包点的路线</li></ul><h4>二、通用战术概念</h4><p><strong>默认（Default）</strong>：攻击方开局分散控制地图各区域，收集信息、消耗资源、寻找突破口。不急于进攻，等待防守方露出破绽。</p><p><strong>快攻（Rush）</strong>：5人集中力量快速冲一个点。适合手枪局、ECO局（出奇制胜）、或对方防守薄弱时。</p><p><strong>假打（Fake）</strong>：派1-2人在一个包点制造噪音和技能压力，吸引防守方回防，然后主力打另一个包点。</p><p><strong>转点（Rotate）</strong>：发现目标包点防守过强时，快速转移到另一个包点。时间管理是关键——不要在转点上浪费太多时间。</p><p><strong>分割（Split）</strong>：队伍分成两组，从两个不同方向同时进入一个包点，让防守方腹背受敌。</p><h4>三、地图学习顺序</h4><p>如果你是新手，建议按以下顺序学习地图：<strong>亚海悬城 → 源工重镇 → 霓虹町 → 隐世修所 → 森寒冬港 → 深海明珠 → 莲华古城</strong></p><p>亚海悬城是最经典的双点地图，结构和战术最基础，适合建立地图意识。Bind的传送门机制是独特的战术维度。Split的地形落差最大。</p>' },
        { title: '亚海悬城（Ascent）', content: '<p>亚海悬城是无畏契约最具代表性的地图，也是职业比赛中出场率最高的地图之一。经典的双点+中门结构，适合练习所有基础战术。</p><h4>地图特征</h4><ul><li>两个包点（A和B）由一个巨大的中间区域连接</li><li>中路的门（可破坏/可关闭）是地图的控制核心</li><li>两扇木板门（A和B各一扇）可以用枪打开，提供额外的视野和路线</li><li>A点开阔、B点狭窄——需要不同的进攻思路</li></ul><h4>攻击方要点</h4><p><strong>中路控制</strong>：开场控制中门是亚海悬城攻防的命脉。谁能看到中路、谁能从中路转点，谁就掌握主动权。</p><p><strong>A点进攻</strong>：主路（A Main）+ 中路转A（Catwalk/Tree）。A点开阔，进攻需要烟雾封住关键角度（Heaven、CT、A Main入口）。</p><p><strong>B点进攻</strong>：B主路非常狭窄（一条长走廊），需要烟雾+Boom Bot/无人机清点。B点入口的"鱼市"（Market）是典型的近距离交战区。</p><h4>防守方要点</h4><p><strong>A点防守</strong>：Heaven（高点）是A点最重要的防守位置。站在Heaven可以俯瞰整个A点。Gen（发电机）后方是常用掩体。</p><p><strong>B点防守</strong>：CT Spawn方向是最常用的防守位。B点内部狭窄，烟雾和燃烧弹效果显著。</p><p><strong>中路防守</strong>：至少一人看中路。中路的控制权直接影响A和B的防守调度。</p><h4>关键点位</h4><ul><li><strong>A Heaven</strong>：A点高地，防守A的核心位置。进攻方必须处理这个位置。</li><li><strong>Mid Catwalk</strong>：中路转A的通道。控制catwalk = 控制A点的侧翼。</li><li><strong>B Market（鱼市）</strong>：B点入口的小房间，典型的CQC（近身格斗）区域。</li><li><strong>Pizza（B点后方）</strong>：B点的后排防守位置。经常是残局的对枪点。</li></ul>' },
        { title: '源工重镇（Bind）', content: '<p>源工重镇是唯一有<strong>传送门</strong>的地图——两个单向传送门连接A和B包点。这让源工重镇的战术节奏和其他地图完全不同。</p><h4>地图特征</h4><ul><li>A短（A Short）+ B短（B Short）两个传送点</li><li>没有中路——只有两条主路线通往每个包点</li><li>传送门是单向的（A Short→B Short→A Short循环）</li><li>地图紧凑、交火距离短</li></ul><h4>攻击方要点</h4><p><strong>传送门战术</strong>：传送门是源工重镇的灵魂。常见用法：</p><ul><li>在A点制造压力 → 传送门快速转B → 防守方来不及回防</li><li>在传送门入口放技能（燃烧弹/烟雾）拖延追击</li><li>注意传送门的脚步声——对方能听到你走传送门</li></ul><p><strong>A点进攻</strong>：A短控制是第一步。A Bath（A浴室）是常见的防守位置。配合A Lamps（灯柱）方向的烟雾。</p><p><strong>B点进攻</strong>：B Garden（B花园）+ B Hooka（水烟）同时进。B点防守方通常在Hooka和CT。</p><h4>防守方要点</h4><p><strong>A点防守</strong>：A Bath是防守A短的核心位置。A Lamps后方可以架住试图进点的敌人。</p><p><strong>B点防守</strong>：B Hooka是B点最重要的防守位置。B Garden方向需要另一个人看。</p><p><strong>传送门监听</strong>：时刻注意传送门的声响——那是敌人在转点。</p><h4>关键点位</h4><ul><li><strong>A Bath（浴室）</strong>：A点的防守要塞，控制了这里就控制了A短</li><li><strong>B Hooka（水烟）</strong>：B点的核心防守位置，俯瞰B包点和B主路</li><li><strong>Teleporter（传送门）</strong>：A Short → B Short方向。游戏中最独特的战术道具</li><li><strong>B Garden</strong>：B点另一条进攻路线，配合Hooka形成夹击</li></ul>' },
        { title: '霓虹町（Split）', content: '<p>霓虹町是垂直落差最大的地图——多个高地位置让防守方占据天然优势。绳索（Rope）和通风口（Vent）提供了快速切换高度的方式。</p><h4>地图特征</h4><ul><li>A点和B点之间有高差，中路绳索连接上下层</li><li>A点为低点，进攻方需要从下方往上攻</li><li>B点为高点，但B车库（B Garage）提供侧面进攻路线</li><li>通风口连接B点和中间区域，是防守方快速转点的关键通道</li></ul><h4>攻击方要点</h4><p><strong>中路控制</strong>：霓虹町的中路控制至关重要。控制了绳索区域就能自由选择打A或B。</p><p><strong>A点进攻</strong>：从下往上攻，高差是最大的挑战。需要烟雾封住Ramn（A点高地）和CT方向。</p><p><strong>B点进攻</strong>：B Garage + B Main两面夹击是最有效的进攻方式。</p><h4>防守方要点</h4><p><strong>Ramn（A高地）</strong>：霓虹町最重要的防守位置。站这里可以俯瞰整个A点进攻路线。</p><p><strong>B Tower（B塔）</strong>：B点的高地防守位，俯瞰B主路。</p><p><strong>Vent（通风口）</strong>：快速从中路转到B点的通道。防守方利用这个可以快速支援。</p><h4>关键点位</h4><ul><li><strong>A Ramn</strong>：A点高地。防守A的灵魂位置。</li><li><strong>Mid Rope（中路绳索）</strong>：连接上下层的绳索。控制这里控制整张地图。</li><li><strong>B Garage</strong>：B点侧翼车库入口。</li><li><strong>A Sewer（下水道）</strong>：A点另类进攻路线，从下水道钻出来。</li></ul>' },
        { title: '隐世修所（Haven）', content: '<p>隐世修所是无畏契约中首个<strong>三个包点</strong>（A、B、C）的地图。三个包点意味着防守方必须分散兵力，攻击方有更多突破口。</p><h4>地图特征</h4><ul><li>三个包点呈线性排列：C - B - A</li><li>A点为长距离对枪区；B点紧凑狭窄；C点为中距离交火</li><li>防守方5人分守3个点，天然兵力不足</li><li>攻击方可以利用人数优势集中打一个点</li></ul><h4>攻击方要点</h4><p><strong>默认分散</strong>：利用人数优势，初期在A、B、C三个方向都施加压力，迫使防守方暴露防守重心。</p><p><strong>A点进攻</strong>：长距离对枪。A Long（A长路）需要烟雾和远距离枪法。</p><p><strong>C点进攻</strong>：最常被攻击的点。C Long入口容易架枪，配合烟雾和闪进点。</p><p><strong>B点进攻</strong>：B Garage（车库）入口狭窄，但进入后B点内部紧凑。</p><h4>防守方要点</h4><p><strong>兵力分配</strong>：通常A点2人、B点1人、C点2人。或者A 1人、B 2人、C 2人。根据对方习惯调整。</p><p><strong>快速回防</strong>：隐世修所的回防距离很长（从C到A要跑很远）。一旦确定对方主攻方向，其他点的防守方要立刻开始回防。</p><p><strong>A点防守</strong>：A Tower是高点防守位。A Long需要有人看。</p><p><strong>C点防守</strong>：C Site防守方通常在Plank（木板台）或Garage后方。</p><h4>关键点位</h4><ul><li><strong>A Tower</strong>：A点高地塔楼。优秀的狙击位置。</li><li><strong>C Garage</strong>：C点入口，最重要的进攻/防守通道。</li><li><strong>B Site</strong>：中间包点，紧凑且防守难度高。</li></ul>' },
        { title: '森寒冬港（Icebox）', content: '<p>森寒冬港以垂直地图和多层结构著称——大量的高地平台和上下通道让立体思考变得至关重要。</p><h4>地图特征</h4><ul><li>大量的垂直结构——高平台、低通道、绳索</li><li>A点为开阔的上下结构，B点为多层建筑</li><li>中间区域的集装箱和通道极为复杂</li><li>狙击枪在这张地图发挥空间很大</li></ul><h4>攻击方要点</h4><p><strong>A点进攻</strong>：A Belt（A传送带）+ A Pipes（管道）是两条主进攻路线。A点的高台需要烟雾封住。</p><p><strong>B点进攻</strong>：B点有两层——上层（B Upper）和下层（B Lower）。进攻需要同时控制两层。</p><h4>防守方要点</h4><p><strong>A点防守</strong>：A Rafters（阁楼）是A点的最高位置，俯瞰整个A区域。</p><p><strong>B点防守</strong>：分上下两层防守。一个人守B Upper，一个人守B Lower。</p><h4>关键点位</h4><ul><li><strong>A Rafters</strong>：A点高地阁楼。狙击手的最爱。</li><li><strong>B Upper/Lower</strong>：B点上下双层结构。</li><li><strong>Mid Blue/Mid Boiler</strong>：中间区域的常见交火点。</li></ul>' },
        { title: '深海明珠（Pearl）', content: '<p>深海明珠于2022年加入地图池，以水下城市为主题。地图紧凑，中路是核心争夺点。</p><h4>地图特征</h4><ul><li>长而窄的中路是地图的中心轴线</li><li>A点和B点都在地图两端</li><li>没有传送门或绳索——标准的双点地图</li><li>A点内部复杂、B点相对开阔</li></ul><h4>攻击方要点</h4><p><strong>控制中路</strong>：深海明珠的中路控制权至关重要。谁控制了中路的B Link和A Art区域，谁就能灵活转点。</p><p><strong>A点进攻</strong>：A Main + 中路转A。A点内部有很多角落，需要仔细清点。</p><p><strong>B点进攻</strong>：B Long（B长廊）是主进攻方向。配合中路B Link的夹击。</p><h4>防守方要点</h4><p><strong>A点防守</strong>：A Site内部有多层掩体。A Flowers（花店）是常用的防守位置。</p><p><strong>B点防守</strong>：B Tower俯瞰B长廊。B Site的屏幕/台座是常用掩体。</p><h4>关键点位</h4><ul><li><strong>Mid Doors（中门）</strong>：中路核心。控制了中门就控制了转点。</li><li><strong>B Tower</strong>：B点高点。远距离架B长廊。</li><li><strong>A Dugout（A休息区）</strong>：A点的后排防守位置。</li></ul>' },
        { title: '莲华古城（Lotus）', content: '<p>莲华古城是第二张三个包点的地图（继隐世修所之后）。印度风情的地图主题，拥有旋转门和可破坏墙壁的独特机制。</p><h4>地图特征</h4><ul><li>三包点（A、B、C），线性排列</li><li>旋转门（Revolving Door）——连接A和C的特殊通道</li><li>可破坏墙壁——打破后创造新的视野和通道</li><li>A点为高地结构，B点紧凑，C点有长走廊</li></ul><h4>攻击方要点</h4><p><strong>利用旋转门</strong>：旋转门连接A和C——在里面走的时候无敌，但声音全图可闻。用于快速转点和surprise战术。</p><p><strong>可破坏墙壁</strong>：打破关键墙壁创造新的进攻角度。但墙壁被打破的声音会暴露你的位置。</p><p><strong>A点进攻</strong>：A Main + A Tree。A点为高地，需要从下往上攻。</p><p><strong>C点进攻</strong>：C Main长走廊，配合C Waterfall（瀑布）方向的夹击。</p><h4>防守方要点</h4><p><strong>兵力分配</strong>：类似Haven，但旋转门让回防更快。通常A 1-2人、B 1人、C 2人。</p><p><strong>A点防守</strong>：A Top俯瞰A Main和A Tree。高地优势明显。</p><p><strong>C点防守</strong>：C Hall入口和C Waterfall侧翼都需要防守。</p><h4>关键点位</h4><ul><li><strong>Revolving Door（旋转门）</strong>：A-C快速连接通道。转点利器。</li><li><strong>Breakable Wall（可破坏墙）</strong>：A和C附近都有可破坏墙壁。</li><li><strong>A Top</strong>：A点高地。防守A的核心位置。</li><li><strong>C Mound</strong>：C点的高台，远距离架住C主路。</li></ul>' },
        { title: '地图学习路线', content: '<p>掌握一张地图不仅仅是"知道路怎么走"。真正的精通包括以下层次：</p><h4>学习阶段一：基础熟悉（1-3天）</h4><ul><li>记住地图布局——所有通道、包点、连通关系</li><li>了解每个区域的通用名称（callout names）</li><li>跑自定义模式，亲自走遍每一条路</li></ul><h4>学习阶段二：点位标准（1-2周）</h4><ul><li>记住所有常用架枪位置和预瞄点</li><li>学会至少2-3个常规进攻路线（每点）</li><li>学会至少2个防守站位（每点）</li><li>知道关键技能放置位置（烟雾、陷阱、摄像头）</li></ul><h4>学习阶段三：战术理解（2-4周）</h4><ul><li>理解每个包点的攻防节奏</li><li>学会转点时机判断</li><li>了解2-3套标准战术配合</li><li>能根据对方习惯调整自己的站位</li></ul><h4>学习阶段四：精通（持续）</h4><ul><li>预判对手的预判——知道对方可能在哪里等你</li><li>创造性地使用技能——不是按"标准位置"放，而是根据情况调整</li><li>在比赛中实时适应——如果一种方式不奏效，马上换另一种</li><li>看职业选手的POV，学习他们的走位和决策</li></ul><h4>推荐学习工具</h4><ul><li><strong>自定义模式</strong>：独自跑图，熟悉每一个角落</li><li><strong>Valoplant.gg</strong>：战术板网站，可以画战术、标注点位置</li><li><strong>职业比赛录像</strong>：VCT比赛的解说版——听解说分析战术抉择</li><li><strong>Trax.gg / Blitz.gg</strong>：提供地图战术路线图</li></ul>' }
      ]
    }
  ];

  /* ==================== 专题点击 -> 详情面板 ==================== */
  function openTopicDetail(topicId) {
    var topic = TOPICS.find(function (t) { return t.id === topicId; });
    if (!topic) return;

    var hasSections = topic.sections && topic.sections.length > 0;

    var sectionsHtml = '';
    if (hasSections) {
      sectionsHtml += '<div class="module-panel__sections"><h3 style="font-size:1.1rem;margin-bottom:16px;">详细内容</h3>';
      topic.sections.forEach(function (sec, i) {
        var hasContent = sec.content && sec.content.trim() !== '';
        var sectionId = 'topic-section-' + topicId + '-' + i;
        sectionsHtml += '<div class="module-section" style="border:1px solid var(--color-border);border-radius:8px;margin-bottom:12px;overflow:hidden;">';
        sectionsHtml += '<button class="module-section__toggle" data-section="' + sectionId + '" style="width:100%;display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--color-bg-card);border:none;cursor:pointer;color:var(--color-text);font-family:inherit;font-size:0.95rem;text-align:left;transition:background 0.2s;">';
        sectionsHtml += '<span style="font-family:var(--font-mono);font-size:0.8rem;color:var(--color-accent);flex-shrink:0;">' + (i + 1 < 10 ? '0' + (i + 1) : i + 1) + '</span>';
        sectionsHtml += '<span style="flex:1;font-weight:600;">' + sec.title + '</span>';
        if (hasContent) {
          sectionsHtml += '<svg class="module-section__arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;transition:transform 0.2s;"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
        }
        sectionsHtml += '</button>';
        if (hasContent) {
          sectionsHtml += '<div class="module-section__body" id="' + sectionId + '" style="display:none;padding:0 16px 16px;font-size:0.9rem;line-height:1.8;color:var(--color-text-dim);">' + sec.content + '</div>';
        }
        sectionsHtml += '</div>';
      });
      sectionsHtml += '</div>';
    }

    modulePanelInner.innerHTML =
      '<div class="module-panel__icon">' + (topic.iconSvg || '') + '</div>' +
      '<h2>' + topic.name + '</h2>' +
      '<p class="module-panel__desc">' + topic.desc + '</p>' +
      sectionsHtml +
      (hasSections ? '' :
        '<div class="module-panel__placeholder">' +
          '<svg width="40" height="40" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>' +
          '<p>详细内容正在撰写中</p>' +
          '<span>该专题正在精心制作，敬请期待</span>' +
        '</div>');

    // 绑定折叠事件
    var toggles = modulePanelInner.querySelectorAll('.module-section__toggle');
    toggles.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = this.getAttribute('data-section');
        var body = document.getElementById(targetId);
        if (!body) return;
        var isOpen = body.style.display === 'block';
        body.style.display = isOpen ? 'none' : 'block';
        var arrow = this.querySelector('.module-section__arrow');
        if (arrow) {
          arrow.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
        }
      });
    });

    moduleOverlay.classList.add('module-overlay--open');
    document.body.style.overflow = 'hidden';
  }

  // 绑定专题卡片点击
  document.querySelectorAll('.topic-card').forEach(function (card) {
    if (card.classList.contains('topic-card--placeholder')) return;
    card.style.cursor = 'pointer';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('click', function () {
      // 通过卡片标题匹配 topic ID
      var title = card.querySelector('.topic-card__title');
      if (!title) return;
      var topicMap = {
        '练枪终极指南': 'aim-guide',
        '游戏意识培养': 'game-sense',
        '全地图深度解析': 'map-guide'
      };
      var topicId = topicMap[title.textContent.trim()];
      if (topicId) openTopicDetail(topicId);
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  /* ==================== 专题横向滚动 ==================== */
  var topicGrid = $('#topicsGrid');
  var topicScrollLeft = $('#topicScrollLeft');
  var topicScrollRight = $('#topicScrollRight');
  var topicCardWidth = 300;

  function scrollTopics(direction) {
    if (!topicGrid) return;
    topicGrid.scrollBy({ left: direction === 'left' ? -topicCardWidth : topicCardWidth, behavior: 'smooth' });
  }

  function updateTopicArrows() {
    if (!topicGrid || !topicScrollLeft || !topicScrollRight) return;
    var tolerance = 4;
    topicScrollLeft.style.opacity = topicGrid.scrollLeft <= tolerance ? '0.3' : '1';
    topicScrollLeft.style.pointerEvents = topicGrid.scrollLeft <= tolerance ? 'none' : 'auto';
    var atEnd = topicGrid.scrollLeft + topicGrid.clientWidth >= topicGrid.scrollWidth - tolerance;
    topicScrollRight.style.opacity = atEnd ? '0.3' : '1';
    topicScrollRight.style.pointerEvents = atEnd ? 'none' : 'auto';
  }

  if (topicScrollLeft) {
    topicScrollLeft.addEventListener('click', function () { scrollTopics('left'); });
  }
  if (topicScrollRight) {
    topicScrollRight.addEventListener('click', function () { scrollTopics('right'); });
  }
  if (topicGrid) {
    topicGrid.addEventListener('scroll', updateTopicArrows, { passive: true });
    topicGrid.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        topicGrid.scrollBy({ left: e.deltaY > 0 ? topicCardWidth : -topicCardWidth, behavior: 'smooth' });
      }
    }, { passive: false });
    setTimeout(updateTopicArrows, 100);
  }

  /* ==================== 模块详情面板 ==================== */
  function openModuleDetail(moduleId) {
    var mod = MODULES.find(function (m) { return m.id === moduleId; });
    if (!mod) return;

    var num = MODULES.indexOf(mod) + 1;
    var numStr = num < 10 ? '0' + num : String(num);

    var hasAnyContent = false;
    var sectionsHtml = '';
    if (mod.sections && mod.sections.length > 0) {
      sectionsHtml += '<div class="module-panel__sections"><h3 style="font-size:1.1rem;margin-bottom:16px;">教学内容</h3>';
      mod.sections.forEach(function (sec, i) {
        var hasContent = sec.content && sec.content.trim() !== '';
        if (hasContent) hasAnyContent = true;
        var sectionId = 'section-' + moduleId + '-' + i;
        sectionsHtml += '<div class="module-section" style="border:1px solid var(--color-border);border-radius:8px;margin-bottom:12px;overflow:hidden;">';
        sectionsHtml += '<button class="module-section__toggle" data-section="' + sectionId + '" style="width:100%;display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--color-bg-card);border:none;cursor:pointer;color:var(--color-text);font-family:inherit;font-size:0.95rem;text-align:left;transition:background 0.2s;">';
        sectionsHtml += '<span style="font-family:var(--font-mono);font-size:0.8rem;color:var(--color-accent);flex-shrink:0;">' + (i + 1 < 10 ? '0' + (i + 1) : i + 1) + '</span>';
        sectionsHtml += '<span style="flex:1;font-weight:600;">' + sec.title + '</span>';
        if (hasContent) {
          sectionsHtml += '<svg class="module-section__arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;transition:transform 0.2s;"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
        }
        if (!hasContent) {
          sectionsHtml += '<span style="font-size:0.7rem;padding:2px 8px;background:rgba(255,255,255,0.03);border:1px solid var(--color-border);border-radius:50px;color:var(--color-text-muted);flex-shrink:0;">待更新</span>';
        }
        sectionsHtml += '</button>';
        if (hasContent) {
          sectionsHtml += '<div class="module-section__body" id="' + sectionId + '" style="display:none;padding:0 16px 16px;font-size:0.9rem;line-height:1.8;color:var(--color-text-dim);">' + sec.content + '</div>';
        }
        sectionsHtml += '</div>';
      });
      sectionsHtml += '</div>';
    }

    modulePanelInner.innerHTML =
      '<div class="module-panel__icon">' + mod.icon + '</div>' +
      '<h2><span style="color:var(--color-text-muted);font-size:0.9rem;">' + numStr + '</span> ' + mod.name + '</h2>' +
      '<p class="module-panel__desc">' + (mod.contentPlaceholder || mod.desc) + '</p>' +
      sectionsHtml +
      (hasAnyContent ? '' :
        '<div class="module-panel__placeholder">' +
          '<svg width="40" height="40" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>' +
          '<p>详细教学内容即将上线</p>' +
          '<span>该模块正在精心制作中，敬请期待</span>' +
        '</div>');

    // 绑定折叠展开事件
    var toggles = modulePanelInner.querySelectorAll('.module-section__toggle');
    toggles.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = this.getAttribute('data-section');
        var body = document.getElementById(targetId);
        if (!body) return;
        var isOpen = body.style.display === 'block';
        body.style.display = isOpen ? 'none' : 'block';
        var arrow = this.querySelector('.module-section__arrow');
        if (arrow) {
          arrow.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
        }
      });
    });

    moduleOverlay.classList.add('module-overlay--open');
    document.body.style.overflow = 'hidden';
  }

  function closeModuleDetail() {
    moduleOverlay.classList.remove('module-overlay--open');
    document.body.style.overflow = '';
  }

  if (modulePanelClose) modulePanelClose.addEventListener('click', closeModuleDetail);
  if (moduleOverlay) moduleOverlay.addEventListener('click', function (e) {
    if (e.target === moduleOverlay) {
      closeModuleDetail();
    }
  });

  // ESC 关闭
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && moduleOverlay && moduleOverlay.classList.contains('module-overlay--open')) {
      closeModuleDetail();
    }
  });

  /* ==================== 移动端菜单 ==================== */
  if (menuToggle) menuToggle.addEventListener('click', function () {
    var nav = headerNav;
    var isOpen = nav.classList.toggle('header__nav--open');
    // 同时控制 actions 显示 (移动端)
    var actions = $('.header__actions');
    if (actions) {
      actions.style.display = isOpen ? 'flex' : '';
    }
  });

  // 点击导航链接自动关闭
  $$('.header__nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      headerNav.classList.remove('header__nav--open');
      var actions = $('.header__actions');
      if (actions) actions.style.display = '';
    });
  });

  /* ==================== 头部滚动效果 ==================== */
  var lastScrollY = 0;
  function onScroll() {
    var scrollY = window.scrollY;

    // 滚动超过一定距离后切换header样式
    if (scrollY > 80) {
      header.style.background = 'rgba(255,255,255,0.95)';
      header.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08)';
    } else {
      header.style.background = 'rgba(255,255,255,0.92)';
      header.style.boxShadow = 'none';
    }

    // 隐藏滚动提示
    if (scrollY > 200 && scrollHint) {
      scrollHint.style.opacity = '0';
    } else if (scrollHint) {
      scrollHint.style.opacity = '1';
    }

    lastScrollY = scrollY;
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* ==================== 平滑滚动 (兼容) ==================== */
  // 現代瀏覽器已支援 CSS scroll-behavior, 此处作为备用
  $$('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 64;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ==================== 准星专栏渲染 ==================== */
  function renderCrosshairGrid() {
    if (!crosshairGrid) return;

    var html = '';
    CROSSHAIRS.forEach(function (ch) {
      html +=
        '<div class="crosshair-card">' +
          '<div class="crosshair-card__img-wrap">' +
            '<img class="crosshair-card__img" src="assets/' + encodeURI(ch.file) + '" alt="准星代码: ' + ch.code + '" loading="lazy">' +
          '</div>' +
          '<div class="crosshair-card__code">' +
            '<input class="crosshair-card__code-input" value="' + ch.code + '" readonly onclick="this.select()">' +
            '<button class="crosshair-card__copy" data-code="' + ch.code + '">复制</button>' +
          '</div>' +
        '</div>';
    });

    crosshairGrid.innerHTML = html;

    // 绑定复制事件
    crosshairGrid.querySelectorAll('.crosshair-card__copy').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var code = this.getAttribute('data-code');
        navigator.clipboard.writeText(code).then(function () {
          this.textContent = '已复制';
          this.classList.add('crosshair-card__copy--copied');
          var self = this;
          setTimeout(function () {
            self.textContent = '复制';
            self.classList.remove('crosshair-card__copy--copied');
          }, 2000);
        }.bind(this)).catch(function () {
          var input = document.createElement('textarea');
          input.value = code;
          document.body.appendChild(input);
          input.select();
          document.execCommand('copy');
          document.body.removeChild(input);
          this.textContent = '已复制';
          this.classList.add('crosshair-card__copy--copied');
          var self = this;
          setTimeout(function () {
            self.textContent = '复制';
            self.classList.remove('crosshair-card__copy--copied');
          }, 2000);
        }.bind(this));
      });
    });
  }
  /* ==================== 初始化 ==================== */
  function init() {
    // 新版本由 app.js 统一渲染，不再执行旧渲染逻辑
    onScroll();
  }

  /* ==================== 暴露 API (便于后期扩展) ====================
     外部可通过 VCTAcademy 对象操作:
     - VCTAcademy.getModules()      获取所有模块数据
     - VCTAcademy.getModule(id)     获取指定模块
     - VCTAcademy.addModule(data)   动态添加新模块
     - VCTAcademy.openModule(id)    打开指定模块详情
     - VCTAcademy.refresh()         重新渲染界面
     =============================================================== */
  window.VCTAcademy = {
    getModules: function () { return MODULES.slice(); },
    getModule: function (id) { return MODULES.find(function (m) { return m.id === id; }) || null; },

    // 添加新模块 (后期扩展)
    addModule: function (data) {
      if (!data.id || !data.name) {
        console.warn('[VCTAcademy] 模块需要 id 和 name 属性');
        return false;
      }
      if (MODULES.some(function (m) { return m.id === data.id; })) {
        console.warn('[VCTAcademy] 模块 ' + data.id + ' 已存在');
        return false;
      }
      MODULES.push({
        id: data.id,
        name: data.name,
        icon: data.icon || '📦',
        category: data.category || 'basic',
        desc: data.desc || '',
        tags: data.tags || [],
        sections: data.sections || [],
        contentPlaceholder: data.contentPlaceholder || ''
      });
      this.refresh();
      return true;
    },

    // 更新模块内容 (后期填充教学内容时使用)
    updateModule: function (id, updates) {
      var mod = MODULES.find(function (m) { return m.id === id; });
      if (!mod) return false;
      Object.keys(updates).forEach(function (key) {
        if (key in mod) mod[key] = updates[key];
      });
      this.refresh();
      return true;
    },

    // 更新模块子章节内容
    updateSection: function (moduleId, sectionIndex, content) {
      var mod = MODULES.find(function (m) { return m.id === moduleId; });
      if (!mod || !mod.sections[sectionIndex]) return false;
      mod.sections[sectionIndex].content = content;
      return true;
    },

    openModule: function (id) { openModuleDetail(id); },

    refresh: function () {
      renderTabs();
      renderModuleGrid();
    },

    getCategories: function () { return CATEGORIES.slice(); }
  };

  // 启动
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* 暴露数据到全局供 app.js 使用 */
  window.VCTData = {
    MODULES: MODULES,
    TOPICS: TOPICS,
    CROSSHAIRS: typeof CROSSHAIRS !== 'undefined' ? CROSSHAIRS : []
  };

})();
