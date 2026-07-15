import Navbar from '../../components/Navbar';
import {Hero} from './Hero'
import { FeatureProducts } from './FeatureProducts';
import { Category } from './Category';
import { HowItWorks } from './HowItWorks';
import {Faq} from './Faq';
import { Footer } from './footer';
export function Home(){
    return(
        <>
            <Navbar/>
            <Hero />
            <FeatureProducts />
            <Category />
            <HowItWorks />
            <Faq />
            <Footer />
            
        </>
    );

}
