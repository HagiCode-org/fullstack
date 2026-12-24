import * as React from "react"
import { Button as PackageButton } from "@hagicode/ui/button"
import { cn } from "@/lib/utils"

// The package button shrinks to 95% while pressed and eases over 200ms. DESIGN.md has a pressed button only move down
// 1px ("Everything else stays still"), with the 150ms default, so those two are switched back here. Variants, sizes and
// the focus ring are the package's.
const flatPress =
  "motion-safe:active:not-aria-[haspopup]:scale-100 duration-150 ease-in-out active:duration-150 active:ease-in-out"

function Button({ className, ...props }: React.ComponentProps<typeof PackageButton>) {
  return <PackageButton className={cn(flatPress, className)} {...props} />
}

export { Button }
