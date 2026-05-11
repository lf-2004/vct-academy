/* ============================================================
   Supabase 客户端 · 认证 · 数据库操作
   ============================================================ */

(function () {
  'use strict';

  var SUPABASE_URL = 'https://omxcvoqdbenfirkqaaul.supabase.co';
  var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9teGN2b3FkYmVuZmlya3FhYXVsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg0NjM1MTQsImV4cCI6MjA5NDAzOTUxNH0.l1QbVignXy0Dt39sj13gJ1dKRreIxEClGfSyjkMDbwM';

  var client = null;

  function initClient() {
    if (typeof supabase !== 'undefined' && supabase.createClient) {
      client = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      console.log('[Supabase] 已连接');
      return true;
    }
    console.warn('[Supabase] SDK 未加载');
    return false;
  }

  function loadSDK(cb) {
    if (!client) initClient();
    if (cb) cb();
  }

  function getClient() { return client; }

  /* ==================== 数据库操作 ==================== */

  async function fetchScenes() {
    if (!client) return null;
    var { data, error } = await client.from('scenes').select('*').order('sort_order');
    if (error) { console.error('[Supabase] 获取场景失败:', error); return null; }
    return data;
  }

  async function fetchChapters(sceneId) {
    if (!client) return null;
    var { data, error } = await client.from('chapters').select('*').eq('scene_id', sceneId).order('sort_order');
    if (error) { console.error('[Supabase] 获取章节失败:', error); return null; }
    return data;
  }

  async function fetchBlocks(chapterId) {
    if (!client) return null;
    var { data, error } = await client.from('blocks').select('*').eq('chapter_id', chapterId).order('sort_order');
    if (error) { console.error('[Supabase] 获取内容块失败:', error); return null; }
    return data;
  }

  async function searchScenes(query) {
    if (!client) return null;
    var { data, error } = await client.from('blocks').select('*, chapters!inner(*, scenes!inner(*))').ilike('content', '%' + query + '%').limit(20);
    if (error) { console.error('[Supabase] 搜索失败:', error); return null; }
    return data;
  }

  async function submitFeedback(feedback) {
    if (!client) return null;
    var { data, error } = await client.from('feedback').insert([feedback]);
    if (error) { console.error('[Supabase] 提交反馈失败:', error); return null; }
    return data;
  }

  async function updateScene(id, updates) {
    if (!client) return null;
    var { error } = await client.from('scenes').update(updates).eq('id', id);
    return !error;
  }

  async function addChapter(chapter) {
    if (!client) return null;
    var { data, error } = await client.from('chapters').insert([chapter]).select();
    if (error) { console.error('[Supabase] 新增章节失败:', error); return null; }
    return data;
  }

  async function updateBlock(id, updates) {
    if (!client) return null;
    var { error } = await client.from('blocks').update(updates).eq('id', id);
    return !error;
  }

  /* ==================== 用户认证 ==================== */

  async function signUp(email, password, username) {
    if (!client) return { error: '系统未就绪，请刷新重试' };
    var { data, error } = await client.auth.signUp({
      email: email,
      password: password,
      options: { data: { username: username } }
    });
    if (error) return { error: error.message };
    if (data.user) {
      await client.from('profiles').update({ username: username }).eq('id', data.user.id);
    }
    return { user: data.user, session: data.session };
  }

  async function signIn(email, password) {
    if (!client) return { error: '系统未就绪，请刷新重试' };
    var { data, error } = await client.auth.signInWithPassword({
      email: email,
      password: password
    });
    if (error) return { error: error.message };
    return { user: data.user, session: data.session };
  }

  async function signOut() {
    if (!client) return false;
    await client.auth.signOut();
    return true;
  }

  async function getSession() {
    if (!client) return null;
    var { data } = await client.auth.getSession();
    return data.session;
  }

  async function getUser() {
    if (!client) return null;
    var { data } = await client.auth.getUser();
    if (data.user) {
      var { data: profile } = await client.from('profiles').select('*').eq('id', data.user.id).single();
      data.user.profile = profile;
    }
    return data.user;
  }

  async function updateUsername(username) {
    if (!client) return null;
    var user = await getUser();
    if (!user) return null;
    var { error } = await client.from('profiles').update({ username: username }).eq('id', user.id);
    return !error;
  }

  async function isAdmin() {
    var user = await getUser();
    if (!user || !user.profile) return false;
    return user.profile.role === 'admin';
  }

  async function restoreSession() {
    if (!client) return null;
    var { data } = await client.auth.getSession();
    if (data.session) {
      var { data: profile } = await client.from('profiles').select('*').eq('id', data.session.user.id).single();
      return { user: data.session.user, profile: profile };
    }
    return null;
  }

  /* ==================== 暴露 API ==================== */
  window.VCTSupabase = {
    init: initClient,
    loadSDK: loadSDK,
    getClient: getClient,
    fetchScenes: fetchScenes,
    fetchChapters: fetchChapters,
    fetchBlocks: fetchBlocks,
    searchScenes: searchScenes,
    submitFeedback: submitFeedback,
    adminSignIn: signIn,
    updateScene: updateScene,
    addChapter: addChapter,
    updateBlock: updateBlock,
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    getSession: getSession,
    getUser: getUser,
    updateUsername: updateUsername,
    isAdmin: isAdmin,
    restoreSession: restoreSession
  };

  // 立即初始化
  initClient();

})();
