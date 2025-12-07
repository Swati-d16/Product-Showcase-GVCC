import { useEnquiries } from "@/hooks/useEnquiries";
import { useProduct } from "@/hooks/useProducts";
import { Header } from "@/components/Header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { Mail, Phone, MessageSquare, Package } from "lucide-react";

function EnquiryProductCell({ productId }: { productId: string }) {
  const { data: product, isLoading } = useProduct(productId);

  if (isLoading) return <Skeleton className="h-4 w-24" />;
  if (!product) return <span className="text-muted-foreground">Unknown</span>;

  return (
    <div className="flex items-center gap-2">
      <Package className="h-4 w-4 text-muted-foreground" />
      <span className="font-medium">{product.name}</span>
    </div>
  );
}

const Admin = () => {
  const { data: enquiries, isLoading, error } = useEnquiries();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8">
        <section className="mb-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground mb-2">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground">
            View and manage product enquiries
          </p>
        </section>

        <section className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="p-4 border-b border-border bg-muted/30">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              <h2 className="font-display font-semibold text-foreground">
                Enquiries
              </h2>
              {enquiries && (
                <Badge variant="secondary" className="ml-2">
                  {enquiries.length}
                </Badge>
              )}
            </div>
          </div>

          {isLoading ? (
            <div className="p-6 space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex gap-4">
                  <Skeleton className="h-12 w-48" />
                  <Skeleton className="h-12 flex-1" />
                  <Skeleton className="h-12 w-32" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="p-8 text-center">
              <p className="text-destructive">Failed to load enquiries</p>
            </div>
          ) : enquiries && enquiries.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Contact</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {enquiries.map((enquiry) => (
                    <TableRow key={enquiry.id} className="animate-fade-in">
                      <TableCell>
                        <div className="space-y-1">
                          <p className="font-medium text-foreground">
                            {enquiry.name}
                          </p>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Mail className="h-3 w-3" />
                            <a
                              href={`mailto:${enquiry.email}`}
                              className="hover:text-primary transition-colors"
                            >
                              {enquiry.email}
                            </a>
                          </div>
                          {enquiry.phone && (
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Phone className="h-3 w-3" />
                              <a
                                href={`tel:${enquiry.phone}`}
                                className="hover:text-primary transition-colors"
                              >
                                {enquiry.phone}
                              </a>
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <EnquiryProductCell productId={enquiry.product_id} />
                      </TableCell>
                      <TableCell>
                        <p className="max-w-md text-sm text-muted-foreground line-clamp-2">
                          {enquiry.message}
                        </p>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm text-muted-foreground whitespace-nowrap">
                          {format(new Date(enquiry.created_at), "MMM d, yyyy")}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(enquiry.created_at), "h:mm a")}
                        </p>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="rounded-full bg-muted p-4 w-fit mx-auto mb-4">
                <MessageSquare className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="font-display font-medium text-foreground mb-1">
                No enquiries yet
              </h3>
              <p className="text-sm text-muted-foreground">
                Enquiries will appear here when customers submit them.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Admin;
