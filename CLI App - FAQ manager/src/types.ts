export interface FaqSet {
  _id: string;
  name: string;
}

export interface FaqItem {
  _id: string;
  set: string;
  question: string;
  answer: string;
  order: number;
  isPublished: boolean;
}

export interface FaqFormItem {
  _id: string;
  question: string;
  answer: string;
  order: number;
  isPublished: boolean;
  _isNew: boolean;
  _isDeleted: boolean;
}
