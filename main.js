// Point the hero download button at the visitor's platform. No tracking, no network calls.
(function () {
  const BASE = 'https://github.com/LHX693/yuanqiao/releases/latest/download/';
  const TARGETS = {
    windows: { label: '下載 Windows 版', file: 'YuanQiao-windows-x64.exe', meta: 'Windows 10 / 11 · 64 位' },
    'mac-arm': { label: '下載 macOS 版（Apple 芯片）', file: 'YuanQiao-macos-arm64.dmg', meta: 'Intel 芯片的 Mac 請在下方選擇 Intel 版' },
    'mac-intel': { label: '下載 macOS 版（Intel）', file: 'YuanQiao-macos-x64.dmg', meta: 'macOS · Intel 芯片' },
    linux: { label: '下載 Linux 版（.deb）', file: 'YuanQiao-linux-x86_64.deb', meta: '其他發行版可在下方下載 AppImage' },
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
