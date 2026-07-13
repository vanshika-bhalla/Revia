import './HowItWorks.css';
import { steps } from '../../data/steps';
export function HowItWorks(){
    return (
        <>
            <section className="work-container" id="How-it-Works">

                <p className='sub-heading'>How CampusConnect works</p>
                <p className='heading'>Three steps. Zero friction.</p>
                <div className='steps-container'>
                    {steps.map((item)=>{
                        return(
                            <div className="step-card" key={item.id}>
                                <p className='step-number'>{item.number}</p>
                                <p className='process-title'>{item.title}</p>
                                <p className='process-description'>{item.description}</p>

                            </div>
                        );
                    })}
                </div>

            </section>
        </>
    );
}