import type { Locators } from '../pageobjects/base.page';

const firstLaunchLocators: Locators = {
  /* ============================
         ALLOW NOTIFICATION POPUP
  ============================ */
  allowNotificationsPopup: {
    android: 'com.android.permissioncontroller:id/grant_dialog',
    ios: '',
  },

  allowNotificationsPopupIcon: {
    android: 'com.android.permissioncontroller:id/permission_icon',
    ios: '',
  },

  allowNotificationsPopupTitle: {
    android: 'com.android.permissioncontroller:id/permission_message',
    ios: '',
  },

  allowButton: {
    android: 'com.android.permissioncontroller:id/permission_allow_button',
    ios: '',
  },

  doNotAllowButton: {
    android: 'com.android.permissioncontroller:id/permission_deny_button',
    ios: '',
  },

  /* ============================
          WELCOME / ONBOARDING
  ============================ */
  welcomeTitle: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/textTitle',
    ios: '',
  },

  welcomeSubtitle: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/textSubtitle',
    ios: '',
  },

  tutorialOverlay: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/tutorial_overlay',
    ios: '',
  },

  skipTutorialTextButton: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/btn_start_skip',
    ios: '',
  },

  startTutorialButton: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/btn_start',
    ios: '',
  },
};

export default firstLaunchLocators;
