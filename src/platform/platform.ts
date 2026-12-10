// Capa de plataforma: aísla todo lo que cambia entre web, app de escritorio (Electron) y Steam.
// En escritorio, desktop/preload.cjs expone window.valleDesktop con guardado en archivo y Steamworks.
type DesktopBridge = {
  store?: { get(k: string): string | null; set(k: string, v: string): void };
  achievement?(id: string): void;
  fullscreen?(): void;
};
const desk: DesktopBridge | undefined = (window as any).valleDesktop;

export const PLATFORM = {
  name: desk ? 'desktop' : 'web',
  store: {
    get(k: string): string | null {
      try { return desk?.store ? desk.store.get(k) : localStorage.getItem(k); } catch { return null; }
    },
    set(k: string, v: string) {
      try { desk?.store ? desk.store.set(k, v) : localStorage.setItem(k, v); } catch { /* sin almacenamiento */ }
    }
  },
  /** Logros: en Steam se reflejan en el perfil del jugador. */
  achievement(id: string) { try { desk?.achievement?.(id); } catch { /* sin Steam */ } },
  /** Devuelve true si la plataforma manejó la pantalla completa. */
  fullscreen(): boolean { if (desk?.fullscreen) { desk.fullscreen(); return true; } return false; }
};
