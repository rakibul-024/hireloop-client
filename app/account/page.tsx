"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Loader2,
  Mail,
  Save,
  Trash2,
  UserRound,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { UserAvatar } from "@/components/user-avatar";
import { cn } from "@/lib/utils";

const inputClass =
  "h-11 w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-violet-500/60 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/20";

const labelClass = "mb-1.5 block text-xs font-medium text-zinc-400";

const primaryButtonClass =
  "flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#585df2] px-5 text-sm font-medium text-white transition-colors hover:bg-[#494ee0] disabled:pointer-events-none disabled:opacity-60";

const secondaryButtonClass =
  "flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.07] disabled:pointer-events-none disabled:opacity-60";

type Notice = { kind: "ok" | "error"; text: string } | null;

function NoticeBar({ notice }: { notice: Notice }) {
  if (!notice) return null;

  return (
    <p
      role="status"
      className={cn(
        "flex items-start gap-2 rounded-lg border px-3 py-2 text-xs leading-relaxed",
        notice.kind === "ok"
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
          : "border-red-500/30 bg-red-500/10 text-red-300",
      )}
    >
      {notice.kind === "ok" ? (
        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0" />
      ) : (
        <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
      )}
      <span>{notice.text}</span>
    </p>
  );
}

/**
 * Turn a picked image into a small (max 256px) webp data-url so it can be
 * stored on the user document without any file-storage service.
 */
function readImageAsDataUrl(file: File, maxSide = 256): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.onload = () => {
      const source = reader.result as string;
      const image = new Image();

      image.onerror = () => reject(new Error("That file is not a valid image."));
      image.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
        const width = Math.max(1, Math.round(image.width * scale));
        const height = Math.max(1, Math.round(image.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");
        if (!context) {
          resolve(source);
          return;
        }

        context.drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL("image/webp", 0.85));
      };

      image.src = source;
    };

    reader.readAsDataURL(file);
  });
}

type AccountUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
};

/**
 * The editable form. The parent renders it with `key={user.id}`, so the
 * fields are seeded from the session on mount and a background session
 * refresh can never wipe what the user is typing.
 */
