import { LocalNotifications } from '@capacitor/local-notifications'

export async function notifyContribution() {
  const permission = await LocalNotifications.checkPermissions()
  const result = permission.display === 'granted'
    ? permission
    : await LocalNotifications.requestPermissions()

  if (result.display !== 'granted') return false

  await LocalNotifications.schedule({
    notifications: [{
      id: Math.floor(Date.now() % 2147483647),
      title: 'BikeSafe Ciclovia',
      body: 'Sua contribuição foi adicionada ao mapa colaborativo de mobilidade.',
      schedule: { at: new Date(Date.now() + 1000) }
    }]
  })
  return true
}
