var UI = 'en';

(async () => {
    //   const fontURL = browser.runtime.getURL("Amiri-Regular.ttf");
      const fontURL = browser.runtime.getURL("NotoSansArabic-Regular.ttf");
    // const fontURL = browser.runtime.getURL("ScheherazadeNew-Regular.ttf");

    const fontResponse = await fetch(fontURL);
    const fontData = await fontResponse.arrayBuffer();

    const font = new FontFace("MyFont", fontData);
    await font.load();
    document.fonts.add(font);

    try {
        let currentui = await browser.storage.local.get("ui")
        if (currentui != null) {
            UI = currentui.ui
        }
        changeUI(UI)
        let currentConfig = await browser.storage.local.get("config")
        if (Object.keys(currentConfig).length > 0) {
            document.getElementById('selectSize').value = currentConfig.config.size
            document.getElementById('selectSizeAr').value = currentConfig.config.size
            document.getElementById('selectFont').value = currentConfig.config.font
            document.getElementById('selectFontAr').value = currentConfig.config.font
        }
    }
    catch(error) {
        // console.log(error)
    }

})();



function changeUI(lang) {
    if (lang == 'en') {
        document.getElementById('en').classList.remove('is-hidden')
        document.getElementById('tabEnglish').classList.add('is-active')
        document.getElementById('ar').classList.add('is-hidden')
        document.getElementById('tabArabic').classList.remove('is-active')
        UI = 'en'
        browser.storage.local.set({ui: "en"})
    }
    else {
        document.getElementById('en').classList.add('is-hidden')
        document.getElementById('tabEnglish').classList.remove('is-active')
        document.getElementById('ar').classList.remove('is-hidden')
        document.getElementById('tabArabic').classList.add('is-active')
        UI = 'ar'
        browser.storage.local.set({ui: "ar"})
    }
}
document.getElementById('linkEnglish').addEventListener('click', () => changeUI('en'))
document.getElementById('linkArabic').addEventListener('click', () => changeUI('ar'))

document.getElementById('selectSize').addEventListener('change', async (e) => await changeConfig(e))
document.getElementById('selectSizeAr').addEventListener('change', async (e) => await changeConfig(e))
document.getElementById('selectFont').addEventListener('change', async (e) => await changeConfig(e))
document.getElementById('selectFontAr').addEventListener('change', async (e) => await changeConfig(e))

async function changeConfig(event) {
    await browser.runtime.sendMessage({
        value: event.target.value
    })
    if (UI == 'en') {
        await browser.storage.local.set({
            config: {
                font: document.getElementById('selectFont').value,
                size: document.getElementById('selectSize').value
            }
        })
    }
    else {
        await browser.storage.local.set({
            config: {
                font: document.getElementById('selectFontAr').value,
                size: document.getElementById('selectSizeAr').value
            }
        })
    }
    try {
        SyncValues(event.target)
    }
    catch (error) {
        console.log(error)
    }
}

function SyncValues(id) {
    let value = id.value
    id = id.id
    if (id.includes('Ar')) {
        document.getElementById(id.replace('Ar', '')).value = value
    }
    else {
        document.getElementById(id + 'Ar').value = value
    }
}