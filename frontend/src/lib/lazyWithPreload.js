import React from 'react';

// Componentes cargados a pedido (como React.lazy) que además se pueden precargar.
//
// Por qué: react-snap guarda cada página ya dibujada. Al abrirla, si React empezaba a dibujar antes de tener el
// código de esa página, mostraba la espera (en blanco) en lugar del HTML prearmado: en un celular con 4G lento
// la página se veía a los 2,5 s, quedaba en blanco y volvía recién a los 10 s (medido el 8-dic-2026).
//
// Cómo: durante el prerender se anota qué piezas usó cada página (usedLazyIds, que react-snap guarda en el HTML
// como window.__LAZY__). En la visita se descargan primero esas piezas (preloadUsed) y recién después React dibuja
// la página de una sola vez, ya con todo el código, sin pasar por la espera.

const registry = {};
const used = new Set();

export const lazyWithPreload = (id, factory) => {
  let Loaded = null;
  let promise = null;
  const load = () => {
    if (!promise) {
      promise = factory().then((module) => {
        Loaded = module.default;
        return module;
      });
    }
    return promise;
  };
  const Lazy = React.lazy(load);

  const Preloadable = (props) => {
    used.add(id);
    // Se decide una sola vez por montaje: si cambiara de Lazy al componente directo, React lo desmontaría y
    // se perdería lo que el visitante haya escrito (por ejemplo, en el formulario de contacto).
    const [Component] = React.useState(() => Loaded || Lazy);
    return React.createElement(Component, props);
  };
  Preloadable.displayName = `Preloadable(${id})`;
  Preloadable.preload = load;
  registry[id] = Preloadable;
  return Preloadable;
};

export const usedLazyIds = () => [...used];

// Las piezas anidadas (por ejemplo, las secciones del inicio) se registran cuando carga el módulo de su página,
// por eso se repite en vueltas hasta que no queda nada por cargar.
export const preloadUsed = async (ids = []) => {
  const pending = new Set(ids);
  for (let round = 0; round < 5 && pending.size > 0; round += 1) {
    const ready = [...pending].filter((id) => registry[id]);
    if (ready.length === 0) break;
    // eslint-disable-next-line no-await-in-loop
    await Promise.all(ready.map((id) => registry[id].preload().catch(() => null)));
    ready.forEach((id) => pending.delete(id));
  }
};
