import type { EducationLogoKey, ExperienceLogoKey } from '@/data/portfolio';

type EducationLogoProps = {
  logoKey: EducationLogoKey;
};

export function EducationLogo({ logoKey }: EducationLogoProps) {
  switch (logoKey) {
    case 'ntu':
      return (
        <span className="education-logo education-logo--image">
          <img
            className="education-logo__image education-logo__image--ntu"
            src="/assets/aistudio/1._NTU_Logo_45535780.png"
            alt="Logo Nanyang Technological University (NTU) Singapore"
            referrerPolicy="no-referrer"
          />
        </span>
      );

    case 'lpdp':
      return (
        <span className="education-logo education-logo--image">
          <svg
            className="education-logo__image education-logo__image--lpdp"
            viewBox="0 0 300 132"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Logo LPDP Lembaga Pengelola Dana Pendidikan"
          >
            {/* Official LPDP orange and yellow intertwined flame emblem */}
            <path
              d="M42 94C21 76 5 55 4 24C12 42 23 51 35 55C32 45 34 33 41 21C44 37 49 48 61 56C54 67 48 77 42 94Z"
              fill="#F06D1C"
            />
            <path
              d="M42 94C42 75 37 64 26 52C19 44 19 31 28 17C32 10 36 5 39 1C38 11 41 19 48 27C55 34 61 41 62 49C55 48 48 53 45 61C58 55 71 42 78 21C78 52 63 75 42 94Z"
              fill="#FFD200"
            />
            <path
              d="M44 2C49 9 52 17 48 24C44 19 41 12 44 2Z"
              fill="#FFD200"
            />
            <path
              d="M40 4C31 16 27 28 32 39C38 48 47 52 55 48C59 41 55 32 46 24C40 18 39 10 40 4Z"
              fill="#F06D1C"
            />
            <path
              d="M27 33C29 44 38 51 50 56C47 64 43 72 42 84C35 72 29 63 23 53C19 46 21 38 27 33Z"
              fill="#FFD200"
            />
            <path
              d="M32 54C36 56 38 60 36 65C33 62 31 58 32 54Z"
              fill="#FFFFFF"
            />
            <path
              d="M25 46C28 49 29 52 27 55C24 52 23 49 25 46Z"
              fill="#FFFFFF"
            />
            {/* Wordmark "lpdp" + "lembaga pengelola dana pendidikan" */}
            <text
              x="92"
              y="74"
              fill="#504741"
              fontFamily="Roboto, system-ui, sans-serif"
              fontSize="78"
              fontWeight="500"
              letterSpacing="-2"
            >
              lpdp
            </text>
            <text
              x="4"
              y="120"
              fill="#504741"
              fontFamily="Roboto, system-ui, sans-serif"
              fontSize="17.2"
              fontWeight="400"
              letterSpacing="0.1"
            >
              lembaga pengelola dana pendidikan
            </text>
          </svg>
        </span>
      );

    case 'ugm':
      return (
        <span className="education-logo education-logo--image">
          <img
            className="education-logo__image education-logo__image--ugm"
            src="/assets/aistudio/3._Logo_UGM_3a971e34.png"
            alt="Logo Universitas Gadjah Mada (UGM)"
            referrerPolicy="no-referrer"
          />
        </span>
      );

    case 'ut':
      return (
        <span className="education-logo education-logo--image">
          <img
            className="education-logo__image education-logo__image--ut"
            src="/assets/aistudio/4._Logo_UT_dc03b374.png"
            alt="Logo United Tractors Member of Astra"
            referrerPolicy="no-referrer"
          />
        </span>
      );

    case 'smkn7':
      return (
        <span className="education-logo education-logo--image">
          <img
            className="education-logo__image education-logo__image--smkn7"
            src="/assets/aistudio/5._Logo_SMKN_7_9fa73920.jpg"
            alt="Logo SMK Negeri 7 Jakarta"
            referrerPolicy="no-referrer"
          />
        </span>
      );
  }
}

type CareerLogoProps = {
  logoKey: ExperienceLogoKey;
};

export function CareerLogo({ logoKey }: CareerLogoProps) {
  switch (logoKey) {
    case 'gsi':
      return (
        <span className="education-logo education-logo--image">
          <svg
            className="education-logo__image education-logo__image--gsi"
            viewBox="0 0 226 66"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Logo PT Global Service Indonesia (GSI)"
          >
            <rect x="2" y="10" width="46" height="46" rx="11" fill="#102D29" />
            <circle cx="25" cy="33" r="13.5" stroke="#FECE04" strokeWidth="3.2" />
            <path d="M25 25V33H33" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <text
              x="60"
              y="36"
              fill="#102D29"
              fontFamily="Roboto, system-ui, sans-serif"
              fontSize="27"
              fontWeight="700"
              letterSpacing="0.5"
            >
              GSI
            </text>
            <text
              x="60"
              y="53"
              fill="#35554F"
              fontFamily="Roboto, system-ui, sans-serif"
              fontSize="10.2"
              fontWeight="600"
              letterSpacing="0.9"
            >
              GLOBAL SERVICE INDONESIA
            </text>
          </svg>
        </span>
      );

    case 'ut':
      return (
        <span className="education-logo education-logo--image">
          <img
            className="education-logo__image education-logo__image--ut"
            src="/assets/aistudio/4._Logo_UT_dc03b374.png"
            alt="Logo PT United Tractors Tbk"
            referrerPolicy="no-referrer"
          />
        </span>
      );

    case 'jpmorgan':
      return (
        <span className="education-logo education-logo--image">
          <svg
            className="education-logo__image education-logo__image--jpmorgan"
            viewBox="0 0 206 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Logo JPMorganChase"
          >
            <text
              x="2"
              y="35"
              fill="#231F20"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontSize="26"
              fontWeight="600"
              letterSpacing="-0.5"
            >
              JPMorganChase
            </text>
          </svg>
        </span>
      );

    case 'astra':
      return (
        <span className="education-logo education-logo--image">
          <svg
            className="education-logo__image education-logo__image--astra"
            viewBox="0 0 172 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Logo PT Astra International Tbk"
          >
            <g transform="translate(24, 28)">
              <polygon points="0,-19 4.5,-5.5 0,0 -4.5,-5.5" fill="#004B93" />
              <polygon points="0,19 4.5,5.5 0,0 -4.5,5.5" fill="#004B93" />
              <polygon points="-19,0 -5.5,-4.5 0,0 -5.5,4.5" fill="#004B93" />
              <polygon points="19,0 5.5,-4.5 0,0 5.5,4.5" fill="#004B93" />
              <polygon points="-13.5,-13.5 -2,-6.5 0,0 -6.5,-2" fill="#0073CF" />
              <polygon points="13.5,-13.5 6.5,-2 0,0 2,-6.5" fill="#0073CF" />
              <polygon points="-13.5,13.5 -6.5,2 0,0 -2,6.5" fill="#0073CF" />
              <polygon points="13.5,13.5 2,6.5 0,0 6.5,2" fill="#0073CF" />
            </g>
            <text
              x="52"
              y="36"
              fill="#004B93"
              fontFamily="Roboto, system-ui, sans-serif"
              fontSize="27"
              fontWeight="800"
              letterSpacing="1.6"
            >
              ASTRA
            </text>
          </svg>
        </span>
      );
  }
}
