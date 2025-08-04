// Bunny Trampoline Analytics Setup
// 关键转化事件跟踪

// 页面停留时间跟踪
let startTime = Date.now();
let pageEngaged = false;

// 监听用户活跃度
document.addEventListener('scroll', () => {
  if (!pageEngaged) {
    pageEngaged = true;
    gtag('event', 'scroll_engaged', {
      'event_category': 'engagement',
      'event_label': window.location.pathname
    });
  }
});

// CTA按钮点击跟踪
document.querySelectorAll('a[href*="prompt-pack"]').forEach(btn => {
  btn.addEventListener('click', () => {
    gtag('event', 'cta_click', {
      'event_category': 'conversion',
      'event_label': 'prompt_pack_interest',
      'value': 1
    });
  });
});

// 付费按钮点击
document.querySelectorAll('.btn-accent, [href*="stripe.com"]').forEach(btn => {
  btn.addEventListener('click', () => {
    gtag('event', 'begin_checkout', {
      'event_category': 'ecommerce',
      'event_label': 'prompt_pack',
      'value': 9.9,
      'currency': 'USD'
    });
  });
});

// 视频播放跟踪
document.querySelectorAll('video').forEach(video => {
  video.addEventListener('play', () => {
    gtag('event', 'video_play', {
      'event_category': 'engagement',
      'event_label': 'bunny_demo'
    });
  });
});

// 页面离开时发送停留时间
window.addEventListener('beforeunload', () => {
  const timeSpent = Math.round((Date.now() - startTime) / 1000);
  if (timeSpent > 10) { // 只记录停留超过10秒的
    gtag('event', 'time_on_page', {
      'event_category': 'engagement',
      'value': timeSpent,
      'event_label': window.location.pathname
    });
  }
});

// 实时数据发送到自定义端点（可选）
function sendRealTimeData(event, data) {
  fetch('/api/analytics', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      event: event,
      data: data,
      timestamp: Date.now(),
      page: window.location.pathname,
      referrer: document.referrer
    })
  }).catch(() => {}); // 静默失败
}

// 关键转化漏斗跟踪
const conversionFunnel = {
  step1_landing: () => {
    gtag('event', 'funnel_step1', { 'step': 'landing' });
  },
  step2_analysis: () => {
    gtag('event', 'funnel_step2', { 'step': 'analysis_click' });
  },
  step3_tutorial: () => {
    gtag('event', 'funnel_step3', { 'step': 'tutorial_view' });
  },
  step4_purchase: () => {
    gtag('event', 'funnel_step4', { 'step': 'purchase_intent' });
  }
};

// 自动检测用户在哪个漏斗步骤
if (window.location.pathname === '/') {
  conversionFunnel.step1_landing();
} else if (window.location.pathname.includes('ai-vs-real')) {
  conversionFunnel.step2_analysis();
} else if (window.location.pathname.includes('how-to-create')) {
  conversionFunnel.step3_tutorial();
} else if (window.location.pathname.includes('prompt-pack')) {
  conversionFunnel.step4_purchase();
}