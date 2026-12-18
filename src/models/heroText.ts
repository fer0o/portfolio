export interface HeroTextType {
    greeting: string;
    role: string;
    typewriterText: string[];
    buttons: string[];
}
export type HeroTextData ={
    es: HeroTextType;
    en: HeroTextType;
}