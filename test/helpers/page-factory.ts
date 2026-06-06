import FirstLaunchPage from '../pageobjects/first-launch.page';
import MainScreenPage from '../pageobjects/main-screen.page';

class PageFactory {
  static get firstLaunchPage() {
    return new FirstLaunchPage();
  }

  static get mainScreenPage() {
    return new MainScreenPage();
  }
}

export const Pages = PageFactory;
