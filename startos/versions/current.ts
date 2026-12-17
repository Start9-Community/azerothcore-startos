import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '16.0.0:9',
  releaseNotes: {
    en_US:
      'When Realm Address is unset, automatic selection skips the internal `startos.internal` entry and IPv6 addresses listed on the interface.',
    es_ES:
      'Si no se configura la dirección del reino, la selección automática omite la entrada interna `startos.internal` y las direcciones IPv6 de la interfaz.',
    de_DE:
      'Wenn keine Realm-Adresse festgelegt ist, überspringt die automatische Auswahl den internen Eintrag `startos.internal` und die IPv6-Adressen der Schnittstelle.',
    pl_PL:
      'Jeśli adres realmu nie jest ustawiony, automatyczny wybór pomija wewnętrzny wpis `startos.internal` oraz adresy IPv6 interfejsu.',
    fr_FR:
      "Si aucune adresse de royaume n'est définie, la sélection automatique ignore l'entrée interne `startos.internal` et les adresses IPv6 de l'interface.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
