const { remote } = require('webdriverio');

(async () => {
  const d = await remote({
    protocol: 'http', hostname: '127.0.0.1', port: 4723, path: '/',
    capabilities: {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': 'emulator-5554',
      'appium:platformVersion': '11',
      'appium:app': './build/app/outputs/flutter-apk/app-debug.apk',
      'appium:appPackage': 'com.example.hydrotek_flutter',
      'appium:appActivity': '.MainActivity',
      'appium:appWaitActivity': '.MainActivity',
      'appium:autoGrantPermissions': true,
      'appium:noReset': false,
      'appium:newCommandTimeout': 120
    }
  });

  await d.pause(5000);

  const e1 = await d.$('android=new UiSelector().className("android.widget.EditText").instance(0)');
  await e1.click();
  await e1.setValue(process.env.TEST_EMAIL || 'test@test.com');

  const e2 = await d.$('android=new UiSelector().className("android.widget.EditText").instance(1)');
  await e2.click();
  await e2.setValue(process.env.TEST_PASSWORD || '123456');

  try { await d.hideKeyboard(); } catch {}
  await d.pause(1000);

  const s = await d.getWindowSize();
  await d.performActions([{
    type: 'pointer', id: 'f1',
    parameters: { pointerType: 'touch' },
    actions: [
      { type: 'pointerMove', duration: 0, x: s.width * 0.5, y: s.height * 0.68 },
      { type: 'pointerDown', button: 0 },
      { type: 'pause', duration: 250 },
      { type: 'pointerUp', button: 0 }
    ]
  }]);

  await d.pause(8000);
  console.log('Check - Dashboard should be open now');
  await d.deleteSession();
})();
