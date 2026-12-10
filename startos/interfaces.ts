import { sdk } from './sdk'
import { i18n } from './i18n'
import {
  authHostId,
  authInterfaceId,
  authPort,
  worldHostId,
  worldInterfaceId,
  worldPort,
} from './utils'

const gameBinding = {
  protocol: null,
  transport: 'tcp',
  addSsl: null,
  secure: { ssl: false },
} as const

// WoW 3.3.5 uses a raw TCP protocol (not HTTP), so it cannot run over Tor.
// Both interfaces are p2p / LAN+clearnet only, like a game server.
export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  // Auth server, the address players put in realmlist.wtf.
  const authMulti = sdk.MultiHost.of(effects, authHostId)
  const authOrigin = await authMulti.bindPort(authPort, {
    ...gameBinding,
    preferredExternalPort: authPort,
  })
  const authInterface = sdk.createInterface(effects, {
    name: i18n('Auth Server'),
    id: authInterfaceId,
    description: i18n('WoW login server. Point realmlist.wtf at this address.'),
    type: 'p2p',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
  })
  const authReceipt = await authOrigin.export([authInterface])

  // World server, clients connect here after auth hands off the realm.
  const worldMulti = sdk.MultiHost.of(effects, worldHostId)
  const worldOrigin = await worldMulti.bindPort(worldPort, {
    ...gameBinding,
    preferredExternalPort: worldPort,
  })
  const worldInterface = sdk.createInterface(effects, {
    name: i18n('World Server'),
    id: worldInterfaceId,
    description: i18n('WoW game world server'),
    type: 'p2p',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
  })
  const worldReceipt = await worldOrigin.export([worldInterface])

  return [authReceipt, worldReceipt]
})
