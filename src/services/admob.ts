import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  BannerAdPosition,
  BannerAdSize,
  InterstitialAdPluginEvents,
  RewardAdPluginEvents,
} from '@capacitor-community/admob';
import { getAdmobText, normalizeLocale, AppLocale } from '../i18n';

// Deixe false nos testes; mude para true e preencha os IDs reais do painel AdMob antes de gerar o .aab final.
const IS_PROD_ADS = false;

const AD_UNIT_IDS = {
  banner: IS_PROD_ADS
    ? 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX'
    : 'ca-app-pub-3940256099942544/6300978111',
  interstitial: IS_PROD_ADS
    ? 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX'
    : 'ca-app-pub-3940256099942544/1033173712',
  rewarded: IS_PROD_ADS
    ? 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX'
    : 'ca-app-pub-3940256099942544/5224354917',
};

const INTERSTITIAL_COOLDOWN_MS = 75_000;
const REWARDED_GRACE_MS = 60_000;
const QUIZZES_PER_INTERSTITIAL = 5;
const ERRORS_PER_INTERSTITIAL = 3;

let initPromise: Promise<void> | null = null;
let prepareInterstitialPromise: Promise<boolean> | null = null;
let prepareRewardedPromise: Promise<boolean> | null = null;
let interstitialReady = false;
let rewardedReady = false;
let bannerVisible = false;
let lastInterstitialAt = 0;
let lastRewardedAt = 0;
let quizzesSinceLastInterstitial = 0;
let errorsSinceLastInterstitial = 0;
let lastAdError = '';

const isNative = () => Capacitor.isNativePlatform();

async function prepareInterstitial(): Promise<boolean> {
  if (!isNative()) return false;
  if (interstitialReady) return true;
  if (prepareInterstitialPromise) return prepareInterstitialPromise;

  prepareInterstitialPromise = (async () => {
    try {
      await AdMob.prepareInterstitial({
        adId: AD_UNIT_IDS.interstitial,
        isTesting: !IS_PROD_ADS,
        immersiveMode: true,
      });
      interstitialReady = true;
      return true;
    } catch (err) {
      interstitialReady = false;
      lastAdError = err instanceof Error ? err.message : String(err);
      return false;
    } finally {
      prepareInterstitialPromise = null;
    }
  })();

  return prepareInterstitialPromise;
}

async function prepareRewarded(): Promise<boolean> {
  if (!isNative()) return false;
  if (rewardedReady) return true;
  if (prepareRewardedPromise) return prepareRewardedPromise;

  prepareRewardedPromise = (async () => {
    try {
      await AdMob.prepareRewardVideoAd({
        adId: AD_UNIT_IDS.rewarded,
        isTesting: !IS_PROD_ADS,
        immersiveMode: true,
      });
      rewardedReady = true;
      lastAdError = '';
      return true;
    } catch (err) {
      rewardedReady = false;
      lastAdError = err instanceof Error ? err.message : String(err);
      return false;
    } finally {
      prepareRewardedPromise = null;
    }
  })();

  return prepareRewardedPromise;
}

export async function initAdMob(): Promise<void> {
  if (!isNative()) return;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      await AdMob.initialize({
        initializeForTesting: !IS_PROD_ADS,
      });
      await new Promise((r) => setTimeout(r, 400));
      await Promise.all([prepareInterstitial(), prepareRewarded()]);
    } catch (err) {
      lastAdError = err instanceof Error ? err.message : String(err);
      initPromise = null;
    }
  })();

  return initPromise;
}

if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    if (!isNative()) return;
    void initAdMob().then(() => Promise.all([prepareInterstitial(), prepareRewarded()]));
  });
}

export async function showMenuBanner(): Promise<void> {
  if (!isNative() || bannerVisible) return;
  try {
    await initAdMob();
    await AdMob.showBanner({
      adId: AD_UNIT_IDS.banner,
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: !IS_PROD_ADS,
    });
    bannerVisible = true;
  } catch {
    bannerVisible = false;
  }
}

export async function hideMenuBanner(): Promise<void> {
  if (!isNative() || !bannerVisible) return;
  try {
    await AdMob.hideBanner();
    bannerVisible = false;
  } catch {
    bannerVisible = false;
  }
}

function canShowInterstitialNow(): boolean {
  const now = Date.now();
  return (
    now - lastInterstitialAt >= INTERSTITIAL_COOLDOWN_MS &&
    now - lastRewardedAt >= REWARDED_GRACE_MS
  );
}

