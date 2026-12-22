export async function loadImageBitmap(path: string): Promise<ImageBitmap> {
    const res = await fetch(new URL(path, import.meta.url))
    const blob = await res.blob()
    const imageBitmap = await createImageBitmap(blob)
    return imageBitmap
} 