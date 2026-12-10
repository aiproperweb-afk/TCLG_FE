"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { eventGalleryContent, type EventGalleryContent } from "@/content/events/gallery.content";

type Picture = EventGalleryContent["images"][number];

/** Eight pictures fill one Figma mosaic: big square, two small + wide, then small/small, tall middle, tall right. */
const BLOCK_SIZE = 8;

export function EventGallery({ content = eventGalleryContent }: { content?: EventGalleryContent }) {
  const blocks: Picture[][] = [];
  for (let i = 0; i < content.images.length; i += BLOCK_SIZE) blocks.push(content.images.slice(i, i + BLOCK_SIZE));
  const [visible, setVisible] = useState(1);

  return (
    <section className="container-site flex flex-col items-center gap-6 pb-16 md:pb-[72px]">
      {blocks.slice(0, visible).map((images, i) =>
        images.length === BLOCK_SIZE ? <Mosaic key={i} images={images} /> : <SimpleGrid key={i} images={images} />,
      )}
      {visible < blocks.length && (
        <Button onClick={() => setVisible((v) => v + 1)} className="mt-10">
          {content.loadMoreLabel || "Load More"}
        </Button>
      )}
    </section>
  );
}

function Tile({ picture, className }: { picture: Picture; className: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[12px] ${className}`}>
      <Image quality={90}
        src={picture.src}
        alt={picture.alt}
        fill
        sizes="(min-width:1024px) 600px, 100vw"
        className="object-cover transition-transform duration-700 hover:scale-105"
      />
    </div>
  );
}

function SimpleGrid({ images }: { images: Picture[] }) {
  return (
    <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((picture, i) => (
        <Tile key={i} picture={picture} className="aspect-[4/3]" />
      ))}
    </div>
  );
}

function Mosaic({ images }: { images: Picture[] }) {
  const [big, a, b, wide, s1, s2, mid, tall] = images;
  return (
    <div className="grid w-full gap-6">
      <div className="grid gap-6 md:grid-cols-[578fr_694fr]">
        <Tile picture={big} className="aspect-square" />
        <div className="grid grid-rows-2 gap-6">
          <div className="grid grid-cols-2 gap-6">
            <Tile picture={a} className="aspect-[335/277] md:aspect-auto" />
            <Tile picture={b} className="aspect-[335/277] md:aspect-auto" />
          </div>
          <Tile picture={wide} className="aspect-[694/277] md:aspect-auto" />
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-[277fr_574fr_397fr]">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-1 md:grid-rows-2">
          <Tile picture={s1} className="aspect-square" />
          <Tile picture={s2} className="aspect-square" />
        </div>
        <Tile picture={mid} className="aspect-[574/578]" />
        <Tile picture={tall} className="aspect-[397/578]" />
      </div>
    </div>
  );
}
