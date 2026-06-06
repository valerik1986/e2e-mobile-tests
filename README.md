# ColorNote — mobile E2E

Автотесты на WDIO + Appium. Пока только Android, APK лежит в `apps/android/Test.apk`.

## Как запустить

Нужны: Node 18+, запущенный эмулятор (`adb devices`), Appium.

```bash

npm run test:android:first-launch
npm run test:android:main
npm run test:android:note-smoke
npm run test:android
```

Для first-launch важно `AUTO_GRANT_PERMISSIONS=false` — иначе системный popup с уведомлениями не покажется. В скрипте `test:android:first-launch` это уже выставлено.

---

## С чем столкнулся и как решил

**Неправильная activity** — в документации был неверный класс. Нашел рабочий через `adb shell cmd package resolve-activity`: `com.socialnmobile.colornote.activity.Main`.

**WDIO на Windows** — падал из-за отсутствующего `@esbuild/win32-x64`, добавил в devDependencies.

**Переустановка APK на каждый прогон** — ловил `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. Для обычных прогонов: `NO_RESET=true` + `SKIP_APP_INSTALL=true`.

**Флаки на главном экране** — после переключения табов следующий тест иногда стартовал не на Notes. Помог `restartApp()` в `beforeEach`.

**Удаление заметки** — long press через `getRect` не работал в WDIO. Рабочий вариант — `mobile: longClickGesture`.

**Toast «Saved»** — без `enableNotificationListener` toast не виден в UI-дереве. Включил в capabilities и добавил polling.

**Текст «Don't allow»** — в приложении типографский апостроф `’`, не обычный `'`. В data используем unicode `\u2019`.

**Счётчик при выделении заметки** — ждать `1/1` нельзя, если на эмуляторе остались старые заметки. Проверяем формат `1/N`.

**Sort popup** — тест не должен требовать empty state. Достаточно дождаться кнопки Sort и проверить popup отдельно.

---

## Почему сделал так

**Page Object** — в spec только шаги, вся работа с UI в page objects. Локаторы и тексты вынесены в отдельные файлы.

**First launch отдельно** — notifications + welcome вынес в `FirstLaunchPage`, чтобы не раздувать main screen.

**Smoke по заметкам** — три независимых теста (каждый сам создаёт заметку) и один сквозной create → edit → delete. Так проще дебажить и видеть полный user flow.

**Удаление** — long press на списке → Delete внизу → OK, не через меню внутри заметки.

**Первый запуск** — popup и onboarding закрываем только если они реально на экране. Обычные прогоны идут с уже пройденным onboarding.

**Уникальные заголовки заметок** — к title добавляем timestamp, чтобы прогоны не мешали друг другу.

---

## Ограничения

- iOS не делал — в локаторах заглушки.
- first-launch тесты каждый раз чистят данные приложения (`pm clear`).
- Заметки ищем по тексту заголовка — при похожих названиях может промахнуться.
- Не автоматизировал: полный tutorial до конца, вкладки Calendar/Search/More.
- CI нет — только локальный прогон, один инстанс за раз.

Последний зелёный прогон: **20/20** (firstLaunch 9, mainScreen 7, noteSmoke 4), emulator-5554, Android 16.
