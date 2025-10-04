import { Store, Package, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import heroImage from "@assets/generated_images/Street_market_vendor_scene_38e4c1a2.png";
import { ThemeToggle } from "./ThemeToggle";

interface LandingPageProps {
  onGetStarted: (userType: "buyer" | "vendor") => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Store className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl">StreetBazar</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Street market vendors"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Empowering Street Vendors
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Connect with local vendors, manage your inventory, and pre-order fresh products with ease
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => onGetStarted("vendor")}
              data-testid="button-register-vendor"
              className="bg-primary text-primary-foreground border border-primary-border"
            >
              Register as Vendor
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => onGetStarted("buyer")}
              data-testid="button-browse-shops"
              className="bg-background/20 backdrop-blur border-white/30 text-white hover:bg-background/30"
            >
              Browse Shops
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why StreetBazar?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Easy Access</CardTitle>
                <CardDescription>
                  Simple platform designed for everyone. No technical knowledge required.
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card>
              <CardHeader>
                <Package className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Stock Management</CardTitle>
                <CardDescription>
                  Vendors can easily update inventory and prices in real-time.
                </CardDescription>
              </CardHeader>
            </Card>
            
            <Card>
              <CardHeader>
                <TrendingUp className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Pre-Order System</CardTitle>
                <CardDescription>
                  Buyers can reserve items ahead of time, avoiding crowded markets.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of vendors and buyers making local shopping easier and more accessible
          </p>
          <Button
            size="lg"
            onClick={() => onGetStarted("vendor")}
            data-testid="button-join-now"
          >
            Join Now
          </Button>
        </div>
      </section>

      <footer className="py-8 border-t bg-card">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            Made by <span className="font-semibold text-foreground">TeamkvAraria 2</span> - Eshan Ali, Saif Ali, Ghanshyam Kumar, Muntaha Mazhar and Ayushi Kumari
          </p>
          <p className="text-sm text-muted-foreground/80 mt-2">
            Under Viksit Bharat Program
          </p>
        </div>
      </footer>
    </div>
  );
}
