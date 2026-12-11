/**
 * Custom graphic SVG illustrations for each of the 10 SEBI rule points.
 * Every diagram conveys the core compliance concept visually for non-technical
 * and first-time algo traders at a glance.
 */

export function SebiRuleGraphic({ index, compact = false }: { index: number; compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={
        compact
          ? 'relative overflow-hidden rounded-xl border border-slate-200/85 bg-[#F6FAF8] px-3 py-2 [&>svg]:mx-auto [&>svg]:max-h-[96px] [&>svg]:w-auto [&>svg]:max-w-full'
          : 'relative overflow-hidden rounded-xl border border-slate-200/80 bg-[#F6FAF8] p-4 sm:p-5'
      }
    >
      <RuleSvg index={index} />
    </div>
  );
}

function RuleSvg({ index }: { index: number }) {
  switch (index) {
    /* 01. No open APIs */
    case 0:
      return (
        <svg viewBox="0 0 360 118" className="h-auto w-full" fill="none">
          {/* Top row: Unidentified caller blocked */}
          <rect x="6" y="8" width="128" height="44" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <circle cx="28" cy="30" r="10" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="28" y="34" textAnchor="middle" fill="#B91C1C" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif">
            ?
          </text>
          <text x="46" y="27" fill="#0F172A" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Anonymous user
          </text>
          <text x="46" y="40" fill="#475569" fontSize="9" fontFamily="DM Sans, sans-serif">
            Unidentified call
          </text>

          <path d="M138 30h46" stroke="#FCA5A5" strokeWidth="1.6" strokeDasharray="4 3" />
          <rect x="190" y="13" width="62" height="34" rx="7" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="221" y="34" textAnchor="middle" fill="#B91C1C" fontSize="10.5" fontWeight="700" fontFamily="DM Sans, sans-serif">
            Blocked ✕
          </text>

          {/* Bottom row: Verified trader allowed */}
          <rect x="6" y="64" width="128" height="46" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
          <circle cx="28" cy="87" r="10" fill="#059669" />
          <path d="m24 87 2.8 2.8 5.2-5.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="46" y="84" fill="#065F46" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Verified Investor
          </text>
          <text x="46" y="97" fill="#047857" fontSize="9" fontFamily="JetBrains Mono, monospace">
            ID + API Key
          </text>

          <path d="M138 87h110" stroke="#A7F3D0" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M138 87h110" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
          <path d="m242 82 6 5-6 5" stroke="#059669" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="254" y="64" width="100" height="46" rx="8" fill="#0B1324" />
          <text x="304" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Broker API
          </text>
          <text x="304" y="98" textAnchor="middle" fill="#34D399" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Identified ✓
          </text>
        </svg>
      );

    /* 02. A unique API key and a registered static IP */
    case 1:
      return (
        <svg viewBox="0 0 360 118" className="h-auto w-full" fill="none">
          <rect x="6" y="10" width="118" height="44" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="20" y="29" fill="#475569" fontSize="9" fontWeight="600" fontFamily="DM Sans, sans-serif">
            1. API KEY
          </text>
          <text x="20" y="43" fill="#0F172A" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            key_9x...4f2
          </text>

          <rect x="6" y="64" width="118" height="44" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
          <text x="20" y="83" fill="#047857" fontSize="9" fontWeight="600" fontFamily="DM Sans, sans-serif">
            2. STATIC IP
          </text>
          <text x="20" y="97" fill="#065F46" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            103.87.14.22
          </text>

          <path d="M124 32c22 0 22 27 44 27" stroke="#CBD5E1" strokeWidth="1.6" />
          <path d="M124 86c22 0 22-27 44-27" stroke="#A7F3D0" strokeWidth="1.6" />
          <path d="M124 86c22 0 22-27 44-27" stroke="#059669" strokeWidth="1.8" className="packet-flow" />

          {/* Paired checkpoint */}
          <rect x="170" y="26" width="80" height="66" rx="10" fill="#0B1324" />
          <rect x="201" y="43" width="18" height="14" rx="3" stroke="#34D399" strokeWidth="1.5" />
          <path d="M205 43v-4a5 5 0 0 1 10 0v4" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" />
          <text x="210" y="75" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Whitelist
          </text>
          <text x="210" y="86" textAnchor="middle" fill="#6EE7B7" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            Both required
          </text>

          <path d="M250 59h22" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
          <rect x="276" y="16" width="78" height="38" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
          <text x="315" y="34" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700" fontFamily="DM Sans, sans-serif">
            Match ✓
          </text>
          <text x="315" y="46" textAnchor="middle" fill="#047857" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            Order placed
          </text>

          <rect x="276" y="64" width="78" height="38" rx="8" fill="#FEF2F2" stroke="#FECACA" />
          <text x="315" y="82" textAnchor="middle" fill="#B91C1C" fontSize="10" fontWeight="700" fontFamily="DM Sans, sans-serif">
            Other IP ✕
          </text>
          <text x="315" y="94" textAnchor="middle" fill="#DC2626" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            Rejected
          </text>
        </svg>
      );

    /* 03. Why: identification and traceability */
    case 2:
      return (
        <svg viewBox="0 0 360 118" className="h-auto w-full" fill="none">
          {/* Clean 1-to-1 trace */}
          <rect x="6" y="10" width="94" height="44" rx="8" fill="#FFFFFF" stroke="#A7F3D0" />
          <circle cx="24" cy="32" r="9" fill="#ECFDF5" stroke="#059669" />
          <circle cx="24" cy="29" r="3" fill="#047857" />
          <path d="M18 37c1.5-2.5 10.5-2.5 12 0" stroke="#047857" strokeWidth="1.4" strokeLinecap="round" />
          <text x="40" y="29" fill="#0F172A" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Only you
          </text>
          <text x="40" y="42" fill="#047857" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            1 customer
          </text>

          <path d="M104 32h46" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
          <rect x="154" y="12" width="102" height="40" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
          <text x="205" y="30" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            103.87.14.22
          </text>
          <text x="205" y="43" textAnchor="middle" fill="#047857" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            Dedicated IP
          </text>
          <path d="M260 32h22" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
          <rect x="286" y="12" width="68" height="40" rx="8" fill="#0B1324" />
          <text x="320" y="36" textAnchor="middle" fill="#34D399" fontSize="10" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Traced ✓
          </text>

          {/* Shared VPN / Wi-Fi rejected */}
          <rect x="6" y="66" width="142" height="42" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="77" y="84" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Shared VPN / Café Wi-Fi
          </text>
          <text x="77" y="97" textAnchor="middle" fill="#475569" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            Mixed with other users
          </text>
          <path d="M152 87h32" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="188" y="66" width="166" height="42" rx="8" fill="#FEF2F2" stroke="#FECACA" />
          <text x="271" y="91" textAnchor="middle" fill="#B91C1C" fontSize="10" fontWeight="600" fontFamily="DM Sans, sans-serif">
            No clear investor link ✕
          </text>
        </svg>
      );

    /* 04. Secure login */
    case 3:
      return (
        <svg viewBox="0 0 360 118" className="h-auto w-full" fill="none">
          <rect x="6" y="22" width="98" height="74" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="55" y="42" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            LAYER 1
          </text>
          <text x="55" y="59" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            OAuth + 2FA
          </text>
          <text x="55" y="75" textAnchor="middle" fill="#475569" fontSize="9" fontFamily="DM Sans, sans-serif">
            Broker login
          </text>

          <text x="118" y="64" textAnchor="middle" fill="#059669" fontSize="15" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            +
          </text>

          <rect x="132" y="22" width="102" height="74" rx="10" fill="#ECFDF5" stroke="#A7F3D0" />
          <text x="183" y="42" textAnchor="middle" fill="#047857" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            LAYER 2
          </text>
          <text x="183" y="59" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Static IP check
          </text>
          <text x="183" y="75" textAnchor="middle" fill="#047857" fontSize="9" fontFamily="DM Sans, sans-serif">
            Extra guard
          </text>

          <path d="M238 59h24" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
          <path d="m257 54 6 5-6 5" stroke="#059669" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

          <rect x="266" y="22" width="88" height="74" rx="10" fill="#0B1324" />
          <path d="M310 38 322 43v6.5c0 6-4.5 10.3-12 12.7-7.5-2.4-12-6.7-12-12.7V43l12-5Z" stroke="#34D399" strokeWidth="1.6" />
          <path d="m305 50 3.5 3.5 6.5-6.5" stroke="#34D399" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="310" y="79" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            2-Check Safe
          </text>
        </svg>
      );

    /* 05. Every algo order is tagged */
    case 4:
      return (
        <svg viewBox="0 0 360 118" className="h-auto w-full" fill="none">
          <rect x="6" y="26" width="90" height="66" rx="9" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="51" y="52" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Algo order
          </text>
          <text x="51" y="68" textAnchor="middle" fill="#475569" fontSize="9" fontFamily="DM Sans, sans-serif">
            Sent via API
          </text>

          <path d="M100 59h26" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />

          <rect x="130" y="20" width="112" height="78" rx="10" fill="#ECFDF5" stroke="#A7F3D0" />
          <rect x="144" y="34" width="84" height="24" rx="5" fill="#FFFFFF" stroke="#A7F3D0" />
          <text x="186" y="49" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            TAG #EX-4920
          </text>
          <text x="186" y="73" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Broker adds ID
          </text>
          <text x="186" y="86" textAnchor="middle" fill="#047857" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            Automatic for you
          </text>

          <path d="M246 59h24" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />

          <rect x="274" y="26" width="80" height="66" rx="9" fill="#0B1324" />
          <text x="314" y="52" textAnchor="middle" fill="#34D399" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Audit trail
          </text>
          <text x="314" y="68" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="DM Sans, sans-serif">
            Logged ✓
          </text>
        </svg>
      );

    /* 06. Speed threshold: 10 orders/sec */
    case 5:
      return (
        <svg viewBox="0 0 360 118" className="h-auto w-full" fill="none">
          <text x="10" y="22" fill="#0F172A" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Speed limit: 10 orders / second
          </text>

          {/* Left calm green zone */}
          <rect x="10" y="34" width="212" height="52" rx="9" fill="#ECFDF5" stroke="#A7F3D0" />
          <text x="24" y="55" fill="#065F46" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Under 10 orders/sec (Most retail)
          </text>
          <text x="24" y="72" fill="#047857" fontSize="9.5" fontWeight="500" fontFamily="DM Sans, sans-serif">
            Only static IP required ✓
          </text>

          {/* Threshold divider */}
          <line x1="229" y1="28" x2="229" y2="96" stroke="#0F172A" strokeWidth="2" strokeDasharray="3 3" />
          <rect x="205" y="92" width="48" height="20" rx="4" fill="#0F172A" />
          <text x="229" y="105" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            10/sec
          </text>

          {/* Right fast indigo zone */}
          <rect x="236" y="34" width="114" height="52" rx="9" fill="#EEF2FF" stroke="#A5B4FC" />
          <text x="293" y="55" textAnchor="middle" fill="#312E81" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Above 10/sec
          </text>
          <text x="293" y="72" textAnchor="middle" fill="#4338CA" fontSize="9" fontFamily="DM Sans, sans-serif">
            Needs algo reg.
          </text>
        </svg>
      );

    /* 07. For you and your family only */
    case 6:
      return (
        <svg viewBox="0 0 360 118" className="h-auto w-full" fill="none">
          {/* Family green container */}
          <rect x="8" y="10" width="228" height="98" rx="12" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.5" />
          <text x="22" y="29" fill="#047857" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            ALLOWED · FAMILY BOUNDARY ✓
          </text>

          <rect x="20" y="38" width="96" height="26" rx="6" fill="#FFFFFF" stroke="#A7F3D0" />
          <text x="68" y="55" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Self
          </text>

          <rect x="124" y="38" width="98" height="26" rx="6" fill="#FFFFFF" stroke="#A7F3D0" />
          <text x="173" y="55" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Spouse
          </text>

          <rect x="20" y="71" width="96" height="26" rx="6" fill="#FFFFFF" stroke="#A7F3D0" />
          <text x="68" y="88" textAnchor="middle" fill="#065F46" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Dep. Children
          </text>

          <rect x="124" y="71" width="98" height="26" rx="6" fill="#FFFFFF" stroke="#A7F3D0" />
          <text x="173" y="88" textAnchor="middle" fill="#065F46" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Dep. Parents
          </text>

          {/* Outside box: Not allowed */}
          <rect x="250" y="18" width="102" height="82" rx="10" fill="#FEF2F2" stroke="#FECACA" strokeDasharray="4 3" />
          <text x="301" y="45" textAnchor="middle" fill="#B91C1C" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Friends &amp;
          </text>
          <text x="301" y="60" textAnchor="middle" fill="#B91C1C" fontSize="10.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Clients
          </text>
          <text x="301" y="82" textAnchor="middle" fill="#DC2626" fontSize="9.5" fontWeight="700" fontFamily="DM Sans, sans-serif">
            Not allowed ✕
          </text>
        </svg>
      );

    /* 08. One backup IP is allowed */
    case 7:
      return (
        <svg viewBox="0 0 360 118" className="h-auto w-full" fill="none">
          <rect x="8" y="12" width="146" height="42" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
          <text x="22" y="30" fill="#047857" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            PRIMARY IP · LIVE
          </text>
          <text x="22" y="44" fill="#065F46" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            103.87.14.22
          </text>

          <rect x="8" y="64" width="146" height="42" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="22" y="82" fill="#475569" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            BACKUP IP · STANDBY
          </text>
          <text x="22" y="96" fill="#0F172A" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            103.87.14.98
          </text>

          <path d="M154 33c32 0 32 26 64 26" stroke="#059669" strokeWidth="1.8" className="packet-flow" />
          <path d="M154 85c32 0 32-26 64-26" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />

          <rect x="222" y="26" width="130" height="66" rx="10" fill="#0B1324" />
          <text x="287" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Broker Whitelist
          </text>
          <text x="287" y="72" textAnchor="middle" fill="#34D399" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Up to 2 IPs allowed ✓
          </text>
        </svg>
      );

    /* 09. IP changes are limited */
    case 8:
      return (
        <svg viewBox="0 0 360 118" className="h-auto w-full" fill="none">
          <text x="10" y="21" fill="#0F172A" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Calendar week limit
          </text>
          <text x="350" y="21" textAnchor="end" fill="#047857" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            Max 1 IP change / week
          </text>

          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
            const x = 10 + idx * 49;
            const isEditable = idx === 0;
            return (
              <g key={day}>
                <rect
                  x={x}
                  y="32"
                  width="43"
                  height="52"
                  rx="7"
                  fill={isEditable ? '#ECFDF5' : '#FFFFFF'}
                  stroke={isEditable ? '#059669' : '#CBD5E1'}
                />
                <text
                  x={x + 21.5}
                  y="51"
                  textAnchor="middle"
                  fill={isEditable ? '#047857' : '#64748B'}
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {day}
                </text>
                {isEditable ? (
                  <text
                    x={x + 21.5}
                    y="71"
                    textAnchor="middle"
                    fill="#059669"
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="DM Sans, sans-serif"
                  >
                    1x ✓
                  </text>
                ) : (
                  <path
                    d={`M${x + 17.5} 68v-2.5a4 4 0 0 1 8 0V68m-9.5 0h11v7h-11z`}
                    stroke="#64748B"
                    strokeWidth="1.3"
                    strokeLinejoin="round"
                  />
                )}
              </g>
            );
          })}

          <text x="180" y="106" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="500" fontFamily="DM Sans, sans-serif">
            With IP Store your IP never rotates, so you never burn this change.
          </text>
        </svg>
      );

    /* 10. In force for every broker from 1 April 2026 */
    default:
      return (
        <svg viewBox="0 0 360 118" className="h-auto w-full" fill="none">
          <line x1="56" y1="54" x2="304" y2="54" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="56" y1="54" x2="304" y2="54" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" className="packet-flow" />

          {/* Stop 1 */}
          <rect x="6" y="14" width="98" height="32" rx="7" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="55" y="29" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            4 FEB 2025
          </text>
          <text x="55" y="40" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="600" fontFamily="DM Sans, sans-serif">
            SEBI Rule issued
          </text>
          <circle cx="55" cy="54" r="5" fill="#059669" />

          {/* Stop 2 */}
          <rect x="122" y="68" width="110" height="36" rx="7" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="177" y="84" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            30 SEP 2025
          </text>
          <text x="177" y="96" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="600" fontFamily="DM Sans, sans-serif">
            Timeline finalized
          </text>
          <circle cx="177" cy="54" r="5" fill="#059669" />

          {/* Stop 3 */}
          <rect x="242" y="10" width="112" height="36" rx="8" fill="#0B1324" />
          <text x="298" y="26" textAnchor="middle" fill="#34D399" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            1 APRIL 2026
          </text>
          <text x="298" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Mandatory ✓
          </text>
          <circle cx="298" cy="54" r="6.5" fill="#059669" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );
  }
}
