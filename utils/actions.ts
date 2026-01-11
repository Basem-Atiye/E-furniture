'use server';
import db from '@/utils/db'
import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { imageSchema, productSchema, reviewSchema, validateSchema } from './schema';
import { deleteImage, uploadImage } from './supabase';
import { revalidatePath } from 'next/cache';
import { links } from './links';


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

const getAuthUser = async ()=> {
    const user = await currentUser();

    if(!user){
        return  redirect("/");
    }

    return user;
}

const renderError = (error:unknown):{message:string} => {
    
    return {message: error instanceof Error ? error.message : "Unknown Error"}
}


export const createProductFunction = async (
    prevState:any,
    formData:FormData ): Promise<{message:string}>=>{

    const user = await getAuthUser();

    try{
        
        const rowData = Object.fromEntries(formData);
        const file = formData.get('image') as File | null;

        // Validate product data
        const validateData = validateSchema(productSchema, rowData);
        
        // Validate image if there is
        if (!file || file.size === 0) {
            throw new Error('Image is required');
        }
        const validateImage = validateSchema(imageSchema, {image:file});

        const fullImagePath = await uploadImage(validateImage.image);

        await db.product.create({
            data:{
                ...validateData,
                image:fullImagePath,
                clerkId:user.id
            }
        });
        return {message: "Product Created"}
    }
    catch(error){
        return renderError(error)
    }
    
}


const getAdminUser = async ()=> {
    const user = await getAuthUser();

    if(user.id !== process.env.ADMIN_USER_ID) redirect("/");

    return user;
}

export const fetchAdminPosts = async ()=>{
    await getAdminUser();

    const user = await getAuthUser();
    const products = await db.product.findMany({
        // If there is more than one admin and i want to display only my uploads
        where:{
            clerkId: user.id
        }, 

        orderBy:{
            createdAt: 'desc'
        }
    });

    return products;
}



export const deleteProduct = async (prevState: {productID:string})=> {
    const {productID} = prevState;

    await getAdminUser();

    try{
        const product = await db.product.delete({
            where:{
                id:productID
            }
        });

        await deleteImage(product.image);

        // revalidatePath('/admin/products'); it works but the toast is not visible (taking path)
        return {
            message:"Product Removed"
        }
    }
    catch(e){
        return renderError(e);
    }
}




export const updateProductAction = async (prevSatet:any, formData:FormData) => {

    await getAdminUser();

    try{
        const productID = formData.get('id') as string
        const rowData = Object.fromEntries(formData);

        const validateData = validateSchema(productSchema, rowData);

        await db.product.update({
            where:{
                id: productID,
            },
            data:{
                ...validateData
            }
        });

        revalidatePath(`${links.AdminProducts.href}`);

        return {message:"Product Updated Successfully"}
    }
    catch(e){
        return renderError(e)
    }

}


export const updateProductImageAction = async (prevState:any, formData:FormData)=>{
    await getAuthUser();

    try{

        const image = formData.get("image") as File;
        const productID = formData.get("id") as string;
        const oldImageUrl = formData.get("url") as string;

        const validateFile = validateSchema(imageSchema, {image});

        const fullPath = await uploadImage(validateFile.image);

        await deleteImage(oldImageUrl);

        await db.product.update({
            where:{
                id:productID
            },
            data:{
                image:fullPath
            }
        });

        revalidatePath(`${links.AdminProducts.href}/${productID}/edit`)

        return{message:"Image Updated Successfully"}

    }

    catch(e){
        return renderError(e)
    }
}



export const fetchFavID = async ({productID}:{productID:string})=> {
    const user = await getAuthUser();

    const fav = await db.favorite.findFirst({
        where: {
            clerkId: user.id,
            productID: productID
        },
        select: {
            id:true,
        }
    });

    return fav?.id || null;
}

export const checkIsAdmin = async (): Promise<boolean> => {
    try {
        const user = await getAuthUser();
        return user.id === process.env.ADMIN_USER_ID;
    } catch {
        return false;
    }
}


type toggleFavActionProps = {
    productID:string,
    favoriteID:string | null,

}



export const toggleFavAction = async (prevState:toggleFavActionProps)=> {

    const user = await getAuthUser();
    const {productID, favoriteID} = prevState;
    
    try{
        if(favoriteID){
            await db.favorite.delete({
                where:{
                    id:favoriteID
                }
            })
        }

        else{
            await db.favorite.create({
                data: {
                    productID:productID,
                    clerkId: user.id
                }
            })
        }

        revalidatePath("");


        return {
            message: favoriteID ? "Removed from favorites" : "Added to favorites" 
        }

    }
    catch(e){
        return renderError(e);
    }
    
}




export const fetchUserFav = async ()=> {
    const user = await getAuthUser();
    const fav = await db.favorite.findMany({
        where:{
            clerkId: user.id
        },
        include: {
            product: true
        }
    });

    return fav;
}





export const createReviewAction = async (prevState:any, formData:FormData) => {
    const user = await getAuthUser();


    try{

        const rawData = Object.fromEntries(formData);
        const validatedFields = reviewSchema.safeParse(rawData);
        if(!validatedFields.success){
            const errors = validatedFields.error.issues.map((error) => error.message);
            return {message:`Error: ${errors.join(',')}`};
        }

        await db.review.create({
            data:{
                ...validatedFields.data,
                clerkId: user.id 
            }
        });


        revalidatePath(`/products/${validatedFields.data.productId}`)


        return{
            message:"Feedback Submitted Successfully !"
        }
    }

    catch(e){
        return renderError(e)
    }
}


export const fetchProductReviews = async (productId:string) => {
    const reviews = await db.review.findMany({
        where:{
            productId: productId,

        },
        orderBy:{
            createdAt: 'desc'
        }
    });

    return reviews
}




export const fetchProductReviewsByUser = async () => {}
export const deleteActionReview = async () => {}
export const findExistingReview = async () => {}
export const fetchProductRating = async () => {}
