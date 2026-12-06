import { contentBlocks } from './pages.mjs';

export function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const imageUrl = path => new URL(`./assets/${path}`, import.meta.url).href;

const parts = [
  {
    id: 'screen', title: '螢幕', location: '正面左上',
    text: '160 × 80 TFT 顯示轉速、曲線、量測歷史與設定。主畫面上方可查看裝載狀態、藍牙和電量。',
  },
  {
    id: 'button', title: '操作按鈕', location: '正面右下',
    text: '短按換頁。在主畫面、曲線或歷史頁按住約 1 秒後放開可開啟功能選單，持續按住約 2 秒可進入關機倒數。在選單內按住約 1 秒可確認。',
  },
  {
    id: 'led', title: '充電指示燈', location: '正面右上',
    text: '右上的圓形部位是充電指示燈。接上充電線後，可從這個位置查看充電提示。',
  },
];

function deviceGuide(hasQuickStart) {
  const guide = element('section', 'device-guide');
  guide.setAttribute('aria-label', '裝置正面導覽');
  const drawing = element('div', 'device-drawing');
  const art = element('div', 'device-art');
  const outline = element('img', 'device-outline');
  outline.src = imageUrl('device.svg');
  outline.alt = 'BPX PRO 正面。左上螢幕，右下操作按鈕，右上充電指示燈。';
  outline.width = 752;
  outline.height = 620;
  const lcd = element('img', 'device-lcd');
  lcd.src = imageUrl('screens/main.png');
  lcd.alt = '';
  lcd.width = 160;
  lcd.height = 80;
  art.append(outline, lcd);
  drawing.append(art);

  const notes = element('div', 'device-notes');
  const selectors = element('div', 'part-selectors');
  selectors.setAttribute('role', 'group');
  selectors.setAttribute('aria-label', '選擇部位');
  const description = element('div', 'part-description');
  description.setAttribute('aria-live', 'polite');
  const location = element('p', 'part-location');
  const title = element('h2', 'part-title');
  const detail = element('p', 'part-detail');
  description.append(location, title, detail);
  notes.append(selectors, description);
  if (hasQuickStart) {
    const start = element('a', 'button button-primary quick-link', '快速上手');
    start.href = '#quick-start';
    notes.append(start);
  }
  const controls = [];
  function select(part) {
    for (const control of controls) control.setAttribute('aria-pressed', String(control.dataset.part === part.id));
    location.textContent = part.location;
    title.textContent = part.title;
    detail.textContent = part.text;
  }
  for (const part of parts) {
    const label = element('button', 'part-selector', part.title);
    label.type = 'button';
    label.dataset.part = part.id;
    label.addEventListener('click', () => select(part));
    controls.push(label);
    selectors.append(label);
  }
  select(parts[0]);
  guide.append(drawing, notes);
  return guide;
}

const media = new Map([
  ['boot', { title: 'BOOT', text: '開機時 BOOT SYSTEM 下方的進度格會依序亮起，完成後顯示主畫面。', animation: 'boot' }],
  ['main', { title: 'MAIN', text: '例中的峰值是 11,250 RPM。從 HOLD 回到 WAIT 後，SP 仍可顯示這一發的峰值。', animation: 'measurement' }],
  ['navigation', { title: '短按換頁', text: '短按按鈕，依序切換 MAIN、CURVE 與 HISTORY。', poster: 'main', animation: 'navigation' }],
  ['curve', { title: 'CURVE', text: '新發完成後，原有曲線轉成橘色 OLD，新的黃色曲線以 NEW 顯示。', animation: 'curve' }],
  ['history', { title: 'HISTORY', text: '新紀錄加入時，左上第一筆會短暫亮框。當頁最高峰值以黃色顯示。', animation: 'history' }],
  ['functions', { title: 'FUNCTIONS', text: '短按在 BACK、BLE CONNECT、SENSOR、SETTINGS 和 INFO 之間移動。', animation: 'functions' }],
  ['settings', { title: 'SETTINGS', text: '短按捲動設定清單，長按進入螢幕、藍牙功率或省電選項。', animation: 'settings' }],
  ['screen-settings', { title: '螢幕設定', text: '示範將亮度從 70% 調到 80% 並儲存，再長按將 ROTATE 180 改為 ON。', animation: 'screen-settings' }],
  ['bluetooth-settings', { title: '藍牙發射功率', text: '在 BLUETOOTH 選擇 TX POWER，短按選定功率後長按儲存。', animation: 'bluetooth-settings' }],
  ['factory-reset', { title: '恢復原廠設定', text: '倒數完成並重新開機後出現 RESET COMPLETE，按一下即可進入主畫面。', animation: 'factory-reset' }],
  ['info', { title: 'INFO', text: '從 FUNCTIONS 選 INFO，可讀取韌體版本、累積紀錄與歷史最高轉速。', animation: 'info' }],
  ['sensor-overview', { title: 'SENSOR', text: '進入 SENSOR 時，橘黃色選取框位於右上角的返回箭頭。' }],
  ['sensor', { title: 'SP IR 功率儲存', text: '短按調到 85%，再長按。顯示 SAVED 85% 後，返回並重新進入 SENSOR 仍會顯示 85%。', animation: 'sensor' }],
  ['load-calibration', { title: '裝載校準', text: '用 REMOVE 與 ATTACH 取樣。確認 LOADED 與 EMPTY 後選 SAVE，看到 CALIBRATION OK 即完成。', animation: 'load-calibration' }],
  ['low-battery', { title: 'LOW BATT', text: '動畫示範低電時已接上充電線。電池圖示閃爍 3 秒後，回到主畫面。', animation: 'low-battery' }],
  ['power-off', { title: 'POWER OFF', text: '手動或閒置關機時，會從 3 秒倒數至關機。', animation: 'power-off' }],
  ['idle-settings', { title: 'AUTO SHUTDOWN', text: 'AUTO OFF 調整閒置關機時間，SCREEN DIM 調整背光變暗時間。', animation: 'idle-settings' }],
  ['ble-connect', { title: 'BLE CONNECT', text: '出現 CONNECTING 時，從瀏覽器選擇 BEYBLADE_TOOL01。連線後回到主畫面，藍牙圖示亮起。', animation: 'ble-connect' }],
  ['ota', { title: 'OTA 更新', text: '在 CHECK FLASH 階段仍可看到 99%。驗證通過後才會顯示 100% 與 DONE。', animation: 'ota' }],
  ['usb-update', { title: 'USB 有線', text: 'V1.0.2 更新頁的 USB 有線畫面。點選「選擇序列埠並開始燒錄」後會開啟瀏覽器的序列埠清單。', web: true }],
]);

