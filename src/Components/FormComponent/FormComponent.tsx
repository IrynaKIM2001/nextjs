'use client'

import { ICar } from "@/Models/ICar";
import {useForm} from "react-hook-form";
import {joiResolver} from "@hookform/resolvers/joi";
import {CarValidator} from "@/Validator/CarValidator";


export default function FormComponent() {

    const {register, formState: {errors}} = useForm<ICar>({
        mode: 'all',
        resolver: joiResolver(CarValidator)
    });
    return (
        <div className="max-w-md mx-auto mt-10 p-4 shadow rounded">
            <h1 className="text-xl font-bold mb-4">Create New Car</h1>
            <form method="GET" action="/cars/form" className="space-y-4">
                <input placeholder="Brand" className="w-full border p-2" required {...register('brand')}/>
                <div>{errors.brand?.message}</div>
                <input type="number" placeholder="Year" className="w-full border p-2" required {...register('year')}/>
                <div>{errors.year?.message}</div>
                <input type="number" placeholder="Price" className="w-full border p-2" required {...register('price')}/>
                <div>{errors.price?.message}</div>
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    Create
                </button>
            </form>
        </div>
    );
}
