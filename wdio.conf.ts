import 'dotenv/config';
import * as path from 'node:path';
import type { Options } from '@wdio/types';

/* ===============================================
   ENVIRONMENT SETTINGS
================================================= */
type Platform = 'Android' | 'iOS';
type RunTarget = 'local_emulator' | 'local_real_android' | 'local_real_ios';

const PLATFORM = (process.env.PLATFORM || 'Android') as Platform;
const RUN_TARGET = (process.env.RUN_TARGET || 'local_emulator') as RunTarget;

/* ===============================================
   WDIO CONFIG
================================================= */
export const config: Options.Testrunner & {
  capabilities: WebdriverIO.Capabilities[];
} = {
  runner: 'local',
  tsConfigPath: './tsconfig.json',
  port: 4723,

  specs: [
    './test/specs/**/*.ts'
  ],

  suites: {
    noteSmoke: [
      './test/specs/note-smoke.test.ts',
    ],
    mainScreen: [
      './test/specs/main-screen.test.ts',
    ],
    firstLaunch: [
      './test/specs/first-launch.test.ts',
    ],
  },

  exclude: [],

  maxInstances: 1,

  /* ---------------- Capabilities ---------------- */
  capabilities: RUN_TARGET === 'local_real_android'
    ? [
        {
          platformName: 'Android',
          'appium:automationName': 'UiAutomator2',
          'appium:udid': process.env.ANDROID_UDID || '',
          'appium:app': process.env.ANDROID_APP || '',
          'appium:appPackage': process.env.APP_PACKAGE || '',
          ...(process.env.APP_ACTIVITY
            ? { 'appium:appActivity': process.env.APP_ACTIVITY }
            : {}),
          'appium:noReset': process.env.NO_RESET !== 'false',
          'appium:autoGrantPermissions': process.env.AUTO_GRANT_PERMISSIONS !== 'false',
        }
      ]
    : RUN_TARGET === 'local_real_ios'
    ? [
        {
          platformName: 'iOS',
          'appium:automationName': 'XCUITest',
          'appium:udid': process.env.IOS_UDID || '',
          'appium:app': process.env.IOS_APP || '',
          'appium:noReset': true,
        }
      ]
    : [
        (() => {
          const appPath = process.env.ANDROID_APP
            ? path.resolve(process.cwd(), process.env.ANDROID_APP)
            : '';
          const caps: WebdriverIO.Capabilities = {
            platformName: 'Android',
            'appium:automationName': 'UiAutomator2',
            'appium:deviceName': process.env.EMULATOR_NAME || 'emulator-5554',
            'appium:platformVersion': process.env.EMULATOR_VERSION || '16',
            'appium:noReset': process.env.NO_RESET === 'true',
            'appium:fullReset': false,
          'appium:autoGrantPermissions': process.env.AUTO_GRANT_PERMISSIONS !== 'false',
          'appium:newCommandTimeout': 300,
          'appium:settings[enableNotificationListener]': true,
          };
          if (process.env.APP_PACKAGE) {
            caps['appium:appPackage'] = process.env.APP_PACKAGE;
          }
          if (process.env.APP_ACTIVITY) {
            caps['appium:appActivity'] = process.env.APP_ACTIVITY;
          }
          if (appPath && process.env.SKIP_APP_INSTALL !== 'true') {
            caps['appium:app'] = appPath;
          }
          return caps;
        })(),
      ],

  /* ---------------- Settings ---------------- */
  logLevel: 'info',
  bail: 0,
  waitforTimeout: 15000,
  connectionRetryTimeout: 180000,
  connectionRetryCount: 3,

  services: ['appium'],

  framework: 'mocha',

  reporters: ['spec'],

  mochaOpts: {
    ui: 'bdd',
    timeout: 120000,
  },

  /* ---------------- Hooks ---------------- */
  async onPrepare() {
    console.log(`\n🚀 Running platform: ${PLATFORM}`);
    console.log(`🎯 Target: ${RUN_TARGET}`);
  },

  async beforeTest(test) {
    console.log(`🔍 ${test.title}`);
  },

  async onComplete(exitCode) {
    console.log('\n🏁 E2E Completed.');
    console.log(`Exit Code: ${exitCode}`);
  },
};
