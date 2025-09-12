import { createCarAction } from "@/actions/page";
import { redirect } from "next/navigation";

interface FormDataProps {
    brand?: string;
    year?: string;
    price?: string;
}
export default async function NewCarFormPage({ searchParams }: { searchParams?: FormDataProps }) {
    if (
        searchParams?.brand?.trim() &&
        searchParams?.year?.trim() &&
        searchParams?.price?.trim()
    ) {
        const formData = new FormData();
        formData.append('brand', searchParams.brand);
        formData.append('year', searchParams.year);
        formData.append('price', searchParams.price);
        await createCarAction(formData);
        redirect('/cars');
    }
    return (
        <div className="max-w-md mx-auto mt-10 p-4 shadow rounded">
            <h1 className="text-xl font-bold mb-4">Create New Car</h1>
            <form method="GET" action="/cars/form" className="space-y-4">
                <input name="brand" placeholder="Brand" className="w-full border p-2" required />
                <input type="number" name="year" placeholder="Year" className="w-full border p-2" required />
                <input type="number" name="price" placeholder="Price" className="w-full border p-2" required />
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    Create
                </button>
            </form>
        </div>
    );
}
