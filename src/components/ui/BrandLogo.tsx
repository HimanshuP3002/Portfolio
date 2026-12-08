import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "flat" | "3d";
  showText?: boolean;
  className?: string;
}

export default function BrandLogo({
  variant = "flat",
  showText = true,
  className,
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <div
        className={cn(
          "relative shrink-0 transition-transform duration-300",
          "group-hover:scale-105",
          variant === "3d" ? "h-16 w-16" : "h-11 w-11",
        )}
      >
        <Image
          src={
            variant === "3d"
              ? "/images/branding/logo-3d.png"
              : "/images/branding/logo-flat.svg"
          }
          alt=""
          fill
          sizes={variant === "3d" ? "64px" : "44px"}
          className="object-contain"
        />
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className="font-display text-lg font-bold tracking-tight text-foreground">
            Himanshu
            <span className="text-primary">.</span>
          </span>

          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted">
            AI & Web Developer
          </span>
        </div>
      )}
    </Link>
  );
}
