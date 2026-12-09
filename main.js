// Point the hero download button at the visitor's platform. No tracking, no network calls.
(function () {
  const BASE = 'https://github.com/LHX693/yuanqiao/releases/latest/download/';
  const TARGETS = {
    windows: { label: '下載 Windows 版', file: 'YuanQiao-windows-x64.exe', meta: 'Windows 10 / 11 · 64 位' },
    'mac-arm': { label: '下載 macOS 版（Apple 芯片）', file: 'YuanQiao-macos-arm64.dmg', meta: '支持 M1 及之後的 Mac，暫不提供 Intel Mac 版本' },
    linux: { label: '下載 Linux 版（.deb）', file: 'YuanQiao-linux-x86_64.deb', meta: '適用於 Ubuntu / Debian 等發行版' },
  };

  function detect() {
    const ua = navigator.userAgent;
    const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    if (/android|iphone|ipad|ipod/i.test(ua)) return null; // mobile: no build yet
    if (/win/i.test(platform) || /windows/i.test(ua)) return Promise.resolve('windows');
    if (/mac/i.test(platform) || /macintosh/i.test(ua)) {
      // Chromium exposes the CPU architecture; Safari/Firefox do not, so default to Apple silicon.
      if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
        return navigator.userAgentData
          .getHighEntropyValues(['architecture'])
          .then((v) => (v.architecture === 'x86' ? 'mac-intel' : 'mac-arm'))
          .catch(() => 'mac-arm');
      }
      return Promise.resolve('mac-arm');
    }
    if (/linux|x11/i.test(platform + ua)) return Promise.resolve('linux');
    return null;
  }

  const p = detect();
  if (!p) return;
  p.then((os) => {
    if (os === 'mac-intel') {
      // No Intel build: say so instead of offering a download that will not run.
      document.getElementById('primary-label').textContent = '查看下載選項';
      document.getElementById('primary-meta').textContent = '你的 Mac 是 Intel 芯片：暫不提供 Intel Mac 版本';
      return;
    }
    const t = TARGETS[os];
    if (!t) return;
    const btn = document.getElementById('primary-download');
    btn.href = BASE + t.file;
    document.getElementById('primary-label').textContent = t.label;
    document.getElementById('primary-meta').textContent = '版本 0.1.0 · ' + t.meta;
    const card = document.querySelector('.dl-card[data-os="' + os + '"]');
    if (card) card.classList.add('is-current');
  });
})();
