import clsx from "clsx";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import styles from "./button.module.scss";

type Appearance = {
  variant?: "primary" | "secondary";
  className?: string;
};

function buttonClassName(variant: Appearance["variant"], className?: string) {
  return clsx(styles.button, styles[variant ?? "primary"], className);
}

export function Button({
  variant,
  className,
  type = "button",
  ...props
}: Appearance & ComponentPropsWithoutRef<"button">) {
  return (
    <button
      {...props}
      type={type}
      className={buttonClassName(variant, className)}
    />
  );
}

export function ButtonLink({
  variant,
  className,
  ...props
}: Appearance & ComponentPropsWithoutRef<typeof Link>) {
  return <Link {...props} className={buttonClassName(variant, className)} />;
}

export function ButtonAnchor({
  variant,
  className,
  ...props
}: Appearance & ComponentPropsWithoutRef<"a"> & { href: string }) {
  return <a {...props} className={buttonClassName(variant, className)} />;
}
