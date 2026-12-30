"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Box, Chip, FormHelperText, IconButton, Typography } from "@mui/material";
import AddPhotoAlternateOutlinedIcon from "@mui/icons-material/AddPhotoAlternateOutlined";
import CloseIcon from "@mui/icons-material/Close";
import { ACCEPTED_IMAGE_TYPES, MAX_IMAGES, MAX_IMAGE_SIZE_MB } from "../../constants";
import { getProductImageUrl, shouldBypassProductImageOptimization } from "../../utils/productImageUrl";

interface ImageUploaderProps {
  value: File[];
  existingImages?: string[];
  onChange: (files: File[]) => void;
  onRemoveExisting?: (image: string) => void;
  error?: string;
  disabled?: boolean;
}

const fileKey = (file: File) => `${file.name}-${file.size}-${file.lastModified}`;

// Visually hidden but still focusable, so keyboard users can reach the file input.
const hiddenInputSx = {
  position: "absolute",
  width: 1,
  height: 1,
  opacity: 0,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
} as const;

function Thumbnail({ file, isCover, onRemove }: { file: File; isCover: boolean; onRemove: () => void }) {
  const [url, setUrl] = useState<string>();

  // Syncs with an external resource (a blob URL). The cleanup frees it, which also holds up under StrictMode.
  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    // The effect owns this external object URL and its cleanup.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  return (
    <Box
      component="li"
      sx={{
        position: "relative",
        width: 112,
        height: 112,
        borderRadius: 2,
        overflow: "hidden",
        border: 1,
        borderColor: "divider",
        bgcolor: "action.hover",
      }}
    >
      {url && <Image src={url} alt={file.name} fill sizes="112px" style={{ objectFit: "cover" }} />}
      {isCover && <Chip label="Cover" size="small" color="primary" sx={{ position: "absolute", left: 6, bottom: 6 }} />}
      <IconButton
        size="small"
        aria-label={`Remove ${file.name}`}
        onClick={onRemove}
        sx={{ position: "absolute", top: 4, right: 4, bgcolor: "background.paper", "&:hover": { bgcolor: "background.paper" } }}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </Box>
  );
}

export function ImageUploader({ value, existingImages = [], onChange, onRemoveExisting, error, disabled }: ImageUploaderProps) {
  const [dragging, setDragging] = useState(false);
  const isFull = value.length + existingImages.length >= MAX_IMAGES;

  const addFiles = (incoming: ArrayLike<File>) => {
    const existing = new Set(value.map(fileKey));
    const fresh = Array.from(incoming).filter((file) => !existing.has(fileKey(file)));
    onChange([...value, ...fresh].slice(0, MAX_IMAGES - existingImages.length));
  };

  return (
    <Box>
      <Box
        component="label"
        onDragOver={(e: React.DragEvent) => {
          e.preventDefault();
          if (!disabled && !isFull) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e: React.DragEvent) => {
          e.preventDefault();
          setDragging(false);
          if (!disabled && !isFull) addFiles(e.dataTransfer.files);
        }}
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0.5,
          p: 3,
          textAlign: "center",
          border: 2,
          borderStyle: "dashed",
          borderRadius: 2,
          borderColor: error ? "error.main" : dragging ? "primary.main" : "divider",
          bgcolor: dragging ? "action.hover" : "transparent",
          cursor: disabled || isFull ? "not-allowed" : "pointer",
          opacity: disabled || isFull ? 0.6 : 1,
          "&:focus-within": { outline: "2px solid", outlineColor: "primary.main", outlineOffset: 2 },
        }}
      >
        <Box
          component="input"
          type="file"
          multiple
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          disabled={disabled || isFull}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            if (e.target.files) addFiles(e.target.files);
            e.target.value = ""; // lets the same file be picked again after removing it
          }}
          sx={hiddenInputSx}
        />
        <AddPhotoAlternateOutlinedIcon color="primary" fontSize="large" />
        <Typography sx={{ fontWeight: 600 }}>
          {isFull ? `Maximum of ${MAX_IMAGES} photos reached` : "Drag photos here or click to browse"}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {value.length + existingImages.length} of {MAX_IMAGES} added
        </Typography>
      </Box>

      <FormHelperText error={Boolean(error)} sx={{ mx: 0 }}>
        {error ?? `JPG, PNG or WebP, up to ${MAX_IMAGE_SIZE_MB} MB each. The first photo is the cover.`}
      </FormHelperText>

      {value.length > 0 && (
        <Box component="ul" sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, listStyle: "none", m: 0, mt: 2, p: 0 }}>
          {value.map((file, index) => (
            <Thumbnail
              key={fileKey(file)}
              file={file}
              isCover={index === 0 && existingImages.length === 0}
              onRemove={() => onChange(value.filter((f) => f !== file))}
            />
          ))}
        </Box>
      )}

      {existingImages.length > 0 && (
        <Box component="ul" sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, listStyle: "none", m: 0, mt: 2, p: 0 }}>
          {existingImages.map((src, index) => (
            <Box
              component="li"
              key={src}
              sx={{ position: "relative", width: 112, height: 112, borderRadius: 2, overflow: "hidden", border: 1, borderColor: "divider" }}
            >
              <Image
                src={getProductImageUrl(src)}
                alt={`Existing photo ${index + 1}`}
                fill
                unoptimized={shouldBypassProductImageOptimization(src)}
                sizes="112px"
                style={{ objectFit: "cover" }}
              />
              {index === 0 && (
                <Chip label="Cover" size="small" color="primary" sx={{ position: "absolute", left: 6, bottom: 6 }} />
              )}
              <IconButton
                size="small"
                aria-label={`Remove existing photo ${index + 1}`}
                disabled={disabled}
                onClick={() => onRemoveExisting?.(src)}
                sx={{ position: "absolute", top: 4, right: 4, bgcolor: "background.paper", "&:hover": { bgcolor: "background.paper" } }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}