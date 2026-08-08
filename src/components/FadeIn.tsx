import { useRef, type CSSProperties, type ReactNode } from "react";
import { useInView } from "../hooks/useInView";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  style?: CSSProperties;
}

export default function FadeIn({ children, delay = 0, style = {} }: FadeInProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref);

  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView
          ? "translateY(0) scale(1) rotateX(0deg)"
          : "translateY(-70px) scale(0.94) rotateX(8deg)",
        filter: inView ? "blur(0px)" : "blur(6px)",
        transformOrigin: "top center",
        transformStyle: "preserve-3d",
        willChange: "transform, opacity, filter",
        transition: `opacity 0.8s cubic-bezier(0.34,1.56,0.64,1) ${delay}s, transform 0.8s cubic-bezier(0.34,1.56,0.64,1) ${delay}s, filter 0.6s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}


// import { useRef, type CSSProperties, type ReactNode } from "react";
// import { useInView } from "../hooks/useInView";

// interface FadeInProps {
//   children: ReactNode;
//   delay?: number;
//   style?: CSSProperties;
// }

// export default function FadeIn({ children, delay = 0, style = {} }: FadeInProps) {
//   const ref = useRef<HTMLDivElement | null>(null);
//   const inView = useInView(ref);

//   return (
//     <div
//       ref={ref}
//       style={{
//         opacity: inView ? 1 : 0,
//         transform: inView ? "translateY(0)" : "translateY(40px)",
//         transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
//         ...style,
//       }}
//     >
//       {children}
//     </div>
//   );
// }
