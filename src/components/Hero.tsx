import { STATS } from "../data/constants";
import TerminalWindow from "./TerminalWindow";
import FallingTechWords from "./FallingTechWords";

interface HeroProps {
  scrollTo: (id: string) => void;
}

export default function Hero({ scrollTo }: HeroProps) {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        padding: "120px 5% 80px",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse 70% 60% at 60% 40%, rgba(47,111,237,0.20) 0%, transparent 70%)",
          animation: "drift 13s ease-in-out infinite alternate",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse 50% 40% at 20% 80%, rgba(0,194,255,0.14) 0%, transparent 60%)",
          animation: "drift 16s ease-in-out infinite alternate-reverse",
        }}
      />
      <FallingTechWords />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: 60,
          alignItems: "center",
        }}
        className="hero-grid"
      >
        <div style={{ maxWidth: 620 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(47,111,237,0.15)",
              border: "1px solid rgba(47,111,237,0.35)",
              borderRadius: 30,
              padding: "6px 18px",
              marginBottom: 28,
              animation: "heroRise 0.8s cubic-bezier(0.22,1,0.36,1) 0s backwards",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#00C2FF",
                display: "inline-block",
                animation: "pulse 1.8s infinite",
              }}
            />
            <span style={{ fontSize: 13, color: "#aaa", letterSpacing: 1 }}>Custom Software Development Services</span>
          </div>
          <h1
            style={{
              fontSize: "clamp(42px, 5.5vw, 68px)",
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: 24,
              letterSpacing: -1,
              animation: "heroRise 0.8s cubic-bezier(0.22,1,0.36,1) 0.12s backwards",
            }}
          >
            We Build
            <br />
            <span
              style={{
                background: "linear-gradient(135deg,#2F6FED,#00C2FF,#7C5CFF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "200%",
                animation: "gradmove 4s ease infinite",
              }}
            >
              Business Systems
            </span>
          </h1>
          <p
            style={{
              fontSize: 18,
              color: "#8b93a7",
              marginBottom: 40,
              lineHeight: 1.7,
              maxWidth: 520,
              animation: "heroRise 0.8s cubic-bezier(0.22,1,0.36,1) 0.24s backwards",
            }}
          >
            SYCS Soft Technologies designs and ships Inventory & POS systems, ERP systems, and e-commerce
            platforms that keep your business running without the friction.
          </p>
          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
              animation: "heroRise 0.8s cubic-bezier(0.22,1,0.36,1) 0.36s backwards",
            }}
          >
            <button className="btn-primary" onClick={() => scrollTo("services")}>
              Explore Services
            </button>
            <button className="btn-outline" onClick={() => scrollTo("portfolio")}>
              View Our Work
            </button>
          </div>
          <div
            style={{
              display: "flex",
              gap: 40,
              marginTop: 56,
              flexWrap: "wrap",
              animation: "heroRise 0.8s cubic-bezier(0.22,1,0.36,1) 0.48s backwards",
            }}
          >
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div style={{ fontSize: 28, fontWeight: 900, color: "#fff" }}>{stat.val}</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            animation:
              "heroRise 0.9s cubic-bezier(0.22,1,0.36,1) 0.2s backwards, float 5s ease-in-out 1.1s infinite alternate",
          }}
        >
          <TerminalWindow />
        </div>
      </div>
    </section>
  );
}

// import { STATS } from "../data/constants";
// import TerminalWindow from "./TerminalWindow";

// interface HeroProps {
//   scrollTo: (id: string) => void;
// }

