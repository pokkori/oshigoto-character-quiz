// RevenueCat integration stub
// ユーザーアクション: REVENUECAT_API_KEY を .env に設定後、react-native-purchases を npx expo install で追加

export const REVENUECAT_API_KEY_IOS = process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY ?? '';
export const REVENUECAT_API_KEY_ANDROID = process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY ?? '';

export const PRODUCT_IDS = {
  premium: 'oshigoto_premium_monthly',
  b2b: 'oshigoto_b2b_monthly',
} as const;

export async function initRevenueCat(): Promise<void> {
  // Platform.OS に応じてAPIキーを切り替え
  // const { Platform } = require('react-native');
  // const Purchases = require('react-native-purchases').default;
  // const apiKey = Platform.OS === 'ios' ? REVENUECAT_API_KEY_IOS : REVENUECAT_API_KEY_ANDROID;
  // if (!apiKey) return;
  // await Purchases.configure({ apiKey });
  console.log('[RevenueCat] init stub - set API key to enable');
}

export async function isPremiumUser(): Promise<boolean> {
  // const Purchases = require('react-native-purchases').default;
  // const customerInfo = await Purchases.getCustomerInfo();
  // return customerInfo.entitlements.active['premium'] !== undefined;
  return false;
}

export async function purchasePremium(): Promise<boolean> {
  // const Purchases = require('react-native-purchases').default;
  // const offerings = await Purchases.getOfferings();
  // if (!offerings.current) return false;
  // const pkg = offerings.current.monthly;
  // if (!pkg) return false;
  // const { customerInfo } = await Purchases.purchasePackage(pkg);
  // return customerInfo.entitlements.active['premium'] !== undefined;
  return false;
}

export async function restorePurchases(): Promise<boolean> {
  // const Purchases = require('react-native-purchases').default;
  // const customerInfo = await Purchases.restorePurchases();
  // return customerInfo.entitlements.active['premium'] !== undefined;
  return false;
}
