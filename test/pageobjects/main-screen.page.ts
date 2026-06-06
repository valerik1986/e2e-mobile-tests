import BasePage from './base.page';
import mainScreenLocators from '../locators/main-screen-locators';
import { $, browser } from '@wdio/globals';
import { mainScreenData } from '../data/main-screen-data';

export class MainScreenPage extends BasePage {
  protected selectors = { ...mainScreenLocators };

  /* ==================== MAIN SCREEN ==================== */

  async verifyMainScreenWithAllElementsDisplayed(): Promise<this> {
    await this.waitForDisplayed('mainScreenLogo');
    await this.waitForDisplayed('chooseColorButton');
    await this.waitForDisplayed('threeDotsButton');
    await this.waitForDisplayed('sortButton');
    await this.expectContainsText('sortButton', mainScreenData.sortButtonText);
    await this.waitForDisplayed('emptyStateContainer');
    await this.waitForDisplayed('addNoteImage');
    await this.waitForDisplayed('addNoteEmptyText');
    await this.expectExactText('addNoteEmptyText', mainScreenData.emptyStateText);
    await this.waitForDisplayed('notesTab');
    await this.waitForDisplayed('calendarTab');
    await this.waitForDisplayed('searchTab');
    await this.waitForDisplayed('moreTab');
    await this.waitForDisplayed('addFabButton');
    return this;
  }

  async verifyNotesTabIsSelected(): Promise<this> {
    await this.expectTabSelected('notesTab', true);
    await this.expectTabSelected('calendarTab', false);
    return this;
  }

  async tapCalendarTab(): Promise<this> {
    await this.tap('calendarTab');
    return this;
  }

  async tapSearchTab(): Promise<this> {
    await this.tap('searchTab');
    return this;
  }

  async tapMoreTab(): Promise<this> {
    await this.tap('moreTab');
    return this;
  }

  async tapNotesTab(): Promise<this> {
    await this.tap('notesTab');
    return this;
  }

  async tapAddFab(): Promise<this> {
    await this.tap('addFabButton');
    return this;
  }

  async tapSortButton(): Promise<this> {
    await this.tap('sortButton');
    return this;
  }

  async verifySortMenuPopupWithAllElementsDisplayed(): Promise<this> {
    await this.waitForDisplayed('notesOptionsPopup', 10000);
    await this.waitForDisplayed('notesOptionsColorTab');
    await this.waitForDisplayed('notesOptionsSortTab');
    await this.waitForDisplayed('notesOptionsViewTab');
    await this.waitForDisplayed('sortByModifiedTimeOption');
    await this.waitForDisplayed('sortByCreatedTimeOption');
    await this.waitForDisplayed('sortAlphabeticallyOption');
    await this.waitForDisplayed('sortByColorOption');
    await this.waitForDisplayed('sortByReminderTimeOption');
    return this;
  }

  async verifyCalendarTabIsSelected(): Promise<this> {
    await this.expectTabSelected('calendarTab', true);
    return this;
  }

  async verifySearchTabIsSelected(): Promise<this> {
    await this.expectTabSelected('searchTab', true);
    return this;
  }

  async verifyMoreTabIsSelected(): Promise<this> {
    await this.expectTabSelected('moreTab', true);
    return this;
  }

  async addTextNote(title: string, body: string): Promise<this> {
    await this.tapAddFab();
    await this.tap('addTextOption');
    await this.type('noteTitleInput', title);
    await this.type('noteBodyInput', body);
    await this.saveNoteFromEditor();
    await this.tap('noteBackButton');
    return this;
  }

  async openNoteByTitle(title: string): Promise<this> {
    const note = await $(`android=new UiSelector().textContains("${title}")`);
    await note.waitForDisplayed({ timeout: 15000 });
    await note.click();
    return this;
  }

  async editCurrentNoteBody(newBody: string): Promise<this> {
    const editButton = this.raw('noteEditButton');
    const hasEditButton = await editButton.isDisplayed().catch(() => false);
    if (hasEditButton) {
      await this.tap('noteEditButton');
    }
    await this.type('noteBodyInput', newBody);
    await this.saveNoteFromEditor();
    await this.tap('noteBackButton');
    return this;
  }

