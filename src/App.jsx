import { AnimatePresence, motion } from 'framer-motion';
import {
  Box,
  Check,
  ChevronRight,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Github,
  Layers,
  Linkedin, Mail,
  Menu,
  Smartphone,
  Star,
  Terminal,
  X
} from 'lucide-react';
import { useEffect, useState } from 'react';

// --- 1. IMPROVED ICONS (Official Brand SVGs) ---
const TechIcon = ({ name }) => {
  // Standard sizing class
  const c = "w-5 h-5";

  switch (name) {
    case 'React Native':
    case 'React.js':
      return <svg viewBox="-11.5 -10.23174 23 20.46348" className={`text-[#61DAFB] ${c}`}><circle cx="0" cy="0" r="2.05" fill="currentColor" /><g stroke="currentColor" strokeWidth="1" fill="none"><ellipse rx="11" ry="4.2" /><ellipse rx="11" ry="4.2" transform="rotate(60)" /><ellipse rx="11" ry="4.2" transform="rotate(120)" /></g></svg>;
    case 'Expo':
      return <svg width="24px" height="24px" viewBox="0 -183.5 512 512" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" preserveAspectRatio="xMidYMid">
        <g fill="#000020">
          <path d="M66.6783973,46.5413294 C67.8291061,44.8451711 69.0888057,44.6294864 70.1107072,44.6294864 C71.1326087,44.6294864 72.8350272,44.8451711 73.9861863,46.5413294 C83.0567441,59.0000603 98.0290194,83.8184395 109.073572,102.125744 C116.275973,114.064741 121.807933,123.234382 122.942878,124.401304 C127.203428,128.782104 133.046597,126.05193 136.441976,121.082939 C139.784661,116.190963 140.712434,112.755951 140.712434,109.091247 C140.712434,106.595268 92.2849333,16.5289974 87.4078196,9.03209576 C82.7176116,1.82134459 81.1899387,0 73.16245,0 L67.1553447,0 C59.1517259,0 57.9951622,1.82134459 53.3045039,9.03209576 C48.4278405,16.5289974 0,106.595268 0,109.091247 C0,112.755951 0.927977482,116.190963 4.27073475,121.082939 C7.66608684,126.05193 13.5092105,128.782104 17.7696253,124.401304 C18.9047061,123.234382 24.4366655,114.064741 31.6391568,102.125744 C42.6835292,83.8184395 57.6078395,59.0000603 66.6783973,46.5413294 Z">

          </path>
          <path d="M387.841898,39.3946846 C407.787668,39.3946846 423.649434,57.4016785 423.649434,79.673636 C423.649434,101.945594 407.787668,120.110579 387.841898,120.110579 C377.1626,120.110579 368.838765,115.687894 363.499115,107.632032 L363.499115,107.632032 L363.499115,144.120084 L341.355065,144.120084 L341.355065,40.9742858 L363.499115,40.9742858 L363.499115,51.8733221 C368.838765,43.8175048 377.1626,39.3946846 387.841898,39.3946846 Z M471.952632,39.3946846 C494.565974,39.3946846 512,56.769802 512,79.8317177 C512,102.893183 494.565974,120.110579 471.952632,120.110579 C449.179406,120.110579 431.903462,102.893183 431.903462,79.8317177 C431.903462,56.769802 449.179406,39.3946846 471.952632,39.3946846 Z M241.752323,7.96128353 L241.752323,30.3911426 L197.620952,30.3911426 L197.620952,50.2938561 L236.883767,50.2938561 L236.883767,72.7234449 L197.620952,72.7234449 L197.620952,96.1010737 L241.752323,96.1010737 L241.752323,118.531113 L174.377535,118.531113 L174.377535,7.96128353 L241.752323,7.96128353 Z M277.784596,40.9742858 L290.505896,59.2973079 L303.383926,40.9742858 L329.768711,40.9742858 L303.698288,78.409883 L331.653081,118.531113 L304.954385,118.531113 L290.348715,97.5229084 L275.743045,118.531113 L249.358711,118.531113 L277.156323,78.5679647 L251.0859,40.9742858 L277.784596,40.9742858 Z M382.816611,60.5610609 C371.979682,60.5610609 363.499115,68.9326363 363.499115,79.673636 C363.499115,90.5727174 371.979682,98.7866614 382.816611,98.7866614 C393.49591,98.7866614 402.133657,90.4146357 402.133657,79.673636 C402.133657,69.0907181 393.49591,60.5610609 382.816611,60.5610609 Z M471.952632,60.7186923 C461.427362,60.7186923 453.577321,68.7745546 453.577321,79.8317177 C453.577321,90.5727174 461.427362,98.7866614 471.952632,98.7866614 C482.315766,98.7866614 490.327942,90.5727174 490.327942,79.8317177 C490.327942,68.7745546 482.315766,60.7186923 471.952632,60.7186923 Z">

          </path>
        </g>
      </svg>
    case 'Firebase':
      return <svg viewBox="0 0 24 24" className={`text-[#FFCA28] ${c}`} fill="currentColor"><path d="M3.89 15.672L6.255.461A.54.54 0 017.27.288l2.543 4.771 5.836-11.092a.54.54 0 01.98 0l7.482 14.242L12 21.66 3.89 15.672z" /></svg>;
    case 'Google Maps':
      return <svg viewBox="0 0 24 24" className={`text-[#4285F4] ${c}`} fill="currentColor"><path d="M18.5 10.2c0 2.57-2.1 5.79-6.16 10.08C12.07 20.57 12 20.5 12 20.5s-.07.07-.34-.22C7.6 15.99 5.5 12.77 5.5 10.2c0-3.84 2.82-6.7 6.5-6.7s6.5 2.85 6.5 6.7z" /></svg>;
    case 'iOS':
      return <svg viewBox="0 0 24 24" className={`text-white ${c}`} fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.21-1.96 1.07-3.11-1.08.05-2.37.72-3.13 1.6-.69.82-1.27 2.08-1.09 3.2 1.21.09 2.42-.85 3.15-1.69" /></svg>;
    case 'Android':
      return <svg width="24px" height="24px" viewBox="-3 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">

        <title>Android-color</title>
        <desc>Created with Sketch.</desc>
        <defs>

        </defs>
        <g id="Icons" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
          <g id="Color-" transform="translate(-304.000000, -560.000000)" fill="#95CF00">
            <path d="M330.727009,569.600905 C329.935377,569.600905 329.294532,568.977195 329.294532,568.206729 C329.294532,567.436264 329.935377,566.815376 330.727009,566.815376 C331.518641,566.815376 332.159486,567.436264 332.159486,568.206729 C332.159486,568.977195 331.518641,569.600905 330.727009,569.600905 L330.727009,569.600905 Z M319.272991,569.600905 C318.481359,569.600905 317.840514,568.977195 317.840514,568.206729 C317.840514,567.436264 318.481359,566.815376 319.272991,566.815376 C320.064623,566.815376 320.705468,567.436264 320.705468,568.206729 C320.705468,568.977195 320.064623,569.600905 319.272991,569.600905 L319.272991,569.600905 Z M331.573737,564.018558 L332.107291,563.233981 L332.640845,562.460694 L333.829743,560.722208 C333.97763,560.507719 333.916736,560.219853 333.696355,560.078742 C333.478873,559.934809 333.180199,559.994075 333.038111,560.208564 L331.222867,562.852982 L330.677713,563.648847 C328.952361,562.996915 327.029826,562.632849 325,562.632849 C322.973074,562.632849 321.047639,562.996915 319.322287,563.648847 L318.780033,562.852982 L318.243579,562.071228 L316.967688,560.208564 C316.819801,559.994075 316.524027,559.937631 316.303645,560.078742 C316.086164,560.219853 316.025269,560.507719 316.170257,560.722208 L317.359155,562.460694 L317.892709,563.233981 L318.429163,564.018558 C314.37821,565.855822 311.637945,569.335616 311.637945,573.317766 L338.362055,573.317766 C338.362055,569.335616 335.62179,565.855822 331.573737,564.018558 Z M311.843828,575.174785 L311.637945,575.174785 L311.637945,595.613286 C311.637945,597.236061 312.992129,598.556859 314.662386,598.556859 L316.842999,598.556859 C316.767606,598.802392 316.727009,599.059214 316.727009,599.330147 L316.727009,605.214471 C316.727009,606.75258 318.011599,608 319.591964,608 C321.172328,608 322.456918,606.75258 322.456918,605.214471 L322.456918,599.330147 C322.456918,599.059214 322.413422,598.802392 322.340928,598.556859 L327.659072,598.556859 C327.586578,598.802392 327.545982,599.059214 327.545982,599.330147 L327.545982,605.214471 C327.545982,606.75258 328.827672,608 330.408036,608 C331.991301,608 333.275891,606.75258 333.275891,605.214471 L333.275891,599.330147 C333.275891,599.059214 333.232394,598.802392 333.157001,598.556859 L335.340514,598.556859 C337.010771,598.556859 338.362055,597.236061 338.362055,595.613286 L338.362055,575.174785 L311.843828,575.174785 Z M306.864954,575.174785 C305.28169,575.174785 304,576.422205 304,577.960314 L304,589.884184 C304,591.422293 305.28169,592.669713 306.864954,592.669713 C308.445319,592.669713 309.727009,591.422293 309.727009,589.884184 L309.727009,577.960314 C309.727009,576.422205 308.445319,575.174785 306.864954,575.174785 Z M343.137945,575.174785 C341.554681,575.174785 340.272991,576.422205 340.272991,577.960314 L340.272991,589.884184 C340.272991,591.422293 341.554681,592.669713 343.137945,592.669713 C344.71831,592.669713 346,591.422293 346,589.884184 L346,577.960314 C346,576.422205 344.71831,575.174785 343.137945,575.174785 Z" id="Android">

            </path>
          </g>
        </g>
      </svg>
    case 'Stripe':
      return <svg width="24px" height="24px" viewBox="0 -9 58 58" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.5" y="0.5" width="57" height="39" rx="3.5" fill="white" stroke="#F3F3F3" />
        <path fill-rule="evenodd" clip-rule="evenodd" d="M30.6556 14.3007L27.8667 14.9127V12.6007L30.6556 12V14.3007ZM36.4556 15.5813C35.3667 15.5813 34.6667 16.1027 34.2778 16.4653L34.1333 15.7627H31.6889V28.9773L34.4667 28.3767L34.4778 25.1693C34.8778 25.464 35.4667 25.8833 36.4444 25.8833C38.4333 25.8833 40.2444 24.2513 40.2444 20.6587C40.2333 17.372 38.4 15.5813 36.4556 15.5813ZM35.7889 23.39C35.1333 23.39 34.7444 23.152 34.4778 22.8573L34.4667 18.6527C34.7556 18.324 35.1556 18.0973 35.7889 18.0973C36.8 18.0973 37.5 19.2533 37.5 20.738C37.5 22.2567 36.8111 23.39 35.7889 23.39ZM49 20.772C49 17.8707 47.6222 15.5813 44.9889 15.5813C42.3444 15.5813 40.7444 17.8707 40.7444 20.7493C40.7444 24.1607 42.6333 25.8833 45.3444 25.8833C46.6667 25.8833 47.6667 25.5773 48.4222 25.1467V22.88C47.6667 23.2653 46.8 23.5033 45.7 23.5033C44.6222 23.5033 43.6667 23.118 43.5444 21.7807H48.9778C48.9778 21.7182 48.9818 21.5763 48.9864 21.4128C48.9926 21.1907 49 20.9287 49 20.772ZM43.5111 19.6953C43.5111 18.4147 44.2778 17.882 44.9778 17.882C45.6556 17.882 46.3778 18.4147 46.3778 19.6953H43.5111ZM27.8667 15.774H30.6556V25.6907H27.8667V15.774ZM24.7 15.774L24.8778 16.6127C25.5333 15.3887 26.8333 15.638 27.1889 15.774V18.3807C26.8444 18.256 25.7333 18.0973 25.0778 18.97V25.6907H22.3V15.774H24.7ZM19.3222 13.3147L16.6111 13.904L16.6 22.982C16.6 24.6593 17.8333 25.8947 19.4778 25.8947C20.3889 25.8947 21.0556 25.7247 21.4222 25.5207V23.22C21.0667 23.3673 19.3111 23.8887 19.3111 22.2113V18.188H21.4222V15.774H19.3111L19.3222 13.3147ZM12.7556 18.0407C12.1667 18.0407 11.8111 18.2107 11.8111 18.6527C11.8111 19.1353 12.423 19.3475 13.1822 19.6109C14.4198 20.0403 16.0487 20.6054 16.0556 22.6987C16.0556 24.7273 14.4667 25.8947 12.1556 25.8947C11.2 25.8947 10.1556 25.702 9.12222 25.2487V22.5513C10.0556 23.0727 11.2333 23.458 12.1556 23.458C12.7778 23.458 13.2222 23.288 13.2222 22.7667C13.2222 22.2321 12.5589 21.9878 11.7581 21.6928C10.5385 21.2435 9 20.6768 9 18.7887C9 16.7827 10.5 15.5813 12.7556 15.5813C13.6778 15.5813 14.5889 15.7287 15.5111 16.1027V18.766C14.6667 18.3013 13.6 18.0407 12.7556 18.0407Z" fill="#6772E5" />
      </svg>
    case 'OpenAI API':
      return <svg viewBox="0 0 24 24" className={`text-[#10A37F] ${c}`} fill="currentColor"><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0843 1.6363-.9567a.4202.4202 0 0 0 .197-.369V16.823a.4133.4133 0 0 0-.1986-.3618l-1.4552-.8447a.4182.4182 0 0 0-.4056-.0025l-2.993 1.724a4.3279 4.3279 0 0 1-1.82-3.151l.0041-.0087 1.8542-1.0669a.4202.4202 0 0 0 .211-.3629V9.793a.4138.4138 0 0 0-.2029-.3628L4.568 7.7592a.4202.4202 0 0 0-.4053.0037L2.297 8.865a4.3289 4.3289 0 0 1 .9926-3.52l.0082.0041 1.825 1.0571a.4202.4202 0 0 0 .4122.0013L8.226 4.689a.4202.4202 0 0 0 .2085-.3661V1.6032a4.3313 4.3313 0 0 1 3.6332 1.136l-.005.0082-1.665 1.0102a.4202.4202 0 0 0-.207.3648v3.0133a.4152.4152 0 0 0 .2035.3624l1.518.8724a.4202.4202 0 0 0 .4068.0041l2.9036-1.6872a4.3332 4.3332 0 0 1 1.7616 3.2345l-.0046.0082-1.8778 1.0922a.4202.4202 0 0 0-.2096.3643v2.9672a.4143.4143 0 0 0 .2029.3633l2.8732 1.6688a.4202.4202 0 0 0 .4053-.0037l1.873-1.117a4.3289 4.3289 0 0 1-.9912 3.5185l-.0082-.0041-1.825-1.0571a.4202.4202 0 0 0-.4122-.0013l-2.6914 1.7186a.4202.4202 0 0 0-.2085.3661v2.7197zM12 14.2576l-2.5507-1.4844V9.7341L12 11.1873l2.5507-1.4532v3.0391L12 14.2576z" /></svg>;
    case 'JavaScript':
      return <svg width="24px" height="24px" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMinYMin meet"><path d="M0 0h256v256H0V0z" fill="#F7DF1E" /><path d="M67.312 213.932l19.59-11.856c3.78 6.701 7.218 12.371 15.465 12.371 7.905 0 12.89-3.092 12.89-15.12v-81.798h24.057v82.138c0 24.917-14.606 36.259-35.916 36.259-19.245 0-30.416-9.967-36.087-21.996M152.381 211.354l19.588-11.341c5.157 8.421 11.859 14.607 23.715 14.607 9.969 0 16.325-4.984 16.325-11.858 0-8.248-6.53-11.17-17.528-15.98l-6.013-2.58c-17.357-7.387-28.87-16.667-28.87-36.257 0-18.044 13.747-31.792 35.228-31.792 15.294 0 26.292 5.328 34.196 19.247L210.29 147.43c-4.125-7.389-8.591-10.31-15.465-10.31-7.046 0-11.514 4.468-11.514 10.31 0 7.217 4.468 10.14 14.778 14.608l6.014 2.577c20.45 8.765 31.963 17.7 31.963 37.804 0 21.654-17.012 33.51-39.867 33.51-22.339 0-36.774-10.654-43.819-24.574" /></svg>
    case 'TypeScript':
      return <svg width="24px" height="24px" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill-rule="nonzero" clip-rule="nonzero" d="M0 1.75C0 0.783501 0.783502 0 1.75 0H14.25C15.2165 0 16 0.783502 16 1.75V3.75C16 4.16421 15.6642 4.5 15.25 4.5C14.8358 4.5 14.5 4.16421 14.5 3.75V1.75C14.5 1.61193 14.3881 1.5 14.25 1.5H1.75C1.61193 1.5 1.5 1.61193 1.5 1.75V14.25C1.5 14.3881 1.61193 14.5 1.75 14.5H15.25C15.6642 14.5 16 14.8358 16 15.25C16 15.6642 15.6642 16 15.25 16H1.75C0.783501 16 0 15.2165 0 14.25V1.75ZM4.75 6.5C4.75 6.08579 5.08579 5.75 5.5 5.75H9.25C9.66421 5.75 10 6.08579 10 6.5C10 6.91421 9.66421 7.25 9.25 7.25H8.25V12.5C8.25 12.9142 7.91421 13.25 7.5 13.25C7.08579 13.25 6.75 12.9142 6.75 12.5V7.25H5.5C5.08579 7.25 4.75 6.91421 4.75 6.5ZM11.2757 6.58011C11.6944 6.08164 12.3507 5.75 13.25 5.75C14.0849 5.75 14.7148 6.03567 15.1394 6.48481C15.4239 6.78583 15.4105 7.26052 15.1095 7.54505C14.8085 7.82958 14.3338 7.81621 14.0493 7.51519C13.9394 7.39898 13.7204 7.25 13.25 7.25C12.7493 7.25 12.5306 7.41836 12.4243 7.54489C12.2934 7.70065 12.25 7.896 12.25 8C12.25 8.104 12.2934 8.29935 12.4243 8.45511C12.5306 8.58164 12.7493 8.75 13.25 8.75C13.3257 8.75 13.3988 8.76121 13.4676 8.78207C14.1307 8.87646 14.6319 9.17251 14.9743 9.58011C15.3684 10.0493 15.5 10.604 15.5 11C15.5 11.396 15.3684 11.9507 14.9743 12.4199C14.5556 12.9184 13.8993 13.25 13 13.25C12.1651 13.25 11.5352 12.9643 11.1106 12.5152C10.8261 12.2142 10.8395 11.7395 11.1405 11.4549C11.4415 11.1704 11.9162 11.1838 12.2007 11.4848C12.3106 11.601 12.5296 11.75 13 11.75C13.5007 11.75 13.7194 11.5816 13.8257 11.4551C13.9566 11.2993 14 11.104 14 11C14 10.896 13.9566 10.7007 13.8257 10.5449C13.7194 10.4184 13.5007 10.25 13 10.25C12.9243 10.25 12.8512 10.2388 12.7824 10.2179C12.1193 10.1235 11.6181 9.82749 11.2757 9.41989C10.8816 8.95065 10.75 8.396 10.75 8C10.75 7.604 10.8816 7.04935 11.2757 6.58011Z" fill="#FFFFFF" />
      </svg>
      return <Cpu className={`text-slate-400 ${c}`} />;
  }
};

