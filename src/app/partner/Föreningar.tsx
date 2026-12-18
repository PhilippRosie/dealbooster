// import styles from "./page.module.css";
// import Image from "next/image";
// import { oswald, barlowCondensed } from "../layout";

// import bollstanäsSK from '../assets/images/partner/Bollstanas_SK.png'
// import enköpingsSK from '../assets/images/partner/Enkopings_SK_Hockey.png'
// import fagerstaSödra from '../assets/images/partner/Fagersta-Södra-png.png'
// import hammarby from '../assets/images/partner/Hammarby-png.png'
// import heffnersklubbans from '../assets/images/partner/HeffnersKlubbans.png'
// import ifköstersund from '../assets/images/partner/IFK-Östersund.png'
// import kramforsAlliansen from '../assets/images/partner/Kramfors-Alliansen-png.png'
// import lucksta from '../assets/images/partner/Lucksta.png'
// import nyland from '../assets/images/partner/Nyland.png'
// import selånger from '../assets/images/partner/Selånger-png.png'
// import sollefteå from '../assets/images/partner/Sollefteå-png.png'
// import sundsvallHandboll from '../assets/images/partner/Sundsvall-Handboll-png.png'
// import sundsvallIBF from '../assets/images/partner/Sundsvall-IBF-png.png'
// import sundsvallHockey from '../assets/images/partner/SundsvallHockey.png'
// import sundsvallsDamfotboll from '../assets/images/partner/sundsvalls-dff.png'
// import torsby from '../assets/images/partner/Torsby.png'
// import östersund from '../assets/images/partner/Östersund-png.png'

// export default function Föreningar() {
//   return (
//     <div className={styles.partnerForeningar}>
//       <div className={styles.partnerForeningarContent}>
//         <div className={styles.gridSection}>
//           <h2 className={`${styles.sectionTitle} ${oswald.className}`}>
//             Föreningar
//           </h2>
//           <div className={styles.partnerForeningarGrid}>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={hammarby} 
//                 alt="Hammarby" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Hammarby Fotboll</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={bollstanäsSK} 
//                 alt="Bollstanäs SK" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Bollstanäs SK</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={sundsvallHockey} 
//                 alt="Sundsvall Hockey" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Sundsvall Hockey</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={enköpingsSK} 
//                 alt="Enköpings SK" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Enköpings SK Hockey</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={fagerstaSödra} 
//                 alt="Fagersta Södra" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Fagersta Södra IK</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={heffnersklubbans} 
//                 alt="Heffners Klubban" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Heffners Klubbans</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={ifköstersund} 
//                 alt="IFK Östersund" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>IFK Östersund</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={kramforsAlliansen} 
//                 alt="Kramfors Alliansen" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Kramfors Alliansen</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={lucksta} 
//                 alt="Lucksta" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Lucksta IF</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={nyland} 
//                 alt="Nyland" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Nyland IFK</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={selånger} 
//                 alt="Selånger" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Selånger SK Fotboll</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={sollefteå} 
//                 alt="Sollefteå" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Sollefteå GIF</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={sundsvallHandboll} 
//                 alt="Sundsvall Handboll" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Sundsvall Handboll</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={sundsvallIBF} 
//                 alt="Sundsvall IBF" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Sundsvalls IBF</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={sundsvallsDamfotboll} 
//                 alt="Sundsvalls Damfotboll" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Sundsvalls Damfotboll</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={torsby} 
//                 alt="Torsby" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Torsby IF</div>
//               </div>
//             </div>
//             <div className={styles.foreningBox}>
//               <Image 
//                 className={styles.foreningImage} 
//                 src={östersund} 
//                 alt="Östersund" 
//                 width={100}
//                 height={100}
//                 loading="lazy"
//                 sizes="(max-width: 425px) 70px, (max-width: 768px) 70px, 100px"
//               />
//               <div className={styles.foreningOverlay}>
//                 <div className={`${styles.foreningOverlayText} ${barlowCondensed.className}`}>Östersund OPE IF</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

