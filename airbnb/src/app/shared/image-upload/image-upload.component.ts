import { HttpClient } from '@angular/common/http';
import { Component, inject, input, output, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroCamera } from '@ng-icons/heroicons/outline';
import { NgOptimizedImage } from "@angular/common";

interface CloudinaryResponse {
  secure_url: string
}

const CLOUDINARY_UPLOAD_PRESET = 'airbnb'
const CLOUDINARY_CLOUD_NAME = 'ds9embh9b'
@Component({
  selector: 'app-image-upload',
  imports: [NgIcon, NgOptimizedImage],
  viewProviders: [provideIcons({heroCamera})],
  templateUrl: './image-upload.component.html',
})
export class ImageUploadComponent {
  private http = inject(HttpClient)
  imageSrc = input<string>('')
  imageChange = output<string>()
  isUploading = signal(false)

  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (!file) return
    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET)

    this.isUploading.set(true)

    this.http.post<CloudinaryResponse>(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      formData,
      { withCredentials: false }
    ).subscribe({
      next: (res) => {
        console.log("image", res.secure_url)
        this.imageChange.emit(res.secure_url)
        this.isUploading.set(false)

      },
      error: (err) => {
        console.log("error", err)
        this.isUploading.set(false)
      }
    })


  }


}
