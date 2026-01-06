'use server';
import db from '@/utils/db'
import { redirect } from 'next/navigation';
export async function fetchFeaturedProducts(){
    const products = await db.product.findMany({
        where:{
            featured:true,
        }
    });
    return products;
}

// all products (featured does not matter, ba3d na2es)
export async function fetchAllProducts({search=''}:{search:string | undefined}){
    const products = await db.product.findMany({

        where:{
            OR:[
                {
                    name: {contains:search, mode:'insensitive'}
                },
            ]
        },


        orderBy: {

            createdAt:'desc'
        }
    });

    return products;
}


export async function fetchSingleProduct(productID:string){
    const product = await db.product.findUnique({
        where:{
            id: productID,
        },
    });

    if(!product){
        redirect('/products')
    }

    return product;

}