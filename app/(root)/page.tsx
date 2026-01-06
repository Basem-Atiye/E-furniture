import React, { Suspense } from 'react'
import { Button } from "@/components/ui/button";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Hero from "@/components/home/Hero";
import {LoadingContainer} from '@/components/global/LoadingContainer';


export default function Home() {
  return (
    <>
    
    <Hero />
    
    <Suspense fallback={<LoadingContainer />}>
            <FeaturedProducts />
    </Suspense>
    </>
  );
}
