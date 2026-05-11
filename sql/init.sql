-- 无畏契约教学平台 — Supabase 数据库初始化
-- 在 Supabase SQL Editor 中粘贴并 Run

-- 1. 场景表
CREATE TABLE IF NOT EXISTS scenes (
  id          TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  icon        TEXT DEFAULT '',
  category    TEXT DEFAULT 'basic',
  type        TEXT DEFAULT 'module',
  "desc"      TEXT DEFAULT '',
  sort_order  INT DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 2. 章节表
CREATE TABLE IF NOT EXISTS chapters (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scene_id    TEXT REFERENCES scenes(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  sort_order  INT DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 3. 内容块表
CREATE TABLE IF NOT EXISTS blocks (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id  UUID REFERENCES chapters(id) ON DELETE CASCADE,
  type        TEXT DEFAULT 'text',
  content     TEXT DEFAULT '',
  sort_order  INT DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 4. 反馈表
CREATE TABLE IF NOT EXISTS feedback (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type        TEXT DEFAULT 'suggestion',
  contact     TEXT DEFAULT '',
  content     TEXT NOT NULL,
  status      TEXT DEFAULT 'pending',
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 5. 开启 RLS
ALTER TABLE scenes ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- 6. 公开读取策略
CREATE POLICY scenes_public_read ON scenes FOR SELECT USING (true);
CREATE POLICY chapters_public_read ON chapters FOR SELECT USING (true);
CREATE POLICY blocks_public_read ON blocks FOR SELECT USING (true);

-- 7. 公开提交反馈
CREATE POLICY feedback_public_insert ON feedback FOR INSERT WITH CHECK (true);

-- 8. 管理员策略
CREATE POLICY scenes_admin_all ON scenes FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY chapters_admin_all ON chapters FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY blocks_admin_all ON blocks FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY feedback_admin_read ON feedback FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY feedback_admin_update ON feedback FOR UPDATE USING (auth.role() = 'authenticated');

-- 9. 插入15个场景
INSERT INTO scenes (id, name, icon, category, type, "desc", sort_order) VALUES
  ('peripherals', '外设选择', '🖱️', 'basic', 'module', '显示器、鼠标、鼠标垫、键盘、耳机的选择标准与推荐', 1),
  ('posture', '坐姿规范', '🪑', 'basic', 'module', '桌椅高度、屏幕距离、身体角度的科学规范', 2),
  ('grip', '握姿技巧', '✋', 'basic', 'module', '详解五种握姿，找到最适合你的鼠标控制方式', 3),
  ('body-mechanics', '发力方式', '💪', 'basic', 'module', '手臂、手腕、手指的分级发力体系与张力管理', 4),
  ('system-settings', '电脑系统设置', '⚙️', 'system', 'module', 'Windows系统优化、显卡驱动调校、鼠标驱动设置', 5),
  ('game-settings', '游戏设置', '🎮', 'system', 'module', '灵敏度、准星、画面设置、键位绑定等核心参数深度调校', 6),
  ('aim-training', '练枪体系', '🎯', 'system', 'module', '从靶场基础练习到第三方训练软件，构建系统化日常练枪体系', 7),
  ('crosshair-placement', '准星放置', '🔍', 'system', 'module', '准星放置的核心原则、爆头线控制、不同地图的预瞄点位', 8),
  ('map-knowledge', '地图认知', '🗺️', 'system', 'module', '每张地图的攻防路线、关键位置、技能配合点位与战术分析', 9),
  ('movement', '身法训练', '💨', 'advanced', 'module', '急停、大跳、旋转跳、空中控制、技能位移等身法技巧', 10),
  ('game-sense', '游戏意识', '🧠', 'advanced', 'module', '决策框架、信息处理、经济管理、团队配合等高阶能力培养', 11),
  ('pov-review', '录像复盘', '📹', 'advanced', 'module', '通过逐帧分析自己的对局录像，精准定位问题并制定改进方案', 12),
  ('aim-guide', '练枪终极指南', '🎯', 'topic', 'topic', '从每日热身到专项突破，构建属于你自己的练枪体系', 13),
  ('game-sense-idx', '游戏意识培养', '🧠', 'topic', 'topic', '学会像职业选手一样思考，建立完整的决策框架', 14),
  ('map-guide-idx', '全地图深度解析', '🗺️', 'topic', 'topic', '逐张地图拆解攻防路线、关键点位与战术配合', 15)
ON CONFLICT (id) DO NOTHING;
