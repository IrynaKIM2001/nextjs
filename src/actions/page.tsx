'use server';

import {ICar} from "@/Models/ICar";
import {createCar} from "@/Services/api.service";

export async function createCarAction(formData:FormData){
    const car: ICar={
        brand: formData.get('brand') as string,
        year: Number(formData.get('year')),
        price: Number(formData.get('price')),
    };
    return await createCar(car);
}