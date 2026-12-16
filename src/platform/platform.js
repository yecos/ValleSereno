// Adaptador de plataforma (web / escritorio): guardado, logros, pantalla completa.
// Extraído de main.js sin cambios de lógica; nombres aún minificados.

const _e = window.valleDesktop,
  desktopAdapter = {
    name: _e ? "desktop" : "web",
    store: {
      get(l) {
        try {
          return _e?.store ? _e.store.get(l) : localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set(l, c) {
        try {
          _e?.store ? _e.store.set(l, c) : localStorage.setItem(l, c);
        } catch {}
      },
    },
    achievement(l) {
      try {
        _e?.achievement?.(l);
      } catch {}
    },
    fullscreen() {
      return _e?.fullscreen ? (_e.fullscreen(), !0) : !1;
    },
  };

export { desktopAdapter };
