"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { useOrderForm, type OrderPlanKey } from "./OrderFormProvider";

type Props = Omit<HTMLMotionProps<"a">, "href" | "onClick"> & {
  href: string;
  planKey?: OrderPlanKey;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
};

export default function OrderFormTrigger({ href, planKey = "annual", onClick, children, ...props }: Props) {
  const { openOrderForm } = useOrderForm();
  return (
    <motion.a
      {...props}
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        event.preventDefault();
        openOrderForm(planKey);
      }}
    >
      {children}
    </motion.a>
  );
}
