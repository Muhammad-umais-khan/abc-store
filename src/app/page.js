import Image from 'next/image';
import  Link  from 'next/link';
import { revalidatePath } from "next/cache";
import { supabase } from "../utils/supabase";

export default async function Home() {
  // This is the code you found earlier!
  const { data: products, error } = await supabase
    .from('products')
    .select('*');

  // If something goes wrong, log it so we can see
  if (error) {
    console.error("Error fetching products:", error);
  }
async function addProduct(formData) {
    'use server';
    
    // Get the data out of the form
    const name = formData.get('name');
    const company = formData.get('company_name');
    const price = formData.get('price');

    // Send it to Supabase
    const { error } = await supabase
      .from('products')
      .insert([
        { 
          Name: name, Company_name: company, Price: price
        }
      ]);

  if (error) {
      console.error('Error adding product:', error);
    } else {
      revalidatePath('/'); 
    }
  }
  async function deleteProduct(formData) {
    'use server';

    // 1. Get the ID secretly
    const id = formData.get('id');

    // 2. Ask Supabase to delete the row with that ID
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id); // "eq" means "equals"

    if (error) {
      console.error('Error deleting product:', error);
    } else {
      // 3. Refresh the page to show it's gone
      revalidatePath('/');
    }
  }
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Our Products</h1>
      <div>
        <form action={addProduct}>
          <input type="text" name="name" placeholder="Product Name"/>
          <input type="text" name="company_name" placeholder="Company Name"/>
          <input type="number" name="price" placeholder="Product Price"/>
          <input type="submit" value="submit" className="border p-3 pw-5" />
        </form>
        
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products?.map((product) => (
          <div key={product.id} className="border p-4 rounded shadow">
            <div className="relative w-full h-48 mb-4">
              <Image 
                src={`https://picsum.photos/400/300?random=${product.id}`}
                alt={product.Name}
                fill
                className="object-cover rounded"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <h2 className="text-xl font-semibold">{product.Name}</h2>
            <p className="text-gray-600">{product.Company_name}</p>
            <p className="text-green-600 font-bold mt-2">${product.Price}</p>
            <form action={deleteProduct} className="mt-4">
              <input type="hidden" name="id" value={product.id} />
              <button type="submit" className="bg-red-500 text-white px-4 py-2 mx-2 rounded">
                Delete
              </button>
             <Link 
                href={`/edit/${product.id}`} 
                className="bg-blue-500 text-white px-4 py-2 rounded inline-block"
              >
                Edit
              </Link>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}