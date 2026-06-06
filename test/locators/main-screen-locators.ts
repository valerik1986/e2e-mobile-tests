import type { Locators } from '../pageobjects/base.page';

const mainScreenLocators: Locators = {
  /* ============================
          MAIN SCREEN — HEADER
  ============================ */
  mainScreenLogo: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/logo_image',
    ios: '',
  },

  chooseColorButton: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/main_btn1',
    ios: '',
  },

  threeDotsButton: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/main_btn3',
    ios: '',
  },

  sortButton: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/text_button_center',
    ios: '',
  },

  /* ============================
          MAIN SCREEN — CONTENT
  ============================ */
  noteList: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/note_list',
    ios: '',
  },

  emptyStateContainer: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/empty',
    ios: '',
  },

  addNoteImage: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/img_add',
    ios: '',
  },

  addNoteEmptyText: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/empty_text',
    ios: '',
  },

  /* ============================
          BOTTOM NAVIGATION
  ============================ */
  notesTab: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/page_note',
    ios: '',
  },

  calendarTab: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/page_calendar',
    ios: '',
  },

  searchTab: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/page_search',
    ios: '',
  },

  moreTab: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/page_more',
    ios: '',
  },

  addFabButton: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/bottom_fab',
    ios: '',
  },

  /* ============================
          CREATE NOTE DIALOG
  ============================ */
  addTextOption: {
    android: 'android=new UiSelector().text("Text")',
    ios: '',
  },

  /* ============================
          NOTE EDITOR / VIEW
  ============================ */
  noteBackButton: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/back_btn',
    ios: '',
  },

  noteMoreButton: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/menu_btn',
    ios: '',
  },

  noteEditButton: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/edit_btn',
    ios: '',
  },

  noteTitleInput: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/edit_title',
    ios: '',
  },

  noteBodyInput: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/edit_note',
    ios: '',
  },

  noteBodyView: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/view_note',
    ios: '',
  },

  deleteMenuItem: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/bottom_menu_delete',
    ios: '',
  },

  /* ============================
          SELECTION MODE (LONG PRESS)
  ============================ */
  selectionModeBar: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/action_mode_bar',
    ios: '',
  },

  selectionModeCloseButton: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/action_mode_close_button',
    ios: '',
  },

  selectionModeCounter: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/action_bar_title',
    ios: '',
  },

  selectionToolbar: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/bottom_menu_layout',
    ios: '',
  },

  selectionToolbarDeleteButton: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/bottom_menu_delete',
    ios: '',
  },

  deleteConfirmTitle: {
    android: 'com.socialnmobile.dictapps.notepad.color.note:id/alertTitle',
    ios: '',
  },

  deleteConfirmMessage: {
    android: 'android:id/message',
    ios: '',
  },

  deleteConfirmOkButton: {
    android: 'android:id/button1',
    ios: '',
  },

  deleteConfirmCancelButton: {
    android: 'android:id/button2',
    ios: '',
  },
};

export default mainScreenLocators;
