import { ShoppingCart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToCart } from "@/store/slices/cartSlice";
import { toast } from "@/hooks/use-toast";

const AddToCart = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(state => state.products.products);
  const totalItems = useAppSelector(state => state.cart.totalItems);

  const handleAddToCart = (product: typeof products[0]) => {
    dispatch(addToCart({
      productId: product.id,
      name: product.name,
      category: product.category,
      cost: product.cost,
    }));

    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Finished':
        return 'bg-success/10 text-success border-success/20';
      case 'Semi-finished':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'Raw material':
        return 'bg-secondary text-secondary-foreground border-border';
      default:
        return 'bg-secondary text-secondary-foreground border-border';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Add product to cart</h1>
        {totalItems > 0 && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShoppingCart className="h-4 w-4" />
            <span>{totalItems} items in cart</span>
          </div>
        )}
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {products.map((product) => (
          <Card key={product.id} className="group hover:shadow-md transition-all duration-200 hover:-translate-y-1">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
              </div>
              <Badge 
                variant="outline" 
                className={`w-fit ${getCategoryColor(product.category)}`}
              >
                {product.category}
              </Badge>
            </CardHeader>
            
            <CardContent className="pb-4">
              <div className="text-2xl font-bold text-primary">
                ${product.cost.toLocaleString()}
              </div>
            </CardContent>
            
            <CardFooter>
              <Button 
                onClick={() => handleAddToCart(product)}
                className="w-full animated-button bg-primary hover:bg-primary-hover gap-2"
              >
                <Plus className="h-4 w-4" />
                Add
              </Button>
            </CardFooter>
          </Card>
        ))}
        
        {products.length === 0 && (
          <div className="col-span-full text-center py-12">
            <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium text-foreground mb-2">No products available</h3>
            <p className="text-muted-foreground">Add some products first to see them here.</p>
          </div>
        )}
      </div>

      {/* Empty State for Grid */}
      {products.length > 0 && products.length < 6 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">
            Showing {products.length} of {products.length} products available
          </p>
        </div>
      )}
    </div>
  );
};

export default AddToCart;