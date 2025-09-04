import { Link } from "react-router-dom";
import { Package, ShoppingCart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppSelector } from "@/store/hooks";

const Index = () => {
  const totalProducts = useAppSelector(state => state.products.products.length);
  const totalCartItems = useAppSelector(state => state.cart.totalItems);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">Product Management System</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Manage your inventory, track products, and handle cart operations with ease.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{totalProducts}</div>
              <p className="text-xs text-muted-foreground">Products in inventory</p>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cart Items</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{totalCartItems}</div>
              <p className="text-xs text-muted-foreground">Items in cart</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="group hover:shadow-md transition-all duration-200 hover:-translate-y-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors">
                <Package className="h-5 w-5" />
                View Products
              </CardTitle>
              <CardDescription>
                Browse and search through your product inventory
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/products">
                <Button className="w-full animated-button">
                  View All Products
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-md transition-all duration-200 hover:-translate-y-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors">
                <Plus className="h-5 w-5" />
                Add Products
              </CardTitle>
              <CardDescription>
                Add new products to your inventory with detailed information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/add-products">
                <Button className="w-full animated-button bg-primary hover:bg-primary-hover">
                  Add New Product
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="group hover:shadow-md transition-all duration-200 hover:-translate-y-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors">
                <ShoppingCart className="h-5 w-5" />
                Shopping Cart
              </CardTitle>
              <CardDescription>
                Add products to cart and manage your orders
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/add-to-cart">
                <Button variant="outline" className="w-full animated-button">
                  Manage Cart
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
              <div>
                <h3 className="font-medium text-foreground">Product Management</h3>
                <p className="text-sm text-muted-foreground">Add, edit, and organize your product inventory</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
              <div>
                <h3 className="font-medium text-foreground">Search & Filter</h3>
                <p className="text-sm text-muted-foreground">Quickly find products by name or category</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
              <div>
                <h3 className="font-medium text-foreground">Shopping Cart</h3>
                <p className="text-sm text-muted-foreground">Add products to cart with real-time updates</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
              <div>
                <h3 className="font-medium text-foreground">Expiry Tracking</h3>
                <p className="text-sm text-muted-foreground">Track product expiry dates and ensure freshness</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
