declare module '@minimalist/shared' {
  import { ComponentType } from 'react';
  export const Layout: ComponentType<{ children: React.ReactNode }>;
  export const Home: ComponentType;
  export const GoodThings: ComponentType;
  export const DeclutterGuide: ComponentType;
  export type Category = '家居用品' | '数码配件' | '衣物穿搭' | '文具书籍';
  export interface Item {
    id: string;
    name: string;
    category: Category;
    image: string;
    reason: string;
    analysis: string;
    price: string;
  }
  export const categories: Category[];
  export const items: Item[];
  export interface Question {
    id: number;
    text: string;
    options: Option[];
  }
  export interface Option {
    text: string;
    nextId?: number;
    result?: '保留' | '丢弃' | '待定';
  }
  export const questions: Question[];
}

declare module '@minimalist/shared/styles' {
  const content: string;
  export default content;
}
