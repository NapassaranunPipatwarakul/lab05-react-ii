export interface CategoryItem {
    id: number;
    name: string;
    description?: string;
}

export interface Product{
    id:number;
    name:string;
    price:number;
    stock:number;
    isActive:boolean;
    categoryId:number;
    category?:CategoryItem;
    description?:string;
}