const chapterMedia = new Map([
  ['quick-start', ['boot', 'main', 'navigation', 'functions']],
  ['screens', ['main', 'curve', 'history']],
  ['settings', ['functions', 'settings', 'screen-settings', 'bluetooth-settings', 'idle-settings', 'factory-reset', 'info']],
  ['sensors', ['sensor-overview', 'sensor', 'load-calibration']],
  ['power', ['low-battery', 'power-off', 'idle-settings']],
  ['firmware', ['ble-connect', 'ota', 'usb-update']],
]);

function screenFigure(id) {
  const item = media.get(id);
  const poster = imageUrl(`screens/${item.poster ?? id}.png`);
  const figure = element('figure', 'screen-demo');
  figure.dataset.preview = id;
  const caption = element('figcaption', 'screen-description');
  const heading = element('div', 'screen-heading');
  const title = item.animation ? `${item.title} 動畫` : `${item.title} 畫面`;
  heading.append(element('h3', 'screen-title', title));
  caption.append(heading, element('p', '', item.text));

  const picture = element('img', 'screen-preview');
  picture.src = poster;
  picture.alt = `${item.title} 畫面預覽`;
  picture.width = item.web ? 1440 : 160;
  picture.height = item.web ? 900 : 80;
  picture.loading = 'lazy';

  if (item.animation) {
    const animation = imageUrl(`animations/${item.animation}.gif`);
    const toggle = element('button', 'button button-outline animation-toggle');
    toggle.type = 'button';
    let playing;
    function setPlayback(active) {
      playing = active;
      picture.src = playing ? animation : poster;
      picture.alt = playing ? `${item.title} 操作動畫` : `${item.title} 畫面預覽`;
      toggle.textContent = playing ? '暫停動畫' : '播放動畫';
      toggle.setAttribute('aria-label', `${toggle.textContent}：${item.title}`);
    }
    setPlayback(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    toggle.addEventListener('click', () => setPlayback(!playing));
    picture.addEventListener('error', () => {
      if (playing) setPlayback(false);
    });
    heading.append(toggle);
  }

  figure.append(caption, picture);
  if (item.web) {
    figure.classList.add('web-capture');
    const fullImage = element('a', 'button button-outline screen-original', '查看原圖');
    fullImage.href = poster;
    fullImage.target = '_blank';
    fullImage.rel = 'noopener';
    figure.append(fullImage);
  }
  return figure;
}

function appendInline(parent, text) {
  let start = 0;
  for (const match of text.matchAll(/`([^`\n]+)`|\*\*([^*\n]+)\*\*/g)) {
    parent.append(text.slice(start, match.index));
    parent.append(match[1] ? element('code', '', match[1]) : element('strong', '', match[2]));
    start = match.index + match[0].length;
  }
  parent.append(text.slice(start));
}

export function renderArticle(article, page, pages) {
  const heading = element('h1', 'chapter-heading', page.heading);
  heading.tabIndex = -1;
  article.replaceChildren(heading);
  if (page.summary) {
    const summary = page.id === 'overview'
      ? page.summary.replace('選取圖上的標記即可查看各部位的用途。', '選取圖旁的按鈕可查看各部位的用途。')
      : page.summary;
    article.append(element('p', 'chapter-summary', summary));
  }
  if (page.id === 'overview') article.append(deviceGuide(pages.some(item => item.id === 'quick-start')));
  const blocks = contentBlocks(page.content);
  const hasPreviews = blocks.some(block => block.ids?.some(id => media.has(id)));
  const copy = element('div', 'copy');
  for (const block of blocks) {
    if (block.type === 'preview') {
      const ids = block.ids.filter(id => media.has(id));
      if (ids.length) copy.append(...ids.map(screenFigure));
      else copy.append(element('p', '', `[[preview:${block.ids.join(',')}]]`));
      continue;
    }
    const part = element(block.type);
    if (block.items) {
      for (const line of block.items) {
        const item = element('li');
        appendInline(item, line);
        part.append(item);
      }
    } else {
      appendInline(part, block.text);
    }
    copy.append(part);
  }
  if (!hasPreviews && chapterMedia.has(page.id)) copy.append(...chapterMedia.get(page.id).map(screenFigure));
  if (copy.childElementCount) article.append(copy);
  return heading;
}
