import Image from "next/image";
import { cn } from "@/lib/utils";

const DEFAULT_SIZE = "w-[64px] h-[64px] md:w-[76px] md:h-[76px] lg:w-[84px] lg:h-[84px] xl:w-[96px] xl:h-[96px]";

/**
 * One of the drawn icons that bob up and down beside a headline.
 *
 * The bob is a CSS animation, so it runs on the compositor and costs nothing while the
 * icon is hidden (the mobile and desktop rows are both in the page, one is display:none)
 * or off screen. It is off for visitors who ask for reduced motion.
 *
 * `interactive` adds the hover and press pop. It sits on its own wrapper because a CSS
 * animation owns the transform of the element it runs on.
 */
export function FloatingIcon({
    src,
    alt,
    className,
    size = DEFAULT_SIZE,
    interactive = false,
}: {
    src: string;
    alt: string;
    className?: string;
    size?: string;
    interactive?: boolean;
}) {
    return (
        <div className={cn("relative flex shrink-0 items-center justify-center animate-float motion-reduce:animate-none", size, className)}>
            <div
                className={cn(
                    "relative h-full w-full",
                    interactive &&
                        "transition-[transform,filter] duration-200 ease-out hover:scale-[1.08] hover:[filter:drop-shadow(0_8px_16px_rgba(0,0,0,0.1))] active:scale-[0.96]",
                )}
            >
                <div className="pointer-events-none relative h-full w-full">
                    {/* Small local WebP (about 25 KB), so there is nothing for the optimizer to do. */}
                    <Image src={src} alt={alt} fill sizes="96px" unoptimized className="object-contain" />
                </div>
            </div>
        </div>
    );
}
