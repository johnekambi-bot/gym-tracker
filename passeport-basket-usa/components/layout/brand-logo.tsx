import Image from "next/image";
import Link from "next/link";
import type { Brand } from "@/config/brands";

export function BrandLogo({ brand }: { brand: Brand }) {
  return (
    <Link href="/" className="font-heading flex items-center gap-2 text-lg font-bold">
      {brand.logo.src ? (
        <Image src={brand.logo.src} alt={brand.logo.alt} width={160} height={40} priority />
      ) : (
        <>
          <span
            aria-hidden
            className="bg-primary text-primary-foreground inline-flex size-8 items-center justify-center rounded-full text-sm"
          >
            {brand.shortName.charAt(0)}
          </span>
          <span className="sm:hidden">{brand.shortName}</span>
          <span className="hidden sm:inline">{brand.name}</span>
        </>
      )}
    </Link>
  );
}
