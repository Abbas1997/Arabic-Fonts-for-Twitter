const idSize = "arabic-fonts-for-twitter-style-size";
const idFont = "arabic-fonts-for-twitter-style-font";



// (async () => {
//   const fontAmiri = browser.runtime.getURL("Amiri-Regular.ttf");
//   const fontScheher = browser.runtime.getURL("ScheherazadeNew-Regular.ttf");
//   const fontNotoNaskh = browser.runtime.getURL("NotoNaskhArabic-Regular.ttf");
//   const fontNotoSans = browser.runtime.getURL("NotoSansArabic-Regular.ttf");
//   const fontNastaliq = browser.runtime.getURL("NotoNastaliqUrdu-Regular.ttf");

//   await AddFont(fontScheher, 'scheher')
//   await AddFont(fontAmiri, 'amiri')
//   await AddFont(fontNotoNaskh, 'notonaskh')
//   await AddFont(fontNotoSans, 'notosans')
//   await AddFont(fontNastaliq, 'nastaliq')
// })();

async function AddFont(font, name) {
    const fontResponse = await fetch(font);
    const fontData = await fontResponse.arrayBuffer();
    let fontFace = new FontFace(name, fontData);
    await fontFace.load();
    document.fonts.add(fontFace);
}

async function AddFontArray(array, name) {
    const fontData = array;
    let fontFace = new FontFace(name, fontData);
    console.log(fontFace)
    await fontFace.load();
    document.fonts.add(fontFace);
}

(function RegisterTab() {
    browser.runtime.sendMessage({
        value: 'tabid'
    })
})();

(async () => {
    try {
        let currentConfig = await browser.storage.local.get("config")
        if (Object.keys(currentConfig).length > 0) {
            receiveMessage({
                value: currentConfig.config.size + '-bs'
            })
            receiveMessage({
                value: currentConfig.config.font + '-bs'
            })
        }
        //console.log('no config')
    }
    catch (error) {
        console.log(error)
    }
})();




browser.runtime.onMessage.addListener(receiveMessage)


function RemoveExisting(id) {
    if (id == null || id == undefined) {
        return
    }
    let styleExisting = document.getElementById(id)
    if (styleExisting != null) {
        styleExisting.remove()
    }
}

function CreateStyle() {
    const style = document.createElement('style')
    return style
}

const cssMap = {
    'defaultFont-bs': `div[data-testid="tweetText"] { }`,
    'defaultSize-bs': `div[data-testid="tweetText"] { }`,
    'scheher-bs': `div[data-testid="tweetText"] { font-family: scheher; line-height: 1.7;}`,
    'amiri-bs': `div[data-testid="tweetText"] { font-family: amiri; line-height: 1.5}`,
    'noto-bs': `div[data-testid="tweetText"] { font-family: noto; line-height: 1.5}`,
    'notonaskh-bs': `div[data-testid="tweetText"] { font-family: notonaskh; line-height: 1.5}`,
    'notosans-bs': `div[data-testid="tweetText"] { font-family: notosans; line-height: 1.5}`,
    'nastaliq-bs': `div[data-testid="tweetText"] { font-family: nastaliq; line-height: 2}`,
    'large-bs': `div[data-testid="tweetText"] { font-size: 1.25rem;}`,
    'larger-bs': `div[data-testid="tweetText"] { font-size: 1.5rem;}`,
}

const idMap = {
    'defaultFont-bs': idFont,
    'defaultSize-bs': idSize,
    'scheher-bs': idFont,
    'amiri-bs': idFont,
    'noto-bs': idFont,
    'notonaskh-bs': idFont,
    'notosans-bs': idFont,
    'nastaliq-bs': idFont,
    'large-bs': idSize,
    'larger-bs': idSize,
}

function receiveMessage(message) {
    if (message.value != 'addfont') {
        RemoveExisting(idMap[message.value])
        const style = CreateStyle()
        style.id = idMap[message.value]
        style.innerHTML = cssMap[message.value]
        document.head.appendChild(style);
        return
    }
    if (message.value == 'addfont') {
        AddFontArray(message.array, message.name)
    }
}