import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addProduct } from "@/store/slices/productsSlice";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(1, "Product name is required").regex(/^[a-zA-Z0-9\s]+$/, "Only alphanumeric characters and spaces allowed"),
  category: z.enum(["Finished", "Semi-finished", "Raw material"], {
    required_error: "Please select a category",
  }),
  expiryDate: z.date({
    required_error: "Expiry date is required",
  }).refine((date) => date > new Date(), {
    message: "Expiry date must be in the future",
  }),
  cost: z.string().min(1, "Cost is required").refine((val) => {
    const num = parseFloat(val);
    return !isNaN(num) && num > 0;
  }, "Cost must be a valid positive number"),
});

type FormData = z.infer<typeof formSchema>;

const AddProducts = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(state => state.products.products);
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      category: undefined,
      expiryDate: undefined,
      cost: "",
    },
  });

  const onSubmit = (data: FormData) => {
    dispatch(addProduct({
      name: data.name,
      category: data.category,
      expiryDate: format(data.expiryDate, "yyyy-MM-dd"),
      cost: parseFloat(data.cost),
    }));
    
    toast({
      title: "Success!",
      description: "Product added successfully.",
    });
    
    form.reset();
  };

  const isFormValid = form.formState.isValid && Object.keys(form.formState.errors).length === 0;

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Page Title */}
      <h1 className="text-2xl font-bold text-foreground">Add new product</h1>
      
      {/* Add Product Form */}
      <div className="bg-card rounded-lg border border-border p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="form-grid">
              {/* Product Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name of product</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Alpha numeric only with space allowed" 
                        {...field}
                        className="bg-input border-input-border"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Category */}
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-input border-input-border">
                          <SelectValue placeholder="Finished/Semi-finished/Raw material" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Finished">Finished</SelectItem>
                        <SelectItem value="Semi-finished">Semi-finished</SelectItem>
                        <SelectItem value="Raw material">Raw material</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Expiry Date */}
              <FormField
                control={form.control}
                name="expiryDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Expiry date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            className={cn(
                              "bg-input border-input-border justify-start text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Only future date allowed</span>
                            )}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date <= new Date()}
                          initialFocus
                          className="pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Product Cost */}
              <FormField
                control={form.control}
                name="cost"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product cost</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                        <Input 
                          placeholder="3,000" 
                          {...field}
                          className="bg-input border-input-border pl-8"
                          type="number"
                          step="0.01"
                          min="0"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button 
                type="submit" 
                className="animated-button bg-primary hover:bg-primary-hover"
                disabled={!isFormValid}
              >
                Save
              </Button>
              <Button 
                type="button" 
                variant="secondary"
                className="animated-button"
                onClick={() => form.reset()}
                disabled={!form.formState.isDirty}
              >
                Reset
              </Button>
            </div>
          </form>
        </Form>
      </div>

      {/* Products Table */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">All products</h2>
        <div className="table-container">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">No.</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Expiry date</TableHead>
                <TableHead>Cost</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product, index) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{index + 1}</TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>{format(new Date(product.expiryDate), "PPP")}</TableCell>
                  <TableCell>${product.cost.toLocaleString()}</TableCell>
                </TableRow>
              ))}
              {products.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground">
                    No products found. Add your first product above.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default AddProducts;