import ArtisticGalleryClient from "./ArtisticGalleryClient"

// Generate path parameters for static export
export async function generateStaticParams() {
  return [{ category: "Action" }]
}

export default function ActionGallery() {
  return <ArtisticGalleryClient />
}
