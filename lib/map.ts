import { siteConfig } from "@/lib/site-config";

const { longitude, latitude } = siteConfig.coordinates;

/** Точка на карте Яндекса */
export function getYandexMapUrl() {
  const query = encodeURIComponent(siteConfig.fullAddress);
  return `https://yandex.ru/maps/?text=${query}&ll=${longitude},${latitude}&z=17&l=map`;
}

/** Построить маршрут в Яндекс.Картах */
export function getYandexRouteUrl() {
  return `https://yandex.ru/maps/?rtext=~${latitude},${longitude}&rtt=auto`;
}

/** Виджет карты для встраивания */
export function getYandexMapWidgetUrl() {
  return `https://yandex.ru/map-widget/v1/?ll=${longitude},${latitude}&z=16&pt=${longitude},${latitude},pm2rdm`;
}
