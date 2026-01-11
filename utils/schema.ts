import * as z from "zod";

export const productSchema = z.object({
    name:z.string().min(4, {
        message: "Name must be at least 4 characters"
    }).max(40,{
        message: "Name must be less than 40 characters"
    }),

    description:z.string().refine((description) => {
        const wordCount = description.split(" ").length;
        return wordCount >=10 && wordCount<=500
    }, {
        message:"Description must be between 10 and 500 words"
    }),
    price: z.coerce.number().int().min(0, {
        message: "Price must be a positive number"
    }),
    featured: z.coerce.boolean(),
});






export function validateSchema<T>(schema:z.ZodSchema<T>, data:unknown):T{
    const result = schema.safeParse(data);

    if(!result.success){
        const error = result.error.issues.map((e)=> e.message)
        throw new Error(error.join(','))
    }

    return result.data
}



export const imageSchema = z.object({
    image: validateImageFile(),
});




function validateImageFile(){
    const imageSize = 1024*1024*3; // 3 mb
    const acceptedFileType = ['image/']

    return z.instanceof(File) 
    .refine((file)=>{
        return !file || file.size <= imageSize;
    }, {
        message: "File size must be less than 3 MB"
    })

    .refine((file)=>{
        return !file || acceptedFileType.some((type)=> file.type.startsWith(type));
    }, {
        message: "File must be an image"
    })
}




export const reviewSchema = z.object({
    rating: z.coerce
        .number()
        .min(1, {message:"Rating must be at least 1"})
        .max(5, {message:"Rating must be at most 5"}),

    comment: z.string()
        .min(5, {message:"Rating must be at least 5 characters long"})
        .max(1000, {message:"Rating must be at most 1000 characters long"}),

    productId: z.string().refine((value)=> value !== "", {
        message:"Product can not be empty!"
    }),

    authorName: z.string().refine((value)=> value !== "", {
        message:"Author name can not be empty!"
    }),

    authorImageUrl: z.string().refine((value)=> value !== "", {
        message:"Author image can not be empty!"
    })

})


