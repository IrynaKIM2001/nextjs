import {ICar} from "@/Models/ICar";
import {FC} from "react";
import Link from "next/link";

interface CarComponentProps {
    car: ICar
}

export const CarComponent:FC<CarComponentProps> = ({car}) => {
    if (!car?.id) {
        return null;
    }
    return (
        <div>
            <Link href={{pathname: '/cars/' + car.id.toString(), query: {data: JSON.stringify(car)}}}>{car.id} {car.brand}</Link>
        </div>
    );
};