import React from "react";
import { useInView } from "@/hooks/use-in-view";
import ImageCarousel from "@/components/ImageCarousel";

const MethodologySection: React.FC = () => {
  const [ref, inView] = useInView({
    threshold: 0.3, // A animação será ativada quando 30% da seção estiver visível
  });

  // URLs das 10 imagens dos projetos (proporção 2500x1500 / 5:3)
  const carouselImages = [
    "/projetos/AC_COZ-OP2-02.png",
    "/projetos/AC_IMG_ESTAR_R00_OP2_01-10.png",
    "/projetos/AC_IMG_ESTAR_R00_OP2_07-10.png",
    "/projetos/AC_Q. ANTONELLA OP1-01.png",
    "/projetos/AC_Q. ANTONELLA OP2-08.png",
    "/projetos/AH_IMG_R02_OP1_12-38.png",
    "/projetos/AH_IMG_R02_OP1_21-38.png",
    "/projetos/RT_COZ-R01-02.png",
    "/projetos/RT_QUARTO BRINQUEDOS-OP2-01.png",
    "/projetos/RT_QUARTO CRIANÇAS-OP1-05.png",
  ].map((path) => encodeURI(path));

  return (
    <section ref={ref} className="py-16 bg-background">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
          Beleza com Propósito: Nossa Metodologia
        </h2>
        <p className="text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
          Acreditamos que a arquitetura vai além das paredes. É sobre transformar
          vidas e criar espaços que inspiram.
        </p>
      </div>
      <div className={`relative w-[92%] sm:w-[84%] md:w-[70%] mx-auto aspect-[5/3] overflow-hidden shadow-xl ${inView ? "animate-fade-in-from-right" : "opacity-0 translate-x-12"}`}>
        <ImageCarousel images={carouselImages} altText="Projetos de arquitetura" />
      </div>
    </section>
  );
};

export default MethodologySection;