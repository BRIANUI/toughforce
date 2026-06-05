import { useState, useEffect } from "react";
import { ref as dbRef, onValue, set, remove } from "firebase/database";
import { ref as storageRef, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "./firebase";

export interface SiteImageSlot {
  key: string;
  label: string;
  defaultUrl: string;
  section: string;
}

export const SITE_IMAGE_SLOTS: SiteImageSlot[] = [
  { key: "hero_bg", label: "Hero Background", defaultUrl: "/images/hero-bg.png", section: "Home" },
  { key: "about_team", label: "Team Photo", defaultUrl: "/images/about-team.png", section: "Home & About" },
  { key: "service_manned_guarding", label: "Manned Guarding", defaultUrl: "/images/service-manned-guarding.png", section: "Services" },
  { key: "service_corporate", label: "Corporate Security", defaultUrl: "/images/service-corporate.png", section: "Services" },
  { key: "service_vip", label: "VIP Protection", defaultUrl: "/images/service-vip.png", section: "Services" },
];

export function useSiteImage(key: string): string {
  const slot = SITE_IMAGE_SLOTS.find((s) => s.key === key);
  const defaultUrl = slot?.defaultUrl ?? "";
  const [url, setUrl] = useState(defaultUrl);

  useEffect(() => {
    const r = dbRef(db, `site_images/${key}`);
    const unsub = onValue(r, (snapshot) => {
      const data = snapshot.val();
      setUrl(data?.url || defaultUrl);
    });
    return unsub;
  }, [key, defaultUrl]);

  return url;
}

export async function uploadSiteImage(key: string, file: File): Promise<string> {
  const path = `site-images/${key}/${Date.now()}-${file.name}`;
  const sRef = storageRef(storage, path);
  await uploadBytes(sRef, file);
  const url = await getDownloadURL(sRef);
  await set(dbRef(db, `site_images/${key}`), { url, updatedAt: Date.now() });
  return url;
}

export async function resetSiteImage(key: string): Promise<void> {
  await remove(dbRef(db, `site_images/${key}`));
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  createdAt: number;
}

export function useGallery(): GalleryImage[] {
  const [images, setImages] = useState<GalleryImage[]>([]);

  useEffect(() => {
    const r = dbRef(db, "gallery");
    const unsub = onValue(r, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const items = Object.entries(data).map(([id, val]) => ({
          id,
          ...(val as Omit<GalleryImage, "id">),
        }));
        items.sort((a, b) => b.createdAt - a.createdAt);
        setImages(items);
      } else {
        setImages([]);
      }
    });
    return unsub;
  }, []);

  return images;
}

export async function uploadGalleryImage(file: File, caption: string): Promise<void> {
  const id = `${Date.now()}`;
  const path = `gallery/${id}-${file.name}`;
  const sRef = storageRef(storage, path);
  await uploadBytes(sRef, file);
  const url = await getDownloadURL(sRef);
  await set(dbRef(db, `gallery/${id}`), { url, caption, createdAt: Date.now() });
}

export async function deleteGalleryImage(id: string): Promise<void> {
  await remove(dbRef(db, `gallery/${id}`));
}
