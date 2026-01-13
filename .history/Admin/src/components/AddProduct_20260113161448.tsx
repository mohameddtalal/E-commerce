"use client";

import {
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Check } from "lucide-react";
import { Checkbox } from "./ui/checkbox";
import { ScrollArea } from "./ui/scroll-area";

const categories = [
"T-shirts",
  "Hoodies",
  "Sweaters",
  "Jackets",
  "Accessories",
  "Gloves",
  "Hats",
  "Scarves",
  "Jeans",
  "Shorts",
  "Skirts",
  "Dresses",
  "Socks",
  "Shoes",
] as const;


const colors=[
  "Red",
  "Blue",
  "Green",
  "Black",
  "White",
  "Yellow",
  "Purple",
  "Orange",
  "Pink",
  "Brown",
  "Gray",
]as const;

const sizes=[
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "34",
  "36",
  "38",
  "40",
  "42",
  "44",
]as const;

const formSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Product name is required!" }),
  shortDescription: z.string().min(1, { message: "Short description is required!" }).max(255),
  description: z.string().min(1, { message: "Description is required!" }),
  price: z
    .number()
    .min(1, { message: "Price must be at least 1!" })
    .max(10000),
  category: z.enum(categories),
  sizes: z.array(z.enum(sizes)).min(1, { message: "Select at least one size!" }),
  colors: z.array(z.enum(colors)).min(1, { message: "Select at least one color!" }),
  images:z.record(z.enum(colors), z.string())
});

const AddProduct
 = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  
  return (
    <SheetContent>
      <ScrollArea className="h-screen">
      <SheetHeader>
        <SheetTitle className="mb-4">Add Product</SheetTitle>
        <SheetDescription asChild>
          <Form {...form}>
            <form className="space-y-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product Name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>
                     Enter the name of the product.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="shortDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Short Description</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>
                      Enter the short description of the product.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea {...field} />
                    </FormControl>
                    <FormDescription>
                      Enter the description of the product.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="price"  
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormDescription>
                      Enter the price of the product.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Select> 
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormDescription>
                     Select the category of the product.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sizes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sizes</FormLabel>
                    <FormControl>
                      <div className="grid grid-cols-3 gap-4 my-2">
                        {sizes.map((size) => (
                          <div key={size} className="flex items-center gap-2">
                           <Checkbox id="size" checked={field.value?.includes(size)} onCheckedChange={(checked) => {
                            const currentSizes = field.value || [];
                            if (checked) {
                              field.onChange([...currentSizes, size]);
                            } else {
                              field.onChange(
                                currentSizes.filter((s) => s !== size)
                              );
                            } }}/>
                           
                           <label htmlFor="size" className="text-xs">{size}</label>
                          </div>
                        ))}
                      </div>
                    </FormControl>
                    <FormDescription>
                     Select available sizes for the product.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="colors"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Colors</FormLabel>
                    <FormControl>
                      <div className="space-y-4"> 
                      <div className="grid grid-cols-3 gap-4 my-2">
                        {colors.map((color) => (
                          <div key={color} className="flex items-center gap-2">
                           <Checkbox id="color" checked={field.value?.includes(color)} onCheckedChange={(checked) => {
                            const currentColors = field.value || [];
                            if (checked) {
                              field.onChange([...currentColors, color]);
                            } else {
                              field.onChange(
                                currentColors.filter((c) => c !== color)
                              );
                            } }}/>
                           
                           <label htmlFor="color" className="text-xs flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full" style={{backgroundColor:color}}/>
                            {color}
                            </label>
                          </div>
                        ))}
                      </div>
                      {field.value && field.value.length > 0 && (
                        <div className="mt-8 space-y-4">
                          <p className="text-sm font-medium">Upload images for selected colors</p>
                          {field.value.map((color) => (
                            <div className="flex items-center gap-2" key={color}>
                              <div className="w-2 h-2 rounded-full"
                              style={{backgroundColor:color}}
                              />
                              <span className="text-sm min-w-[60px]">{color}</span>
                              <Input type="file" accept="images/*"/>
                            </div>
                          ))}
                        </div>
                      )}
                      </div>
                    </FormControl>
                    <FormDescription>
                     Select available colors for the product.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />   
              <Button type="submit">Submit</Button>
            </form>
          </Form>
        </SheetDescription>
      </SheetHeader>
    </ScrollArea>
    </SheetContent>
  );
};

export default AddProduct
;
