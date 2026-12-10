import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type AvatarUser = {
  name?: string | null;
  image?: string | null;
};

function initials(name?: string | null) {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

/**
 * Profile picture with a letter fallback when the user has no image
 * (or the image fails to load).
 *
 * `unoptimized` is used on purpose: Google/GitHub avatars are remote URLs
 * and uploaded photos are data-urls, so we skip next/image optimization
 * instead of having to configure `images.remotePatterns`.
 */
export function UserAvatar({
  user,
  size = 36,
  className,
}: {
  user: AvatarUser;
  size?: number;
  className?: string;
}) {
  const [failed, setFailed] = React.useState(false);
  const showImage = Boolean(user.image) && !failed;

  if (!showImage) {
    return (
      <span
        aria-hidden="true"
        style={{ width: size, height: size, fontSize: Math.round(size * 0.4) }}
        className={cn(
          "flex shrink-0 select-none items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 font-semibold text-white",
          className,
        )}
      >
        {initials(user.name)}
      </span>
    );
  }

  return (
    <Image
      src={user.image as string}
      alt={user.name ? `${user.name}'s avatar` : "Profile picture"}
      width={size}
      height={size}
      unoptimized
      onError={() => setFailed(true)}
      style={{ width: size, height: size }}
      className={cn("shrink-0 rounded-full object-cover", className)}
    />
  );
}
