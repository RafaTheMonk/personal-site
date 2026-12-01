/**
 * GSAP com os plugins registrados uma vez só. Todo componente importa daqui,
 * nunca direto de "gsap", para não esquecer um registro.
 */
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

export { gsap, useGSAP };
