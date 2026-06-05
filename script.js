document.addEventListener('DOMContentLoaded', () => {
  const gallery = document.getElementById('gallery');
  const archiveBtn = document.getElementById('archiveBtn');
  const statusLog = document.getElementById('statusLog');

  const images = [
    { id: 1, url: 'https://picsum.photos/seed/gallery1/400/300', title: '自然风光 01' },
    { id: 2, url: 'https://picsum.photos/seed/gallery2/400/300', title: '城市建筑 02' },
    { id: 3, url: 'https://picsum.photos/seed/gallery3/400/300', title: '抽象艺术 03' },
    { id: 4, url: 'https://picsum.photos/seed/gallery4/400/300', title: '静物摄影 04' },
    { id: 5, url: 'https://picsum.photos/seed/gallery5/400/300', title: '人物肖像 05' },
    { id: 6, url: 'https://picsum.photos/seed/gallery6/400/300', title: '科技概念 06' }
  ];

  images.forEach(img => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.innerHTML = `<img src="${img.url}" alt="${img.title}" loading="lazy"><div class="caption">${img.title}</div>`;
    gallery.appendChild(item);
  });

  archiveBtn.addEventListener('click', () => {
    archiveBtn.disabled = true;
    statusLog.textContent = '⏳ 正在生成版本记录并归档...';
    statusLog.className = 'status-log';

    setTimeout(() => {
      const timestamp = new Date().toISOString().replace('T', ' ').split('.')[0];
      const logEntry = `✅ [${timestamp}] 产出已归档至文件管理 | 版本: v1.0.0 | 模型: HTML-Gen-1.0`;
      statusLog.textContent = logEntry;
      statusLog.className = 'status-log success';
      archiveBtn.textContent = '📦 已归档';
    }, 1500);
  });
});