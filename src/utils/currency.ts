export const CBE_USD_TO_ETB_SELLING = 154.64;
export const CBE_USD_TO_ETB_SELLING_DATE = '2026-02-02';
export const CBE_USD_TO_ETB_SOURCE = 'banksethiopia.com';

export function usdToEtb(usdAmount: number): number {
  return usdAmount * CBE_USD_TO_ETB_SELLING;
}

export function formatEtbFromUsd(usdAmount: number): string {
  return formatEtbAmount(usdToEtb(usdAmount));
}

export function formatEtbAmount(etbAmount: number): string {
  return `ETB ${Math.round(etbAmount).toLocaleString()}`;
}