// export default function Hero({ scrollTo }: HeroProps) {
//   return (
//     <section
//       id="home"
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         alignItems: "center",
//         position: "relative",
//         overflow: "hidden",
//         padding: "120px 5% 80px",
//       }}
//     >
//       <div
//         style={{
//           position: "absolute",
//           inset: 0,
//           background: "radial-gradient(ellipse 70% 60% at 60% 40%, rgba(47,111,237,0.20) 0%, transparent 70%)",
//           animation: "drift 13s ease-in-out infinite alternate",
//         }}
//       />
//       <div
//         style={{
//           position: "absolute",
//           inset: 0,
//           background: "radial-gradient(ellipse 50% 40% at 20% 80%, rgba(0,194,255,0.14) 0%, transparent 60%)",
//           animation: "drift 16s ease-in-out infinite alternate-reverse",
//         }}
//       />
//       <div
//         style={{
//           position: "relative",
//           zIndex: 2,
//           width: "100%",
//           display: "grid",
//           gridTemplateColumns: "1.1fr 1fr",
//           gap: 60,
//           alignItems: "center",
//         }}
//         className="hero-grid"
//       >
//         <div style={{ maxWidth: 620 }}>
//           <div
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               gap: 8,
//               background: "rgba(47,111,237,0.15)",
//               border: "1px solid rgba(47,111,237,0.35)",
//               borderRadius: 30,
//               padding: "6px 18px",
//               marginBottom: 28,
//               animation: "heroRise 0.8s cubic-bezier(0.22,1,0.36,1) 0s backwards",
//             }}
//           >
//             <span
//               style={{
//                 width: 8,
//                 height: 8,
//                 borderRadius: "50%",
//                 background: "#00C2FF",
//                 display: "inline-block",
//                 animation: "pulse 1.8s infinite",
//               }}
//             />
//             <span style={{ fontSize: 13, color: "#aaa", letterSpacing: 1 }}>Custom Software Development Services</span>
//           </div>
//           <h1
//             style={{
//               fontSize: "clamp(42px, 5.5vw, 68px)",
//               fontWeight: 900,
//               lineHeight: 1.1,
//               marginBottom: 24,
//               letterSpacing: -1,
//               animation: "heroRise 0.8s cubic-bezier(0.22,1,0.36,1) 0.12s backwards",
//             }}
//           >
//             We Build
//             <br />
//             <span
//               style={{
//                 background: "linear-gradient(135deg,#2F6FED,#00C2FF,#7C5CFF)",
//                 WebkitBackgroundClip: "text",
//                 WebkitTextFillColor: "transparent",
//                 backgroundSize: "200%",
//                 animation: "gradmove 4s ease infinite",
//               }}
//             >
//               Business Systems
//             </span>
//           </h1>
//           <p
//             style={{
//               fontSize: 18,
//               color: "#8b93a7",
//               marginBottom: 40,
//               lineHeight: 1.7,
//               maxWidth: 520,
//               animation: "heroRise 0.8s cubic-bezier(0.22,1,0.36,1) 0.24s backwards",
//             }}
//           >
//             SYCS Soft Technologies designs and ships Inventory & POS systems, ERP systems, and e-commerce
//             platforms that keep your business running without the friction.
//           </p>
//           <div
//             style={{
//               display: "flex",
//               gap: 16,
//               flexWrap: "wrap",
//               animation: "heroRise 0.8s cubic-bezier(0.22,1,0.36,1) 0.36s backwards",
//             }}
//           >
//             <button className="btn-primary" onClick={() => scrollTo("services")}>
//               Explore Services
//             </button>
//             <button className="btn-outline" onClick={() => scrollTo("portfolio")}>
//               View Our Work
//             </button>
//           </div>
//           <div
//             style={{
//               display: "flex",
//               gap: 40,
//               marginTop: 56,
//               flexWrap: "wrap",
//               animation: "heroRise 0.8s cubic-bezier(0.22,1,0.36,1) 0.48s backwards",
//             }}
//           >
//             {STATS.map((stat) => (
//               <div key={stat.label}>
//                 <div style={{ fontSize: 28, fontWeight: 900, color: "#fff" }}>{stat.val}</div>
//                 <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{stat.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "center",
//             animation:
//               "heroRise 0.9s cubic-bezier(0.22,1,0.36,1) 0.2s backwards, float 5s ease-in-out 1.1s infinite alternate",
//           }}
//         >
//           <TerminalWindow />
//         </div>
//       </div>
//     </section>
//   );
// }

