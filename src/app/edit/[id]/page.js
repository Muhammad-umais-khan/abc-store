import { supabase } from "../../../utils/supabase";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default async function EditPage({ params }) {
    // Destructure id correctly
    const { id } = await params;

    const { data: product, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

    // Guard clause: Prevent "Cannot read properties of null"
    if (!product || error) {
        return <div className="p-10">Product not found.</div>;
    }

    // Server Action
    async function updateProduct(formData) {
        "use server";

        const name = formData.get("name");
        const company = formData.get("company_name");
        const price = formData.get("price");

        const { error } = await supabase
            .from('products')
            .update({ 
                Name: name, 
                Company_name: company, 
                Price: price 
            })
            .eq('id', id);

        if (!error) {
            revalidatePath('/'); // Refresh the list page
            redirect('/'); // Go back to home
        }
    }

    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-6">Edit Product</h1>
            
            <form action={updateProduct} className="max-w-md flex flex-col gap-4">
                <label>Name:</label>
                <input 
                    type="text" 
                    name="name" 
                    defaultValue={product.Name} 
                    className="border p-2 rounded text-white" 
                />
                
                <label>Company:</label>
                <input 
                    type="text" 
                    name="company_name" 
                    defaultValue={product.Company_name} 
                    className="border p-2 rounded text-white" 
                />
                
                <label>Price:</label>
                <input 
                    type="number" 
                    name="price" 
                    defaultValue={product.Price} 
                    className="border p-2 rounded text-white" 
                />

                <button type="submit" className="bg-green-500 text-white p-3 rounded hover:bg-green-600 transition">
                    Save Changes
                </button>
            </form>
        </div>
    );
}