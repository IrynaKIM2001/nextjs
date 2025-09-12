import {ICar} from "@/Models/ICar";
import {FC} from "react";
import Link from "next/link";

interface CarComponentProps {
    car: ICar
}

export const CarComponent:FC<CarComponentProps> = ({car}) => {
    return (
        <div>
            {/*<h3>{car.brand}</h3>*/}
            {/*<p>Price: {car.price}</p>*/}
            {/*<p>Year: {car.year}</p>*/}
            <Link href={{pathname: '/cars/' + car.id.toString(), query: {data: JSON.stringify(car)}}}>{car.id} {car.brand}</Link>

        </div>
    );
};