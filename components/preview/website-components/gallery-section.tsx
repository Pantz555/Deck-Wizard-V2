"use client"

import type React from "react"
import { EditableWrapper } from "@/components/cms/editable-wrapper"
import Image from "next/image"

interface ImageProps {
  id: number
  src: string
  alt: string
}

interface GallerySectionProps {
  title?: string
  images?: ImageProps[]
  state: any
  dispatch: React.Dispatch<any>
}

export function GallerySection({ title = "Gallery", images = [], state, dispatch }: GallerySectionProps) {
  return (
    <section className="w-full py-20 lg:py-24 bg-warm-white">
      <div className="container mx-auto px-4">
        <EditableWrapper
          elementId="gallery.title"
          isSelected={state.selectedElement === "gallery.title"}
          dispatch={dispatch}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-charcoal mb-12">{title}</h2>
        </EditableWrapper>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <EditableWrapper
              key={image.id}
              elementId={`gallery.image.${index}`}
              isSelected={state.selectedElement === `gallery.image.${index}`}
              dispatch={dispatch}
              className="aspect-square"
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                width={400}
                height={400}
                className="w-full h-full object-cover rounded-lg"
              />
            </EditableWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
