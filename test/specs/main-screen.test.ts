import 'mocha';
import { AppHelper } from '../helpers/app-helper';
import { Pages } from '../helpers/page-factory';

describe('ColorNote — Main Screen (Notes)', () => {
  const { firstLaunchPage, mainScreenPage } = Pages;

  beforeEach(async () => {
    await AppHelper.restartApp();
    await firstLaunchPage.dismissNotificationsPopupIfDisplayed();
  });

  it('Main screen displays header, empty state, bottom navigation and Add FAB', async () => {
    await mainScreenPage.verifyMainScreenWithAllElementsDisplayed();
  });

  it('Notes tab is selected by default', async () => {
    await mainScreenPage.verifyMainScreenWithAllElementsDisplayed();
    await mainScreenPage.verifyNotesTabIsSelected();
  });

  it('User can open Calendar tab from bottom navigation', async () => {
    await mainScreenPage.verifyMainScreenWithAllElementsDisplayed();
    await mainScreenPage.tapCalendarTab();
    await mainScreenPage.verifyCalendarTabIsSelected();
  });

  it('User can open Search tab from bottom navigation', async () => {
    await mainScreenPage.verifyMainScreenWithAllElementsDisplayed();
    await mainScreenPage.tapSearchTab();
    await mainScreenPage.verifySearchTabIsSelected();
  });

  it('User can open More tab from bottom navigation', async () => {
    await mainScreenPage.verifyMainScreenWithAllElementsDisplayed();
    await mainScreenPage.tapMoreTab();
    await mainScreenPage.verifyMoreTabIsSelected();
  });

  it('User can open sort menu from main screen', async () => {
    await mainScreenPage.verifyMainScreenWithAllElementsDisplayed();
    await mainScreenPage.tapSortButton();
    await mainScreenPage.verifySortMenuPopupWithAllElementsDisplayed();
  });

  it('User can return to Notes tab after navigating away', async () => {
    await mainScreenPage.verifyMainScreenWithAllElementsDisplayed();
    await mainScreenPage.tapCalendarTab();
    await mainScreenPage.verifyCalendarTabIsSelected();
    await mainScreenPage.tapNotesTab();
    await mainScreenPage.verifyNotesTabIsSelected();
    await mainScreenPage.verifyMainScreenWithAllElementsDisplayed();
  });
});
