import type { Question } from "./types.js";
import { topics } from "./topics.js";
import opiskelu from "./opiskelu.js";
import anatomia from "./anatomia.js";
import aarihermosto from "./aarihermosto.js";
import aivot from "./aivot.js";
import kehitys from "./kehitys.js";
import hermosolu from "./hermosolu.js";
import neuromodulaatio from "./neuromodulaatio.js";
import menetelmat from "./menetelmat.js";
import nakoRadat from "./nako-radat.js";
import nakoaivokuori from "./nakoaivokuori.js";
import kuuloTunto from "./kuulo-tunto.js";
import havainto from "./havainto.js";
import tarkkaavaisuus from "./tarkkaavaisuus.js";
import tyomuisti from "./tyomuisti.js";
import pitkakestoinenMuisti from "./pitkakestoinen-muisti.js";
import muistivirheet from "./muistivirheet.js";
import kasitteet from "./kasitteet.js";
import kieli from "./kieli.js";
import ongelmanratkaisu from "./ongelmanratkaisu.js";
import tunteet from "./tunteet.js";
import uni from "./uni.js";

export { topics };

export const questions: Question[] = [
  ...opiskelu,
  ...anatomia,
  ...aarihermosto,
  ...aivot,
  ...kehitys,
  ...hermosolu,
  ...neuromodulaatio,
  ...menetelmat,
  ...nakoRadat,
  ...nakoaivokuori,
  ...kuuloTunto,
  ...havainto,
  ...tarkkaavaisuus,
  ...tyomuisti,
  ...pitkakestoinenMuisti,
  ...muistivirheet,
  ...kasitteet,
  ...kieli,
  ...ongelmanratkaisu,
  ...tunteet,
  ...uni,
];

export const questionsById = new Map(questions.map((q) => [q.id, q]));

