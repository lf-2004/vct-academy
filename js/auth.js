/* ============================================================
   无畏契约用户登录系统
   Supabase Auth · 邮箱注册登录 · 管理员角色
   ============================================================ */

(function () {
  'use strict';

  var modal = null;
  var currentTab = 'login';
  var currentUser = null;
  var currentProfile = null;

  /* ==================== DOM ==================== */
  var headerActions = document.getElementById('headerActions');

  /* ==================== 创建模态框 ==================== */
  function createModal() {
    if (modal) return modal;
    var div = document.createElement('div');
    div.className = 'auth-modal';
    div.innerHTML =
      '<div class="auth-modal__backdrop"></div>' +
      '<div class="auth-modal__dialog">' +
        '<button class="auth-modal__close" aria-label="关闭">&times;</button>' +
        '<div class="auth-modal__tabs">' +
          '<button class="auth-modal__tab auth-modal__tab--active" data-tab="login">登录</button>' +
          '<button class="auth-modal__tab" data-tab="register">注册</button>' +
        '</div>' +

        // 登录表单
        '<form class="auth-modal__form" id="authLoginForm">' +
          '<div class="auth-modal__group">' +
            '<label class="auth-modal__label" for="authLoginEmail">邮箱</label>' +
            '<input class="auth-modal__input" type="email" id="authLoginEmail" name="email" placeholder="输入邮箱" required autocomplete="email">' +
          '</div>' +
          '<div class="auth-modal__group">' +
            '<label class="auth-modal__label" for="authLoginPassword">密码</label>' +
            '<input class="auth-modal__input" type="password" id="authLoginPassword" name="password" placeholder="输入密码" required autocomplete="current-password">' +
          '</div>' +
          '<div class="auth-modal__error" id="authLoginError"></div>' +
          '<button class="auth-modal__submit" type="submit" id="authLoginBtn">登录</button>' +
        '</form>' +

        // 注册表单
        '<form class="auth-modal__form auth-modal__form--hidden" id="authRegisterForm">' +
          '<div class="auth-modal__group">' +
            '<label class="auth-modal__label" for="authRegUser">用户名</label>' +
            '<input class="auth-modal__input" type="text" id="authRegUser" name="username" placeholder="给自己起个名字" required autocomplete="username">' +
          '</div>' +
          '<div class="auth-modal__group">' +
            '<label class="auth-modal__label" for="authRegEmail">邮箱</label>' +
            '<input class="auth-modal__input" type="email" id="authRegEmail" name="email" placeholder="输入邮箱" required autocomplete="email">' +
          '</div>' +
          '<div class="auth-modal__group">' +
            '<label class="auth-modal__label" for="authRegPassword">密码</label>' +
            '<input class="auth-modal__input" type="password" id="authRegPassword" name="password" placeholder="至少6位密码" required minlength="6" autocomplete="new-password">' +
          '</div>' +
          '<div class="auth-modal__error" id="authRegError"></div>' +
          '<button class="auth-modal__submit" type="submit" id="authRegBtn">注册</button>' +
        '</form>' +

        '<div class="auth-modal__footer">' +
          '<span>注册即表示同意服务条款</span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(div);
    modal = div;
    bindModalEvents();
    return modal;
  }

  /* ==================== 模态框事件 ==================== */
  function bindModalEvents() {
    if (!modal) return;

    // 关闭
    modal.querySelector('.auth-modal__close').addEventListener('click', closeModal);
    modal.querySelector('.auth-modal__backdrop').addEventListener('click', closeModal);

    // 切换 Tab
    modal.querySelectorAll('.auth-modal__tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        switchTab(this.getAttribute('data-tab'));
      });
    });

    // 登录
    modal.querySelector('#authLoginForm').addEventListener('submit', function (e) {
      e.preventDefault();
      handleLogin();
    });

    // 注册
    modal.querySelector('#authRegisterForm').addEventListener('submit', function (e) {
      e.preventDefault();
      handleRegister();
    });

    // ESC 关闭
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
  }

  function switchTab(tab) {
    currentTab = tab;
    modal.querySelectorAll('.auth-modal__tab').forEach(function (t) {
      t.classList.toggle('auth-modal__tab--active', t.getAttribute('data-tab') === tab);
    });
    var loginForm = modal.querySelector('#authLoginForm');
    var regForm = modal.querySelector('#authRegisterForm');
    if (tab === 'login') {
      loginForm.classList.remove('auth-modal__form--hidden');
      regForm.classList.add('auth-modal__form--hidden');
      clearErrors();
    } else {
      regForm.classList.remove('auth-modal__form--hidden');
      loginForm.classList.add('auth-modal__form--hidden');
      clearErrors();
    }
  }

  function openModal(tab) {
    createModal();
    switchTab(tab || 'login');
    modal.classList.add('auth-modal--open');
    clearErrors();
  }

  function closeModal() {
    if (modal) modal.classList.remove('auth-modal--open');
    clearErrors();
  }

  function clearErrors() {
    var errors = modal.querySelectorAll('.auth-modal__error');
    errors.forEach(function (el) { el.textContent = ''; el.style.display = 'none'; });
  }

  function showError(id, msg) {
    var el = modal.querySelector('#' + id);
    if (el) { el.textContent = msg; el.style.display = 'block'; }
  }

  /* ==================== 认证操作 ==================== */
  async function handleLogin() {
    var email = modal.querySelector('#authLoginEmail').value.trim();
    var password = modal.querySelector('#authLoginPassword').value;
    var btn = modal.querySelector('#authLoginBtn');

    if (!email || !password) {
      showError('authLoginError', '请填写邮箱和密码');
      return;
    }

    btn.disabled = true;
    btn.textContent = '登录中...';

    if (!window.VCTSupabase) {
      showError('authLoginError', '系统未就绪，请刷新页面重试');
      btn.disabled = false;
      btn.textContent = '登录';
      return;
    }

    var result = await window.VCTSupabase.signIn(email, password);
    if (result.error) {
      showError('authLoginError', result.error);
      btn.disabled = false;
      btn.textContent = '登录';
      return;
    }

    closeModal();
    await loadUser();
  }

  async function handleRegister() {
    var username = modal.querySelector('#authRegUser').value.trim();
    var email = modal.querySelector('#authRegEmail').value.trim();
    var password = modal.querySelector('#authRegPassword').value;
    var btn = modal.querySelector('#authRegBtn');

    if (!username || !email || !password) {
      showError('authRegError', '请填写所有字段');
      return;
    }
    if (password.length < 6) {
      showError('authRegError', '密码至少6位');
      return;
    }

    btn.disabled = true;
    btn.textContent = '注册中...';

    if (!window.VCTSupabase) {
      showError('authRegError', '系统未就绪，请刷新页面重试');
      btn.disabled = false;
      btn.textContent = '注册';
      return;
    }

    var result = await window.VCTSupabase.signUp(email, password, username);
    if (result.error) {
      showError('authRegError', result.error);
      btn.disabled = false;
      btn.textContent = '注册';
      return;
    }

    closeModal();
    await loadUser();
  }

  /* ==================== 加载用户 ==================== */
  async function loadUser() {
    if (!window.VCTSupabase) return;
    var session = await window.VCTSupabase.restoreSession();
    if (session && session.user) {
      currentUser = session.user;
      currentProfile = session.profile;
    } else {
      currentUser = null;
      currentProfile = null;
    }
    updateHeaderUI();
  }

  /* ==================== 头部 UI ==================== */
  function updateHeaderUI() {
    if (!headerActions) return;

    if (currentUser) {
      var name = (currentProfile && currentProfile.username) || currentUser.email.split('@')[0];
      var isAdminUser = currentProfile && currentProfile.role === 'admin';

      headerActions.innerHTML =
        '<div class="user-menu">' +
          '<button class="user-menu__toggle" id="userMenuToggle" aria-label="用户菜单">' +
            '<span class="user-menu__avatar">' + name.charAt(0).toUpperCase() + '</span>' +
            '<span class="user-menu__name">' + escHtml(name) + '</span>' +
            (isAdminUser ? '<span class="user-menu__badge">管理</span>' : '') +
          '</button>' +
          '<div class="user-menu__dropdown" id="userDropdown">' +
            '<div class="user-menu__info">' +
              '<span class="user-menu__email">' + escHtml(currentUser.email) + '</span>' +
            '</div>' +
            (isAdminUser ? '<a class="user-menu__link" href="admin.html">后台管理</a>' : '') +
            '<button class="user-menu__logout" id="userLogout">退出登录</button>' +
          '</div>' +
        '</div>';

      // 绑定事件
      var toggle = document.getElementById('userMenuToggle');
      var dropdown = document.getElementById('userDropdown');
      var logout = document.getElementById('userLogout');

      if (toggle && dropdown) {
        toggle.addEventListener('click', function (e) {
          e.stopPropagation();
          dropdown.classList.toggle('user-menu__dropdown--open');
        });
        document.addEventListener('click', function () {
          dropdown.classList.remove('user-menu__dropdown--open');
        });
      }
      if (logout) {
        logout.addEventListener('click', async function () {
          if (window.VCTSupabase) await window.VCTSupabase.signOut();
          currentUser = null;
          currentProfile = null;
          updateHeaderUI();
          if (window.location.pathname.indexOf('admin.html') !== -1) {
            window.location.reload();
          }
        });
      }
    } else {
      headerActions.innerHTML =
        '<button class="header__login-btn" id="headerLoginBtn">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.5"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>' +
          '<span>登录</span>' +
        '</button>';

      var loginBtn = document.getElementById('headerLoginBtn');
      if (loginBtn) {
        loginBtn.addEventListener('click', function () {
          openModal('login');
        });
      }
    }
  }

  function escHtml(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  /* ==================== 初始化 ==================== */
  function init() {
    updateHeaderUI();

    // Supabase SDK 加载后恢复会话
    if (window.VCTSupabase) {
      window.VCTSupabase.loadSDK(async function () {
        await loadUser();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* ==================== 暴露 API ==================== */
  window.VCTAuth = {
    openLogin: function () { openModal('login'); },
    openRegister: function () { openModal('register'); },
    close: closeModal,
    getUser: function () { return currentUser; },
    getProfile: function () { return currentProfile; },
    isLoggedIn: function () { return !!currentUser; },
    refresh: loadUser
  };

})();
