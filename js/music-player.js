/* ============================================================
   无畏契约音乐播放器 — 2021 VCT Champions 主题曲
   B站嵌入式播放 · 自动播放 · 循环 · 音量可控
   ============================================================ */

(function () {
  'use strict';

  /* ==================== 单曲数据 ==================== */
  var TRACK = {
    bv_id: 'BV1SP4y1G7x3',
    name: 'Die For You',
    artist: 'Grabbitz · VCT 2021',
    desc: 'VCT Champions 2021 柏林总决赛主题曲'
  };

  /* ==================== DOM 引用 ==================== */
  var playerRoot = document.getElementById('musicPlayer');
  var toggleBtn = document.getElementById('musicToggle');
  var toggleClose = document.getElementById('musicToggleClose');
  var closeBtn = document.getElementById('musicClose');
  var playBtn = document.getElementById('musicPlay');
  var progressBar = document.getElementById('musicProgressBar');
  var progressFill = document.getElementById('musicProgressFill');
  var trackTitle = document.getElementById('musicTrack');
  var trackArtist = document.getElementById('musicArtist');
  var musicLabel = document.getElementById('musicLabel');

  /* ==================== 状态 ==================== */
  var isPlaying = false;
  var isMuted = false;
  var isPanelOpen = false;
  var blIframe = null;
  var progressInterval = null;
  var simStartTime = 0;
  var simDuration = 210;
  var simPausedAt = 0;
  
  var isDragging = false;
  var dragStartX = 0;
  var dragStartY = 0;
  var dragStartLeft = 0;
  var dragStartTop = 0;
  var hasMoved = false;
  var POS_KEY = 'vct-music-pos';
  var userInteracted = false;

  /* ==================== B站播放器 ==================== */
  function createPlayer() {
    if (blIframe) return;
    blIframe = document.createElement('iframe');
    blIframe.id = 'blPlayer';
    blIframe.setAttribute('allow', 'autoplay');
    blIframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups');
    blIframe.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none;';
    document.body.appendChild(blIframe);
  }

  function buildUrl(autoplay, muted, seekTime) {
    var url = 'https://player.bilibili.com/player.html?isOutside=true&bvid=' + TRACK.bv_id +
              '&autoplay=' + (autoplay ? '1' : '0') +
              '&muted=' + (muted ? '1' : '0') +
              '&danmaku=0&highQuality=1';
    if (seekTime > 0) url += '&t=' + Math.floor(seekTime);
    return url;
  }

  function loadTrack() {
    createPlayer();
    blIframe.src = buildUrl(false, false, 0);
    trackTitle.textContent = TRACK.name;
    trackArtist.textContent = TRACK.artist;
    if (musicLabel) musicLabel.textContent = TRACK.name;
    progressFill.style.width = '0%';
    simPausedAt = 0;
  }

  function blPlay() {
    if (!blIframe) return;
    // 用户已交互过 → 不静音；尚未交互 → 静音自动播放（浏览器策略兼容）
    var muted = userInteracted ? false : true;
    if (muted) isMuted = true;
    blIframe.src = buildUrl(true, muted, simPausedAt);
    simStartTime = Date.now() - (simPausedAt * 1000);
  }

  function blPause() {
    if (!blIframe) return;
    simPausedAt = (Date.now() - simStartTime) / 1000;
    if (simPausedAt < 0) simPausedAt = 0;
    stopProgress();
    blIframe.src = 'about:blank';
  }

  // 用户交互后解除静音
  function unmuteAfterInteraction() {
    if (!userInteracted || !isMuted || !isPlaying) return;
    isMuted = false;
    simPausedAt = (Date.now() - simStartTime) / 1000;
    if (simPausedAt < 0) simPausedAt = 0;
    blIframe.src = buildUrl(true, false, simPausedAt);
    simStartTime = Date.now() - (simPausedAt * 1000);
  }

  /* ==================== 进度条 ==================== */
  function startProgress() {
    stopProgress();
    simStartTime = Date.now() - (simPausedAt * 1000);
    progressInterval = setInterval(updateProgress, 300);
  }

  function stopProgress() {
    if (progressInterval) { clearInterval(progressInterval); progressInterval = null; }
  }

  function updateProgress() {
    var elapsed = (Date.now() - simStartTime) / 1000;
    if (elapsed < 0) elapsed = 0;
    var pct = Math.min((elapsed / simDuration) * 100, 100);
    progressFill.style.width = pct + '%';
    if (pct >= 99.5) {
      stopProgress();
      simPausedAt = 0;
      // 循环播放 — 短暂延迟后重新加载
      setTimeout(function () {
        if (isPlaying) {
          blPlay();
          startProgress();
        }
      }, 600);
    }
  }

  progressBar.addEventListener('click', function (e) {
    var rect = progressBar.getBoundingClientRect();
    var pct = (e.clientX - rect.left) / rect.width;
    simPausedAt = pct * simDuration;
    simStartTime = Date.now() - (pct * simDuration * 1000);
    if (isPlaying && blIframe) {
      var muted = isMuted ? true : false;
      blIframe.src = buildUrl(true, muted, Math.floor(pct * simDuration));
      simStartTime = Date.now() - (pct * simDuration * 1000);
    }
  });

  /* ==================== 播放控制 ==================== */
  function togglePlay() {
    if (isPlaying) {
      blPause();
      isPlaying = false;
      playerRoot.classList.remove('music-player--playing');
      updatePlayIcon();
    } else {
      blPlay();
      startProgress();
      isPlaying = true;
      playerRoot.classList.add('music-player--playing');
      updatePlayIcon();
    }
  }

  /* ==================== 面板管理 ==================== */
  var panelEl = document.getElementById('musicPanel');

  function positionPanel() {
    var rootRect = playerRoot.getBoundingClientRect();
    var panelW = 260;
    var panelH = 360; // 面板预估高度
    var btnSize = 48;
    var gap = 10;

    // 水平：面板居中于按钮上方
    var btnCenterX = rootRect.left + btnSize / 2;
    var panelLeft = btnCenterX - panelW / 2;

    // 边界检测
    if (panelLeft < 12) panelLeft = 12;
    if (panelLeft + panelW > window.innerWidth - 12) panelLeft = window.innerWidth - panelW - 12;

    // 垂直：面板在按钮上方
    var panelBottom = window.innerHeight - rootRect.top + gap;
    var panelTop = rootRect.top - panelH - gap;

    // 如果上方空间不够，放到下方
    if (panelTop < 12) {
      panelTop = rootRect.bottom + gap;
    }

    // 应用位置（相对容器定位）
    var deltaLeft = panelLeft - rootRect.left;
    panelEl.style.position = 'fixed';
    panelEl.style.bottom = 'auto';
    panelEl.style.top = panelTop + 'px';
    panelEl.style.left = panelLeft + 'px';
  }

  function openPanel() {
    isPanelOpen = true;
    positionPanel();
    playerRoot.classList.add('music-player--open');
  }

  function closePanel() {
    isPanelOpen = false;
    playerRoot.classList.remove('music-player--open');
    // 恢复默认定位
    panelEl.style.position = '';
    panelEl.style.top = '';
    panelEl.style.left = '';
    panelEl.style.bottom = '';
  }

  function togglePanel() {
    if (isPanelOpen) { closePanel(); } else { openPanel(); }
  }

  // 窗口大小变化时重新定位面板
  window.addEventListener('resize', function () {
    if (isPanelOpen) positionPanel();
  });

  // 滚动时重新定位
  window.addEventListener('scroll', function () {
    if (isPanelOpen) positionPanel();
  }, { passive: true });

  /* ==================== UI ==================== */
  function updatePlayIcon() {
    if (isPlaying) {
      playBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/></svg>';
      playBtn.setAttribute('aria-label', '暂停音乐');
      playBtn.setAttribute('title', '暂停');
    } else {
      playBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 4l16 8-16 8V4z" fill="currentColor"/></svg>';
      playBtn.setAttribute('aria-label', '播放音乐');
      playBtn.setAttribute('title', '播放');
    }
  }

  /* ==================== 拖拽功能 ==================== */
  function savePosition() {
    var rect = playerRoot.getBoundingClientRect();
    try { localStorage.setItem(POS_KEY, JSON.stringify({ top: rect.top, left: rect.left })); } catch (e) {}
  }

  function restorePosition() {
    try {
      var raw = localStorage.getItem(POS_KEY);
      if (raw) {
        var pos = JSON.parse(raw);
        playerRoot.classList.add('music-player--custom');
        playerRoot.style.top = pos.top + 'px';
        playerRoot.style.left = pos.left + 'px';
      }
    } catch (e) {}
  }

  function onDragStart(e) {
    if (isPanelOpen) return;
    if (e.target === toggleClose) return;
    e.preventDefault();
    isDragging = true;
    hasMoved = false;
    playerRoot.classList.add('music-player--dragging');
    var clientX = e.touches ? e.touches[0].clientX : e.clientX;
    var clientY = e.touches ? e.touches[0].clientY : e.clientY;
    dragStartX = clientX;
    dragStartY = clientY;
    var rect = playerRoot.getBoundingClientRect();
    dragStartLeft = rect.left;
    dragStartTop = rect.top;
  }

  function onDragMove(e) {
    if (!isDragging) return;
    var clientX = e.touches ? e.touches[0].clientX : e.clientX;
    var clientY = e.touches ? e.touches[0].clientY : e.clientY;
    var deltaX = clientX - dragStartX;
    var deltaY = clientY - dragStartY;
    if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) hasMoved = true;
    if (!hasMoved) return;
    var newLeft = dragStartLeft + deltaX;
    var newTop = dragStartTop + deltaY;
    newLeft = Math.max(0, Math.min(newLeft, window.innerWidth - 50));
    newTop = Math.max(0, Math.min(newTop, window.innerHeight - 50));
    playerRoot.classList.add('music-player--custom');
    playerRoot.style.top = newTop + 'px';
    playerRoot.style.left = newLeft + 'px';
  }

  function onDragEnd(e) {
    if (!isDragging) return;
    isDragging = false;
    playerRoot.classList.remove('music-player--dragging');
    if (hasMoved && playerRoot.classList.contains('music-player--custom')) savePosition();
    if (isPanelOpen) positionPanel();
  }

  toggleBtn.addEventListener('mousedown', onDragStart);
  document.addEventListener('mousemove', onDragMove);
  document.addEventListener('mouseup', onDragEnd);
  toggleBtn.addEventListener('touchstart', onDragStart, { passive: false });
  document.addEventListener('touchmove', onDragMove, { passive: false });
  document.addEventListener('touchend', onDragEnd);

  /* ==================== 删除按钮 ==================== */
  if (toggleClose) {
    toggleClose.addEventListener('click', function (e) {
      e.stopPropagation(); e.preventDefault();
      playerRoot.classList.add('music-player--hidden');
      if (isPlaying) togglePlay();
      if (isPanelOpen) closePanel();
    });
  }

  /* ==================== 事件绑定 ==================== */
  var clickTimer = null;

  toggleBtn.addEventListener('click', function (e) {
    if (hasMoved) { hasMoved = false; return; }
    e.stopPropagation();
    // 延迟执行，等待判断是否为双击
    if (clickTimer) {
      clearTimeout(clickTimer);
      clickTimer = null;
      return;
    }
    clickTimer = setTimeout(function () {
      clickTimer = null;
      togglePanel();
    }, 280);
  });

  toggleBtn.addEventListener('dblclick', function (e) {
    e.stopPropagation();
    e.preventDefault();
    if (clickTimer) {
      clearTimeout(clickTimer);
      clickTimer = null;
    }
    togglePlay();
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      closePanel();
    });
  }

  playBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    togglePlay();
  });


  document.addEventListener('click', function (e) {
    if (isPanelOpen && !playerRoot.contains(e.target)) closePanel();
  });

  document.getElementById('musicPanel').addEventListener('click', function (e) {
    e.stopPropagation();
  });

  document.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.code === 'KeyM' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      togglePanel();
    }
  });

  /* ==================== 初始化 & 自动播放 ==================== */
  function init() {
    playerRoot.classList.remove('music-player--hidden');
    restorePosition();
    updatePlayIcon();
    createPlayer();
    loadTrack();

    // 尝试静音自动播放（浏览器允许），用户交互后取消静音
    setTimeout(function () {
      blPlay();
      startProgress();
      isPlaying = true;
      playerRoot.classList.add('music-player--playing');
      updatePlayIcon();
    }, 500);

    // 捕获第一次用户交互 → 解除静音
    function onFirstInteraction() {
      userInteracted = true;
      unmuteAfterInteraction();
      document.removeEventListener('click', onFirstInteraction);
      document.removeEventListener('keydown', onFirstInteraction);
      document.removeEventListener('touchstart', onFirstInteraction);
    }
    document.addEventListener('click', onFirstInteraction);
    document.addEventListener('keydown', onFirstInteraction);
    document.addEventListener('touchstart', onFirstInteraction);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* ==================== 暴露 API ==================== */
  window.VCTMusic = {
    play: function () { if (!isPlaying) togglePlay(); },
    pause: function () { if (isPlaying) togglePlay(); },
    toggle: togglePlay,
    isPlaying: function () { return isPlaying; }
  };

})();
