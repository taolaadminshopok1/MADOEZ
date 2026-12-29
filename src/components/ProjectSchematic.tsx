import React from "react";
import type { SchematicKind } from "@/data/profile";

interface ProjectSchematicProps {
  kind: SchematicKind;
  compact?: boolean;
}

/**
 * Engineered monochrome + crimson SVG architecture schematics for each project.
 * Zero stock imagery, crisp vector lines at any DPI.
 */
export function ProjectSchematic({ kind, compact = false }: ProjectSchematicProps) {
  const heightClass = compact ? "h-28" : "h-44 sm:h-48";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-lg border border-white/[0.06] bg-[#070709] ${heightClass}`}
      aria-hidden="true"
    >
      {/* Subtle internal blueprint dots */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent" />

      <svg
        viewBox="0 0 420 160"
        className="relative z-10 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {kind === "vniac" && (
          <g>
            {/* Packet flow -> JNI Bridge -> #![no_std] Rust core */}
            <rect x="20" y="54" width="84" height="52" rx="6" fill="#0B0B0E" stroke="rgba(255,255,255,0.16)" />
            <text x="62" y="76" textAnchor="middle" fill="#8E8E93" fontSize="8" fontFamily="monospace">PACKETEVENTS</text>
            <text x="62" y="90" textAnchor="middle" fill="#F5F5F7" fontSize="9.5" fontFamily="monospace">Java 21</text>

            <path d="M104 80H148" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" strokeDasharray="3 3" />
            <polygon points="148,76.5 155,80 148,83.5" fill="#E11D48" />
            <text x="129" y="70" textAnchor="middle" fill="#E11D48" fontSize="7.5" fontFamily="monospace">JNI</text>

            {/* Core hexagon */}
            <polygon points="210,28 262,56 262,104 210,132 158,104 158,56" fill="#0F0A0C" stroke="#E11D48" strokeOpacity="0.7" strokeWidth="1.4" />
            <polygon points="210,42 248,62 248,98 210,118 172,98 172,62" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <text x="210" y="76" textAnchor="middle" fill="#F5F5F7" fontSize="9" fontWeight="600" fontFamily="monospace">#![no_std]</text>
            <text x="210" y="90" textAnchor="middle" fill="#E11D48" fontSize="8" fontFamily="monospace">RUST CORE</text>

            <path d="M262 66H302" stroke="rgba(255,255,255,0.22)" strokeWidth="1.1" />
            <path d="M262 80H302" stroke="rgba(225,29,72,0.7)" strokeWidth="1.1" />
            <path d="M262 94H302" stroke="rgba(255,255,255,0.22)" strokeWidth="1.1" />

            <rect x="302" y="42" width="98" height="22" rx="4" fill="#0B0B0E" stroke="rgba(255,255,255,0.14)" />
            <text x="351" y="56" textAnchor="middle" fill="#D4D4D8" fontSize="8" fontFamily="monospace">AimA-D / ReachA</text>

            <rect x="302" y="69" width="98" height="22" rx="4" fill="#14090D" stroke="rgba(225,29,72,0.45)" />
            <text x="351" y="83" textAnchor="middle" fill="#F5F5F7" fontSize="8" fontFamily="monospace">Crystal / Mace</text>

            <rect x="302" y="96" width="98" height="22" rx="4" fill="#0B0B0E" stroke="rgba(255,255,255,0.14)" />
            <text x="351" y="110" textAnchor="middle" fill="#10B981" fontSize="8" fontFamily="monospace">123/123 PASS</text>

            {/* Telemetry sparkline at bottom */}
            <polyline points="20,144 65,140 95,145 140,137 175,142 225,134 275,141 320,139 360,132 400,136" stroke="rgba(225,29,72,0.38)" strokeWidth="1.2" fill="none" />
          </g>
        )}

        {kind === "hyperxdld" && (
          <g>
            {/* Desktop UI -> IPC -> WinDivert -> Network */}
            <rect x="24" y="34" width="96" height="92" rx="6" fill="#0B0B0E" stroke="rgba(255,255,255,0.16)" />
            <rect x="34" y="46" width="76" height="8" rx="2" fill="rgba(255,255,255,0.08)" />
            <rect x="34" y="62" width="46" height="5" rx="2" fill="rgba(225,29,72,0.65)" />
            <rect x="34" y="74" width="66" height="5" rx="2" fill="rgba(255,255,255,0.15)" />
            <rect x="34" y="90" width="76" height="24" rx="4" fill="#111116" stroke="rgba(255,255,255,0.1)" />
            <text x="72" y="105" textAnchor="middle" fill="#D4D4D8" fontSize="7.5" fontFamily="monospace">TAURI v2 UI</text>

            <path d="M120 66H164" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
            <path d="M120 96H164" stroke="rgba(225,29,72,0.6)" strokeWidth="1.2" strokeDasharray="3 2" />
            <text x="142" y="59" textAnchor="middle" fill="#8E8E93" fontSize="7" fontFamily="monospace">IPC</text>

            <rect x="164" y="38" width="110" height="84" rx="6" fill="#12090C" stroke="rgba(225,29,72,0.52)" />
            <text x="219" y="62" textAnchor="middle" fill="#F5F5F7" fontSize="9.5" fontWeight="600" fontFamily="monospace">RUST ENGINE</text>
            <line x1="178" y1="72" x2="260" y2="72" stroke="rgba(255,255,255,0.1)" />
            <text x="219" y="88" textAnchor="middle" fill="#E11D48" fontSize="8" fontFamily="monospace">WinDivert Queue</text>
            <text x="219" y="104" textAnchor="middle" fill="#8E8E93" fontSize="7.5" fontFamily="monospace">DPAPI Key Vault</text>

            <path d="M274 62H312" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
            <path d="M274 100H312" stroke="rgba(16,185,129,0.55)" strokeWidth="1.2" />

            <rect x="312" y="42" width="88" height="36" rx="5" fill="#0B0B0E" stroke="rgba(255,255,255,0.14)" />
            <text x="356" y="58" textAnchor="middle" fill="#F5F5F7" fontSize="8" fontFamily="monospace">PACKET PATH</text>
            <text x="356" y="70" textAnchor="middle" fill="#8E8E93" fontSize="7" fontFamily="monospace">Low Jitter</text>

            <rect x="312" y="86" width="88" height="36" rx="5" fill="#0B0B0E" stroke="rgba(16,185,129,0.35)" />
            <text x="356" y="102" textAnchor="middle" fill="#10B981" fontSize="8" fontFamily="monospace">SEPAY / VIETQR</text>
            <text x="356" y="114" textAnchor="middle" fill="#8E8E93" fontSize="7" fontFamily="monospace">bot_shop.py</text>
          </g>
        )}

        {kind === "bakifs" && (
          <g>
            {/* Isometric wireframe 3D cube inside viewport */}
            <rect x="26" y="24" width="170" height="112" rx="6" fill="#0B0B0E" stroke="rgba(255,255,255,0.14)" />
            <circle cx="40" cy="36" r="2.2" fill="#E11D48" />
            <circle cx="49" cy="36" r="2.2" fill="#52525B" />
            <circle cx="58" cy="36" r="2.2" fill="#52525B" />
            <text x="186" y="39" textAnchor="end" fill="#52525B" fontSize="7" fontFamily="monospace">THREE.JS</text>

            <polygon points="111,50 144,68 144,102 111,120 78,102 78,68" fill="rgba(225,29,72,0.06)" stroke="#F5F5F7" strokeOpacity="0.82" strokeWidth="1.2" />
            <polyline points="78,68 111,86 144,68" stroke="rgba(255,255,255,0.45)" strokeWidth="1" fill="none" />
            <line x1="111" y1="86" x2="111" y2="120" stroke="#E11D48" strokeWidth="1.4" />
            <line x1="111" y1="50" x2="111" y2="86" stroke="rgba(255,255,255,0.16)" strokeDasharray="2 2" />

            {/* Right: Version stack + Modrinth */}
            <rect x="220" y="28" width="176" height="30" rx="5" fill="#0B0B0E" stroke="rgba(255,255,255,0.14)" />
            <text x="234" y="47" fill="#F5F5F7" fontSize="8.5" fontFamily="monospace">MC 1.8.9 PvP // 1.21.11+</text>
            <circle cx="380" cy="43" r="3" fill="#10B981" />

            <rect x="220" y="66" width="176" height="30" rx="5" fill="#14090D" stroke="rgba(225,29,72,0.42)" />
            <text x="234" y="85" fill="#F5F5F7" fontSize="8.5" fontFamily="monospace">60+ 3D Wardrobe Assets</text>
            <text x="382" y="85" textAnchor="end" fill="#E11D48" fontSize="8" fontFamily="monospace">GLTF</text>

            <rect x="220" y="104" width="176" height="30" rx="5" fill="#0B0B0E" stroke="rgba(255,255,255,0.14)" />
            <text x="234" y="123" fill="#D4D4D8" fontSize="8.5" fontFamily="monospace">Modrinth Mod Sync</text>
            <text x="382" y="123" textAnchor="end" fill="#8E8E93" fontSize="8" fontFamily="monospace">FABRIC</text>
          </g>
        )}

        {kind === "titanbooster" && (
          <g>
            {/* Performance telemetry arcs */}
            <circle cx="115" cy="84" r="50" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
            <path d="M 75 114 A 50 50 0 1 1 157 56" stroke="#E11D48" strokeWidth="6" strokeLinecap="round" fill="none" />
            <text x="115" y="82" textAnchor="middle" fill="#F5F5F7" fontSize="14" fontWeight="700" fontFamily="monospace">v4.2</text>
            <text x="115" y="96" textAnchor="middle" fill="#8E8E93" fontSize="7.5" fontFamily="monospace">FPS STABILITY</text>

            <rect x="198" y="34" width="194" height="24" rx="4" fill="#0B0B0E" stroke="rgba(255,255,255,0.12)" />
            <rect x="206" y="42" width="112" height="8" rx="2" fill="rgba(225,29,72,0.65)" />
            <text x="382" y="49" textAnchor="end" fill="#D4D4D8" fontSize="7.5" fontFamily="monospace">FRAME</text>

            <rect x="198" y="68" width="194" height="24" rx="4" fill="#0B0B0E" stroke="rgba(255,255,255,0.12)" />
            <rect x="206" y="76" width="138" height="8" rx="2" fill="rgba(255,255,255,0.38)" />
            <text x="382" y="83" textAnchor="end" fill="#D4D4D8" fontSize="7.5" fontFamily="monospace">RAM</text>

            <rect x="198" y="102" width="194" height="24" rx="4" fill="#0B0B0E" stroke="rgba(255,255,255,0.12)" />
            <text x="210" y="117" fill="#8E8E93" fontSize="7.5" fontFamily="monospace">ELECTRON + REACT + VITE</text>
          </g>
        )}

        {kind === "blogin" && (
          <g>
            {/* Auth handshake & encrypted vault */}
            <rect x="24" y="48" width="84" height="64" rx="6" fill="#0B0B0E" stroke="rgba(255,255,255,0.16)" />
            <text x="66" y="76" textAnchor="middle" fill="#F5F5F7" fontSize="8.5" fontFamily="monospace">CHEST GUI</text>
            <text x="66" y="92" textAnchor="middle" fill="#8E8E93" fontSize="7.5" fontFamily="monospace">VI / Captcha</text>

            <path d="M108 80H154" stroke="#E11D48" strokeWidth="1.3" strokeDasharray="3 3" />
            <rect x="154" y="34" width="112" height="92" rx="6" fill="#100A0C" stroke="rgba(225,29,72,0.5)" />
            <text x="210" y="62" textAnchor="middle" fill="#F5F5F7" fontSize="9" fontWeight="600" fontFamily="monospace">ASYNC POOL</text>
            <text x="210" y="80" textAnchor="middle" fill="#E11D48" fontSize="8" fontFamily="monospace">BCrypt Hash</text>
            <text x="210" y="96" textAnchor="middle" fill="#D4D4D8" fontSize="8" fontFamily="monospace">AES-GCM TOTP</text>
            <text x="210" y="112" textAnchor="middle" fill="#10B981" fontSize="7.2" fontFamily="monospace">0 TPS IMPACT</text>

            <path d="M266 80H308" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
            <rect x="308" y="48" width="88" height="64" rx="6" fill="#0B0B0E" stroke="rgba(255,255,255,0.16)" />
            <text x="352" y="76" textAnchor="middle" fill="#F5F5F7" fontSize="8.5" fontFamily="monospace">SQL STORE</text>
            <text x="352" y="92" textAnchor="middle" fill="#8E8E93" fontSize="7.5" fontFamily="monospace">MySQL / SQLite</text>
          </g>
        )}

        {kind === "antiesp" && (
          <g>
            {/* VoxelDDA occlusion raytracing diagram */}
            <circle cx="58" cy="80" r="14" fill="#0B0B0E" stroke="#F5F5F7" strokeWidth="1.5" />
            <circle cx="58" cy="80" r="4" fill="#E11D48" />
            <text x="58" y="112" textAnchor="middle" fill="#8E8E93" fontSize="7.5" fontFamily="monospace">OBSERVER</text>

            {/* Rays */}
            <line x1="72" y1="74" x2="210" y2="54" stroke="rgba(225,29,72,0.75)" strokeWidth="1.2" strokeDasharray="3 2" />
            <line x1="72" y1="80" x2="210" y2="80" stroke="#E11D48" strokeWidth="1.4" />
            <line x1="72" y1="86" x2="210" y2="106" stroke="rgba(225,29,72,0.75)" strokeWidth="1.2" strokeDasharray="3 2" />
            <text x="140" y="46" textAnchor="middle" fill="#E11D48" fontSize="7.5" fontFamily="monospace">VOXEL DDA RAYS</text>

            {/* Occluding voxel wall */}
            <rect x="210" y="34" width="22" height="28" fill="#17171C" stroke="rgba(255,255,255,0.32)" />
            <rect x="210" y="66" width="22" height="28" fill="#17171C" stroke="rgba(255,255,255,0.32)" />
            <rect x="210" y="98" width="22" height="28" fill="#17171C" stroke="rgba(255,255,255,0.32)" />
            <text x="221" y="140" textAnchor="middle" fill="#8E8E93" fontSize="7" fontFamily="monospace">VARHANDLE</text>

            {/* Hidden target behind wall */}
            <rect x="298" y="54" width="90" height="52" rx="6" fill="none" stroke="rgba(255,255,255,0.2)" strokeDasharray="4 3" />
            <text x="343" y="77" textAnchor="middle" fill="#8E8E93" fontSize="8" fontFamily="monospace">PACKET MASKED</text>
            <text x="343" y="91" textAnchor="middle" fill="#52525B" fontSize="7.2" fontFamily="monospace">ESP / FREECAM</text>
          </g>
        )}

        {kind === "antixag" && (
          <g>
            {/* Chunk voxel grid with ore masking */}
            {Array.from({ length: 6 }).map((_, col) =>
              Array.from({ length: 4 }).map((__, row) => {
                const isMasked = (col + row) % 3 === 0 || (col === 2 && row === 2);
                return (
                  <rect
                    key={`${col}-${row}`}
                    x={36 + col * 32}
                    y={26 + row * 27}
                    width="24"
                    height="20"
                    rx="3"
                    fill={isMasked ? "rgba(225,29,72,0.16)" : "#0E0E12"}
                    stroke={isMasked ? "rgba(225,29,72,0.52)" : "rgba(255,255,255,0.1)"}
                  />
                );
              })
            )}
            <text x="128" y="146" textAnchor="middle" fill="#8E8E93" fontSize="7.2" fontFamily="monospace">CHUNK PACKET OBFUSCATION</text>

            <rect x="256" y="34" width="138" height="40" rx="5" fill="#0B0B0E" stroke="rgba(255,255,255,0.16)" />
            <text x="325" y="51" textAnchor="middle" fill="#F5F5F7" fontSize="8.5" fontFamily="monospace">ANTIXAG v2026.1.1</text>
            <text x="325" y="64" textAnchor="middle" fill="#E11D48" fontSize="7.2" fontFamily="monospace">Ore + Storage-ESP</text>

            <rect x="256" y="86" width="138" height="40" rx="5" fill="#0B0B0E" stroke="rgba(16,185,129,0.34)" />
            <text x="325" y="103" textAnchor="middle" fill="#F5F5F7" fontSize="8.5" fontFamily="monospace">BLAGCORE</text>
            <text x="325" y="116" textAnchor="middle" fill="#10B981" fontSize="7.2" fontFamily="monospace">Vanilla-Safe Limits</text>
          </g>
        )}

        {kind === "trollmc" && (
          <g>
            {/* Network node graph */}
            <line x1="210" y1="80" x2="90" y2="44" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />
            <line x1="210" y1="80" x2="90" y2="116" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />
            <line x1="210" y1="80" x2="330" y2="44" stroke="rgba(225,29,72,0.45)" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="210" y1="80" x2="330" y2="116" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />

            <circle cx="210" cy="80" r="28" fill="#110A0D" stroke="#E11D48" strokeOpacity="0.72" strokeWidth="1.4" />
            <text x="210" y="78" textAnchor="middle" fill="#F5F5F7" fontSize="8" fontWeight="600" fontFamily="monospace">TROLLMC</text>
            <text x="210" y="90" textAnchor="middle" fill="#E11D48" fontSize="7" fontFamily="monospace">04 / 2027</text>

            <rect x="34" y="28" width="90" height="30" rx="5" fill="#0B0B0E" stroke="rgba(255,255,255,0.16)" />
            <text x="79" y="46" textAnchor="middle" fill="#D4D4D8" fontSize="7.5" fontFamily="monospace">PvP FFA / SMP</text>

            <rect x="34" y="102" width="90" height="30" rx="5" fill="#0B0B0E" stroke="rgba(255,255,255,0.16)" />
            <text x="79" y="120" textAnchor="middle" fill="#8E8E93" fontSize="7.5" fontFamily="monospace">BIKIMC Heritage</text>

            <rect x="296" y="28" width="94" height="30" rx="5" fill="#0B0B0E" stroke="rgba(225,29,72,0.38)" />
            <text x="343" y="46" textAnchor="middle" fill="#F5F5F7" fontSize="7.5" fontFamily="monospace">Anti-Raid Bots</text>

            <rect x="296" y="102" width="94" height="30" rx="5" fill="#0B0B0E" stroke="rgba(255,255,255,0.16)" />
            <text x="343" y="120" textAnchor="middle" fill="#D4D4D8" fontSize="7.5" fontFamily="monospace">Ticket Ops</text>
          </g>
        )}
      </svg>
    </div>
  );
}
