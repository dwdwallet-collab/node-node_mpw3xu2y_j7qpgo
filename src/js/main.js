document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === currentPath) link.classList.add('active');
  });
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      alert('提交成功！我们将尽快与您联系。');
      form.reset();
    });
  }
  const meta = document.querySelector('.build-meta');
  if (meta) {
    meta.textContent = `版本: v1.0.0 | 模型: static-gen-v2 | 构建时间: ${new Date().toLocaleString()}`;
  }
});