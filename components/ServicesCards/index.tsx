import Link from "next/link";
import { Droplets, SprayCan, Wrench } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Droplets,
    title: "Agua y Saneamiento",
    items: [
      "Perforación de pozos de agua y filtrantes",
      "Venta e instalación de equipos de tratamiento de agua",
      "Limpieza y desinfección de cisternas y aljibes",
      "Limpieza de pozo séptico y trampa de grasa",
      "Limpieza y destape de tuberías a presión",
    ],
  },
  {
    icon: SprayCan,
    title: "Limpieza Especializada",
    items: [
      "Limpieza de ductos y campanas de grasa",
      "Limpieza de tapizados industriales",
      "Limpieza y pulido de pisos y revestimientos",
      "Limpieza de cristales en altura",
      "Limpieza gruesa y fina para entrega de obras civiles",
    ],
  },
  {
    icon: Wrench,
    title: "Construcción y Adecuación",
    items: [
      "Construcción, remodelación y adecuación de espacios",
    ],
  },
];

export function ServicesCards() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ofrecemos soluciones integrales de higienización para todo tipo de
            industrias
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Link key={index} href="/servicios" className="block group">
              <Card className="border-border hover:border-primary/50 transition-colors hover:shadow-lg h-full cursor-pointer">
                <CardHeader>
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.items.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-muted-foreground"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
