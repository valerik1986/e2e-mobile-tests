const DEFAULT_APP_PACKAGE = 'com.socialnmobile.dictapps.notepad.color.note';

export class AppHelper {
  private static get appId(): string {
    return process.env.APP_PACKAGE || DEFAULT_APP_PACKAGE;
  }

  static async clearAppData(): Promise<void> {
    const appId = this.appId;
    await driver.terminateApp(appId).catch(() => undefined);
    await driver.execute('mobile: clearApp', { appId });
    await driver.pause(500);
  }

  static async coldStartApp(): Promise<void> {
    await this.clearAppData();
    await driver.activateApp(this.appId);
    await driver.pause(2000);
  }

  static async restartApp(): Promise<void> {
    await driver.terminateApp(this.appId);
    await driver.activateApp(this.appId);
    await driver.pause(1000);
  }

  static async terminateApp(): Promise<void> {
    await driver.terminateApp(this.appId);
  }

  static async launchApp(): Promise<void> {
    await driver.activateApp(this.appId);
    await driver.pause(500);
  }

  static async resetApp(): Promise<void> {
    await driver.removeApp(this.appId);
    await driver.installApp(process.env.ANDROID_APP || '');
    await driver.activateApp(this.appId);
    await driver.pause(1000);
  }

  static async pause(ms: number): Promise<void> {
    await driver.pause(ms);
  }

  static getAppId(): string {
    return this.appId;
  }
}

export default AppHelper;
