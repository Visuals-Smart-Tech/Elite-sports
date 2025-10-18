import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

const MapSection = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const [mapboxToken, setMapboxToken] = useState("");
  const [showTokenInput, setShowTokenInput] = useState(true);

  const initializeMap = (token: string) => {
    if (!mapContainer.current || map.current) return;

    // Dynamically import mapbox-gl
    import('mapbox-gl').then((mapboxgl) => {
      (mapboxgl as any).accessToken = token;
      
      map.current = new (mapboxgl as any).Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/dark-v11',
        center: [-74.006, 40.7128], // New York coordinates (example)
        zoom: 14,
        pitch: 45,
      });

      // Add navigation controls
      map.current.addControl(
        new (mapboxgl as any).NavigationControl({
          visualizePitch: true,
        }),
        'top-right'
      );

      // Add a marker for the sports center
      new (mapboxgl as any).Marker({ color: '#FF6B35' })
        .setLngLat([-74.006, 40.7128])
        .setPopup(
          new (mapboxgl as any).Popup().setHTML(
            '<h3 style="color: #000; font-weight: bold;">Elite Sports Centre</h3><p style="color: #666;">123 Sports Avenue, Athletic City</p>'
          )
        )
        .addTo(map.current);
    }).catch((error) => {
      console.error('Error loading Mapbox:', error);
    });
  };

  const handleTokenSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mapboxToken.trim()) {
      localStorage.setItem('mapboxToken', mapboxToken);
      setShowTokenInput(false);
      initializeMap(mapboxToken);
    }
  };

  useEffect(() => {
    const storedToken = localStorage.getItem('mapboxToken');
    if (storedToken) {
      setMapboxToken(storedToken);
      setShowTokenInput(false);
      initializeMap(storedToken);
    }

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  return (
    <section className="py-20 bg-gradient-dark">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">Find Us</h2>
          <p className="text-xl text-muted-foreground">
            Visit our state-of-the-art facility at the heart of the city
          </p>
        </motion.div>

        {showTokenInput ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto"
          >
            <Card className="glass-card-strong border-border/50">
              <CardContent className="p-8">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-hero mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-center mb-2">Enable Map</h3>
                <p className="text-sm text-muted-foreground text-center mb-6">
                  Enter your Mapbox public token to view our location. 
                  Get one free at <a href="https://mapbox.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">mapbox.com</a>
                </p>
                <form onSubmit={handleTokenSubmit} className="space-y-4">
                  <Input
                    type="text"
                    placeholder="pk.ey..."
                    value={mapboxToken}
                    onChange={(e) => setMapboxToken(e.target.value)}
                    className="bg-muted/30"
                  />
                  <Button type="submit" className="w-full bg-gradient-hero hover:opacity-90">
                    Load Map
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div 
              ref={mapContainer} 
              className="w-full h-[500px] rounded-2xl overflow-hidden shadow-lg glass-card-strong"
            />
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default MapSection;
