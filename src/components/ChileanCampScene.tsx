'use client'

interface ChileanCampSceneProps {
  className?: string
}

/**
 * Illustrated Chilean Andean dusk camp scene (Cordillera, pines, lake reflection, tent).
 * Adapted from Mi_Grupo_AGSCh.html so it works 100% offline in Camp Mode.
 */
export function ChileanCampScene({ className = '' }: ChileanCampSceneProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 570 340"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="agsch-sky" x2="0" y2="1">
          <stop stopColor="#214b9e" />
          <stop offset="0.36" stopColor="#ed8c83" />
          <stop offset="0.58" stopColor="#ffca65" />
        </linearGradient>
        <path
          id="agsch-pine"
          d="M0 0L-8 24L-4 22L-14 42L-8 39L-20 62L-12 59L-24 81H-3V100H3V81H24L12 59L20 62L8 39L14 42L4 22L8 24Z"
        />
      </defs>
      <path fill="url(#agsch-sky)" d="M0 0H570V340H0Z" />
      <circle cx="421" cy="118" r="54" fill="#ffe7a3" />
      <path
        fill="#fff4da"
        d="M370 18l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM512 38l1 4 5 1-5 1-1 4-1-4-5-1 5-1zM295 56h76l-32-4-15-4zM455 85h111l-43-5-15-5z"
      />
      <path
        fill="#6965a3"
        d="M0 191L190 99 245 131 321 63 360 113 378 110 434 158 497 99 520 120 570 79V244H0Z"
      />
      <path
        fill="#ffe1c8"
        d="M272 107l49-44 39 50-34-23-3 14-10-13zM470 124l27-25 23 21-20-9-10 10 3-9z"
      />
      <path
        fill="#344987"
        d="M0 141L230 93 311 172 357 135 400 174 485 140 570 95V230H0Z"
      />
      <path fill="#477aba" d="M0 194H570V286H0Z" />
      <path
        fill="#ffcb84"
        d="M355 194h105l-27 4h-54l56 3-78 3 62 4-47 4 23 4-51 1 29-6-42-5 55-6z"
      />
      <path
        fill="#12336e"
        d="M0 201L167 138 250 196 318 211H0ZM570 151L414 221H570Z"
      />
      <g fill="#102962">
        <use href="#agsch-pine" transform="translate(492 126) scale(.9)" />
        <use href="#agsch-pine" transform="translate(541 52) scale(1.9)" />
        <use href="#agsch-pine" transform="translate(460 164) scale(.54)" />
        <use href="#agsch-pine" transform="translate(274 141) scale(1.1)" />
      </g>
      <path fill="#061d4d" d="M0 264Q210 216 330 239T570 204V340H0Z" />
      <path fill="#dc632a" d="M310 287L379 201 426 289Z" />
      <path fill="#ffb532" d="M379 201L461 212 518 276 426 289Z" />
      <path fill="#ffe299" d="M379 201L310 287 362 277Z" />
      <path fill="#341e44" d="M379 201L362 277 407 283Z" />
      <path
        stroke="#fce4ac"
        fill="none"
        d="M288 290L379 201 426 289M461 212L539 277"
      />
      <g fill="#001338">
        <use href="#agsch-pine" transform="translate(568 107) scale(2.6)" />
        <path d="M0 303Q132 232 309 302T570 264V340H0Z" />
      </g>
    </svg>
  )
}
