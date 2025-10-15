'use client'
import { motion } from 'framer-motion'
import Header from '../components/LaunchPulseNav'
import Footer from '../components/LaunchPulseFooter'
import LaunchPulseLoginNav from '@/components/LaunchPulseLoginNav'
import LaunchPulseHero from '@/components/LaunchPulseHero'
import LaunchPulseFeatures from '@/components/LaunchPulseFeatures'
import LaunchPulseFooter from '../components/LaunchPulseFooter'
export default function Home() {
  return (
    <>
    <LaunchPulseLoginNav/>
    <LaunchPulseHero/>
    <LaunchPulseFeatures/>
    <LaunchPulseFooter/>
    </>
  //  <section className='flex flex-col items-center justify-center text-white text-center py-20 px-4 bg-black relative overflow-hidden'>
  //   <div className='max-w-3xl z-10'
  //  </section>
 )
}
