import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import ServiceCard from "./ui/ServiceCard";
import Button from "./ui/Button";
import { services } from "@/lib/content";

export default function Services() {
  return (
    <section id="services" className="bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading title={services.heading} subtitle={services.sub} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="#contact" size="lg">
            Schedule A Free Consultation
          </Button>
        </div>
      </Container>
    </section>
  );
}
