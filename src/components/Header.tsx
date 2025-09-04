import { Link, useLocation } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAppSelector } from "@/store/hooks";

const Header = () => {
  const location = useLocation();
  const totalItems = useAppSelector(state => state.cart.totalItems);

  const isActivePage = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/" className="text-xl font-bold tracking-tight">
            <div className="px-4 py-2 border-2 border-foreground rounded">
              LOGO
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex items-center space-x-6">
          <Link
            to="/products"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              isActivePage('/products') 
                ? 'text-primary' 
                : 'text-muted-foreground'
            }`}
          >
            Products
          </Link>
          <Link
            to="/add-products"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              isActivePage('/add-products') 
                ? 'text-primary' 
                : 'text-muted-foreground'
            }`}
          >
            Add products
          </Link>
          <Link
            to="/add-to-cart"
            className="relative inline-flex items-center text-muted-foreground hover:text-primary transition-colors"
          >
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center text-xs"
              >
                {totalItems}
              </Badge>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;