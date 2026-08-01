import type { IconType } from "react-icons";
import {
  SiAngular,
  SiDocker,
  SiFlutter,
  SiGo,
  SiGodotengine,
  SiKubernetes,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiRust,
} from "react-icons/si";

export type TechIcon = {
  readonly Icon: IconType;
  readonly color: string;
  readonly label: string;
};

/**
 * Lo stack tecnologico mostrato nel sito.
 *
 * Vive qui e non dentro hero.tsx perche' ha due presentazioni diverse — le
 * icone in orbita attorno al logo e la striscia in coda ai servizi — che
 * devono elencare le stesse tecnologie. Duplicare l'array significherebbe
 * aggiungere una tecnologia in un posto e dimenticarla nell'altro.
 */
export const TECH_ICONS: readonly TechIcon[] = [
  { Icon: SiFlutter, color: "#027DFD", label: "Flutter" },
  { Icon: SiReact, color: "#61DAFB", label: "React" },
  { Icon: SiGodotengine, color: "#478CBF", label: "Godot" },
  { Icon: SiAngular, color: "#DD0031", label: "Angular" },
  { Icon: SiRust, color: "#DEA584", label: "Rust" },
  { Icon: SiPython, color: "#3776AB", label: "Python" },
  { Icon: SiGo, color: "#00ADD8", label: "Go" },
  { Icon: SiNodedotjs, color: "#5FA04E", label: "Node.js" },
  { Icon: SiDocker, color: "#2496ED", label: "Docker" },
  { Icon: SiKubernetes, color: "#326CE5", label: "Kubernetes" },
];