function AccountForm({ user }: { user: AccountUser }) {
  const [name, setName] = React.useState(user.name ?? "");
  const [email, setEmail] = React.useState(user.email ?? "");

  const [nameBusy, setNameBusy] = React.useState(false);
  const [nameNotice, setNameNotice] = React.useState<Notice>(null);

  const [photoBusy, setPhotoBusy] = React.useState(false);
  const [photoNotice, setPhotoNotice] = React.useState<Notice>(null);

  const [emailBusy, setEmailBusy] = React.useState(false);
  const [emailNotice, setEmailNotice] = React.useState<Notice>(null);

  async function handleSaveName(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (nameBusy) return;

    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setNameNotice({ kind: "error", text: "Name must be at least 2 characters." });
      return;
    }

    setNameBusy(true);
    setNameNotice(null);

    const { error } = await authClient.updateUser({ name: trimmed });

    setNameBusy(false);
    setNameNotice(
      error
        ? { kind: "error", text: error.message || "Could not save your name." }
        : { kind: "ok", text: "Name updated." },
    );
    if (!error) setName(trimmed);
  }

  async function handlePhotoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // Reset so the same file can be picked again later.
    event.target.value = "";
    if (!file || photoBusy) return;

    if (!file.type.startsWith("image/")) {
      setPhotoNotice({ kind: "error", text: "Please choose an image file." });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoNotice({ kind: "error", text: "Image must be smaller than 5 MB." });
      return;
    }

    setPhotoBusy(true);
    setPhotoNotice(null);

    try {
      const image = await readImageAsDataUrl(file);
      const { error } = await authClient.updateUser({ image });
      setPhotoNotice(
        error
          ? { kind: "error", text: error.message || "Could not update your picture." }
          : { kind: "ok", text: "Profile picture updated." },
      );
    } catch (err) {
      setPhotoNotice({
        kind: "error",
        text: err instanceof Error ? err.message : "Could not update your picture.",
      });
    } finally {
      setPhotoBusy(false);
    }
  }

  async function handleRemovePhoto() {
    if (photoBusy) return;
    setPhotoBusy(true);
    setPhotoNotice(null);

    const { error } = await authClient.updateUser({ image: null });

    setPhotoBusy(false);
    setPhotoNotice(
      error
        ? { kind: "error", text: error.message || "Could not remove your picture." }
        : { kind: "ok", text: "Profile picture removed." },
    );
  }

  async function handleSaveEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (emailBusy) return;

    const trimmed = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      setEmailNotice({ kind: "error", text: "Enter a valid email address." });
      return;
    }

    setEmailBusy(true);
    setEmailNotice(null);

    try {
      const response = await fetch("/api/account/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = (await response.json().catch(() => null)) as {
        error?: string;
        email?: string;
      };

      if (!response.ok) {
        setEmailNotice({
          kind: "error",
          text: data?.error || "Could not update your email.",
        });
        return;
      }

      setEmailNotice({ kind: "ok", text: "Email updated." });
      // Reload so the navbar menu shows the new address too.
      window.setTimeout(() => window.location.reload(), 900);
    } catch {
      setEmailNotice({ kind: "error", text: "Could not update your email." });
    } finally {
      setEmailBusy(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-2xl font-semibold tracking-tight text-white">My Account</h1>
      <p className="mt-1.5 text-sm text-zinc-500">
        Manage your profile picture, name and email address.
      </p>

      {/* Profile picture */}
      <section className="mt-8 rounded-2xl border border-white/10 bg-[#141418] p-6">
        <h2 className="text-sm font-semibold text-white">Profile picture</h2>
        <p className="mt-1 text-xs text-zinc-500">
          JPG, PNG or WEBP up to 5 MB. It is resized to 256px before saving.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-5">
          <UserAvatar user={user} size={80} />
          <div className="flex flex-wrap gap-3">
            <label
              className={cn(
                primaryButtonClass,
                photoBusy && "pointer-events-none opacity-60",
              )}
            >
              {photoBusy ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Camera className="size-4" />
              )}
              {user.image ? "Change picture" : "Upload picture"}
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handlePhotoChange}
              />
            </label>

            {user.image ? (
              <button
                type="button"
                onClick={handleRemovePhoto}
                disabled={photoBusy}
                className={secondaryButtonClass}
              >
                <Trash2 className="size-4" />
                Remove
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-4">
          <NoticeBar notice={photoNotice} />
        </div>
      </section>

      {/* Name */}
      <section className="mt-5 rounded-2xl border border-white/10 bg-[#141418] p-6">
        <h2 className="text-sm font-semibold text-white">Full name</h2>

        <form onSubmit={handleSaveName} className="mt-4">
          <label htmlFor="account-name" className={labelClass}>
            Name
          </label>
          <div className="relative">
            <UserRound className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-zinc-500" />
            <input
              id="account-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={cn(inputClass, "pl-10")}
            />
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <NoticeBar notice={nameNotice} />
            <button type="submit" disabled={nameBusy} className={primaryButtonClass}>
              {nameBusy ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Save className="size-4" />
              )}
              Save name
            </button>
          </div>
        </form>
      </section>

      {/* Email */}
      <section className="mt-5 rounded-2xl border border-white/10 bg-[#141418] p-6">
        <h2 className="text-sm font-semibold text-white">Email address</h2>
        <p className="mt-1 text-xs text-zinc-500">
          Used to sign in to your HireLoop account.
        </p>

        <form onSubmit={handleSaveEmail} className="mt-4">
          <label htmlFor="account-email" className={labelClass}>
            Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-zinc-500" />
            <input
              id="account-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={cn(inputClass, "pl-10")}
            />
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <NoticeBar notice={emailNotice} />
            <button type="submit" disabled={emailBusy} className={primaryButtonClass}>
              {emailBusy ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Save className="size-4" />
              )}
              Save email
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

/**
 * /account — "My Account".
 *
 * This wrapper owns the session: it shows a loader while the session is
 * resolving, redirects to /sign-in when nobody is signed in, and only then
 * mounts the form (keyed by user id so the fields start from the session).
 */
export default function AccountPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  // Not signed in? Send the visitor to the sign-in page.
  React.useEffect(() => {
    if (!isPending && !session) {
      router.replace("/sign-in");
    }
  }, [isPending, session, router]);

  if (isPending || !session?.user) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
        <Loader2 className="size-6 animate-spin text-zinc-500" />
      </main>
    );
  }

  return <AccountForm key={session.user.id} user={session.user} />;
}
