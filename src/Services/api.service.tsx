import {ICar} from "@/Models/ICar";


export const getAllCars=async():Promise<ICar[]>=>{
    const cars = await fetch('http://185.69.152.209/carsAPI/v1/cars',{
        cache:'no-store'
    }).then(value=>value.json());
    return cars;
}

export async function createCar(car:ICar){
    const res = await fetch('http://185.69.152.209/carsAPI/v1/cars',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(car)
    });
    return res.json();
}