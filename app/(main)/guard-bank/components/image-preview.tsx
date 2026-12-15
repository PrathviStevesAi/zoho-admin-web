"use client";

import { useState, useEffect, useRef } from "react";
import { Eye, Loader2, ImageOff } from "lucide-react";

interface ImagePreviewProps {
  url: string;
  alt: string;
  fileName?: string;
  onResolvedUrl?: (resolvedUrl: string) => void;
}

const isHeicPath = (value?: string) => {
  if (!value) return false;
  const lower = value.toLowerCase();
  return lower.includes(".heic") || lower.includes(".heif");
};

const convertLocalHeicBlobToJpegUrl = async (blob: Blob): Promise<string> => {
  try {
    const heic2any = (await import("heic2any")).default;
    const convertedBlob = await heic2any({
      blob,
      toType: "image/jpeg",
      quality: 0.9,
    });
    const finalBlob = Array.isArray(convertedBlob) ? convertedBlob[0] : convertedBlob;
    return URL.createObjectURL(finalBlob);
  } catch (err: any) {
    const msg = String(err?.message || err || "");
    if (msg.toLowerCase().includes("already browser readable")) {
      return URL.createObjectURL(blob);
    }

    // Fall back to server-side heic-convert for modern iPhone HEIC profiles
    const proxyRes = await fetch("/api/proxy-image", {
      method: "POST",
      headers: { "Content-Type": blob.type || "image/heic" },
      body: blob,
    });
    if (!proxyRes.ok) {
      throw new Error(`Server HEIC conversion failed (${proxyRes.status})`);
    }
    const jpegBlob = await proxyRes.blob();
    return URL.createObjectURL(jpegBlob);
  }
};

export function ImagePreview({ url, alt, fileName, onResolvedUrl }: ImagePreviewProps) {
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const triedProxyRef = useRef(false);
  const onResolvedUrlRef = useRef(onResolvedUrl);
  onResolvedUrlRef.current = onResolvedUrl;

  useEffect(() => {
    let isMounted = true;
    let createdObjectUrl: string | null = null;
    triedProxyRef.current = false;

    const loadImg = async () => {
      setLoading(true);
      setHasError(false);

      try {
        const heicDetected = isHeicPath(url) || isHeicPath(fileName);
        const isRemote = url.startsWith("http://") || url.startsWith("https://");

        if (heicDetected && isRemote) {
          const proxyUrl = `/api/proxy-image?url=${encodeURIComponent(url)}`;
          triedProxyRef.current = true;
          if (isMounted) {
            setImgSrc(proxyUrl);
            onResolvedUrlRef.current?.(proxyUrl);
          }
          return;
        }

        if (heicDetected && !isRemote) {
          const res = await fetch(url);
          const blob = await res.blob();
          const objectUrl = await convertLocalHeicBlobToJpegUrl(blob);
          createdObjectUrl = objectUrl;
          if (isMounted) {
            setImgSrc(objectUrl);
            onResolvedUrlRef.current?.(objectUrl);
            setLoading(false);
          } else {
            URL.revokeObjectURL(objectUrl);
          }
          return;
        }

        if (isMounted) {
          setImgSrc(url);
          onResolvedUrlRef.current?.(url);
        }
      } catch (error) {
        console.warn("Unable to prepare image preview:", error);
        if (isMounted) {
          setImgSrc(null);
          setHasError(true);
          setLoading(false);
        }
      }
    };

    if (url) {
      loadImg();
    } else {
      setImgSrc(null);
      setLoading(false);
      setHasError(true);
    }

    return () => {
      isMounted = false;
      if (createdObjectUrl) {
        URL.revokeObjectURL(createdObjectUrl);
      }
    };
  }, [url, fileName]);

  const handleImgError = () => {
    const isRemote = url.startsWith("http://") || url.startsWith("https://");
    if (isRemote && !triedProxyRef.current) {
      triedProxyRef.current = true;
      const proxyUrl = `/api/proxy-image?url=${encodeURIComponent(url)}`;
      setImgSrc(proxyUrl);
      onResolvedUrlRef.current?.(proxyUrl);
      return;
    }
    setLoading(false);
    setHasError(true);
  };

  return (
    <div className="relative group w-full aspect-video rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
      {loading && !hasError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-1.5 bg-slate-100">
          <Loader2 className="w-6 h-6 text-[#0064cb] animate-spin" />
          {(isHeicPath(url) || isHeicPath(fileName)) && (
            <span className="text-[11px] font-medium text-slate-500">Loading HEIC...</span>
          )}
        </div>
      )}

      {hasError || !imgSrc ? (
        <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 text-slate-400 px-3 text-center">
          <ImageOff className="w-6 h-6 text-slate-400" />
          <span className="text-xs font-medium text-slate-500">Preview unavailable</span>
        </div>
      ) : (
        <>
          <img
            src={imgSrc}
            alt={alt}
            onLoad={() => setLoading(false)}
            onError={handleImgError}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <a
            href={imgSrc}
            target="_blank"
            rel="noreferrer"
            className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity font-semibold gap-1 text-sm rounded-xl"
          >
            <Eye className="w-4 h-4" /> View Full
          </a>
        </>
      )}
    </div>
  );
}
