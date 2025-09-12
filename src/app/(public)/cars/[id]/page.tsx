import {FC} from "react";
import {SearchParams} from "next/dist/server/request/search-params";
import {Metadata} from "next";
import {ICar} from "@/Models/ICar";

type Props = {
    params:Promise<{id:string}>
    searchParams: Promise<SearchParams>
}
export const generateMetadata = async ({params}: Props): Promise<Metadata> => {
    const {id} = await params;
    return {
        title: 'car page  title' + id,
    }
}
const CarPage:FC<Props> =async ({searchParams}) => {
    const {data}=await searchParams;
    let obj=null;
    if (typeof data === "string") {
        obj = JSON.parse(data) as ICar;
    }
    return(
        <div>
            {
                obj&&<>
                    <h3>{obj.brand}</h3>
                    <p>Price: {obj.price}</p>
                    <p>Year: {obj.year}</p>
                </>
            }
        </div>
    )
}
export default CarPage