import FormComponent from "@/Components/FormComponent/FormComponent";
import {createCarAction} from "@/actions/page";
import {redirect} from "next/navigation";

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
        <>
           <FormComponent/>
        </>
    );
}
