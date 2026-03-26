import { Card } from './Card';

export default {
  title: 'MyUI/Card',
  component: Card,
};

export const Claro = {
  args: {
    title: 'Título Claro',
    children: 'Este es el cuerpo de la tarjeta en modo claro.',
    variant: 'light',
  },
};

export const Oscuro = {
  args: {
    title: 'Título Oscuro',
    children: 'Contenido elegante para modo oscuro.',
    variant: 'dark',
  },
};