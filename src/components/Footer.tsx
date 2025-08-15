import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-top border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-extrabold text-primary mb-4 tracking-tight">AUTODETAIL</h3>
            <p className="text-muted-foreground mb-4">Mobile Detailing Service offering high-quality car & bike detailing delivered to your door in Perth, Western Australia.</p>
            <div className="flex space-x-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <Mail className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <MapPin className="w-4 h-4 text-primary-foreground" />
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Exterior & Interior Detailing</li>
              <li>Basic & Full Detail Packages</li>
              <li>Polish & Wax</li>
              <li>Motorbike Detailing</li>
              <li>Custom Photoshoot Packages</li>
              <li>Mobile Service</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#">Reviews</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4">Contact Info</h4>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary" />
                <span>autodetailperth@outlook.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Tapping, 6065, Perth, WA</span>
              </div>
              <div className="text-sm">
                <span>📲 Message for a quote</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 AUTODETAIL. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;