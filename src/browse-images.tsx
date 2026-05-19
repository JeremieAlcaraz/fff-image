import {
  Grid,
  Icon,
  Color,
  ActionPanel,
  Action,
  Clipboard,
  showToast,
  Toast,
} from "@raycast/api";
import React, { useState, useEffect } from "react";
import { readdir } from "fs/promises";
import { homedir } from "os";
import { join } from "path";

interface ImageFile {
  name: string;
  path: string;
}

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif"];

export default function Command() {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  async function pasteImageAtCursor(imagePath: string) {
    try {
      await Clipboard.paste({ file: imagePath });
      await showToast({ style: Toast.Style.Success, title: "Image pasted" });
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Could not paste image",
        message: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }

  useEffect(() => {
    async function loadImages() {
      try {
        const picturesDir = join(homedir(), "Pictures");
        const files = await readdir(picturesDir);

        const imageFiles = files
          .filter((file) => {
            const ext = file.toLowerCase().slice(file.lastIndexOf("."));
            return IMAGE_EXTENSIONS.includes(ext);
          })
          .map((file) => ({
            name: file,
            path: join(picturesDir, file),
          }));

        setImages(imageFiles);
      } catch (error) {
        console.error("Error loading images:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadImages();
  }, []);

  return (
    <Grid
      columns={5}
      fit={Grid.Fit.Fill}
      searchBarPlaceholder="Search images..."
      isLoading={isLoading}
      throttle
    >
      {images.length === 0 ? (
        <Grid.EmptyView
          icon={{ source: Icon.Image, tintColor: Color.SecondaryText }}
          title="No Images Found"
          description="No images found in ~/Pictures"
        />
      ) : (
        images.map((image) => (
          <Grid.Item
            key={image.path}
            content={{ source: image.path }}
            title={image.name}
            actions={
              <ActionPanel>
                <Action
                  title="Paste Image at Cursor"
                  onAction={() => pasteImageAtCursor(image.path)}
                />
                <Action.CopyToClipboard
                  title="Copy Image"
                  content={{ file: image.path }}
                />
              </ActionPanel>
            }
          />
        ))
      )}
    </Grid>
  );
}
