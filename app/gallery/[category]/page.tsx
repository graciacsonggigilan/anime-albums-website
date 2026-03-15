// Directly import JSON data
import genresData from "../../../public/data/genres.json"
import CategoryGalleryClient from "./CategoryGalleryClient"

// Generate path parameters for static export
export async function generateStaticParams() {
  try {
    // Directly use imported JSON data
    const categories = Object.keys(genresData)

    // Generate path parameters for each category
    return categories.map((category) => ({
      category: category,
    }))
  } catch (error) {
    console.error("Error generating static params:", error)
    return []
  }
}

export default function CategoryGallery() {
  return <CategoryGalleryClient />
}