async function showInterstitial(): Promise<void> {
  if (!isNative()) return;
  try {
    await initAdMob();
    const ready = await prepareInterstitial();
    if (!ready) return;

    await new Promise<void>((resolve) => {
      let settled = false;
      let d1: { remove: () => Promise<void> } | null = null;
      let d2: { remove: () => Promise<void> } | null = null;
      const done = async () => {
        if (settled) return;
        settled = true;
        if (d1) await d1.remove();
        if (d2) await d2.remove();
        resolve();
      };
      Promise.all([
        AdMob.addListener(InterstitialAdPluginEvents.Dismissed, done),
        AdMob.addListener(InterstitialAdPluginEvents.FailedToShow, done),
      ]).then(([l1, l2]) => {
        d1 = l1;
        d2 = l2;
        AdMob.showInterstitial().catch(done);
      });
    });

    lastInterstitialAt = Date.now();
    interstitialReady = false;
    void prepareInterstitial();
  } catch {
    interstitialReady = false;
  }
}

export async function maybeShowQuizInterstitial(completedPhase: number): Promise<void> {
  if (completedPhase <= 0) return;
  quizzesSinceLastInterstitial += 1;
  // A cada 5 fases (5, 10, 15, 20...), abre o anúncio imediatamente (exceto se acabou de ver um Rewarded)
  if (completedPhase % QUIZZES_PER_INTERSTITIAL === 0) {
    quizzesSinceLastInterstitial = 0;
    if (Date.now() - lastRewardedAt < REWARDED_GRACE_MS) return;
    await showInterstitial();
    return;
  }
  if (quizzesSinceLastInterstitial < QUIZZES_PER_INTERSTITIAL) return;
  if (!canShowInterstitialNow()) return;
  quizzesSinceLastInterstitial = 0;
  await showInterstitial();
}

export async function maybeShowThirdErrorInterstitial(): Promise<void> {
  errorsSinceLastInterstitial += 1;
  if (errorsSinceLastInterstitial < ERRORS_PER_INTERSTITIAL) return;
  errorsSinceLastInterstitial = 0;
  if (Date.now() - lastRewardedAt < REWARDED_GRACE_MS) return;
  await showInterstitial();
}

export async function maybeShowExitOrErrorInterstitial(quizzesPlayedInSession: number): Promise<void> {
  if (quizzesPlayedInSession < 2) return;
  if (!canShowInterstitialNow()) return;
  quizzesSinceLastInterstitial = 0;
  await showInterstitial();
}

export async function showRewardedAd(): Promise<boolean> {
  if (!isNative()) {
    lastRewardedAt = Date.now();
    return true;
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    const locale = getAdmobLocale();
    window.alert(getAdmobText(locale, 'offline'));
    return false;
  }

  try {
    await initAdMob();
    let ready = await prepareRewarded();
    if (!ready) {
      await new Promise((r) => setTimeout(r, 600));
      ready = await prepareRewarded();
    }
    if (!ready) {
      const locale = getAdmobLocale();
      window.alert(`${getAdmobText(locale, 'unavailable')}${lastAdError ? `\n(${lastAdError})` : ''}`);
      return false;
    }

    const rewarded = await new Promise<boolean>((resolve) => {
      let earned = false;
      let settled = false;
      const listeners: Array<{ remove: () => Promise<void> }> = [];

      const finish = async (result: boolean) => {
        if (settled) return;
        settled = true;
        await Promise.all(listeners.map((l) => l.remove()));
        resolve(result);
      };

      Promise.all([
        AdMob.addListener(RewardAdPluginEvents.Rewarded, () => {
          earned = true;
        }),
        AdMob.addListener(RewardAdPluginEvents.Dismissed, () => {
          void finish(earned);
        }),
        AdMob.addListener(RewardAdPluginEvents.FailedToShow, () => {
          void finish(false);
        }),
      ]).then((added) => {
        listeners.push(...added);
        AdMob.showRewardVideoAd().catch(() => void finish(false));
      });
    });

    if (rewarded) {
      lastRewardedAt = Date.now();
    }
    rewardedReady = false;
    void prepareRewarded();
    return rewarded;
  } catch (err) {
    rewardedReady = false;
    const msg = err instanceof Error ? err.message : String(err);
    const locale = getAdmobLocale();
    window.alert(`${getAdmobText(locale, 'openError')}: ${msg}`);
    return false;
  }
}

function getAdmobLocale(): AppLocale {
  try {
    const saved = JSON.parse(localStorage.getItem('biblia_desafio_save_v1') || '{}');
    return normalizeLocale(saved?.configuracoes?.idioma) ?? normalizeLocale(navigator.language) ?? 'pt-BR';
  } catch {
    return 'pt-BR';
  }
}
