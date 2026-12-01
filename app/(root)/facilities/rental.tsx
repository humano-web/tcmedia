import { motion } from "framer-motion";

type RentalItem = {
    title: string;
    price: string;
    description: string;
    details?: string[];
};

type RentalProps = {
    rental?: RentalItem[];
};

const Rental = ({ rental }: RentalProps) => {
    return (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rental?.map((rentalItem, index) => (
                <motion.div
                className="px-6 py-4 bg-tcgreen rounded-4xl border-tcgreen-dark border-6 long-shadow-dark-green" 
                    key={index} initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="mb-4 space-y-4">
                        <h3 className="text-4xl font-black text-tcgreen-dark leading-9">{rentalItem.title}</h3>
                        <h4 className="text-2xl font-bold text-tcgreen-dark leading-tight">{rentalItem.price}</h4>
                        <p className="text-xl font-normal text-tcgreen-dark">{rentalItem.description}</p>
                        {rentalItem.details && (
                            <ul className="list-disc list-inside text-base text-tcgreen-dark">
                                {rentalItem.details.map((detail, detailIndex) => (
                                    <li key={detailIndex}>{detail}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default Rental;