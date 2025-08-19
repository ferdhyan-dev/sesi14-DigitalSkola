import fs from 'fs'

export const config = {
  runner: 'local',
  specs: ['./test/*.js'],
  maxInstances: 1,
  capabilities: [{
    platformName: 'Android',
    'appium:deviceName': 'emulator-5554',
    'appium:platformVersion': '13',
    'appium:automationName': 'UiAutomator2',
    'appium:appPackage': 'io.appium.android.apis',
    'appium:appActivity': '.ApiDemos',
    'appium:noReset': true
  }],
  logLevel: 'info',
  framework: 'mocha',
  reporters: ['spec', ['allure', {
    outputDir: 'allure-results',
    disableWebdriverStepsReporting: true,
    disableWebdriverScreenshotsReporting: false
  }]],
  hostname: 'localhost',
  port: 4723,
  path: '/',
  mochaOpts: {
    ui: 'bdd',
    timeout: 60000
  },

  afterTest: async function (test, context, { passed }) {
    if (!passed) {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
      const fileName = `./errShots/${test.title.replace(/\s+/g, '_')}_${timestamp}.png`

      // simpan dulu ke variabel
      const screenshot = await browser.takeScreenshot()

      // simpan ke file
      fs.writeFileSync(fileName, screenshot, 'base64')

      // kalau nanti mau dipakai lagi, tinggal panggil variabelnya
      // contoh: attach ke report Allure
      await allure.addAttachment('Screenshot on Failure', Buffer.from(screenshot, 'base64'), 'image/png')

      console.log(`❌ Screenshot saved: ${fileName}`)
    }
  }

  // kalau benar-benar ingin close session manual:
  // after: async function () {
  //   await browser.deleteSession()
  // }
};
