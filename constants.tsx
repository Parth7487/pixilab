
import React from 'react';
import { 
  Monitor, 
  Printer, 
  Megaphone, 
  Layout, 
  Mail, 
  Search, 
  CreditCard, 
  Image as ImageIcon,
  PenTool,
  Code
} from 'lucide-react';

export const COLORS = {
  cyan: '#00B9F1',
  magenta: '#E6007E',
  yellow: '#FFF200',
  black: '#000000',
  white: '#FFFFFF'
};

export const NAV_STRUCTURE = [
  {
    name: 'Banners',
    image: 'https://images.unsplash.com/photo-1562654501-a0ccc0af3fb1?auto=format&fit=crop&q=80&w=800',
    sections: [
      {
        title: 'Business Banners',
        items: ['Custom Vinyl Banners', 'Indoor Banners', 'Outdoor Banners', 'Promotional Banners', 'Real Estate Banners', 'Trade Show Banners', 'Retail Banners', 'Sales Banners', 'Advertising Banners', 'Company Banners', 'Sponsor Banners']
      },
      {
        title: 'Event Banners',
        items: ['Birthday Banners', '4th of July Banners', 'Step and Repeat Banners', 'Rainbow Pride Banners', 'Thanksgiving Banners', 'Halloween Banners', 'Christmas Banners', 'New Year Banners', 'Homecoming Banners', 'Grand Opening Banners', 'Restaurant Banners', 'Party Banners', 'Graduation Banners', 'Coming Soon Banners']
      },
      {
        title: 'Special Banners',
        items: ['Heavy Duty Premium', 'Billboard Printing', 'Backlit Banners', 'Breakaway Banners', 'Vinyl Mesh Banners', 'Matte Banners', 'Pole Banners', 'Double Sided Banners']
      },
      {
        title: 'Interest Group',
        items: ['Church Banners', 'Street Banners', 'Political Banners', 'School Banners', 'Sports Banners', 'Team Banners', 'Soccer Banners', 'Band Banners', 'Photo Banners']
      }
    ]
  },
  {
    name: 'Stands & Displays',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800',
    sections: [
      {
        title: 'Retractable Stands',
        items: ['Roll Up Banner Stands', 'Deluxe Wide Base Single', 'Deluxe Wide Base Double', 'Silver Step Retractable', 'Steppy Retractable', 'Portable Canopy Tent', 'EZ Event Display', 'Economy Display', 'Promotional Set Up']
      },
      {
        title: 'Non-Retractable',
        items: ['Economy Fabric Display', 'Economy EZ Extend', 'Korean Style X Banner', 'Multifunctional X', 'Adjustable X Banner', 'Floor Standing Shield', 'EZ Extend Displays', 'Touch-Free Dispenser', 'Adjustable Banner Stand']
      },
      {
        title: 'Display Systems',
        items: ['L Banner Stands', 'LT Banner Stands', 'LT Double Sided', 'EZ-Post Banner Stands', 'Fabric Display Stands', 'Tension Fabric', 'Curved Backdrops', 'Straight Backdrops', 'Sky Tube Hanging']
      },
      {
        title: 'Protection & Signs',
        items: ['Sneeze Guards', 'Partitions', 'Shades & Umbrellas', 'Pop-Up Banner Display', 'Frames & Sidewalk Signs', 'Digital Signage', 'Promotional Counters']
      }
    ]
  },
  {
    name: 'Table Covers',
    image: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=800',
    sections: [
      {
        title: 'Premium Covers',
        items: ['Premium White Covers', 'Premium Full Color', 'Convertible Covers', 'Round Table Throws', '3-Sided Open Back', '4-Sided Closed Back']
      },
      {
        title: 'Specialty Fits',
        items: ['Table Runners', 'Table Toppers', 'Stretch Table Covers', 'Fitted Table Covers', 'Blank Table Covers', 'Banquet Chair Covers']
      }
    ]
  },
  {
    name: 'Custom Flags',
    image: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&q=80&w=800',
    sections: [
      {
        title: 'Flag Types',
        items: ['Feather Flags', 'Teardrop Flags', 'Rectangle Flags', 'Street Pole Flags', 'Giant Flags', 'Econo Flags', 'Suction Cup Flags']
      },
      {
        title: 'Hardware',
        items: ['Ground Spikes', 'Cross Bases', 'Water Bags', 'Wall Mounts', 'Car Tire Bases', 'Flag Poles']
      }
    ]
  },
  {
    name: 'LED Signs & Letters',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=800',
    sections: [
      {
        title: 'Neon Signs',
        items: ['Custom LED Neon', 'Custom LED Logo', 'Bar Neon Signs', 'Beauty & Salon Neon', 'Birthday Neon', 'Christmas Neon', 'Gamers Neon', 'Halloween Neon', 'Inspirational Neon', 'Kids Neon']
      },
      {
        title: 'Occasion Neon',
        items: ['Open Neon Signs', 'Party Neon Signs', 'Restaurant Neon', 'Romantic Neon', 'Symbols Neon', 'Wedding Neon', 'Zodiac Neon', 'Thanksgiving Neon', 'New Year Neon']
      },
      {
        title: 'Signage Types',
        items: ['LED Letters', 'Lightbox Displays', 'Scrolling LED Signs', 'Backlit Signage', 'Halo Lit Letters', 'Front Lit Channel Letters', 'Dimensional Letters']
      }
    ]
  },
  {
    name: 'Custom Signs & Decals',
    image: 'https://images.unsplash.com/photo-1572916194726-25917812588e?auto=format&fit=crop&q=80&w=800',
    sections: [
      {
        title: 'Rigid Signs',
        items: ['Aluminum Signs', 'Coroplast Yard Signs', 'PVC Signs', 'Foam Board Prints', 'Acrylic Signs', 'Dibond Signs', 'Gator Board', 'Styrene Signs']
      },
      {
        title: 'Adhesive Graphics',
        items: ['Window Decals', 'Wall Decals', 'Floor Graphics', 'Perforated Window Film', 'Static Clings', 'Frosted Window Decals', 'Clear Stickers', 'Transfer Stickers']
      },
      {
        title: 'Vehicle & Outdoor',
        items: ['Car Magnets', 'Vehicle Lettering', 'Bumper Stickers', 'A-Frame Signs', 'Real Estate Signs', 'Parking Signs', 'Reflective Signs']
      }
    ]
  },
  {
    name: 'Trade Show Displays',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=800',
    sections: [
      {
        title: 'Booths & Backdrops',
        items: ['10ft Trade Show Booths', '20ft Trade Show Booths', 'Tabletop Displays', 'Fabric Tension Displays', 'Pop-Up Booths', 'Modular Displays']
      },
      {
        title: 'Furniture & Counters',
        items: ['Trade Show Counters', 'Podium Cases', 'Brochure Holders', 'Director Chairs', 'Display Pedestals', 'Literature Racks']
      },
      {
        title: 'Overhead & Towers',
        items: ['Hanging Banners', 'Tower Displays', 'Archways', 'Blimp Signs', 'Rotating Banners', 'Ceiling Displays']
      }
    ]
  },
  {
    name: 'Marketing Materials',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800',
    sections: [
        {
            title: 'Print Marketing',
            items: ['Business Cards', 'Flyers', 'Brochures', 'Postcards', 'Presentation Folders', 'Stickers', 'Labels', 'Hang Tags', 'Bookmarks', 'Door Hangers']
        },
        {
            title: 'Office Essentials',
            items: ['Letterheads', 'Envelopes', 'Notepads', 'NCR Forms', 'Calendars', 'Menus', 'Loyalty Cards']
        },
        {
            title: 'Digital Services',
            items: ['SEO Strategy', 'Social Media Management', 'Email Marketing', 'PPC Campaigns', 'Content Creation', 'Web Design', 'UI/UX Audits']
        }
    ]
  },
  {
    name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800',
    sections: [
      {
        title: 'Hardware Parts',
        items: ['Replacement Poles', 'Banner Stand Bases', 'Light Accessories', 'End Caps', 'Connectors', 'Weights & Sandbags']
      },
      {
        title: 'Installation',
        items: ['Zip Ties', 'Bungee Cords', 'Velcro Strips', 'Command Strips', 'S-Hooks', 'Suction Cups', 'Double-Sided Tape']
      },
      {
        title: 'Transport',
        items: ['Hard Shipping Cases', 'Soft Carrying Bags', 'Shipping Tubes', 'Case Wraps', 'Travel Wheels']
      }
    ]
  }
];

