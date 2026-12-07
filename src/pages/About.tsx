import Navbar from "@/components/Navbar";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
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

          <div className="space-y-4 md:space-y-6 text-base md:text-lg text-muted-foreground">
            <p>
              Comeback Goods was built on deep experience in e-commerce and logistics.
            </p>
            <p>
              We work directly with brand warehouses to extend the life of quality inventory that sits outside traditional retail channels, creating new, commercially viable pathways for reuse.
            </p>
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
