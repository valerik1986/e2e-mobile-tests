import 'mocha';
import { AppHelper } from '../helpers/app-helper';
import { Pages } from '../helpers/page-factory';

describe('ColorNote — First Launch', () => {
  const { firstLaunchPage } = Pages;

  beforeEach(async () => {
    await AppHelper.coldStartApp();
  });

  it('Notification popup is shown on first launch', async () => {
    await firstLaunchPage.verifyAllowNotificationsPopupWithAllElementsDisplayed();
  });

  it('Allow notifications opens Welcome onboarding', async () => {
    await firstLaunchPage.verifyAllowNotificationsPopupWithAllElementsDisplayed();
    await firstLaunchPage.tapAllowNotifications();
    await firstLaunchPage.verifyAllowNotificationsPopupNotDisplayed();
    await firstLaunchPage.verifyWelcomeOnboardingWithAllElementsDisplayed();
  });

  it('Deny notifications opens Welcome onboarding', async () => {
    await firstLaunchPage.verifyAllowNotificationsPopupWithAllElementsDisplayed();
    await firstLaunchPage.tapDenyNotifications();
    await firstLaunchPage.verifyAllowNotificationsPopupNotDisplayed();
    await firstLaunchPage.verifyWelcomeOnboardingWithAllElementsDisplayed();
  });

  it('Welcome screen is shown after denying notifications', async () => {
    await firstLaunchPage.verifyAllowNotificationsPopupWithAllElementsDisplayed();
    await firstLaunchPage.tapDenyNotifications();
    await firstLaunchPage.verifyWelcomeOnboardingWithAllElementsDisplayed();
  });

  it('SKIP onboarding opens empty main screen', async () => {
    await firstLaunchPage.tapDenyNotifications();
    await firstLaunchPage.verifyWelcomeOnboardingWithAllElementsDisplayed();
    await firstLaunchPage.tapSkipOnboarding();
    await firstLaunchPage.verifyWelcomeOnboardingNotDisplayed();
    await firstLaunchPage.verifyEmptyMainScreenReached();
  });

  it('First launch flow: Deny → SKIP → empty main', async () => {
    await firstLaunchPage.verifyAllowNotificationsPopupWithAllElementsDisplayed();
    await firstLaunchPage.tapDenyNotifications();
    await firstLaunchPage.verifyWelcomeOnboardingWithAllElementsDisplayed();
    await firstLaunchPage.tapSkipOnboarding();
    await firstLaunchPage.verifyEmptyMainScreenReached();
  });

  it('First launch flow: Allow → SKIP → empty main', async () => {
    await firstLaunchPage.verifyAllowNotificationsPopupWithAllElementsDisplayed();
    await firstLaunchPage.tapAllowNotifications();
    await firstLaunchPage.verifyWelcomeOnboardingWithAllElementsDisplayed();
    await firstLaunchPage.tapSkipOnboarding();
    await firstLaunchPage.verifyEmptyMainScreenReached();
  });

  it('Start tutorial opens tutorial flow', async () => {
    await firstLaunchPage.tapDenyNotifications();
    await firstLaunchPage.verifyWelcomeOnboardingWithAllElementsDisplayed();
    await firstLaunchPage.tapStartTutorial();
    await firstLaunchPage.verifyTutorialFlowStarted();
  });

  it('Relaunch skips popup and onboarding', async () => {
    await firstLaunchPage.tapDenyNotifications();
    await firstLaunchPage.tapSkipOnboarding();
    await firstLaunchPage.verifyEmptyMainScreenReached();

    await AppHelper.restartApp();
    await firstLaunchPage.verifyAllowNotificationsPopupNotDisplayed();
    await firstLaunchPage.verifyWelcomeOnboardingNotDisplayed();
    await firstLaunchPage.verifyEmptyMainScreenReached();
  });
});
