let tabIds = []

console.log('background script')

browser.runtime.onMessage.addListener(receiveMessage)

function receiveMessage(message, sender) {

    if (message.value == 'tabid') {
        if (sender.tab != null) {
            console.log(sender.tab.id)
            if (!tabIds.includes(sender.tab.id)) {
                tabIds.push(sender.tab.id)
                SendFontToTab(sender.tab.id)
            }
        }
        return
    }

    sendMessages(message.value + '-bs')
}

function sendMessages(msg) {
    for (let i = 0; i < tabIds.length; i++) {
        browser.tabs.sendMessage(tabIds[i], {
            value: msg
        })
    }
}

async function SendFontToTab(tabid) {
  const fontAmiri = browser.runtime.getURL("Amiri-Regular.ttf");
  const fontScheher = browser.runtime.getURL("ScheherazadeNew-Regular.ttf");
  const fontNotoNaskh = browser.runtime.getURL("NotoNaskhArabic-Regular.ttf");
  const fontNotoSans = browser.runtime.getURL("NotoSansArabic-Regular.ttf");
  const fontNastaliq = browser.runtime.getURL("NotoNastaliqUrdu-Regular.ttf");

  await AddFont(fontScheher, 'scheher', tabid)
  await AddFont(fontAmiri, 'amiri', tabid)
  await AddFont(fontNotoNaskh, 'notonaskh', tabid)
  await AddFont(fontNotoSans, 'notosans', tabid)
  await AddFont(fontNastaliq, 'nastaliq', tabid)

}

async function AddFont(font, fontname, tabid) {
    const fontResponse = await fetch(font);
    const fontData = await fontResponse.arrayBuffer();
    await browser.tabs.sendMessage(tabid, {
        value: 'addfont',
        array: fontData,
        name: fontname
    })
}