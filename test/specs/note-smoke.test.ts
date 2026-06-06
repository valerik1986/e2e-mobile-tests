import 'mocha';
import { AppHelper } from '../helpers/app-helper';
import { Pages } from '../helpers/page-factory';

describe('ColorNote Smoke - Note CRUD', () => {
  const { firstLaunchPage, mainScreenPage } = Pages;

  beforeEach(async () => {
    await AppHelper.restartApp();
    await firstLaunchPage.dismissNotificationsPopupIfDisplayed();
    await firstLaunchPage.skipOnboardingIfDisplayed();
    await mainScreenPage.waitForDisplayed('addFabButton');
  });

  it('Add a text note', async () => {
    const stamp = Date.now().toString().slice(-6);
    const noteTitle = `Smoke add ${stamp}`;
    const noteBody = `Smoke body v1 ${stamp}`;

    await mainScreenPage.addTextNote(noteTitle, noteBody);
    await mainScreenPage.verifyNoteWithTitleDisplayed(noteTitle);
  });

  it('Edit an existing text note', async () => {
    const stamp = Date.now().toString().slice(-6);
    const noteTitle = `Smoke edit ${stamp}`;
    const noteBodyV1 = `Smoke edit body v1 ${stamp}`;
    const noteBodyV2 = `Smoke edit body v2 ${stamp}`;

    await mainScreenPage.addTextNote(noteTitle, noteBodyV1);
    await mainScreenPage.verifyNoteWithTitleDisplayed(noteTitle);
    await mainScreenPage.openNoteByTitle(noteTitle);
    await mainScreenPage.editCurrentNoteBody(noteBodyV2);
    await mainScreenPage.verifyNoteWithTitleDisplayed(noteTitle);
    await mainScreenPage.openNoteByTitle(noteTitle);
    await mainScreenPage.verifyCurrentNoteBodyContains(noteBodyV2);
    await mainScreenPage.tap('noteBackButton');
    await mainScreenPage.waitForDisplayed('addFabButton');
  });

  it('Delete an existing text note', async () => {
    const stamp = Date.now().toString().slice(-6);
    const noteTitle = `Smoke delete ${stamp}`;
    const noteBody = `Smoke delete body ${stamp}`;


    await mainScreenPage.addTextNote(noteTitle, noteBody);
    await mainScreenPage.verifyNoteWithTitleDisplayed(noteTitle);
    await mainScreenPage.longPressNoteByTitle(noteTitle);
    await mainScreenPage.deleteSelectedNoteFromMainScreen();
    await mainScreenPage.verifyNoteWithTitleNotDisplayed(noteTitle);
  });

  it('Smoke flow: create, edit, and delete the same note', async () => {
    const stamp = Date.now().toString().slice(-6);
    const noteTitle = `Smoke flow ${stamp}`;
    const noteBodyV1 = `Smoke flow body v1 ${stamp}`;
    const noteBodyV2 = `Smoke flow body v2 ${stamp}`;

    await mainScreenPage.addTextNote(noteTitle, noteBodyV1);
    await mainScreenPage.verifyNoteWithTitleDisplayed(noteTitle);
    await mainScreenPage.openNoteByTitle(noteTitle);
    await mainScreenPage.editCurrentNoteBody(noteBodyV2);
    await mainScreenPage.verifyNoteWithTitleDisplayed(noteTitle);
    await mainScreenPage.openNoteByTitle(noteTitle);
    await mainScreenPage.verifyCurrentNoteBodyContains(noteBodyV2);
    await mainScreenPage.tap('noteBackButton');
    await mainScreenPage.waitForDisplayed('addFabButton');

    await mainScreenPage.longPressNoteByTitle(noteTitle);
    await mainScreenPage.deleteSelectedNoteFromMainScreen();
    await mainScreenPage.verifyNoteWithTitleNotDisplayed(noteTitle);
  });
});
