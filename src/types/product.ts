export interface Product {
  id: string;
  name: string;
  category: string;
  short_desc: string;
  long_desc: string | null;
  price: number;
  image_url: string | null;
  created_at: string;
}

export interface Enquiry {
  id: string;
  product_id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  created_at: string;
}

export interface EnquiryFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}
