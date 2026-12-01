import Title from "@/components/title";
import { eventsContent } from "@/content/site-content";

const Events = () => {
    return ( 
        <div>
            <Title name={eventsContent.title} description={eventsContent.intro} />
        </div>
     );
}
 
export default Events;