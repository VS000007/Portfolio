import React from 'react';

/**
 * Articulated Multi-Joint Anime Road Guide Rig — Varnit Sharma
 *
 * Designed specifically for walking continuously along a side-scrolling
 * cobblestone road (full head-to-shoe silhouette visibly planted on the road!):
 *  - Slight 3/4 right-facing stride so walking forward feels natural
 *  - Articulated arms & legs with proper shoulder/hip/knee bends & rounded cuffs
 *  - Backpack strap & subtle satchel giving CSE/student adventurer silhouette
 *  - Expressive blinking eyes, cursor gaze tracking & lip-sync talking mouth
 *  - Zero rectangular tint boxes — cleanly integrated with warm sunlit rim shading
 */
export function VarnitGuideRig({
  isWalking = false,
  isTalking = false,
  isPresenting = false,
  direction = 1,
  gaze = { x: 0, y: 0 },
}) {
  const px = Math.max(-3.2, Math.min(3.2, gaze.x * 3.2));
  const py = Math.max(-2.2, Math.min(2.2, gaze.y * 2.2));

  return (
    <div
      className={[
        'rig-root',
        isWalking ? 'rig-walking' : 'rig-idle',
        isPresenting ? 'rig-presenting' : '',
        isTalking ? 'rig-talking' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ '--facing': direction }}
    >
      {/* Dynamic ground contact shadow directly on cobblestone road */}
      <div className="rig-shadow" />

      <svg
        className="rig-svg"
        viewBox="0 0 320 470"
        aria-label="Varnit Sharma walking anime guide"
      >
        <defs>
          <linearGradient id="vSkin" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f4c39b" />
            <stop offset="65%" stopColor="#e2a378" />
            <stop offset="100%" stopColor="#c57f55" />
          </linearGradient>
          <linearGradient id="vJacket" x1="0" y1="0" x2="1" y2="0.85">
            <stop offset="0%" stopColor="#ef5b3f" />
            <stop offset="52%" stopColor="#d13e26" />
            <stop offset="100%" stopColor="#992718" />
          </linearGradient>
          <linearGradient id="vJacketShade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c63720" />
            <stop offset="100%" stopColor="#862113" />
          </linearGradient>
          <linearGradient id="vPants" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3c474f" />
            <stop offset="100%" stopColor="#222a30" />
          </linearGradient>
          <linearGradient id="vHair" x1="0" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#5e3c2d" />
            <stop offset="55%" stopColor="#3b241a" />
            <stop offset="100%" stopColor="#22140e" />
          </linearGradient>
        </defs>

        <g className="rig-flip-wrap">
          {/* Student Backpack (visible slightly behind torso in 3/4 walk) */}
          <g className="rig-bag" stroke="#231c18" strokeWidth="3.5" strokeLinejoin="round">
            <rect x="92" y="198" width="44" height="86" rx="14" fill="#2c3a44" />
            <rect x="96" y="218" width="36" height="12" rx="4" fill="#f1be48" strokeWidth="2.5" />
            <path d="M96 254 L132 254" stroke="#455866" strokeWidth="3" />
          </g>

          {/* Back Leg */}
          <g className="rig-leg-back" stroke="#231c18" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
            <path d="M138 308 L170 308 L168 416 L134 416 Z" fill="#262f36" />
            {/* Rounded Cuff */}
            <rect x="132" y="406" width="38" height="13" rx="5" fill="#1c2328" />
            {/* Sneaker */}
            <path d="M128 418 L172 418 Q186 418 186 432 Q186 440 176 440 L128 440 Q122 440 124 428 Z" fill="#f6f3ea" />
            <path d="M130 432 L183 432" stroke="#d13e26" strokeWidth="4" />
          </g>

          {/* Back Arm */}
          <g className="rig-arm-back" stroke="#231c18" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
            <path d="M122 204 Q100 248 96 294 L120 298 Q128 260 140 222 Z" fill="url(#vJacketShade)" />
            <path d="M96 284 L122 288" stroke="#f7f4eb" strokeWidth="5.5" />
            <circle cx="108" cy="306" r="12.5" fill="url(#vSkin)" />
          </g>

          {/* Front Leg */}
          <g className="rig-leg-front" stroke="#231c18" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
            <path d="M164 308 L198 308 L200 416 L166 416 Z" fill="url(#vPants)" />
            <rect x="164" y="406" width="38" height="13" rx="5" fill="#222a30" />
            {/* Sneaker facing slightly right */}
            <path d="M162 418 L206 418 Q222 418 222 432 Q222 440 212 440 L162 440 Q156 440 158 428 Z" fill="#f8f5ec" />
            <path d="M164 432 L219 432" stroke="#d13e26" strokeWidth="4" />
            <path d="M180 418 L188 425 M194 418 L201 425" stroke="#231c18" strokeWidth="2.4" />
          </g>

          {/* Breathing Upper Body */}
          <g className="rig-torso">
            {/* Kurta-Style Varsity Jacket */}
            <g stroke="#231c18" strokeWidth="3.6" strokeLinejoin="round">
              <path
                d="M118 190 Q164 176 208 192 L220 318 Q166 330 112 316 Z"
                fill="url(#vJacket)"
              />
              {/* Soft warm left rim light */}
              <path
                d="M122 194 Q146 184 162 186 L154 316 Q128 316 116 310 Z"
                fill="rgba(255,245,212,0.22)"
                stroke="none"
              />
              {/* Cream Nehru Collar */}
              <path
                d="M142 180 Q168 196 192 180 L190 202 Q168 214 146 202 Z"
                fill="#f8f5ec"
              />
              {/* Center Placket & 3 Gold Buttons */}
              <path d="M165 202 L179 202 L182 322 L166 322 Z" fill="#f8f5ec" />
              <circle cx="174" cy="226" r="4" fill="#f3c14b" strokeWidth="2.2" />
              <circle cx="174" cy="254" r="4" fill="#f3c14b" strokeWidth="2.2" />
              <circle cx="175" cy="282" r="4" fill="#f3c14b" strokeWidth="2.2" />
              {/* Cream Bottom Hem Stripe */}
              <path d="M114 303 Q166 314 218 304" stroke="#f8f5ec" strokeWidth="5.5" fill="none" />
              {/* Backpack shoulder strap */}
              <path d="M138 188 Q144 236 130 282" stroke="#2c3a44" strokeWidth="9" strokeLinecap="round" fill="none" />
            </g>

            {/* Front Arm — natural bent elbow swinging when walking, gentle wave/present when stopped */}
            <g className="rig-arm-front" stroke="#231c18" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
              <path
                d="M196 198 Q226 232 232 276 Q233 288 216 292 Q204 268 190 228 Z"
                fill="url(#vJacket)"
              />
              <path d="M206 276 L232 272" stroke="#f8f5ec" strokeWidth="5.5" />
              <g transform="translate(222, 298)">
                <ellipse cx="0" cy="0" rx="12.5" ry="13.5" fill="url(#vSkin)" />
                <path d="M-5 0 L-6 9 M1 2 L1 10 M6 0 L7 8" stroke="#9e6240" strokeWidth="1.5" opacity="0.55" />
              </g>
            </g>

            {/* Head Group (subtle cursor tracking + nod) */}
            <g
              className="rig-head"
              style={{ transform: `translate(${px * 0.5}px, ${py * 0.4}px)` }}
            >
              {/* Neck */}
              <rect
                x="152"
                y="158"
                width="28"
                height="28"
                rx="9"
                fill="url(#vSkin)"
                stroke="#231c18"
                strokeWidth="3.6"
              />
              <ellipse cx="166" cy="171" rx="12" ry="5" fill="rgba(140,80,50,0.22)" />

              {/* Ear */}
              <circle cx="116" cy="126" r="12" fill="#e2a378" stroke="#231c18" strokeWidth="3.6" />
              <path d="M114 122 Q119 126 115 131" stroke="#a66946" strokeWidth="2" fill="none" />

              {/* Face Contour (warm slightly turned 3/4 profile) */}
              <path
                d="M118 110 Q120 62 168 62 Q216 62 216 112 Q216 166 168 176 Q118 166 118 110 Z"
                fill="url(#vSkin)"
                stroke="#231c18"
                strokeWidth="3.6"
              />
              {/* Soft warm cheek blush */}
              <ellipse cx="142" cy="140" rx="9" ry="4.5" fill="rgba(229,112,88,0.22)" />
              <ellipse cx="202" cy="140" rx="8" ry="4.5" fill="rgba(229,112,88,0.22)" />

              {/* Expressive Eyes with Live Gaze & Blink */}
              <g className="rig-eyes">
                <ellipse cx="152" cy="122" rx="9.5" ry="11.5" fill="#ffffff" stroke="#231c18" strokeWidth="2.4" />
                <ellipse cx="195" cy="122" rx="8.8" ry="11.2" fill="#ffffff" stroke="#231c18" strokeWidth="2.4" />
                <g style={{ transform: `translate(${px * 0.78}px, ${py * 0.78}px)` }}>
                  <ellipse cx="154" cy="123" rx="5.8" ry="7.2" fill="#2c1d18" />
                  <ellipse cx="196.5" cy="123" rx="5.4" ry="7" fill="#2c1d18" />
                  <circle cx="156" cy="119.5" r="2.4" fill="#ffffff" />
                  <circle cx="198" cy="119.5" r="2.3" fill="#ffffff" />
                </g>
              </g>

              {/* Friendly Eyebrows */}
              <path d="M140 104 Q152 98 164 103" fill="none" stroke="#3b241a" strokeWidth="3.8" strokeLinecap="round" />
              <path d="M184 103 Q195 98 205 104" fill="none" stroke="#3b241a" strokeWidth="3.8" strokeLinecap="round" />

              {/* Cute Nose */}
              <path d="M178 131 Q182 137 176 140" fill="none" stroke="#a66946" strokeWidth="2" strokeLinecap="round" />

              {/* Animated Talking Lip-Sync Mouth */}
              {isTalking ? (
                <ellipse
                  className="rig-mouth-talk"
                  cx="175"
                  cy="153"
                  rx="8.5"
                  ry="6"
                  fill="#a63c32"
                  stroke="#231c18"
                  strokeWidth="2.6"
                />
              ) : (
                <path
                  d="M162 151 Q175 162 187 151"
                  fill="none"
                  stroke="#231c18"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              )}

              {/* Layered Fluffy Anime Hair */}
              <g className="rig-hair" stroke="#231c18" strokeWidth="3.6" strokeLinejoin="round">
                <path
                  d="M110 118 Q100 72 132 50 Q158 32 188 38 Q220 42 228 74 Q236 94 222 118 Q214 98 202 90 Q192 108 184 82 Q168 106 156 82 Q138 108 126 90 Q118 104 110 118 Z"
                  fill="url(#vHair)"
                />
                <path
                  d="M134 62 Q168 48 202 62"
                  fill="none"
                  stroke="rgba(255,228,186,0.34)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
