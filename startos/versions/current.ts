import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '#playerbots:16.0.0:11',
  releaseNotes: {
    en_US:
      'Automatic realm address selection skips `startos.internal` and IPv6 literals. Entering the world requires IPv4.',
    es_ES:
      'La selección automática de la dirección del reino omite `startos.internal` y las direcciones IPv6 literales. Para entrar en el mundo se requiere IPv4.',
    de_DE:
      'Die automatische Auswahl der Realm-Adresse überspringt `startos.internal` und IPv6-Literale. Für den Zugang zur Spielwelt ist IPv4 erforderlich.',
    pl_PL:
      'Automatyczny wybór adresu realmu pomija `startos.internal` i adresy IPv6 w postaci liczbowej. Wejście do świata gry wymaga IPv4.',
    fr_FR:
      'La sélection automatique de l’adresse du royaume ignore `startos.internal` et les adresses IPv6 littérales. L’accès au monde nécessite IPv4.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
    // Cross-flavor switch from the vanilla flavor (unflavored `16.x` versions).
    // No data movement is needed: the auth/world/character databases live in the
    // shared `main` volume and the fork's db-import applies its own schema on the
    // next boot (and creates acore_playerbots). Declared so StartOS offers the
    // in-place flavor switch.
    other: {
      ['^16']: {
        // vanilla -> playerbots
        up: async ({ effects }) => {},
        // playerbots -> vanilla: no-op by design. The acore_playerbots database
        // and any bot characters in acore_characters persist; the vanilla image
        // simply ignores them. They can be removed manually if desired.
        down: async ({ effects }) => {},
      },
    },
  },
}).satisfies('16.0.0:9')
