"use client";
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter(Boolean).join(" ");
}

const mask = "-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude";
const fg = (a: number) => `oklch(from var(--foreground) l c h/${a}%)`;
const bg = (a: number) => `oklch(from var(--background) l c h/${a}%)`;
const ease = "var(--anim-time) var(--anim-ease)";

const glassButtonStyles = `
@property --angle-1{syntax:"<angle>";inherits:false;initial-value:-75deg}
@property --angle-2{syntax:"<angle>";inherits:false;initial-value:-45deg}
.glass-button-wrap{--anim-time:.4s;--anim-ease:cubic-bezier(.25,1,.5,1);--border-width:clamp(1px,.0625em,4px);z-index:2;transform-style:preserve-3d;transition:transform ${ease};position:relative}
.glass-button-wrap:has(.glass-button:active){transform:rotateX(25deg)}
.glass-button-shadow{--cut:2em;width:calc(100% + var(--cut));height:calc(100% + var(--cut));top:calc(0% - var(--cut)/2);left:calc(0% - var(--cut)/2);filter:blur(clamp(2px,.125em,12px));transition:filter ${ease};pointer-events:none;position:absolute}
.glass-button-shadow:after{content:"";position:absolute;width:calc(100% - var(--cut) - .25em);height:calc(100% - var(--cut) - .25em);top:calc(var(--cut) - .5em);left:calc(var(--cut) - .875em);padding:.125em;box-sizing:border-box;border-radius:9999px;background:linear-gradient(180deg,${fg(20)},${fg(10)});transition:all ${ease};${mask}}
.glass-button{-webkit-tap-highlight-color:transparent;backdrop-filter:blur(clamp(1px,.125em,4px));transition:all ${ease};background:linear-gradient(-75deg,${bg(5)},${bg(20)},${bg(5)});box-shadow:inset 0 .125em .125em ${fg(5)},inset 0 -.125em .125em ${bg(50)},0 .25em .125em -.125em ${fg(20)},0 0 .1em .25em inset ${bg(20)}}
.glass-button:hover{transform:scale(.975);backdrop-filter:blur(.01em);box-shadow:inset 0 .125em .125em ${fg(5)},inset 0 -.125em .125em ${bg(50)},0 .15em .05em -.1em ${fg(25)},0 0 .05em .1em inset ${bg(50)}}
.glass-button-text{color:${fg(90)};text-shadow:0 .25em .05em ${fg(10)};transition:all ${ease}}
.glass-button:hover .glass-button-text{text-shadow:.025em .025em .025em ${fg(12)}}
.glass-button-text:after{content:"";display:block;position:absolute;width:calc(100% - var(--border-width));height:calc(100% - var(--border-width));top:calc(var(--border-width)/2);left:calc(var(--border-width)/2);box-sizing:border-box;border-radius:9999px;overflow:clip;z-index:3;mix-blend-mode:screen;pointer-events:none;background:linear-gradient(var(--angle-2),transparent 0%,${bg(50)} 40% 50%,transparent 55%);background-size:200% 200%;background-position:0%;transition:background-position calc(var(--anim-time)*1.25) var(--anim-ease),--angle-2 calc(var(--anim-time)*1.25) var(--anim-ease)}
.glass-button:hover .glass-button-text:after{background-position:25%}
.glass-button:active .glass-button-text:after{--angle-2:-15deg;background-position:50% 15%}
.glass-button:after{content:"";position:absolute;z-index:1;width:calc(100% + var(--border-width));height:calc(100% + var(--border-width));top:calc(0% - var(--border-width)/2);left:calc(0% - var(--border-width)/2);padding:var(--border-width);box-sizing:border-box;border-radius:9999px;background:conic-gradient(from var(--angle-1) at 50% 50%,${fg(50)} 0%,transparent 5% 40%,${fg(50)} 50%,transparent 60% 95%,${fg(50)} 100%),linear-gradient(180deg,${bg(50)},${bg(50)});box-shadow:inset 0 0 0 calc(var(--border-width)/2) ${bg(50)};transition:all ${ease},--angle-1 .5s ease;${mask}}
.glass-button:hover:after{--angle-1:-125deg}
.glass-button:active:after{--angle-1:-75deg}
.glass-button-wrap:has(.glass-button:hover) .glass-button-shadow{filter:blur(clamp(2px,.0625em,6px))}
.glass-button-wrap:has(.glass-button:hover) .glass-button-shadow:after{top:calc(var(--cut) - .875em)}
.glass-button-wrap:has(.glass-button:active) .glass-button-shadow:after{top:calc(var(--cut) - .5em);opacity:.75}
@media (hover:none) and (pointer:coarse){.glass-button:after,.glass-button:hover:after{--angle-1:-75deg}.glass-button .glass-button-text:after{--angle-2:-45deg}}
`;

const glassButtonVariants = cva("relative isolate cursor-pointer rounded-full transition-all", {
  variants: { size: { default: "text-base font-medium", sm: "text-sm font-medium", lg: "text-lg font-medium", icon: "h-10 w-10" } },
  defaultVariants: { size: "default" },
});

const glassButtonTextVariants = cva("glass-button-text relative block select-none tracking-tighter", {
  variants: { size: { default: "px-6 py-3.5", sm: "px-4 py-2", lg: "px-8 py-4", icon: "flex h-10 w-10 items-center justify-center" } },
  defaultVariants: { size: "default" },
});

export interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof glassButtonVariants> {
  contentClassName?: string;
}

const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, children, size, contentClassName, ...props }, ref) => (
    <>
      <style dangerouslySetInnerHTML={{ __html: glassButtonStyles }} />
      <div className={cn("glass-button-wrap cursor-pointer rounded-full", className)}>
        <button className={cn("glass-button", glassButtonVariants({ size }))} ref={ref} {...props}>
          <span className={cn(glassButtonTextVariants({ size }), contentClassName)}>{children}</span>
        </button>
        <div className="glass-button-shadow rounded-full" />
      </div>
    </>
  ),
);
GlassButton.displayName = "GlassButton";

export { GlassButton, glassButtonVariants };
export default GlassButton;
