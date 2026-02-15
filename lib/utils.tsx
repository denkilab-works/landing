import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function GradientTitle({ text }: { text: string }) {
  const words = text.split(" ");
  const lastWord = words.pop();
  return (
    <>
      {words.join(" ")} <span className="gradient-text">{lastWord}</span>
    </>
  );
}
