import { useState } from "react";
import { Product } from "@/types/product";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { EnquiryForm } from "./EnquiryForm";
import { MessageSquare, X } from "lucide-react";

interface ProductDetailModalProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}

export function ProductDetailModal({ product, open, onClose }: ProductDetailModalProps) {
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);

  if (!product) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const handleClose = () => {
    setShowEnquiryForm(false);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0">
        <div className="relative">
          {/* Product Image */}
          <div className="aspect-video w-full overflow-hidden bg-secondary">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                No image available
              </div>
            )}
          </div>
          
          {/* Category Badge */}
          <Badge 
            className="absolute left-4 top-4 bg-background/90 backdrop-blur-sm"
          >
            {product.category}
          </Badge>
        </div>

        <div className="p-6">
          <DialogHeader className="mb-4">
            <DialogTitle className="font-display text-2xl font-bold text-foreground">
              {product.name}
            </DialogTitle>
          </DialogHeader>

          <p className="text-3xl font-bold text-primary mb-4">
            {formatPrice(product.price)}
          </p>

          <p className="text-muted-foreground mb-4">
            {product.short_desc}
          </p>

          {product.long_desc && (
            <div className="mb-6">
              <h4 className="font-medium text-foreground mb-2">Description</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {product.long_desc}
              </p>
            </div>
          )}

          <Separator className="my-6" />

          {!showEnquiryForm ? (
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="accent"
                size="lg"
                className="flex-1"
                onClick={() => setShowEnquiryForm(true)}
              >
                <MessageSquare className="mr-2 h-5 w-5" />
                Make an Enquiry
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleClose}
              >
                <X className="mr-2 h-4 w-4" />
                Close
              </Button>
            </div>
          ) : (
            <div className="animate-slide-up">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-display text-lg font-semibold text-foreground">
                  Send an Enquiry
                </h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowEnquiryForm(false)}
                >
                  Cancel
                </Button>
              </div>
              <EnquiryForm
                productId={product.id}
                productName={product.name}
                onSuccess={handleClose}
              />
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
