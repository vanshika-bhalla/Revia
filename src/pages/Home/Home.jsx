import Navbar from '../../components/Navbar';
import {Hero} from './Hero'
import { FeatureProducts } from './FeatureProducts';
import { Category } from './Category';
import { HowItWorks } from './HowItWorks';
export function Home(){
    return(
        <>
            <Navbar/>
            <Hero />
            <FeatureProducts />
            <Category />
            <HowItWorks />
            
        </>
    );

}