// --- Portfolio Data ---
const portfolioData = {
  personal: {
    name: "Ansh Sharma",
    role: "React Native Developer",
    location: "Abohar, Punjab, India",
    email: "anshsharma7980@gmail.com",
    github: "https://github.com/ansh-7980",
    linkedin: "https://linkedin.com/in/ansh-sharma-aba3581b7",
    summary:'Results-driven Software Developer with strong expertise in cross platform mobile development.Proficient in React Native and AI-driven application development. Skilled in delivering scalable cross-platform mobile applications with seamless integrations, optimized performance, and exceptional user experiences. Experienced in AI integrations (OpenAI, Claude, ChatGPT) to enhance product functionality and workflow efficiency. Strong background in end-to-end development, from architecture design to deployment, with a focus on innovation and client satisfaction.'
  },
  skills: [
    {
      category: "Core Mobile",
      items: ["React Native", "Expo", "iOS", "Android", "JavaScript", "TypeScript"]
    },
    {
      category: "Backend & Cloud",
      items: ["Node.js", "Firebase", "Supabase", "GraphQL", "REST APIs"]
    },
    {
      category: "Advanced Tech",
      items: ["OpenAI API", "Google Maps", "Stripe", "Native Modules", "Bluetooth (BLE)"]
    }
  ],
  experience: [
    {
      company: "iApp Technologies LLP",
      role: "React Native Developer",
      period: "Jun 2025 – Present",
      location: "Mohali, Punjab",
      description: [
        "Architecting 'SASA Rides' & 'SASA Drive', a dual-app ride-booking ecosystem from scratch.",
        "Engineered real-time tracking with Google Maps API, handling complex routing and dynamic re-routing.",
        "Developing 'Chiro Ring App', bridging React Native with native iOS/Android modules to read raw Bluetooth data for health metrics.",
        "Implemented Cashfree Payment Gateway for seamless transaction flows."
      ]
    },
    {
      company: "Innovative Code Labs",
      role: "Software Developer",
      period: "Aug 2023 – Jun 2025",
      location: "Mohali, Punjab",
      description: [
        "Delivered multiple production apps (E-commerce, Event Management) ensuring pixel-perfect UI execution.",
        "Integrated robust payment solutions (Stripe) and omnichannel customer support (Intercom, Tawk.to).",
        "Built a high-performance real-time chat engine using Firebase Firestore with media optimization.",
        "Orchestrated complex push notification strategies using OneSignal and Deep Links."
      ]
    },
    {
      company: "enAct eServices",
      role: "React Native Developer",
      period: "Feb 2023 – Aug 2023",
      location: "Mohali, Punjab",
      description: [
        "Key contributor to 'Zwigato', a peer-to-peer delivery platform.",
        "Focused on authentication flows, live driver tracking, and reducing API latency."
      ]
    }
  ],
  projects: [
    {
      title: "SASA Rides Ecosystem",
      tag: "Complex Logic",
      desc: "A complete Uber-like platform (Customer + Driver apps). Features complex socket-based real-time vehicle tracking, dynamic pricing algorithms, and Google Maps routing integration. Secure payments via Cashfree.",
      tech: ["React Native", "Google Maps", "Android", "iOS"],
      links: [
        { label: "User App", url: "https://play.google.com/store/apps/details?id=com.sasa.user.android" },
        { label: "Driver App", url: "https://play.google.com/store/apps/details?id=com.sasa.driver.android" }
      ]
    },
    {
      title: "GNGM – Sleep & Relax",
      tag: "Audio & UI",
      desc: "A premium wellness app built with Expo. Features a custom-built circular 'Sleep Arc' UI (Apple Bedtime style), guided meditations, and seamless audio streaming. Optimized for background playback.",
      tech: ["React Native", "Expo", "Firebase"],
      links: [
        { label: "App Store", url: "https://apps.apple.com/pl/app/gngm-sleep-relax/id6751865597" }
      ]
    },
    {
      title: "Popseekl",
      tag: "E-commerce",
      desc: "A fashion e-commerce application focusing on social shopping. Features threaded comments, social sharing, and deep integration with marketing tools.",
      tech: ["React Native", "Stripe", "Firebase"],
      links: [
        { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.popseekl" }
      ]
    },
    {
      title: "Chiro Ring Companion",
      tag: "IoT / Bluetooth",
      desc: "A bridge between hardware and software. Connects to a smart health ring via BLE to visualize SpO2, HRV, and heart-mind sync algorithms in real-time. Uses heavy Native Module bridging.",
      tech: ["React Native", "iOS", "Android"],
      links: []
    },
    {
      title: "My Findor Weddings",
      tag: "Event Mgmt",
      desc: "Comprehensive wedding planning utility. Allows users to manage guest lists, budgets, and vendor bookings in one fluid interface.",
      tech: ["React Native", "TypeScript"],
      links: []
    },
    {
      title: "Parenting Co-pilot",
      tag: "AI Integration",
      desc: "Leveraging OpenAI's GPT models to provide context-aware parenting advice. Features chat interfaces and personalized content generation based on user inputs.",
      tech: ["React Native", "OpenAI API"],
      links: []
    },
    {
      title: "The Bridge",
      tag: "Services",
      desc: "A marketplace for Tarot card reading advisors. Implements real-time availability scheduling and video/audio calling features.",
      tech: ["React Native", "Node.js"],
      links: []
    }
  ]
};

// --- Copy to Clipboard Helper ---
const CopyCommand = () => {
  const [copied, setCopied] = useState(false);
  const command = "npm install react-native-sleep-awake-circle";

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative flex items-center bg-black/50 rounded-lg p-4 border border-slate-700 font-mono text-sm group">
      <span className="text-green-400 mr-3">$</span>
      <span className="text-slate-300">{command}</span>
      <button
        onClick={handleCopy}
        className="absolute right-4 text-slate-500 hover:text-cyan-400 transition-colors"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
    </div>
  );
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">

      {/* --- Background Effects --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] opacity-50 animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] opacity-50"></div>
      </div>

      {/* --- Navbar --- */}
      <nav className="fixed top-0 w-full bg-[#0a0f1c]/80 backdrop-blur-md border-b border-slate-800/50 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 z-50"
          >
            AS.
          </motion.h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 text-xs font-medium text-slate-400 tracking-widest uppercase">
            {['About', 'Experience', 'Work', 'Contact'].map((item, i) => (
              <motion.a
                key={item}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                href={`#${item.toLowerCase()}`}
                className="hover:text-cyan-400 transition-colors"
              >
                {item === 'Work' ? 'Projects' : item}
              </motion.a>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden z-50">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-300 hover:text-cyan-400 transition-colors p-2"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Overlay Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-0 left-0 w-full h-screen bg-[#0a0f1c] flex flex-col items-center justify-center gap-8 md:hidden border-b border-slate-800 shadow-2xl"
            >
              {['About', 'Experience', 'Projects', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-bold text-slate-300 hover:text-cyan-400 transition-colors tracking-wide"
                >
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative pt-32 md:pt-48 pb-20 px-6 z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 items-center">
          <div className="md:col-span-2">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-cyan-400 font-mono mb-4 tracking-wide"
            >
              Hello, world. I am
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-8xl font-bold text-slate-100 mb-4 tracking-tight"
            >
              {portfolioData.personal.name}.
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-3xl md:text-5xl font-bold text-slate-400 mb-8"
            >
              I bring mobile apps to life.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="max-w-xl text-slate-400 text-lg leading-relaxed mb-10"
            >
              {portfolioData.personal.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href="#contact" className="px-8 py-4 bg-cyan-500/10 border border-cyan-500/50 text-cyan-400 rounded hover:bg-cyan-500/20 transition-all flex items-center justify-center gap-2 group">
                Let's Talk <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="/resume.pdf" className="px-8 py-4 border border-slate-700 text-slate-300 rounded hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                Resume <Download size={16} />
              </a>
            </motion.div>
          </div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="hidden md:grid grid-cols-3 gap-4 opacity-50"
          >
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-20 h-20 bg-slate-800/50 rounded-xl border border-slate-700/50 flex items-center justify-center transform hover:scale-110 transition-all duration-500">
                {i === 4 ? <Smartphone size={32} className="text-cyan-400" /> : <div className="w-2 h-2 bg-slate-700 rounded-full"></div>}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- Skills Section --- */}
      <section id="about" className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-2xl font-bold text-slate-100"><span className="text-cyan-400">01.</span> Technical Arsenal</h3>
            <div className="h-px bg-slate-800 flex-1"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {portfolioData.skills.map((skillGroup, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#111625] p-8 rounded-2xl border border-slate-800 hover:border-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-900/10 transition-all group"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-400 group-hover:text-white group-hover:bg-cyan-500 transition-all">
                    {index === 0 ? <Smartphone size={24} /> : index === 1 ? <Database size={24} /> : <Cpu size={24} />}
                  </div>
                  <h4 className="font-bold text-lg text-slate-200">{skillGroup.category}</h4>
                </div>

                <div className="flex flex-wrap gap-3">
                  {skillGroup.items.map((skill) => (
                    <div key={skill} className="flex items-center gap-2 px-3 py-2 bg-slate-800/50 rounded border border-slate-700/50 text-xs text-slate-300">
                      <TechIcon name={skill} />
                      {skill}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Experience Section --- */}
      <section id="experience" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <h3 className="text-2xl font-bold text-slate-100"><span className="text-cyan-400">02.</span> Work History</h3>
            <div className="h-px bg-slate-800 flex-1"></div>
          </div>

          <div className="space-y-12">
            {portfolioData.experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-8 md:pl-0 group"
              >
                {/* Timeline Line (Desktop) */}
                <div className="hidden md:block absolute left-[-39px] top-2 h-full w-px bg-slate-800 group-last:hidden"></div>
                <div className="hidden md:block absolute left-[-44px] top-2 w-3 h-3 rounded-full bg-cyan-500 border-4 border-[#0a0f1c]"></div>

                <div className="md:flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">{exp.role}</h4>
                    <h5 className="text-lg text-slate-400">{exp.company}</h5>
                  </div>
                  <span className="font-mono text-xs text-cyan-400 bg-cyan-900/10 px-3 py-1 rounded mt-2 md:mt-0 inline-block">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-400 text-sm leading-relaxed">
                      <span className="mt-2 min-w-[6px] h-[6px] rounded-full bg-cyan-500/50"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- NEW: OPEN SOURCE SPOTLIGHT SECTION --- */}
      <section className="py-20 px-6 bg-slate-900/30 border-y border-slate-800/50">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-2xl font-bold text-slate-100"><span className="text-cyan-400">03.</span> Open Source Contribution</h3>
            <div className="h-px bg-slate-800 flex-1"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Info */}
            <div>
              <div className="inline-flex items-center gap-2 text-cyan-400 font-bold mb-4 bg-cyan-900/20 px-3 py-1 rounded-full text-sm border border-cyan-500/30">
                <Box size={16} />
                <span>NPM Package</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                react-native-sleep-awake-circle
              </h2>
              <p className="text-slate-400 text-lg mb-6 leading-relaxed">
                A customizable React Native component that brings intuitive sleep schedule visualization to mobile apps. Inspired by Apple's Bedtime feature.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  "Interactive circular slider for sleep & wake times",
                  "Built with Reanimated & Gesture Handler",
                  "Perfect for Health & Wellness apps"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-300">
                    <Star size={16} className="text-yellow-500 fill-yellow-500" />
                    {feature}
                  </div>
                ))}
              </div>

              <a
                href="https://www.npmjs.com/package/react-native-sleep-awake-circle"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-cyan-400 hover:text-white font-bold transition-colors border-b-2 border-cyan-400 hover:border-white pb-1"
              >
                View on NPM <ExternalLink size={16} />
              </a>
            </div>

            {/* Right: Terminal Visual */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl border border-slate-700"
            >
              <div className="bg-[#2d2d2d] px-4 py-2 flex items-center gap-2 border-b border-slate-600">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <div className="ml-4 text-xs text-slate-400 font-mono flex items-center gap-2">
                  <Terminal size={12} /> bash
                </div>
              </div>
              <div className="p-6 font-mono text-sm text-slate-300">
                <p className="mb-4 text-slate-500"># Install the package</p>
                <CopyCommand />
                <p className="mt-4 text-slate-500"># Start using it</p>
                <div className="mt-2 text-purple-400">import <span className="text-white">{`{ SleepAwakeCircle }`}</span> from <span className="text-green-400">'react-native-sleep-awake-circle'</span>;</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Projects Section --- */}
      <section id="projects" className="py-20 px-6 bg-[#0d1220]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <h3 className="text-2xl font-bold text-slate-100"><span className="text-cyan-400">04.</span> Featured Projects</h3>
            <div className="h-px bg-slate-800 flex-1"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioData.projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-[#111625] rounded-xl border border-slate-800 overflow-hidden hover:border-cyan-500/50 hover:-translate-y-2 transition-all duration-300 flex flex-col"
              >
                {/* Top Bar */}
                <div className="p-6 pb-0 flex justify-between items-start">
                  <div className="p-3 bg-slate-800/50 rounded-lg">
                    <Layers className="text-cyan-400" size={24} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h4 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-4">
                    {project.desc}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-3 mb-6 mt-auto">
                    {project.tech.map((t) => (
                      <div key={t} title={t}>
                        <TechIcon name={t} />
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  {project.links && project.links.length > 0 && (
                    <div className="pt-4 border-t border-slate-800/50 flex flex-wrap gap-3">
                      {project.links.map((link, i) => (
                        <a
                          key={i}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-mono flex items-center gap-2 text-cyan-400 hover:text-white transition-colors bg-cyan-900/10 px-3 py-2 rounded border border-cyan-900/30 hover:bg-cyan-500/20"
                        >
                          <ExternalLink size={12} /> {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-32 px-6 text-center relative">
        <div className="max-w-2xl mx-auto relative z-10">
          <p className="text-cyan-400 font-mono mb-6">What's Next?</p>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-100 mb-8">Get In Touch</h2>
          <p className="text-slate-400 text-lg mb-12 leading-relaxed">
            I am currently open to new opportunities. Whether you have a question about React Native,
            want to build the next big thing, or just want to say hi, my inbox is always open.
          </p>

          <a href={`mailto:${portfolioData.personal.email}`} className="inline-block px-10 py-5 border-2 border-cyan-400 text-cyan-400 font-bold rounded hover:bg-cyan-400/10 transition-all">
            Say Hello
          </a>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-8 text-center bg-[#050810] text-slate-500 text-sm font-mono">
        <div className="flex justify-center gap-6 mb-4">
          <a href={portfolioData.personal.github} className="hover:text-cyan-400 transition-colors"><Github size={20} /></a>
          <a href={portfolioData.personal.linkedin} className="hover:text-cyan-400 transition-colors"><Linkedin size={20} /></a>
          <a href={`mailto:${portfolioData.personal.email}`} className="hover:text-cyan-400 transition-colors"><Mail size={20} /></a>
        </div>
        <p>Designed & Built by Ansh Sharma</p>
      </footer>

    </div>
  );
};

export default App;