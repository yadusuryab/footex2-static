// lib/ndjson-utils.ts
let shoesData: any[] = [];

// Helper function to convert _sanityAsset to proper image URL
const processImageUrl = (imageObject: any): string => {
  if (!imageObject || !imageObject._sanityAsset) {
    return '/images/placeholder.jpg';
  }
  
  const assetPath = imageObject._sanityAsset;
  // Extract filename from the path and create proper URL
  const filename = assetPath.replace('image@file://./images/', '');
  return `/data/images/${filename}`;
};

// Process a single shoe object to fix image URLs
const processShoeData = (shoe: any) => {
  if (shoe.images && Array.isArray(shoe.images)) {
    // Create a new images array with processed URLs
    const processedImages = shoe.images.map((image: any) => ({
      ...image,
      // Add both the processed URL and keep original for reference
      url: processImageUrl(image),
      asset: {
        url: processImageUrl(image) // Create asset.url for compatibility
      }
    }));
    
    return {
      ...shoe,
      images: processedImages
    };
  }
  
  return shoe;
};

export const loadNDJSONData = async (): Promise<any[]> => {
  if (shoesData.length === 0) {
    try {
      const response = await fetch('/data/data.ndjson');
      const text = await response.text();
      
      // Parse NDJSON and process image URLs
      shoesData = text
        .split('\n')
        .filter(line => line.trim() !== '')
        .map(line => JSON.parse(line))
        .map(shoe => processShoeData(shoe)); // Process each shoe
      
      console.log('Loaded and processed shoes data:', shoesData);
    } catch (error) {
      console.error('Error loading NDJSON data:', error);
      shoesData = [];
    }
  }
  return shoesData;
};

// Alternative: Load with backward compatibility (recommended)
export const loadNDJSONDataWithCompatibility = async (): Promise<any[]> => {
  if (shoesData.length === 0) {
    try {
      const response = await fetch('/data/data.ndjson');
      const text = await response.text();
      
      shoesData = text
        .split('\n')
        .filter(line => line.trim() !== '')
        .map(line => JSON.parse(line))
        .map(shoe => {
          // Process images for backward compatibility
          if (shoe.images && Array.isArray(shoe.images)) {
            const processedImages = shoe.images.map((image: any) => {
              // If it already has asset.url, keep it
              if (image.asset?.url) {
                return image;
              }
              
              // Otherwise process from _sanityAsset
              const imageUrl = processImageUrl(image);
              return {
                ...image,
                url: imageUrl,
                asset: {
                  url: imageUrl
                }
              };
            });
            
            return {
              ...shoe,
              images: processedImages
            };
          }
          
          return shoe;
        });
      
      console.log('Loaded shoes data with compatibility:', shoesData);
    } catch (error) {
      console.error('Error loading NDJSON data:', error);
      shoesData = [];
    }
  }
  return shoesData;
};

// Get image URL from any image object (handles both old and new structures)
export const getUniversalImageUrl = (imageObject: any): string => {
  if (!imageObject) return '/images/placeholder.jpg';
  
  // Try asset.url first (old structure)
  if (imageObject.asset?.url) {
    return imageObject.asset.url;
  }
  
  // Try _sanityAsset (new structure)
  if (imageObject._sanityAsset) {
    return processImageUrl(imageObject);
  }
  
  // Try direct url
  if (imageObject.url) {
    return imageObject.url;
  }
  
  return '/images/placeholder.jpg';
};