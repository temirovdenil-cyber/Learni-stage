"use client";

import Image from "next/image";
import { useState } from "react";

export default function ListingGallery({
images,
title,
}) {
const [selectedImage, setSelectedImage] = useState(
images[0]
);

return (
<div>

<div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white">

<Image
src={selectedImage}
alt={title}
fill
priority
sizes="(max-width: 1024px) 100vw, 65vw"
className="object-cover"
/>

</div>

<div className="mt-4 grid grid-cols-3 gap-3">

{images.map((image, index) => (

<button
key={`${image}-${index}`}
type="button"
onClick={() => setSelectedImage(image)}
className={`relative aspect-square overflow-hidden rounded-lg border-2 ${
selectedImage === image
? "border-[#007782]"
: "border-transparent"
}`}
>

<Image
src={image}
alt={`${title} - image ${index + 1}`}
fill
sizes="150px"
className="object-cover"
/>

</button>

))}

</div>

</div>
);
}