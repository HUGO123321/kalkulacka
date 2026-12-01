# Vědecká kalkulačka

Závěrečný projekt do předmětu **Programování mobilních aplikací (AP5PM)**. Aplikace je hybridní mobilní kalkulačka pro Android postavená na Ionicu, Angularu a Capacitoru.

## Stav projektu

Tato verze představuje přibližně **60 % plánovaného rozsahu**. Obsahuje funkční základ kalkulačky, tři obrazovky, vědecké funkce, volbu DEG/RAD, lokální historii, nastavení a napojení na nativní haptickou odezvu.

### Implementováno

- Základní operace `+`, `−`, `×`, `÷` a modulo.
- Závorky, desetinná čísla, mocniny a faktoriál.
- Goniometrické a inverzní funkce: `sin`, `cos`, `tan`, `asin`, `acos`, `atan`.
- Další funkce: `sqrt`, `log`, `ln`, `abs`, `exp`, `sinh`, `cosh`, `tanh`, `floor`, `ceil`, `round`.
- Konstanty π a e.
- Režim stupňů a radiánů.
- Parser matematických výrazů bez použití `eval()` nebo `Function()`.
- Historie posledních 100 výpočtů, opakované načtení po restartu a mazání záznamů.
- Ukládání historie a nastavení pomocí Capacitor Preferences.
- Samostatné obrazovky Kalkulačka, Historie a Nastavení.
- Volitelná haptická odezva pomocí Capacitor Haptics.
- Přepínání tmavého a světlého vzhledu.
- Vlastní ikona ve formátu SVG a PNG; zdrojový PNG je připraven pro generování Android launcher ikon.

### Zatím nedokončeno / prostor pro druhou část týmu

- Automatizované unit testy parseru a služeb.
- Pokročilé paměťové funkce (M+, M−, MR, MC) a proměnná Ans.
- Grafy funkcí a tabulka hodnot.
- Lokalizace a přístupnost včetně podrobnějšího ovládání klávesnicí.
- Finální kontrola na fyzickém Android zařízení, podepsané release APK a případné UX úpravy.

## Technologie

- Ionic 9
- Angular 22
- TypeScript 6
- Capacitor 8.5
- Capacitor Preferences 8 – lokální perzistence
- Capacitor Haptics 8 – nativní haptická odezva

Verze odpovídají výukovým materiálům kurzu AP5PM 2026. Projekt je vytvořen jako samostatná Ionic/Angular aplikace; výukový repozitář není součástí výsledné aplikace.

## Požadavky na prostředí

- Node.js 26 a npm 11 (viz `.nvmrc`)
- Git
- Android SDK Platform 36, Android Build Tools a Platform Tools
- JDK 21 (Android Studio obvykle poskytuje vlastní runtime)
- Pro pohodlnou správu Android SDK a emulátoru je doporučeno Android Studio.

Android Studio není nutné pro úpravu zdrojového kódu ani spuštění webové verze. Pro vytvoření APK je však potřeba funkční Android SDK a JDK; lze je spravovat i samostatně přes Android command-line tools.

## Instalace a spuštění

```bash
nvm install 26
nvm use 26
npm install
npm start
```

Aplikace se otevře v prohlížeči na adrese vypsané Ionic CLI.

Produkční webový build:

```bash
npm run build:ionic
```

## Android – sestavení APK

Nejprve je potřeba mít nastavené Android SDK a JDK. Poté:

```bash
npm install
npm install @capacitor/android@^8.5.0
npx cap add android
npx capacitor-assets generate --android
npm run android:sync
```

Debug APK lze sestavit z kořene projektu příkazem:

```bash
cd android
./gradlew assembleDebug
```

Ve Windows PowerShellu:

```powershell
cd android
.\gradlew.bat assembleDebug
```

Výsledný soubor bude v `android/app/build/outputs/apk/debug/app-debug.apk`.

Při každé další změně webového kódu stačí spustit `npm run android:sync` a znovu sestavit APK. Zdroj ikony pro `capacitor-assets` je v adresáři `assets/`.

## Struktura

```text
src/
  app/
    models/                 # Datové typy
    pages/
      calculator/           # Klávesnice a výpočetní obrazovka
      history/              # Historie výpočtů
      settings/             # Nastavení aplikace
      tabs.page.ts          # Spodní navigace
    services/
      expression-evaluator.service.ts
      calculation-history.service.ts
      calculator-settings.service.ts
  assets/icon.svg
  global.scss
  main.ts
capacitor.config.ts
```

## Rozdělení práce v týmu

Navržené rozdělení pro dokončení projektu (upravit podle skutečné práce obou členů):

- **Člen 1 – přibližně 60 %:** základ aplikace, navigace, parser matematických výrazů, vědecké funkce, výpočetní obrazovka, lokální ukládání historie a nastavení, integrace Capacitor Haptics.
- **Člen 2 – přibližně 40 %:** automatizované testy, paměťové funkce, grafy/tabulka hodnot, UX a přístupnost, testování a finální release APK.

Toto rozdělení je plánované, nikoli potvrzení již provedené práce druhého člena týmu. Před odevzdáním jej aktualizujte podle skutečného příspěvku.

## Licence a zdroje

Projekt je studentská práce. Použité frameworky a pluginy jsou uvedeny v `package.json`.
