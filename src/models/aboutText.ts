export interface AboutTextType {
    title: string;
    paragraphs: string[];
    education: {
        title: string;
        degree: string;
        institution: string;
        period: string;
    };
}
export type AboutTextData = {
    es: AboutTextType;
    en: AboutTextType;
}