/* ============================================================
   无畏契约教学平台 — 反馈系统
   Supabase 存储 · 本地兜底
   ============================================================ */

(function () {
  'use strict';

  var fbType = document.getElementById('fbType');
  var fbContact = document.getElementById('fbContact');
  var fbContent = document.getElementById('fbContent');
  var fbSubmit = document.getElementById('fbSubmit');
  var feedbackSuccess = document.getElementById('feedbackSuccess');

  if (!fbSubmit) return;

  fbSubmit.addEventListener('click', handleSubmit);

  function handleSubmit() {
    var type = fbType.value;
    var contact = fbContact.value.trim();
    var content = fbContent.value.trim();

    if (!content) {
      fbContent.style.borderColor = 'var(--accent-red)';
      fbContent.focus();
      return;
    }
    fbContent.style.borderColor = '';

    fbSubmit.disabled = true;
    fbSubmit.innerHTML = '<span class="spinner"></span> 提交中...';

    var feedback = {
      type: type,
      contact: contact || '未填写',
      content: content,
      created_at: new Date().toISOString()
    };

    // 尝试 Supabase
    if (window.VCTSupabase) {
      window.VCTSupabase.submitFeedback(feedback).then(function (result) {
        if (result) {
          showSuccess();
        } else {
          saveLocal(feedback);
        }
      }).catch(function () {
        saveLocal(feedback);
      });
    } else {
      saveLocal(feedback);
    }
  }

  function saveLocal(feedback) {
    // 本地存储兜底
    try {
      var list = JSON.parse(localStorage.getItem('vct-feedback') || '[]');
      list.push(feedback);
      localStorage.setItem('vct-feedback', JSON.stringify(list));
    } catch (e) {}
    showSuccess();
  }

  function showSuccess() {
    if (feedbackSuccess) feedbackSuccess.style.display = 'block';
    fbSubmit.disabled = false;
    fbSubmit.textContent = '提交反馈';
    if (fbContent) fbContent.value = '';
    if (fbContact) fbContact.value = '';
    setTimeout(function () {
      if (feedbackSuccess) feedbackSuccess.style.display = 'none';
    }, 4000);
  }

})();
