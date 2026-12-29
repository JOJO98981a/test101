const ALARM_NAME = "dabao-dance-every-30-minutes";
const INTERVAL_MINUTES = 30;
let danceWindowId = null;

async function scheduleDance() {
  await chrome.alarms.clear(ALARM_NAME);
  chrome.alarms.create(ALARM_NAME, {
    delayInMinutes: INTERVAL_MINUTES,
    periodInMinutes: INTERVAL_MINUTES
  });
}

async function openDanceWindow() {
  if (danceWindowId !== null) {
    try {
      await chrome.windows.update(danceWindowId, { focused: true });
      return;
    } catch {
      danceWindowId = null;
    }
  }

  const danceWindow = await chrome.windows.create({
    url: chrome.runtime.getURL("dance.html"),
    type: "popup",
    width: 420,
    height: 560,
    focused: true
  });
  danceWindowId = danceWindow.id ?? null;
}

chrome.runtime.onInstalled.addListener(scheduleDance);
chrome.runtime.onStartup.addListener(scheduleDance);

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM_NAME) {
    void openDanceWindow();
  }
});

// 點工具列圖示可以立刻叫大寶出來，不用等 30 分鐘。
chrome.action.onClicked.addListener(() => {
  void openDanceWindow();
});

chrome.windows.onRemoved.addListener((windowId) => {
  if (windowId === danceWindowId) {
    danceWindowId = null;
  }
});
