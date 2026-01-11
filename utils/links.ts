
type NavBarLinks = {
    name:string;
    href:string;
}



export const dropDownMenuLinks: NavBarLinks[] = [
    {href: '/', name:'Home'},
    {href: '/about', name:'About'},
    {href: '/products', name:'Products'},
    {href: '/favorites', name:'Favorites'},
    {href: '/cart', name:'Cart'},
    {href: '/orders', name:'Orders'},
    {href: '/reviews', name:'Reviews'},
    {href: '/admin/sales', name:'Dashboard'},

]

export const links = {
    HOME : {href: '/', name:'Home'},
    ABOUT: {href: '/about', name:'About'},
    PRODUCTS: {href: '/products', name:'Products'},
    FAVORITES: {href: '/favorites', name:'Favorites'},
    CART: {href: '/cart', name:'Cart'},
    ORDERS: {href: '/orders', name:'Orders'},
    REVIEWS: {href: '/reviews', name:'Reviews'},
    AdminProducts: {href: '/admin/products', name:'create product'},
} as const


export const adminLinks: NavBarLinks[] = [
    {href: '/admin/sales', name:'sales'},
    {href: '/admin/products', name:'my products'},
    {href: '/admin/products/create', name:'create product'},
]