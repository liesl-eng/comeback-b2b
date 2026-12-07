import Navbar from "@/components/Navbar";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Building2, Tag, Warehouse } from "lucide-react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const { totalItems } = useCart();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartItemCount={totalItems} />

      <main className="container mx-auto px-4 py-8 md:py-12">
        <Button
          variant="ghost"
          className="mb-6 md:mb-8 gap-2 -ml-2"
          onClick={() => navigate("/")}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>

        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8">About <span className="text-accent">Comeback Goods</span></h1>

          <div className="space-y-4 md:space-y-6 mb-8 md:mb-12 text-base md:text-lg text-muted-foreground">
            <p>
              Comeback Goods was built by a team with deep roots in e-commerce and logistics.
            </p>
            <p>
              We work directly with brands and their warehouses - extending the life of quality products beyond traditional channels while creating new, commercially viable pathways for reuse.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            <Card className="border-none shadow-card">
              <CardContent className="p-4 md:p-6 text-center">
                <div className="mx-auto mb-3 md:mb-4 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-accent/10">
                  <Building2 className="h-5 w-5 md:h-6 md:w-6 text-accent" />
                </div>
                <h3 className="mb-2 text-lg md:text-xl font-bold">B2B Buyers</h3>
                <p className="text-sm md:text-base text-muted-foreground">
                  Access high-quality excess home goods with procurement-grade sourcing and fulfillment.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-card">
              <CardContent className="p-4 md:p-6 text-center">
                <div className="mx-auto mb-3 md:mb-4 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-success/10">
                  <Tag className="h-5 w-5 md:h-6 md:w-6 text-success" />
                </div>
                <h3 className="mb-2 text-lg md:text-xl font-bold">Brands</h3>
                <p className="text-sm md:text-base text-muted-foreground">
                  Generate incremental revenue from non-core inventory while clearing warehouse space without disrupting existing channels.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-card sm:col-span-2 md:col-span-1">
              <CardContent className="p-4 md:p-6 text-center">
                <div className="mx-auto mb-3 md:mb-4 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-primary/10">
                  <Warehouse className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg md:text-xl font-bold">3PLs</h3>
                <p className="text-sm md:text-base text-muted-foreground">
                  Automate the redeployment of stranded inventory, improving warehouse utilization and freeing capacity for higher-value SKUs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <footer className="border-t bg-card py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 Comeback Goods</p>
          <p className="mt-1">Almost Perfect. Always Loved.</p>
        </div>
      </footer>
    </div>
  );
};

export default About;
