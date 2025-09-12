import {getAllCars} from "@/Services/api.service";
import {CarComponent} from "@/Components/CarComponent/CarComponent";

export const CarsComponent = async() => {
    const cars=await getAllCars();

    return (
        <>
            {
                cars.map(car=> <CarComponent key={car.id} car={car}/>)
            }
        </>
    );
};