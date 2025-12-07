-- Create products table
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  short_desc TEXT NOT NULL,
  long_desc TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create enquiries table
CREATE TABLE public.enquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Products are publicly readable
CREATE POLICY "Products are publicly readable"
ON public.products
FOR SELECT
USING (true);

-- Anyone can create enquiries (public form)
CREATE POLICY "Anyone can create enquiries"
ON public.enquiries
FOR INSERT
WITH CHECK (true);

-- Enquiries readable by admin (for now, public for demo - in production, use proper admin auth)
CREATE POLICY "Enquiries are readable"
ON public.enquiries
FOR SELECT
USING (true);

-- Seed sample products
INSERT INTO public.products (name, category, short_desc, long_desc, price, image_url) VALUES
('Wireless Noise-Canceling Headphones', 'Electronics', 'Premium audio experience with 30-hour battery life', 'Experience crystal-clear sound with our flagship wireless headphones. Features include adaptive noise cancellation, 30-hour battery life, comfortable over-ear design, and seamless Bluetooth 5.2 connectivity. Perfect for music lovers and professionals alike.', 299.99, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'),
('Ergonomic Office Chair', 'Furniture', 'All-day comfort with lumbar support', 'Designed for professionals who spend hours at their desk. This ergonomic chair features adjustable lumbar support, breathable mesh back, 4D armrests, and a sturdy aluminum base. Supports up to 300 lbs with a 10-year warranty.', 449.00, 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800'),
('Mechanical Keyboard Pro', 'Electronics', 'RGB backlit with hot-swappable switches', 'Take your typing to the next level with Cherry MX switches, per-key RGB lighting, aircraft-grade aluminum frame, and programmable macros. Hot-swappable design lets you customize your typing experience.', 179.99, 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800'),
('Minimalist Desk Lamp', 'Lighting', 'Smart LED with adjustable color temperature', 'Modern design meets functionality. Features touch controls, adjustable brightness and color temperature (2700K-6500K), USB charging port, and energy-efficient LED technology. Perfect for any workspace.', 89.99, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800'),
('Premium Leather Backpack', 'Accessories', 'Handcrafted full-grain leather bag', 'Crafted from full-grain Italian leather, this backpack combines timeless style with modern functionality. Features padded laptop compartment, multiple organizer pockets, and adjustable straps. Ages beautifully over time.', 329.00, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800'),
('Smart Fitness Watch', 'Electronics', 'Health tracking with GPS and heart rate', 'Your complete health companion. Tracks heart rate, sleep, SpO2, and 100+ workout modes. Built-in GPS, 7-day battery life, water-resistant to 50m. Syncs seamlessly with your smartphone.', 249.99, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'),
('Artisan Coffee Maker', 'Kitchen', 'Pour-over perfection with precision temp', 'Brew barista-quality coffee at home. Features precise temperature control (195-205°F), bloom timer, and thermal carafe that keeps coffee hot for hours. Compatible with various pour-over methods.', 199.00, 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800'),
('Standing Desk Converter', 'Furniture', 'Height-adjustable desktop workstation', 'Transform any desk into a standing workstation. Smooth pneumatic lift adjusts from sitting to standing height. Large surface fits dual monitors, keyboard tray, and cable management system included.', 279.99, 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800'),
('Wireless Charging Pad', 'Electronics', 'Fast charging for all Qi devices', 'Sleek, minimalist design with 15W fast charging capability. Compatible with all Qi-enabled devices, LED indicator, and anti-slip surface. Includes USB-C cable and wall adapter.', 49.99, 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?w=800'),
('Bamboo Monitor Stand', 'Accessories', 'Sustainable organization with storage', 'Elevate your monitor to ergonomic height while organizing your desk. Made from sustainable bamboo, features built-in drawer for accessories and cable routing system. Supports monitors up to 30 lbs.', 69.99, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800'),
('Noise Machine Pro', 'Electronics', 'Sleep better with premium soundscapes', 'Fall asleep faster with 30+ natural soundscapes, white/pink/brown noise options, and customizable timers. Compact design with rich, full sound. Perfect for sleep, focus, or relaxation.', 79.99, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'),
('Ceramic Plant Set', 'Home Decor', 'Modern planters with drainage system', 'Set of 3 minimalist ceramic planters in varying sizes. Each features built-in drainage holes and matching saucers. Perfect for succulents, herbs, or small houseplants. Available in matte white or charcoal.', 59.99, 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800');