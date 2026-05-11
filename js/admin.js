/* ============================================================
   无畏契约教学平台 — 管理后台
   Supabase Auth · 权限校验 · 场景编辑 · 反馈管理
   ============================================================ */

(function () {
  'use strict';

  var adminLogin = document.getElementById('adminLogin');
  var adminPanel = document.getElementById('adminPanel');
  var loginError = document.getElementById('loginError');
  var accessDenied = document.getElementById('accessDenied');

  /* ==================== 登录 ==================== */
  if (document.getElementById('loginSubmit')) {
    document.getElementById('loginSubmit').addEventListener('click', handleLogin);
    document.getElementById('loginPassword').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') handleLogin();
    });
  }

  async function handleLogin() {
    var email = document.getElementById('loginEmail').value.trim();
    var password = document.getElementById('loginPassword').value.trim();
    if (!email || !password) { showError('请填写邮箱和密码'); return; }

    var btn = document.getElementById('loginSubmit');
    btn.disabled = true;
    btn.textContent = '登录中...';

    if (!window.VCTSupabase) {
      showError('系统未就绪，请刷新重试');
      btn.disabled = false;
      btn.textContent = '登录';
      return;
    }

    var result = await window.VCTSupabase.signIn(email, password);
    if (result.error) {
      showError(result.error);
      btn.disabled = false;
      btn.textContent = '登录';
      return;
    }

    // 检查是否是管理员
    var admin = await window.VCTSupabase.isAdmin();
    if (!admin) {
      // 已登录但不是管理员
      if (accessDenied) {
        adminLogin.style.display = 'none';
        accessDenied.style.display = 'flex';
      } else {
        showError('你没有管理权限');
        await window.VCTSupabase.signOut();
      }
      btn.disabled = false;
      btn.textContent = '登录';
      return;
    }

    showPanel();
  }

  function showError(msg) {
    if (loginError) { loginError.textContent = msg; loginError.style.display = 'block'; }
  }

  function showPanel() {
    if (adminLogin) adminLogin.style.display = 'none';
    if (accessDenied) accessDenied.style.display = 'none';
    if (adminPanel) adminPanel.classList.add('admin-panel--active');
    loadSceneList();
  }

  /* ==================== 导航切换 ==================== */
  document.querySelectorAll('.admin__nav-item[data-panel]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.admin__nav-item').forEach(function (b) { b.classList.remove('admin__nav-item--active'); });
      this.classList.add('admin__nav-item--active');
      var panelId = this.getAttribute('data-panel');
      document.querySelectorAll('.admin-panel-content').forEach(function (p) { p.style.display = 'none'; });
      var panel = document.getElementById('panel-' + panelId);
      if (panel) panel.style.display = 'block';
      if (panelId === 'feedback') loadFeedbackList();
    });
  });

  /* ==================== 退出 ==================== */
  var logoutBtn = document.getElementById('adminLogout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async function () {
      if (window.VCTSupabase) await window.VCTSupabase.signOut();
      if (adminPanel) adminPanel.classList.remove('admin-panel--active');
      if (adminLogin) adminLogin.style.display = 'flex';
      if (accessDenied) accessDenied.style.display = 'none';
    });
  }

  /* ==================== 场景列表 ==================== */
  async function loadSceneList() {
    var list = document.getElementById('sceneList');
    if (!list) return;

    var scenes = [];
    if (window.VCTSupabase && window.VCTSupabase.getClient()) {
      try {
        var data = await window.VCTSupabase.fetchScenes();
        if (data && data.length > 0) {
          renderSceneList(list, data);
          return;
        }
      } catch (e) {}
    }
    renderLocalSceneList(list);
  }

  function renderLocalSceneList(list) {
    var modules = (window.VCTData && window.VCTData.MODULES) ? window.VCTData.MODULES : [];
    var topics = (window.VCTData && window.VCTData.TOPICS) ? window.VCTData.TOPICS : [];
    var scenes = [];

    modules.forEach(function (m) {
      scenes.push({ id: m.id, name: m.name, type: 'module', desc: m.desc, sort_order: scenes.length + 1 });
    });
    topics.forEach(function (t) {
      scenes.push({ id: t.id, name: t.name, type: 'topic', desc: t.desc, sort_order: scenes.length + 1 });
    });

    renderSceneList(list, scenes);
  }

  function renderSceneList(list, scenes) {
    var html = '<table class="admin-table"><thead><tr><th>序号</th><th>场景名称</th><th>类型</th><th>描述</th><th>操作</th></tr></thead><tbody>';
    scenes.forEach(function (s, i) {
      html += '<tr>' +
        '<td>' + (i + 1) + '</td>' +
        '<td><strong>' + escHtml(s.name) + '</strong></td>' +
        '<td><span class="admin-badge admin-badge--' + (s.type || 'module') + '">' + (s.type === 'topic' ? '专题' : '教学模块') + '</span></td>' +
        '<td style="max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + escHtml(s.desc || '') + '</td>' +
        '<td><button class="btn btn--sm btn--ghost" data-edit="' + s.id + '">编辑</button></td>' +
      '</tr>';
    });
    html += '</tbody></table>';
    list.innerHTML = html;

    // 绑定编辑按钮
    list.querySelectorAll('[data-edit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openSceneEditor(this.getAttribute('data-edit'), scenes);
      });
    });
  }

  /* ==================== 场景编辑（简化版） ==================== */
  function openSceneEditor(sceneId, scenes) {
    var scene = scenes.find(function (s) { return s.id === sceneId; });
    if (!scene) return;

    var editor = document.getElementById('sceneEditor');
    if (!editor) return;

    editor.style.display = 'block';
    editor.innerHTML =
      '<h3 style="margin-bottom:16px;">编辑场景: ' + escHtml(scene.name) + '</h3>' +
      '<div class="admin-form__group">' +
        '<label class="admin-form__label">场景名称</label>' +
        '<input class="admin-form__input" id="editSceneName" value="' + escHtml(scene.name) + '">' +
      '</div>' +
      '<div class="admin-form__group">' +
        '<label class="admin-form__label">描述</label>' +
        '<textarea class="admin-form__textarea" id="editSceneDesc" rows="3">' + escHtml(scene.desc || '') + '</textarea>' +
      '</div>' +
      '<div class="admin-btn-row">' +
        '<button class="btn btn--primary" id="saveSceneBtn">保存</button>' +
        '<button class="btn btn--ghost" id="cancelSceneBtn">取消</button>' +
      '</div>';

    document.getElementById('cancelSceneBtn').addEventListener('click', function () {
      editor.style.display = 'none';
    });

    document.getElementById('saveSceneBtn').addEventListener('click', async function () {
      var name = document.getElementById('editSceneName').value.trim();
      var desc = document.getElementById('editSceneDesc').value.trim();
      if (!name) return;

      if (window.VCTSupabase && window.VCTSupabase.getClient()) {
        await window.VCTSupabase.updateScene(sceneId, { name: name, desc: desc });
      }
      editor.style.display = 'none';
      loadSceneList();
    });
  }

  /* ==================== 反馈列表 ==================== */
  async function loadFeedbackList() {
    var list = document.getElementById('feedbackList');
    if (!list) return;

    var feedback = [];
    // 从本地存储读取
    try {
      var local = JSON.parse(localStorage.getItem('vct-feedback') || '[]');
      feedback = local;
    } catch (e) {}

    // 从 Supabase 读取
    if (window.VCTSupabase && window.VCTSupabase.getClient()) {
      try {
        var { data } = await window.VCTSupabase.getClient().from('feedback').select('*').order('created_at', { ascending: false });
        if (data) feedback = data;
      } catch (e) {}
    }

    if (feedback.length === 0) {
      list.innerHTML = '<div class="admin-empty">暂无反馈</div>';
      return;
    }

    var html = '<table class="admin-table"><thead><tr><th>时间</th><th>类型</th><th>联系方式</th><th>内容</th></tr></thead><tbody>';
    feedback.forEach(function (f) {
      html += '<tr>' +
        '<td style="white-space:nowrap;">' + escHtml((f.created_at || '').substring(0, 10)) + '</td>' +
        '<td>' + escHtml(f.type || '') + '</td>' +
        '<td>' + escHtml(f.contact || '') + '</td>' +
        '<td>' + escHtml((f.content || '').substring(0, 100)) + '</td>' +
      '</tr>';
    });
    html += '</tbody></table>';
    list.innerHTML = html;
  }

  function escHtml(str) {
    var div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  /* ==================== 初始化 ==================== */
  async function init() {
    if (!window.VCTSupabase) return;

    window.VCTSupabase.loadSDK(async function () {
      var session = await window.VCTSupabase.restoreSession();
      if (session) {
        var admin = await window.VCTSupabase.isAdmin();
        if (admin) {
          showPanel();
          return;
        }
      }
      // 未登录或不是管理员，显示登录界面
      if (adminLogin) adminLogin.style.display = 'flex';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
