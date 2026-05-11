/* ============================================================
   无畏契约教学平台 — 主应用逻辑
   路由 · 场景渲染 · 搜索 · Supabase 集成
   ============================================================ */

(function () {
  'use strict';

  /* ==================== DOM 引用 ==================== */
  var moduleGrid = document.getElementById('moduleGrid');
  var topicsGrid = document.getElementById('topicsGrid');
  var sceneDetail = document.getElementById('sceneDetail');
  var sceneTitle = document.getElementById('sceneTitle');
  var sceneDesc = document.getElementById('sceneDesc');
  var sceneContent = document.getElementById('sceneContent');
  var sceneBack = document.getElementById('sceneBack');
  var scenesSection = document.getElementById('scenes');
  var topicsSection = document.getElementById('topics-section');
  var heroSection = document.getElementById('hero');
  var searchInput = document.getElementById('searchInput');
  var searchResults = document.getElementById('searchResults');

  /* ==================== 状态 ==================== */
  var currentScene = null;
  var allScenes = [];
  var searchIndex = [];

  /* ==================== 初始化 ==================== */
  function init() {
    console.log('[App] init() 开始');
    loadScenes();
    console.log('[App] loadScenes 完成, allScenes=' + allScenes.length);
    renderSceneCards();
    console.log('[App] renderSceneCards 完成, moduleGrid=' + !!moduleGrid + ' topicsGrid=' + !!topicsGrid);
    bindSearch();
    bindRouting();
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    console.log('[App] init() 完成');
  }

  /* ==================== 数据加载 ==================== */
  function loadScenes() {
    var modules = (window.VCTData && window.VCTData.MODULES) ? window.VCTData.MODULES : [];
    var topics = (window.VCTData && window.VCTData.TOPICS) ? window.VCTData.TOPICS : [];

    allScenes = [];

    modules.forEach(function (m) {
      allScenes.push({
        id: m.id,
        name: m.name,
        icon: m.icon || '',
        desc: m.desc || '',
        category: m.category || 'basic',
        type: 'module',
        tags: m.tags || [],
        sections: m.sections || [],
        contentPlaceholder: m.contentPlaceholder || ''
      });
    });

    topics.forEach(function (t, i) {
      allScenes.push({
        id: t.id,
        name: t.name,
        icon: t.icon || '',
        desc: t.desc || '',
        category: 'topic',
        type: 'topic',
        tags: [],
        sections: t.sections || [],
        contentPlaceholder: t.contentPlaceholder || ''
      });
    });

    // 构建搜索索引
    buildSearchIndex();
  }

  function buildSearchIndex() {
    searchIndex = [];
    allScenes.forEach(function (scene) {
      scene.sections.forEach(function (section, si) {
        searchIndex.push({
          sceneId: scene.id,
          sceneName: scene.name,
          sceneType: scene.type,
          sectionTitle: section.title,
          sectionIndex: si,
          content: stripHtml(section.content || '')
        });
      });
    });
  }

  function stripHtml(html) {
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }

  /* ==================== 场景卡片渲染 ==================== */
  function renderSceneCards() {
    var modules = allScenes.filter(function (s) { return s.type === 'module'; });
    var topics = allScenes.filter(function (s) { return s.type === 'topic'; });

    if (moduleGrid) {
      moduleGrid.innerHTML = modules.map(function (scene, i) {
        return '<div class="scene-card" data-scene="' + scene.id + '">' +
          '<span class="scene-card__index">' + padNum(i + 1) + '</span>' +
          '<h3 class="scene-card__title">' + (scene.icon ? scene.icon + ' ' : '') + escHtml(scene.name) + '</h3>' +
          '<p class="scene-card__desc">' + escHtml(scene.desc) + '</p>' +
          '<span class="scene-card__arrow">进入学习 <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
        '</div>';
      }).join('');
    }

    if (topicsGrid) {
      topicsGrid.innerHTML = topics.map(function (scene, i) {
        return '<div class="scene-card scene-card--topic" data-scene="' + scene.id + '">' +
          '<span class="scene-card__index">专题 ' + padNum(i + 1) + '</span>' +
          '<h3 class="scene-card__title">' + (scene.icon ? scene.icon + ' ' : '') + escHtml(scene.name) + '</h3>' +
          '<p class="scene-card__desc">' + escHtml(scene.desc) + '</p>' +
          '<span class="scene-card__arrow">进入学习 <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
        '</div>';
      }).join('');
    }
  }

  function padNum(n) {
    return n < 10 ? '0' + n : '' + n;
  }

  function escHtml(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  /* ==================== 路由 ==================== */
  function bindRouting() {
    document.addEventListener('click', function (e) {
      var card = e.target.closest('.scene-card');
      if (card) {
        var sceneId = card.getAttribute('data-scene');
        if (sceneId) {
          e.preventDefault();
          navigateToScene(sceneId);
        }
      }
    });

    if (sceneBack) {
      sceneBack.addEventListener('click', function (e) {
        e.preventDefault();
        navigateHome();
      });
    }

    // 章节折叠展开
    document.addEventListener("click", function (e) {
      var header = e.target.closest(".chapter__header");
      if (header) {
        var chapter = header.closest(".chapter");
        if (chapter) {
          chapter.classList.toggle("chapter--collapsed");
        }
      }
    });
  }

  function navigateToScene(sceneId) {
    var scene = allScenes.find(function (s) { return s.id === sceneId; });
    if (!scene) return;

    currentScene = scene;
    if (window.location.hash !== '#' + sceneId) {
      window.location.hash = sceneId;
    }
    renderSceneDetail(scene);
  }

  function navigateHome() {
    currentScene = null;
    window.location.hash = '';
    showHome();
  }

  function handleHashChange() {
    var hash = window.location.hash.replace('#', '');
    console.log('[App] hashChange hash="' + hash + '" allScenes=' + allScenes.length);
    if (hash) {
      var scene = allScenes.find(function (s) { return s.id === hash; });
      console.log('[App] 找到scene=' + !!scene);
      if (scene) {
        currentScene = scene;
        renderSceneDetail(scene);
        return;
      }
    }
    showHome();
  }

  function showHome() {
    if (sceneDetail) sceneDetail.classList.remove('scene-detail--active');
    if (heroSection) heroSection.style.display = '';
    if (scenesSection) scenesSection.style.display = '';
    if (topicsSection) topicsSection.style.display = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==================== 场景详情渲染 ==================== */
  function renderSceneDetail(scene) {
    console.log('[App] renderSceneDetail 开始, scene.id=' + (scene ? scene.id : 'null') + ' sections=' + (scene ? (scene.sections ? scene.sections.length : 'N/A') : 'N/A'));
    if (!sceneDetail || !sceneTitle || !sceneDesc || !sceneContent) {
      console.log('[App] DOM元素缺失: sceneDetail=' + !!sceneDetail + ' sceneTitle=' + !!sceneTitle + ' sceneDesc=' + !!sceneDesc + ' sceneContent=' + !!sceneContent);
      return;
    }

    // 隐藏首页
    if (heroSection) heroSection.style.display = 'none';
    if (scenesSection) scenesSection.style.display = 'none';
    if (topicsSection) topicsSection.style.display = 'none';

    // 显示详情
    sceneDetail.classList.add('scene-detail--active');
    sceneTitle.textContent = (scene.icon ? scene.icon + ' ' : '') + scene.name;
    sceneDesc.textContent = scene.desc;
    console.log('[App] 设置标题=' + sceneTitle.textContent + ' 描述=' + (scene.desc ? scene.desc.substring(0, 30) : 'EMPTY'));

    // 渲染章节
    var sections = scene.sections || [];
    console.log('[App] sections数量=' + sections.length);
    if (sections.length === 0) {
      sceneContent.innerHTML = '<div class="empty-state">' +
        '<div class="empty-state__icon">📝</div>' +
        '<p class="empty-state__text">内容正在编辑中，请稍后访问</p>' +
        '</div>';
    } else {
      sceneContent.innerHTML = sections.map(function (section, i) {
        return '<div class="chapter chapter--collapsed">' +
          '<div class="chapter__header" data-chapter-idx="' + i + '">' +
            '<div class="chapter__index">Chapter ' + padNum(i + 1) + '</div>' +
            '<h3 class="chapter__title">' + escHtml(section.title) + '</h3>' +
            '<span class="chapter__toggle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
          '</div>' +
          '<div class="chapter__blocks">' +
            renderBlocks(section) +
          '</div>' +
        '</div>';
      }).join('');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 尝试从 Supabase 加载（如果有的话）
    loadSupabaseContent(scene.id);
  }

  function renderBlocks(section) {
    var html = '';

    // 文字内容
    if (section.content) {
      html += '<div class="content-block content-block__text">' + section.content + '</div>';
    }

    // 视频
    if (section.videoUrl) {
      html += '<div class="content-block content-block__video">' +
        '<iframe src="' + escHtml(section.videoUrl) + '" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe>' +
      '</div>';
    }

    // 图片
    if (section.imageUrl) {
      html += '<div class="content-block content-block__image">' +
        '<img src="' + escHtml(section.imageUrl) + '" alt="' + escHtml(section.title || '') + '" loading="lazy">' +
      '</div>';
    }

    return html;
  }

  async function loadSupabaseContent(sceneId) {
    if (!window.VCTSupabase) return;
    var client = window.VCTSupabase.getClient();
    if (!client) return;

    try {
      var chapters = await window.VCTSupabase.fetchChapters(sceneId);
      if (!chapters || chapters.length === 0) return;

      // Supabase 有数据 → 替换本地内容
      var html = '';
      for (var i = 0; i < chapters.length; i++) {
        var ch = chapters[i];
        var blocks = await window.VCTSupabase.fetchBlocks(ch.id);
        html += '<div class="chapter">' +
          '<div class="chapter__index">Chapter ' + padNum(i + 1) + '</div>' +
          '<h3 class="chapter__title">' + escHtml(ch.title) + '</h3>' +
          '<div class="chapter__blocks">';

        if (blocks) {
          blocks.forEach(function (block) {
            if (block.type === 'text') {
              html += '<div class="content-block content-block__text">' + block.content + '</div>';
            } else if (block.type === 'video') {
              html += '<div class="content-block content-block__video"><iframe src="' + escHtml(block.content) + '" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe></div>';
            } else if (block.type === 'image') {
              html += '<div class="content-block content-block__image"><img src="' + escHtml(block.content) + '" alt="' + escHtml(ch.title) + '" loading="lazy"></div>';
            }
          });
        }

        html += '</div></div>';
      }
      if (sceneContent) sceneContent.innerHTML = html;
    } catch (e) {
      console.log('[App] Supabase 加载失败，使用本地数据');
    }
  }

  /* ==================== 全站搜索 ==================== */
  function bindSearch() {
    if (!searchInput) return;

    var debounceTimer;
    searchInput.addEventListener('input', function () {
      clearTimeout(debounceTimer);
      var query = this.value.trim();
      if (query.length < 1) {
        hideResults();
        return;
      }
      debounceTimer = setTimeout(function () {
        performSearch(query);
      }, 200);
    });

    searchInput.addEventListener('focus', function () {
      var query = this.value.trim();
      if (query.length >= 1 && searchResults.children.length > 0) {
        searchResults.classList.add('search-bar__results--open');
      }
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.search-bar')) {
        hideResults();
      }
    });

    // 点击搜索结果
    searchResults.addEventListener('click', function (e) {
      var item = e.target.closest('.search-bar__result-item');
      if (item) {
        var sceneId = item.getAttribute('data-scene');
        var sectionIdx = parseInt(item.getAttribute('data-section'));
        if (sceneId) {
          hideResults();
          searchInput.value = '';
          navigateToScene(sceneId);
          if (!isNaN(sectionIdx)) {
            setTimeout(function () {
              var chapters = document.querySelectorAll('.chapter');
              if (chapters[sectionIdx]) {
                chapters[sectionIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }, 400);
          }
        }
      }
    });

    // 回车搜索
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var query = this.value.trim();
        if (query.length >= 1 && searchResults.children.length > 0) {
          var first = searchResults.querySelector('.search-bar__result-item');
          if (first) first.click();
        }
      }
    });
  }

  function performSearch(query) {
    // 尝试 Supabase 搜索
    if (window.VCTSupabase && window.VCTSupabase.getClient()) {
      window.VCTSupabase.searchScenes(query).then(function (data) {
        if (data && data.length > 0) {
          renderSupabaseResults(data, query);
          return;
        }
        renderLocalResults(query);
      }).catch(function () {
        renderLocalResults(query);
      });
    } else {
      renderLocalResults(query);
    }
  }

  function renderLocalResults(query) {
    var q = query.toLowerCase();
    var results = [];

    searchIndex.forEach(function (item) {
      if (item.sectionTitle.toLowerCase().indexOf(q) !== -1 ||
          item.content.toLowerCase().indexOf(q) !== -1 ||
          item.sceneName.toLowerCase().indexOf(q) !== -1) {
        results.push(item);
      }
    });

    if (results.length === 0) {
      showNoResults();
      return;
    }

    showResults(results.slice(0, 15), query);
  }

  function renderSupabaseResults(data, query) {
    var html = '';
    data.forEach(function (row) {
      var sceneName = row.chapters ? (row.chapters.scenes ? row.chapters.scenes.name : '') : '';
      var chapterTitle = row.chapters ? row.chapters.title : '';
      html += '<div class="search-bar__result-item" data-scene="' + (row.chapters && row.chapters.scene_id ? row.chapters.scene_id : '') + '">' +
        '<div>' + highlightMatch(chapterTitle || sceneName, query) + '</div>' +
        '<div class="search-bar__result-scene">' + escHtml(sceneName) + '</div>' +
      '</div>';
    });
    showResultsHtml(html);
  }

  function showResults(results, query) {
    var html = results.map(function (r) {
      return '<div class="search-bar__result-item" data-scene="' + r.sceneId + '" data-section="' + r.sectionIndex + '">' +
        '<div>' + highlightMatch(r.sectionTitle, query) + '</div>' +
        '<div class="search-bar__result-scene">' + escHtml(r.sceneName) + ' · ' + truncateText(r.content, 60) + '</div>' +
      '</div>';
    }).join('');
    showResultsHtml(html);
  }

  function showResultsHtml(html) {
    if (!searchResults) return;
    searchResults.innerHTML = html;
    searchResults.classList.add('search-bar__results--open');
  }

  function showNoResults() {
    if (!searchResults) return;
    searchResults.innerHTML = '<div class="search-bar__result-empty">未找到相关内容</div>';
    searchResults.classList.add('search-bar__results--open');
  }

  function hideResults() {
    if (searchResults) searchResults.classList.remove('search-bar__results--open');
  }

  function highlightMatch(text, query) {
    var regex = new RegExp('(' + query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    return escHtml(text).replace(regex, '<strong>$1</strong>');
  }

  function truncateText(text, maxLen) {
    if (text.length <= maxLen) return escHtml(text);
    return escHtml(text.slice(0, maxLen)) + '...';
  }

  /* ==================== 启动 ==================== */
  // 等待 Supabase SDK + 数据准备就绪
  /* ==================== 每日打卡 ==================== */
  var CHECKIN_KEY = 'vct-checkin';
  var MOTIVATIONS = [
    { icon: '🔥', msg: '今天的努力，是明天爆头率的基石！' },
    { icon: '💪', msg: '练枪一小时，排位不生气。加油特种兵！' },
    { icon: '🎯', msg: '爆头线抬高一点，胜率就高一点。' },
    { icon: '⚡', msg: '天赋决定上限，努力决定下限。冲！' },
    { icon: '🏆', msg: '每一次急停练习，都离辐能更近一步。' },
    { icon: '👑', msg: '高手不是天生的，是死斗里泡出来的。' },
    { icon: '🚀', msg: '今天多练一张图的烟位，明天少丢一个回合。' },
    { icon: '💎', msg: '坚持打卡的你已经超越了90%的玩家！' },
    { icon: '🎮', msg: '打好每一局，享受每一枪。瓦罗兰特，启动！' },
    { icon: '⭐', msg: '职业选手也是从青铜开始的，你也行。' }
  ];

  function getCheckinData() {
    try {
      var raw = localStorage.getItem(CHECKIN_KEY);
      return raw ? JSON.parse(raw) : { streak: 0, lastDate: '', total: 0 };
    } catch (e) { return { streak: 0, lastDate: '', total: 0 }; }
  }

  function saveCheckinData(data) {
    localStorage.setItem(CHECKIN_KEY, JSON.stringify(data));
  }

  function getToday() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  function showCheckinDialog() {
    var data = getCheckinData();
    var today = getToday();
    var isNewDay = data.lastDate !== today;

    if (isNewDay) {
      var yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      var yStr = yesterday.getFullYear() + '-' + (yesterday.getMonth() + 1) + '-' + yesterday.getDate();
      if (data.lastDate === yStr) {
        data.streak += 1;
      } else {
        data.streak = 1;
      }
      data.lastDate = today;
      data.total += 1;
      saveCheckinData(data);
    }

    var msg = MOTIVATIONS[Math.floor(Math.random() * MOTIVATIONS.length)];

    var overlay = document.createElement('div');
    overlay.className = 'checkin-overlay';
    overlay.innerHTML =
      '<div class="checkin-dialog">' +
        '<div class="checkin-dialog__icon">' + msg.icon + '</div>' +
        '<div class="checkin-dialog__title">' + (isNewDay ? '打卡成功！' : '今天已经打过卡啦') + '</div>' +
        '<div class="checkin-dialog__msg">' + msg.msg + '</div>' +
        '<div class="checkin-dialog__streak">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z" fill="currentColor"/></svg>' +
          '连续打卡 <strong>' + data.streak + '</strong> 天 · 累计 <strong>' + data.total + '</strong> 天' +
        '</div>' +
        '<button class="checkin-dialog__close">加油！</button>' +
      '</div>';

    document.body.appendChild(overlay);

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.classList.contains('checkin-dialog__close')) {
        overlay.remove();
      }
    });
  }

  function setupCheckin() {
    var btn = document.getElementById('checkinBtn');
    if (btn) {
      btn.addEventListener('click', showCheckinDialog);
    }
  }

  function boot() {
    console.log('[App] boot() VCTData=' + (typeof window.VCTData) + ' MODULES=' + (window.VCTData ? window.VCTData.MODULES ? window.VCTData.MODULES.length : 'N/A' : 'N/A'));
    // 先渲染页面（不依赖 Supabase）
    init();
    setupCheckin();
    // 后台异步加载 Supabase（不影响页面展示）
    if (window.VCTSupabase) {
      window.VCTSupabase.loadSDK(function () {
        console.log('[App] Supabase SDK 就绪');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  /* ==================== 暴露 API ==================== */
  window.VCTApp = {
    navigateTo: navigateToScene,
    goHome: navigateHome,
    getScenes: function () { return allScenes; }
  };

})();
