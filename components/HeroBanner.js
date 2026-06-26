"use client";
import { useState, useEffect } from "react";

const ACCENT_COLORS = ["#e47911","#4fc3f7","#f48fb1","#81c784"];

const tickerDefault = [
  "Best Deals on Electronics",
  "Honest Reviews — No Fluff",
  "Tested, Compared, Decided",
  "Up to 80% Off Top Brands",
];

function calcDiscount(p) {
  if (!p.originalPrice || !p.amazonPrice) return null;
  const orig = parseFloat(p.originalPrice.replace(/[^0-9.]/g, ""));
  const curr = parseFloat(p.amazonPrice.replace(/[^0-9.]/g, ""));
  if (orig > curr) return Math.round(((orig - curr) / orig) * 100) + "% OFF";
  return null;
}

function accentRgb(color) {
  if (color === "#e47911") return "228,121,17";
  if (color === "#4fc3f7") return "79,195,247";
  if (color === "#f48fb1") return "244,143,177";
  return "129,199,132";
}

export default function HeroBanner() {
  const [slides, setSlides] = useState([]);
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);
  const [tickerItems, setTickerItems] = useState(tickerDefault);

  useEffect(() => {
    fetch("/api/banner-products")
      .then((r) => r.json())
      .then((data) => {
        const built = Object.entries(data).map(([cat, products], i) => ({
          category: cat,
          color: ACCENT_COLORS[i % ACCENT_COLORS.length],
          products,
        }));
        if (built.length > 0) {
          setSlides(built);
          const items = built.flatMap((s) =>
            s.products.map((p) =>
              p.name + (p.amazonPrice ? " — " + p.amazonPrice : "")
            )
          );
          setTickerItems(items.length > 0 ? items : tickerDefault);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrent((c) => (c + 1) % slides.length);
        setVisible(true);
      }, 380);
    }, 3800);
    return () => clearInterval(timer);
  }, [slides]);

  const slide = slides[current];
  const accentColor = slide?.color || "#e47911";

  function goTo(i) {
    setVisible(false);
    setTimeout(() => { setCurrent(i); setVisible(true); }, 380);
  }

  return (
    <div style={{ position:"relative", overflow:"hidden", background:"#131921" }}>

      {/* MAIN BANNER */}
      <div style={{
        width:"100%", minHeight:340,
        background:"linear-gradient(135deg,#131921 0%,#1b2638 60%,#111820 100%)",
        position:"relative", overflow:"hidden",
      }}>
        {/* BG blobs */}
        <div style={{ position:"absolute", width:420, height:420, borderRadius:"50%",
          background:accentColor, opacity:0.06, top:-160, right:-80, transition:"background 0.5s" }} />
        <div style={{ position:"absolute", width:260, height:260, borderRadius:"50%",
          background:"#4fc3f7", opacity:0.05, bottom:-80, left:"35%" }} />

        {/* Constrained container */}
        <div style={{
          maxWidth:1200, margin:"0 auto", padding:"0 24px",
          display:"flex", alignItems:"center", minHeight:340, maxHeight:360, gap:32,
        }}>

          {/* LEFT CONTENT */}
          <div style={{ flex:"0 0 360px", paddingTop:32, paddingBottom:32, zIndex:10 }}>
            <div style={{
              display:"inline-block", background:accentColor, color:"#fff",
              fontSize:10, fontWeight:700, letterSpacing:3, textTransform:"uppercase",
              padding:"4px 14px", borderRadius:999, marginBottom:14, transition:"background 0.5s",
            }}>HonestPicks</div>

            <h2 style={{
              fontSize:34, fontWeight:900, lineHeight:1.15, color:"#fff",
              margin:"0 0 10px", fontFamily:"var(--font-display,Georgia,serif)",
            }}>
              Best Deals on
              <br />
              <span style={{
                color:accentColor, display:"inline-block",
                opacity:visible ? 1 : 0,
                transform:visible ? "translateY(0)" : "translateY(8px)",
                transition:"all 0.38s cubic-bezier(0.4,0,0.2,1)",
              }}>
                {slide?.category || "Electronics"}
              </span>
            </h2>

            <p style={{ fontSize:13, color:"#78909c", lineHeight:1.65, margin:"0 0 22px", maxWidth:320 }}>
              Tested, compared, decided — buy the right product at the best price. No fluff, just honest picks.
            </p>

            <div style={{ display:"flex", gap:28, marginBottom:24 }}>
              {[["500+","Products"],["80%","Max Savings"],["100%","Honest"]].map(([n,l]) => (
                <div key={l}>
                  <div style={{ fontSize:20, fontWeight:900, color:accentColor, transition:"color 0.5s" }}>{n}</div>
                  <div style={{ fontSize:10, color:"#546e7a", fontWeight:700, letterSpacing:1, textTransform:"uppercase" }}>{l}</div>
                </div>
              ))}
            </div>

            <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
              {slides.map((s, i) => (
                <div key={s.category} onClick={() => goTo(i)} style={{
                  display:"flex", alignItems:"center", gap:6, cursor:"pointer",
                  background:i === current ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.04)",
                  border:`1px solid ${i === current ? s.color : "rgba(255,255,255,0.1)"}`,
                  borderRadius:999, padding:"5px 12px", fontSize:11, fontWeight:600,
                  color:i === current ? "#fff" : "#78909c", transition:"all 0.2s",
                }}>
                  <span style={{ width:6, height:6, borderRadius:"50%", background:s.color, flexShrink:0 }} />
                  {s.category}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT PRODUCT CARDS */}
          <div style={{ flex:1, padding:"16px 0", zIndex:10 }}>
            {slide && (
              <div style={{
                display:"grid",
                gridTemplateColumns:"repeat(3, 1fr)",
                gap:12,
              }}>
                {[0,1,2].map((i) => {
                  const p = slide.products[i];
                  const disc = p ? calcDiscount(p) : null;
                  const isMain = i === 0;

                  if (!p) {
                    return (
                      <div key={i} style={{
                        display:"flex", flexDirection:"column", alignItems:"center",
                        justifyContent:"center", padding:"12px 10px",
                        background:"rgba(255,255,255,0.02)",
                        border:"1px dashed rgba(255,255,255,0.06)",
                        borderRadius:12, minHeight:180,
                      }}>
                        <div style={{ fontSize:24, opacity:0.1 }}>+</div>
                      </div>
                    );
                  }

                  return (
                    <a key={p._id}
                      href={"/go/" + p._id + "?to=amazon"}
                      rel="nofollow sponsored noopener"
                      target="_blank"
                      style={{
                        display:"flex", flexDirection:"column", alignItems:"center",
                        gap:7, padding:isMain ? "14px 12px" : "10px 10px",
                        background:isMain
                          ? "rgba(" + accentRgb(accentColor) + ",0.12)"
                          : "rgba(255,255,255,0.04)",
                        border:"1px solid " + (isMain ? accentColor + "55" : "rgba(255,255,255,0.09)"),
                        borderRadius:12, textDecoration:"none",
                        opacity:visible ? 1 : 0,
                        transform:visible ? "translateY(0) scale(1)" : "translateY(12px) scale(0.96)",
                        transition:"all 0.42s cubic-bezier(0.4,0,0.2,1) " + (i * 70) + "ms",
                      }}
                    >
                      <div style={{
                        width:"100%",
                        height:isMain ? 110 : 85,
                        display:"flex", alignItems:"center", justifyContent:"center",
                        background:"rgba(255,255,255,0.03)", borderRadius:8, overflow:"hidden",
                      }}>
                        <img src={p.image} alt={p.name} style={{
                          maxWidth:"100%", maxHeight:"100%",
                          objectFit:"contain", display:"block",
                        }} />
                      </div>

                      <div style={{
                        fontSize:10, fontWeight:700, color:"#eceff1",
                        textAlign:"center", lineHeight:1.3,
                        display:"-webkit-box",
                        WebkitLineClamp:2,
                        WebkitBoxOrient:"vertical",
                        overflow:"hidden", width:"100%",
                      }}>
                        {p.name}
                      </div>

                      <div style={{ display:"flex", alignItems:"center", gap:5, flexWrap:"wrap", justifyContent:"center" }}>
                        {p.amazonPrice && (
                          <span style={{ fontSize:isMain ? 14 : 12, fontWeight:900, color:accentColor }}>
                            {p.amazonPrice}
                          </span>
                        )}
                        {p.originalPrice && (
                          <span style={{ fontSize:10, color:"#546e7a", textDecoration:"line-through" }}>
                            {p.originalPrice}
                          </span>
                        )}
                      </div>

                      {disc && (
                        <div style={{
                          background:accentColor, color:"#fff",
                          fontSize:9, fontWeight:800, padding:"2px 8px", borderRadius:999,
                        }}>
                          {disc}
                        </div>
                      )}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Slide dots */}
        <div style={{
          position:"absolute", bottom:10, left:"50%", transform:"translateX(-50%)",
          display:"flex", gap:6, zIndex:20,
        }}>
          {slides.map((_, i) => (
            <div key={i} onClick={() => goTo(i)} style={{
              height:6, borderRadius:4, cursor:"pointer",
              width:i === current ? 20 : 6,
              background:i === current ? accentColor : "rgba(255,255,255,0.2)",
              transition:"all 0.3s",
            }} />
          ))}
        </div>
      </div>

      {/* TICKER */}
      <div style={{
        height:36, background:"rgba(228,121,17,0.1)",
        borderTop:"1px solid rgba(228,121,17,0.2)",
        display:"flex", alignItems:"center", overflow:"hidden",
      }}>
        <div style={{
          background:"#e47911", color:"#fff", fontSize:10, fontWeight:800,
          letterSpacing:1, padding:"0 14px", height:"100%",
          display:"flex", alignItems:"center", whiteSpace:"nowrap", flexShrink:0,
        }}>
          🔥 HOT DEALS
        </div>
        <div style={{ overflow:"hidden", flex:1 }}>
          <div style={{
            display:"flex", whiteSpace:"nowrap",
            animation:"tickerScroll 28s linear infinite",
          }}>
            {[...tickerItems,...tickerItems].map((t,i) => (
              <span key={i} style={{ fontSize:11, color:"#78909c", padding:"0 24px" }}>
                <span style={{ color:"#e47911", marginRight:8 }}>●</span>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`@keyframes tickerScroll{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}`}</style>
    </div>
  );
}
