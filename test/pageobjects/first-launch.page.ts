import BasePage from './base.page';
import firstLaunchLocators from '../locators/first-launch-locators';
import mainScreenLocators from '../locators/main-screen-locators';
import MainScreenPage from './main-screen.page';
import {
  allowNotificationsPopupData,
  welcomeOnboardingData,
} from '../data/first-launch-data';

export class FirstLaunchPage extends BasePage {
  protected selectors = {
    ...firstLaunchLocators,
    addFabButton: mainScreenLocators.addFabButton,
  };

  /* ==================== NOTIFICATION POPUP ==================== */

  async dismissNotificationsPopupIfDisplayed(): Promise<this> {
    const popup = this.raw('allowNotificationsPopup');
    const isVisible = await popup.isDisplayed().catch(() => false);
    if (isVisible) {
      await this.tap('doNotAllowButton');
    }
    return this;
  }

  async verifyAllowNotificationsPopupWithAllElementsDisplayed(): Promise<this> {
    await this.waitForDisplayed('allowNotificationsPopup', 20000);
    await this.waitForDisplayed('allowNotificationsPopupIcon');
    await this.waitForDisplayed('allowNotificationsPopupTitle');
    await this.expectContainsText(
      'allowNotificationsPopupTitle',
      allowNotificationsPopupData.title
    );
    await this.waitForDisplayed('allowButton');
    await this.expectExactText('allowButton', allowNotificationsPopupData.allowButtonText);
    await this.waitForDisplayed('doNotAllowButton');
    await this.expectExactText(
      'doNotAllowButton',
      allowNotificationsPopupData.doNotAllowButtonText
    );
    return this;
  }

  async tapAllowNotifications(): Promise<this> {
    await this.tap('allowButton');
    return this;
  }

  async tapDenyNotifications(): Promise<this> {
    await this.tap('doNotAllowButton');
    return this;
  }

  async verifyAllowNotificationsPopupNotDisplayed(): Promise<this> {
    await this.expectDisplayed('allowNotificationsPopup', false);
    return this;
  }

  /* ==================== WELCOME ONBOARDING ==================== */

  async skipOnboardingIfDisplayed(): Promise<this> {
    const skipBtn = this.raw('skipTutorialTextButton');
    const isVisible = await skipBtn.isDisplayed().catch(() => false);
    if (isVisible) {
      await this.tap('skipTutorialTextButton');
    }
    return this;
  }

  async verifyWelcomeOnboardingWithAllElementsDisplayed(): Promise<this> {
    await this.waitForDisplayed('welcomeTitle', 20000);
    await this.expectContainsText('welcomeTitle', welcomeOnboardingData.title);
    await this.waitForDisplayed('welcomeSubtitle');
    await this.expectContainsText(
      'welcomeSubtitle',
      welcomeOnboardingData.subtitle
    );
    await this.waitForDisplayed('skipTutorialTextButton');
    await this.expectExactText(
      'skipTutorialTextButton',
      welcomeOnboardingData.skipButtonText
    );
    await this.waitForDisplayed('startTutorialButton');
    return this;
  }

  async tapSkipOnboarding(): Promise<this> {
    await this.tap('skipTutorialTextButton');
    return this;
  }

  async tapStartTutorial(): Promise<this> {
    await this.tap('startTutorialButton');
    return this;
  }

  async verifyWelcomeOnboardingNotDisplayed(): Promise<this> {
    await this.expectDisplayed('welcomeTitle', false, '', 5000);
    return this;
  }

  async verifyTutorialFlowStarted(): Promise<this> {
    const startVisible = await this.raw('startTutorialButton')
      .isDisplayed()
      .catch(() => false);
    if (startVisible) {
      throw new Error('Start tutorial button is still visible after tap');
    }

    const onMain = await this.raw('addFabButton')
      .isDisplayed()
      .catch(() => false);
    if (onMain) {
      throw new Error('Expected tutorial flow, but main screen is already shown');
    }

    await this.waitForDisplayed('tutorialOverlay', 10000);
    return this;
  }

  async verifyEmptyMainScreenReached(): Promise<this> {
    const mainScreenPage = new MainScreenPage();
    await mainScreenPage.verifyMainScreenWithAllElementsDisplayed();
    await mainScreenPage.verifyNotesTabIsSelected();
    return this;
  }
}

export default FirstLaunchPage;
