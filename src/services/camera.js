import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'

export async function takePhoto() {
  const photo = await Camera.getPhoto({
    quality: 80,
    allowEditing: false,
    resultType: CameraResultType.DataUrl,
    source: CameraSource.Camera
  })
  return photo.dataUrl
}
