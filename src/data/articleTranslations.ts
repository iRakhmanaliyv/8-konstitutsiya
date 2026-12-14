import { Language } from './translations';
import { Article } from './constitutionData';

// Tasdiqlangan tarjimalar (rasmiy o‘zbekcha matnga to‘liq mos kelgan moddalar uchun).
// Boshqa moddalar uchun tarjima hali qo‘shilmagan — ular o‘zbek tilida ko‘rsatiladi.
export const ARTICLE_OVERRIDES: Record<number, Partial<Record<Language, { title: string; fullText?: string }>>> = {
  1: {
    kaa: {
      title: "Ózbekstan — basqarıwdıń respublika formasındaǵı suverenli, demokratiyalıq, huqıqıy, sociallıq hám dúnyalıq mámleket",
      fullText: "Ózbekstan — basqarıwdıń respublika formasındaǵı suverenli, demokratiyalıq, huqıqıy, sociallıq hám dúnyalıq mámleket. Mámlekettiń «Ózbekstan Respublikası» hám «Ózbekstan» degen atamaları bir mánisti ańlatadı."
    },
    ru: {
      title: "Узбекистан — суверенное, демократическое, правовое, социальное и светское государство",
      fullText: "Узбекистан — суверенное, демократическое, правовое, социальное и светское государство с республиканской формой правления. Названия государства «Республика Узбекистан» и «Узбекистан» равнозначны."
    },
    en: {
      title: "Uzbekistan is a sovereign, democratic, legal, social and secular state with a republican form of government",
      fullText: "Uzbekistan is a sovereign, democratic, legal, social and secular state with a republican form of government. The names of the state 'Republic of Uzbekistan' and 'Uzbekistan' are equivalent."
    },
  },
  2: {
    kaa: {
      title: "Mámleket xalıq erkin ańlatıp, onıń máplerine xızmet etedi",
      fullText: "Mámleket xalıq erkin ańlatıp, onıń máplerine xızmet etedi. Mámleketlik uyımlar hám lawazımlı shaxslar jámiyet hám puqaralar aldında juwapker."
    },
    ru: {
      title: "Государство выражает волю народа, служит его интересам",
      fullText: "Государство выражает волю народа, служит его интересам. Государственные органы и должностные лица ответственны перед обществом и гражданами."
    },
    en: {
      title: "The state expresses the will of the people and serves their interests",
      fullText: "The state expresses the will of the people and serves their interests. State bodies and officials are accountable to society and citizens."
    },
  },
  3: {
    kaa: {
      title: "Ózbekstannıń mámleketlik shegarası hám aymaǵı daxlsiz hám bólip bolınbaydı",
      fullText: "Ózbekstan Respublikası óziniń milliy-mámleketlik hám hákimshilik-aymaqlıq dúzilisin, mámleketlik hákimiyat uyımlarınıń sistemasın belgileydi. Ózbekstannıń mámleketlik shegarası hám aymaǵı daxlsiz hám bólip bolınbaydı."
    },
    ru: {
      title: "Государственная граница и территория Узбекистана неприкосновенны и неделимы",
      fullText: "Республика Узбекистан определяет свое национально-государственное и административно-территориальное устройство, систему органов власти, осуществляет внутреннюю и внешнюю политику. Государственная граница и территория Узбекистана неприкосновенны и неделимы."
    },
    en: {
      title: "The state border and territory of Uzbekistan are inviolable and indivisible",
      fullText: "The Republic of Uzbekistan determines its national-state and administrative-territorial structure, system of government bodies, and conducts domestic and foreign policy. The state border and territory of Uzbekistan are inviolable and indivisible."
    },
  },
  25: {
    kaa: {
      title: "Jasaw huqıqı hár bir insannıń ajıralmas huqıqıdır. Ólim jazası qadaǵan etiledi",
      fullText: "Jasaw huqıqı hár bir insannıń ajıralmas huqıqıdır hám ol nızam menen qorǵaladı. Ózbekstan Respublikasında ólim jazası qadaǵan etiledi."
    },
    ru: {
      title: "Право на жизнь — неотъемлемое право каждого человека. Смертная казнь запрещается",
      fullText: "Право на жизнь является неотъемлемым правом каждого человека и охраняется законом. Посягательство на жизнь человека является тягчайшим преступлением. В Республике Узбекистан смертная казнь запрещается."
    },
    en: {
      title: "The right to life is an inalienable right of every human being. The death penalty is prohibited",
      fullText: "The right to life is an inalienable right of every human being and is protected by law. An attempt on human life is the gravest crime. The death penalty is prohibited in the Republic of Uzbekistan."
    },
  },
};

export interface LocalizedArticle {
  title: string;
  fullText: string;
  /** false bo‘lsa — tanlangan til uchun tarjima yo‘q va o‘zbekcha matn ko‘rsatilmoqda */
  translated: boolean;
}

export function getLocalizedArticle(article: Article, lang: Language): LocalizedArticle {
  if (lang === 'uz') {
    return { title: article.title, fullText: article.fullText, translated: true };
  }

  const override = ARTICLE_OVERRIDES[article.number]?.[lang];
  if (override) {
    return {
      title: override.title,
      fullText: override.fullText || article.fullText,
      translated: true,
    };
  }

  return { title: article.title, fullText: article.fullText, translated: false };
}