  async deleteCurrentNote(): Promise<this> {
    await this.tap('noteMoreButton');
    await this.tap('deleteMenuItem');
    await this.tap('deleteConfirmOkButton');
    return this;
  }

  async longPressNoteByTitle(title: string): Promise<this> {
    const note = await $(`android=new UiSelector().textContains("${title}")`);
    await note.waitForDisplayed({ timeout: 15000 });
    const elementId = await note.elementId;
    if (!elementId) {
      throw new Error(`Cannot long press note "${title}": elementId not found`);
    }
    await browser.execute('mobile: longClickGesture', {
      elementId,
      duration: 1000,
    });
    await this.verifySelectionModeDisplayed();
    return this;
  }

  async verifySelectionModeDisplayed(): Promise<this> {
    await this.waitForDisplayed('selectionModeBar', 10000);
    await this.waitForDisplayed('selectionToolbarDeleteButton', 10000);
    const counterText = await this.getExactText('selectionModeCounter');
    if (!/^1\/\d+$/.test(counterText)) {
      throw new Error(
        `Selection mode counter expected format "1/N", got "${counterText}"`
      );
    }
    return this;
  }

  async deleteSelectedNoteFromMainScreen(): Promise<this> {
    await this.waitForDisplayed('selectionToolbarDeleteButton', 10000);
    await this.tap('selectionToolbarDeleteButton');
    await this.waitForDisplayed('deleteConfirmMessage', 10000);
    await this.expectExactText('deleteConfirmTitle', mainScreenData.deleteConfirmTitle);
    await this.expectContainsText(
      'deleteConfirmMessage',
      mainScreenData.deleteConfirmMessage
    );
    await this.tap('deleteConfirmOkButton');
    return this;
  }

  async verifyNoteSavedToast(): Promise<this> {
    const toastText = await this.waitForSaveToastMessage();
    if (!toastText.includes(mainScreenData.noteSavedToastText)) {
      throw new Error(
        `Save toast mismatch. Expected to contain "${mainScreenData.noteSavedToastText}", got "${toastText}"`
      );
    }
    return this;
  }

  private async saveNoteFromEditor(): Promise<this> {
    await this.tap('noteBackButton');
    await this.verifyNoteSavedToast();
    return this;
  }

  private async waitForSaveToastMessage(): Promise<string> {
    await browser
      .updateSettings({ enableNotificationListener: true })
      .catch(() => undefined);

    const timeout = 5000;
    const start = Date.now();
    const expected = mainScreenData.noteSavedToastText;
    const toastSelector = `android=new UiSelector().className("android.widget.Toast").textContains("${expected}")`;

    while (Date.now() - start < timeout) {
      const toastElement = await $(toastSelector);
      const exists = await toastElement.isExisting().catch(() => false);
      if (exists) {
        const text = (await toastElement.getText().catch(() => '')) || expected;
        return text;
      }

      const pageSource = await browser.getPageSource().catch(() => '');
      if (pageSource.includes(`text="${expected}`) || pageSource.includes(`text="${expected}!`)) {
        return expected;
      }

      await browser.pause(100);
    }

    throw new Error(
      `Save toast with text containing "${expected}" was not shown within ${timeout}ms`
    );
  }

  async verifyCurrentNoteBodyContains(expectedText: string): Promise<this> {
    await this.waitForDisplayed('noteBodyView');
    await this.expectContainsText('noteBodyView', expectedText);
    return this;
  }

  async verifyNoteWithTitleDisplayed(title: string): Promise<this> {
    const note = await $(`android=new UiSelector().textContains("${title}")`);
    await note.waitForDisplayed({ timeout: 15000 });
    return this;
  }

  async verifyNoteWithTitleNotDisplayed(title: string): Promise<this> {
    const note = await $(`android=new UiSelector().textContains("${title}")`);
    const displayed = await note.isDisplayed().catch(() => false);
    if (displayed) {
      throw new Error(`Note with title "${title}" is still displayed`);
    }
    return this;
  }

  private async expectTabSelected(tabKey: string, expected: boolean): Promise<void> {
    const el = await this.getElement(tabKey);
    const selected = (await el.getAttribute('selected')) === 'true';
    if (selected !== expected) {
      throw new Error(
        `Tab "${tabKey}" selected=${selected}, expected ${expected}`
      );
    }
  }
}

export default MainScreenPage;
