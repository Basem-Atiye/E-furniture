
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

]

export const links = {
    HOME : {href: '/', name:'Home'},
    ABOUT: {href: '/about', name:'About'},
    PRODUCTS: {href: '/products', name:'Products'},
    FAVORITES: {href: '/favorites', name:'Favorites'},
    CART: {href: '/cart', name:'Cart'},
    ORDERS: {href: '/orders', name:'Orders'},
    REVIEWS: {href: '/reviews', name:'Reviews'},
} as const