import {
  faCoffee,
  faHome,
  faBuildingColumns,
  faCartShopping,
  faTv,
  faGasPump,
  faBox,
  faMoneyBillWave,
  faLeaf,
  faCar,
  IconDefinition
} from '@fortawesome/free-solid-svg-icons';

export const iconMap: Record<string, IconDefinition> = {
  coffee: faCoffee,
  home: faHome,
  'building-columns': faBuildingColumns,
  'cart-shopping': faCartShopping,
  tv: faTv,
  'gas-pump': faGasPump,
  box: faBox,
  'money-bill-wave': faMoneyBillWave,
  leaf: faLeaf,
  car: faCar,
};

export function getIcon(iconName: string): IconDefinition {
  return iconMap[iconName] || faBox;
}