export const CATEGORIES = [
  { id: '1', name: 'Branding', icon: <PenTool size={24} />, image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800', subProducts: ['Logo Design', 'Brand Identity', 'Guidelines'] },
  { id: '2', name: 'Business Cards', icon: <CreditCard size={24} />, image: 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&q=80&w=800', subProducts: ['Premium Matte', 'Spot UV', 'Standard'] },
  { id: '3', name: 'Flyers', icon: <Printer size={24} />, image: 'https://images.unsplash.com/photo-1586035133496-d71d37449e75?auto=format&fit=crop&q=80&w=800', subProducts: ['Single Sided', 'Tri-fold', 'Event Flyers'] },
  { id: '4', name: 'Mailing Services', icon: <Mail size={24} />, image: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&q=80&w=800', subProducts: ['Direct Mail', 'EDDM', 'Bulk Mailing'] },
  { id: '5', name: 'Social Media', icon: <Megaphone size={24} />, image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=800', subProducts: ['Post Design', 'Ad Campaigns', 'Content Strategy'] },
  { id: '6', name: 'Marketing', icon: <Megaphone size={24} />, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800', subProducts: ['Growth Strategy', 'Campaign Management', 'Analysis'] },
  { id: '7', name: 'SEO', icon: <Search size={24} />, image: 'https://images.unsplash.com/photo-1571786256017-aee7a0c009b6?auto=format&fit=crop&q=80&w=800', subProducts: ['Technical SEO', 'Keyword Research', 'Audits'] },
  { id: '8', name: 'Web Designing', icon: <Code size={24} />, image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800', subProducts: ['Ecommerce', 'Landing Pages', 'Redesigns'] },
  { id: '9', name: 'Ui/UX', icon: <Layout size={24} />, image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800', subProducts: ['Wireframing', 'Prototyping', 'User Testing'] },
  { id: '10', name: 'Signage', icon: <ImageIcon size={24} />, image: 'https://images.unsplash.com/photo-1572916194726-25917812588e?auto=format&fit=crop&q=80&w=800', subProducts: ['Neon', 'Storefront', 'Billboards'] },
];

export const FEATURED_PRODUCTS = [
  {
    id: 'p1',
    name: 'Economy Retractable Stand',
    category: 'Stands',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600',
    description: 'Our most popular roll-up banner stand for trade shows and retail.',
    isCustomizable: true
  },
  {
    id: 'p2',
    name: 'Deluxe Wide Base Stand',
    category: 'Displays',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=600',
    description: 'Heavy duty wide base for maximum stability and premium appearance.',
    isCustomizable: true
  },
  {
    id: 'p3',
    name: 'Fabric Pop-Up Display',
    category: 'Trade Show',
    price: 899.99,
    image: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=600',
    description: 'Large scale high-density fabric backdrop for elite branding.',
    isCustomizable: true
  },
  {
    id: 'p4',
    name: 'Mesh Fence Banner',
    category: 'Banners',
    price: 119.99,
    image: 'https://images.unsplash.com/photo-1562654501-a0ccc0af3fb1?auto=format&fit=crop&q=80&w=600',
    description: 'Perforated mesh vinyl for wind-resistant outdoor advertising.',
    isCustomizable: true
  }
];
