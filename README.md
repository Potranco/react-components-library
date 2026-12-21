# React Components Library

Una librería de componentes reutilizables construida con React, Vite y Tailwind CSS.

## Instalación

Puedes instalar esta librería directamente desde GitHub en cualquier proyecto:

```bash
pnpm add github:Potranco/react-components-library
```

## Uso

### Importar componentes
La librería soporta importaciones individuales para asegurar un bundle ligero:

```tsx
import { App } from 'react-components-library/components/App';

function MyPage() {
  return <App />;
}
```

## Desarrollo

1. Clona el repositorio.
2. Instala las dependencias: `pnpm install`.
3. Para desarrollar, ejecuta: `pnpm dev`.
4. Para generar el build manualmente: `pnpm build`.

## Estructura
- `src/components/`: Aquí residen los componentes.
- `dist/`: Carpeta generada automáticamente con la librería compilada.
