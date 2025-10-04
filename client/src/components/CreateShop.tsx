import { useState } from "react";
import { Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export function CreateShop() {
  const { toast } = useToast();
  const [shopName, setShopName] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ shopName, description, address });
    toast({
      title: "Shop Created!",
      description: `${shopName} has been successfully created.`,
    });
    setShopName("");
    setDescription("");
    setAddress("");
  };

  return (
    <div className="p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <Store className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Create Your Shop</h1>
            <p className="text-muted-foreground">Set up your shop and start selling</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Shop Details</CardTitle>
            <CardDescription>
              Enter your shop information to get started
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="shop-name">Shop Name *</Label>
                <Input
                  id="shop-name"
                  placeholder="e.g., Ram's Fresh Vegetables"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  data-testid="input-shop-name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Tell customers about your shop..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  data-testid="input-shop-description"
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Shop Address *</Label>
                <Textarea
                  id="address"
                  placeholder="Enter your shop location"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  data-testid="input-shop-address"
                  rows={3}
                  required
                />
              </div>

              <Button type="submit" className="w-full" data-testid="button-create-shop">
                Create Shop
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-primary/10 p-2">
                <span className="text-sm font-semibold text-primary">1</span>
              </div>
              <div>
                <h3 className="font-semibold">Add Products</h3>
                <p className="text-sm text-muted-foreground">
                  Go to your dashboard to add products and manage inventory
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-primary/10 p-2">
                <span className="text-sm font-semibold text-primary">2</span>
              </div>
              <div>
                <h3 className="font-semibold">Set Prices</h3>
                <p className="text-sm text-muted-foreground">
                  Configure pricing and stock levels for each product
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-primary/10 p-2">
                <span className="text-sm font-semibold text-primary">3</span>
              </div>
              <div>
                <h3 className="font-semibold">Start Selling</h3>
                <p className="text-sm text-muted-foreground">
                  Your shop will be visible to buyers in the storefront
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
