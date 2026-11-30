/*
 * The same kitchen wall drawn twice on one 1000x640 grid, so the two drawings line up exactly under
 * the slider: fridge (60-230), sink under the window (300-420), range (520-680), cabinets to 940.
 */

type SceneProps = { title: string; className?: string };

const LOWER_DOORS = [
  { x: 238, w: 88 },
  { x: 332, w: 88 },
  { x: 426, w: 88 },
  { x: 688, w: 120 },
  { x: 814, w: 120 },
];
const UPPER_DOORS = [
  { x: 688, w: 80 },
  { x: 773, w: 80 },
  { x: 858, w: 80 },
];

export function KitchenBefore({ title, className }: SceneProps) {
  const oak = "#a8703a";
  const oakDark = "#7c4d24";
  const archedDoor = (x: number, y: number, w: number, h: number) => (
    <>
      <rect x={x} y={y} width={w} height={h} fill={oak} stroke={oakDark} strokeWidth="2" />
      <path
        d={`M${x + 11} ${y + h - 11}V${y + 30}Q${x + w / 2} ${y + 2} ${x + w - 11} ${y + 30}V${y + h - 11}Z`}
        fill="#b98148"
        stroke={oakDark}
        strokeWidth="2.5"
      />
      <circle cx={x + w - 7} cy={y + h / 2} r="4" fill="#e3c779" stroke={oakDark} />
    </>
  );

  return (
    <svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label={title} className={className}>
      <defs>
        <pattern id="old-floor" width="80" height="40" patternUnits="userSpaceOnUse" patternTransform="skewX(-28)">
          <rect width="80" height="40" fill="#cdbb95" />
          <path d="M0 0h40v20H0zM40 20h40v20H40z" fill="#8a6c4b" />
        </pattern>
        <pattern id="old-tile" width="30" height="30" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill="#b79b74" />
          <rect x="1.5" y="1.5" width="27" height="27" fill="#dccba6" />
        </pattern>
        <pattern id="old-paper" width="50" height="50" patternUnits="userSpaceOnUse">
          <rect width="50" height="50" fill="#d3c092" />
          <path d="M25 13v14M18 18q7 0 7 8M32 18q-7 0-7 8" stroke="#b79f69" strokeWidth="2" fill="none" />
          <circle cx="25" cy="12" r="4" fill="#bd8a5f" />
        </pattern>
      </defs>

      <rect width="1000" height="540" fill="url(#old-paper)" />
      <rect y="530" width="1000" height="110" fill="url(#old-floor)" />
      <rect y="518" width="1000" height="14" fill="#8b6a44" />

      {/* Fluorescent box, with one end dark, and a water stain beside it */}
      <path d="M716 0q8 52 66 46t94 18 66-64z" fill="#a98c52" opacity=".45" />
      <rect x="350" width="300" height="30" fill="#8d8671" />
      <rect x="358" y="2" width="205" height="22" fill="#f6f1c9" />
      <rect x="563" y="2" width="79" height="22" fill="#b9b28d" />

      {/* Window with a short faded curtain */}
      <rect x="268" y="112" width="196" height="196" fill="#efe6cc" stroke="#a18a5d" strokeWidth="3" />
      <rect x="282" y="126" width="168" height="168" fill="#a9c0bb" />
      <path d="M366 126v168M282 210h168" stroke="#efe6cc" strokeWidth="8" />
      <path
        d="M262 104h208v54q-13 20-26 0-13 20-26 0-13 20-26 0-13 20-26 0-13 20-26 0-13 20-26 0-13 20-26 0-13 20-26 0z"
        fill="#b0614f"
      />
      <path d="M288 106v50M340 106v50M392 106v50M444 106v50" stroke="#8c4739" strokeWidth="3" />

      <rect x="230" y="322" width="710" height="42" fill="url(#old-tile)" />

      {/* Upper cabinets: the middle door has dropped off its top hinge */}
      <rect x="60" y="72" width="170" height="92" fill={oakDark} />
      {archedDoor(64, 76, 79, 84)}
      {archedDoor(147, 76, 79, 84)}
      <rect x="682" y="92" width="258" height="188" fill="#54331a" />
      {archedDoor(UPPER_DOORS[0].x, 97, UPPER_DOORS[0].w, 178)}
      {archedDoor(UPPER_DOORS[2].x, 97, UPPER_DOORS[2].w, 178)}
      <g transform="rotate(6 773 275)">{archedDoor(UPPER_DOORS[1].x, 97, UPPER_DOORS[1].w, 178)}</g>

      {/* Range hood */}
      <path d="M524 204h152l14 46H510z" fill="#cfc29c" stroke="#978759" strokeWidth="2.5" />
      <path d="M516 238h168" stroke="#978759" strokeWidth="3" />

      {/* Fridge */}
      <rect x="62" y="170" width="166" height="354" rx="9" fill="#e6dcbc" stroke="#a99a6e" strokeWidth="3" />
      <path d="M62 280h166" stroke="#a99a6e" strokeWidth="4" />
      <path d="M212 206v56M212 298v96" stroke="#8d8058" strokeWidth="7" strokeLinecap="round" />
      <path d="M84 306h44v54H84z" fill="#f6f1dc" stroke="#c3b88f" transform="rotate(-5 106 333)" />
      <circle cx="104" cy="304" r="6" fill="#b0614f" />

      {/* Lower cabinets and laminate counter */}
      <rect x="230" y="380" width="290" height="140" fill={oakDark} />
      <rect x="680" y="380" width="260" height="140" fill={oakDark} />
      {LOWER_DOORS.map((door) => (
        <g key={door.x}>{archedDoor(door.x, 388, door.w, 124)}</g>
      ))}
      <path d="M226 362h296v20H226zM678 362h266v20H678z" fill="#d7cba8" />
      <path d="M226 378h296v7H226zM678 378h266v7H678z" fill="#6f4a27" />
      <path d="M838 362l8 9-5 6 7 8" stroke="#5a3a1d" strokeWidth="2.5" fill="none" />

      {/* Sink and tap */}
      <path d="M306 362h120v9H306z" fill="#8f938f" />
      <path d="M366 360v-28q0-13 17-13" stroke="#9fa39e" strokeWidth="7" strokeLinecap="round" fill="none" />

      {/* Coil range */}
      <rect x="522" y="356" width="156" height="168" fill="#e6dcbc" stroke="#a99a6e" strokeWidth="3" />
      <rect x="522" y="326" width="156" height="30" fill="#d7cba8" stroke="#a99a6e" strokeWidth="3" />
      {[542, 566, 634, 658].map((x) => (
        <circle key={x} cx={x} cy="341" r="7" fill="#4b4235" />
      ))}
      <rect x="586" y="333" width="30" height="16" fill="#4b4235" />
      <path d="M538 355h46M616 355h46" stroke="#3a342a" strokeWidth="6" strokeLinecap="round" />
      <rect x="544" y="408" width="112" height="66" rx="4" fill="#5e5442" />
      <path d="M546 390h108" stroke="#8d8058" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export function KitchenAfter({ title, className }: SceneProps) {
  const cabinet = "#26333b";
  const cabinetLine = "#131b20";
  const pull = (x: number, y: number, length: number) => (
    <path d={`M${x} ${y}v${length}`} stroke="var(--color-accent)" strokeWidth="5" strokeLinecap="round" />
  );
  const shakerDoor = (x: number, y: number, w: number, h: number, fill: string, line: string) => (
    <>
      <rect x={x} y={y} width={w} height={h} fill={fill} stroke={line} strokeWidth="2" />
      <rect x={x + 11} y={y + 11} width={w - 22} height={h - 22} fill="none" stroke={line} strokeWidth="2" />
    </>
  );

  return (
    <svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label={title} className={className}>
      <defs>
        <pattern id="new-floor" width="260" height="56" patternUnits="userSpaceOnUse">
          <rect width="260" height="56" fill="#b48a5e" />
          <rect width="150" height="27" fill="#be966a" />
          <rect x="90" y="28" width="170" height="27" fill="#a97f54" />
          <path d="M0 27.5h260M0 55.5h260M150 0v27M90 28v27" stroke="#83603c" strokeWidth="1.5" />
        </pattern>
        <pattern id="new-tile" width="52" height="36" patternUnits="userSpaceOnUse">
          <rect width="52" height="36" fill="#c3c6c5" />
          <path d="M1 1h50v16H1zM-25 19h50v16h-50zM27 19h50v16H27z" fill="#f7f8f7" />
        </pattern>
        <linearGradient id="cabinet-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffdf9a" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffdf9a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="new-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9aa0a4" />
          <stop offset=".45" stopColor="#d5d9db" />
          <stop offset="1" stopColor="#8d9397" />
        </linearGradient>
      </defs>

      <rect width="1000" height="540" fill="#e9e9e5" />
      <rect y="530" width="1000" height="110" fill="url(#new-floor)" />
      <rect y="518" width="1000" height="14" fill="#fbfbf9" />
      <rect x="230" y="60" width="710" height="306" fill="url(#new-tile)" />

      {/* Recessed lights */}
      {[140, 420, 600, 860].map((x) => (
        <g key={x}>
          <path d={`M${x - 18} 0h36l34 88h-104z`} fill="url(#cabinet-light)" opacity=".45" />
          <rect x={x - 20} width="40" height="6" rx="3" fill="#fff3cf" />
        </g>
      ))}

      {/* Black-framed window */}
      <rect x="268" y="112" width="196" height="196" fill="#14181b" />
      <rect x="278" y="122" width="176" height="176" fill="#bfe0ec" />
      <path d="M278 298v-58q36-42 74-12t102-26v96z" fill="#6f9a62" />
      <path d="M278 298v-28q60-26 96-4t80-10v42z" fill="#4c7a4b" />
      <path d="M366 122v176" stroke="#14181b" strokeWidth="7" />

      {/* Pendant over the sink */}
      <path d="M366 0v142" stroke="#14181b" strokeWidth="4" />
      <path d="M330 180q2-38 36-38t36 38z" fill="var(--color-accent)" />
      <ellipse cx="366" cy="181" rx="30" ry="6" fill="#fff3cf" />

      {/* Upper cabinets to the ceiling, with lighting underneath */}
      <rect x="60" width="170" height="166" fill={cabinetLine} />
      {shakerDoor(64, 4, 79, 158, cabinet, cabinetLine)}
      {shakerDoor(147, 4, 79, 158, cabinet, cabinetLine)}
      {pull(136, 116, 34)}
      {pull(154, 116, 34)}
      <rect x="682" width="258" height="280" fill="#cfd2cf" />
      {UPPER_DOORS.map((door) => (
        <g key={door.x}>
          {shakerDoor(door.x, 4, door.w, 272, "#f8f8f5", "#cdd0cd")}
          {pull(door.x + 8, 222, 40)}
        </g>
      ))}
      <rect x="686" y="280" width="250" height="84" fill="url(#cabinet-light)" />
      <rect x="690" y="278" width="242" height="5" fill="#fff3cf" />

      {/* Plaster hood with a metal band */}
      <path d="M552 0h96v112q4 68 42 112v20H510v-20q38-44 42-112z" fill="#fbfbf9" stroke="#cdd0cd" strokeWidth="2.5" />
      <path d="M510 232h180v15H510z" fill="var(--color-accent)" />

      {/* Built-in fridge */}
      <rect x="60" y="166" width="170" height="358" fill={cabinetLine} />
      <rect x="66" y="172" width="77" height="346" fill="url(#new-steel)" />
      <rect x="147" y="172" width="77" height="346" fill="url(#new-steel)" />
      <path d="M134 262v130M156 262v130" stroke="#55595c" strokeWidth="7" strokeLinecap="round" />

      {/* Lower cabinets and quartz counter */}
      <rect x="230" y="380" width="290" height="140" fill={cabinetLine} />
      <rect x="680" y="380" width="260" height="140" fill={cabinetLine} />
      {LOWER_DOORS.map((door) => (
        <g key={door.x}>
          {shakerDoor(door.x, 392, door.w, 118, cabinet, "#42535d")}
          {pull(door.x + door.w - 8, 408, 36)}
        </g>
      ))}
      <path d="M226 358h296v26H226zM678 358h266v26H678z" fill="#fff" stroke="#cdd0cd" strokeWidth="1.5" />
      <path d="M250 384q30-16 62-9t66-15M730 383q26-19 64-9t92-15" stroke="#a9afb1" strokeWidth="2" fill="none" />

      {/* Sink and arched tap */}
      <path d="M306 358h120v7H306z" fill="#55595c" />
      <path d="M366 358v-38q0-25 22-25t22 25v8" stroke="var(--color-accent)" strokeWidth="7" strokeLinecap="round" fill="none" />

      {/* Pro range */}
      <rect x="522" y="352" width="156" height="172" fill="url(#new-steel)" stroke="#6f7579" strokeWidth="2" />
      <path d="M530 350h140" stroke="#14181b" strokeWidth="9" />
      {[544, 572, 600, 628, 656].map((x) => (
        <circle key={x} cx={x} cy="374" r="8" fill="#14181b" />
      ))}
      <rect x="544" y="416" width="112" height="72" rx="4" fill="#14181b" />
      <path d="M540 400h120" stroke="#f3f4f4" strokeWidth="7" strokeLinecap="round" />

      {/* Branches in a vase */}
      <path d="M880 358q-10-32 0-46h22q10 14 0 46z" fill="#14181b" />
      <path d="M891 312q-6-34-30-52M891 312q2-40 24-60M891 312v-64" stroke="#5f7f4e" strokeWidth="4" fill="none" />
      <path d="M861 260q-16-4-20-18 18 0 20 18zM915 252q2-18 18-22 0 18-18 22zM891 248q-12-14-2-28 14 12 2 28z" fill="#6f9a62" />
    </svg>
  );
}
