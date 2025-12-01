export function getProductImage(product: any) {
    if (!product.local_images || product.local_images.length === 0) {
        return '/placeholder.jpg';
    }
    // Logic: Return the first image, formatted correctly
    const rawPath = product.local_images[0];
    const filename = rawPath.split('\\').pop()?.split('/').pop();
    return filename ? `/images/${filename}` : '/placeholder.jpg';
}

export function getAllProductImages(product: any) {
    if (!product.local_images || product.local_images.length === 0) {
        return ['/placeholder.jpg'];
    }
    return product.local_images.map((rawPath: string) => {
        const filename = rawPath.split('\\').pop()?.split('/').pop();
        return filename ? `/images/${filename}` : '/placeholder.jpg';
    });
}

export function getSlug(title: string) {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}
