"use client";

import { useState } from "react";
import Image from "next/image";
import { Box, ButtonBase, Stack } from "@mui/material";
import { getProductImageUrl, shouldBypassProductImageOptimization } from "../../utils/productImageUrl";

interface ImageGalleryProps {
  images: string[];
  title: string;
}

export function ImageGallery({ images, title }: ImageGalleryProps) {
  const [active, setActive] = useState(0);

  if (!images.length) {
    return <Box sx={{ width: "100%", maxWidth: 720, aspectRatio: "16 / 9", bgcolor: "action.hover", borderRadius: 2 }} />;
  }

  return (
    <Stack spacing={1.5}>
      <Box
        sx={{
          position: "relative",
          width: "100%",
          maxWidth: 720,
          aspectRatio: "16 / 9",
          borderRadius: 2,
          overflow: "hidden",
          bgcolor: "action.hover",
          border: 1,
          borderColor: "divider",
        }}
      >
        <Image
          key={images[active]}
          src={getProductImageUrl(images[active])}
          alt={`${title}, photo ${active + 1} of ${images.length}`}
          fill
          unoptimized={shouldBypassProductImageOptimization(images[active])}
          priority={active === 0}
          sizes="(max-width: 900px) 100vw, 60vw"
          style={{ objectFit: "cover" }}
        />
      </Box>

      {images.length > 1 && (
        <Stack direction="row" spacing={1} role="group" aria-label="Product photos" sx={{ overflowX: "auto", pb: 0.5 }}>
          {images.map((src, index) => (
            <ButtonBase
              key={src}
              onClick={() => setActive(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={index === active}
              sx={{
                position: "relative",
                flex: "0 0 88px",
                aspectRatio: "4 / 3",
                borderRadius: 1.5,
                overflow: "hidden",
                border: 2,
                borderColor: index === active ? "primary.main" : "transparent",
                opacity: index === active ? 1 : 0.75,
              }}
            >
              <Image
                src={getProductImageUrl(src)}
                alt=""
                fill
                unoptimized={shouldBypassProductImageOptimization(src)}
                sizes="88px"
                style={{ objectFit: "cover" }}
              />
            </ButtonBase>
          ))}
        </Stack>
      )}
    </Stack>
  );
}