import React from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import Link from 'next/link';
import { deleteProduct, fetchAdminPosts } from '@/utils/actions';
import { formatCurrency } from '@/utils/format';
import { Edit2 } from 'lucide-react';
import { links } from '@/utils/links';
import IconButton from '@/components/admin/products/IconButton';
import FormContainer from '@/components/form/FormContainer';

async function ProductsPage() {

  const getPosts = await fetchAdminPosts();

  const totalProducts = getPosts.length;

  return (
    <section>
      <Table>
        <TableCaption>Total Products ({totalProducts}).</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead >Product Name</TableHead>
            <TableHead>Price</TableHead>
            <TableHead className='text-right'>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
            {
              getPosts.map((product)=>{

                const {id, name, price} = product;
                const priceFormat = formatCurrency(price);

                return(
                  <TableRow key={id}>
                    <TableCell className="font-medium">
                      <Link href={`${links.PRODUCTS.href}/${id}`} className='underline text-muted-foreground hover:text-white tracking-wide capitalize'>
                          {name}
                      </Link>
                    </TableCell>

                    
                    <TableCell>{priceFormat}</TableCell>
                    <TableCell className="flex justify-end">

                      <Link href={`${links.AdminProducts.href}/${id}/edit`}>
                          <IconButton actionType='edit'/>
                      </Link>
                      
                      <DeleteProduct productID={id}/>
                    </TableCell>
                  </TableRow>
                )
              })
            }
        </TableBody>
      </Table>
    </section>
  )
}

export default ProductsPage



function DeleteProduct({productID}:{productID:string}){

  const delete_product = deleteProduct.bind(null, {productID});
  
  return(
    <FormContainer action={delete_product}>
        <IconButton actionType='delete'/>
    </FormContainer>
  )
}