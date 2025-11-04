"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import { isProductInCart } from "@/lib/cart";
import ImageCard from "../ui/image-card";

// Helper function to extract image URL from NDJSON structure
const getImageUrlFromNDJSON = (imageObject: any): string => {
  if (!imageObject) return "/placeholder-image.jpg";
  
  // Handle NDJSON structure with _sanityAsset
  if (imageObject._sanityAsset) {
    const assetPath = imageObject._sanityAsset;
    const filename = assetPath.replace('image@file://./images/', '');
    return `/data/images/${filename}`;
  }
  
  // Fallback for old structure
  if (imageObject.asset?.url) {
    return imageObject.asset.url;
  }
  
  return "/placeholder-image.jpg";
};

export default function ProductCard2({
  product,
  className = "",
  noLink = true,
  ybg = true,
  onClick,
}: any) {
  const { _id, productName, shoeBrand, offerPrice, category, images, price } = product;
  const [isInCart, setIsInCart] = React.useState(false);

  React.useEffect(() => {
    setIsInCart(isProductInCart(_id));
    const handleCartUpdate = () => setIsInCart(isProductInCart(_id));
    window.addEventListener("cartUpdated", handleCartUpdate);
    return () => window.removeEventListener("cartUpdated", handleCartUpdate);
  }, [_id]);

  // Use the helper function to get the image URL
  const imageUrl = images && images.length > 0 
    ? getImageUrlFromNDJSON(images[0]) 
    : "/placeholder-image.jpg";

  const cardContent = (
    <div onClick={noLink ? onClick : undefined}>
      <ImageCard
        caption={`${productName}`}
        price={price}
        offerprice={offerPrice}
        imageUrl={imageUrl}
        className={className}
        ybg={ybg}
      />
    </div>
  );

  return noLink ? cardContent : <Link href={`/p/${_id}`}>{cardContent}</Link>;
}