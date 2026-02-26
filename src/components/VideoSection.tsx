import { motion } from "framer-motion";
import { Play, Calendar, X } from "lucide-react"; // Adicionei o X para o botão fechar
import { useState } from "react";

// 1. Importe seus vídeos da pasta assets
import video1 from "../assets/direito consumidor.mp4";
import video2 from "../assets/video-divorcio.mp4";
import video3 from "../assets/criminal.mp4";

interface Video {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string; // Agora conterá o caminho do arquivo importado
  date: string;
  category: string;
}

const videos: Video[] = [
  {
    id: "1",
    title: "Seus Direitos como Consumidor",
    description: "Entenda como se proteger contra cobranças indevidas e abusos no mercado de consumo.",
    thumbnailUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=225&fit=crop",
    videoUrl: video1, // Usando a variável importada
    date: "Janeiro 2026",
    category: "Direito do Consumidor",
  },
  {
    id: "2",
    title: "Divórcio Extrajudicial: Como Funciona",
    description: "Saiba quando e como realizar um divórcio de forma rápida e segura em cartório.",
    thumbnailUrl: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=225&fit=crop",
    videoUrl: video2,
    date: "Janeiro 2026",
    category: "Direito de Família",
  },
  {
    id: "3",
    title: "Direitos na Audiência de Custódia",
    description: "Conheça seus direitos fundamentais durante procedimentos criminais.",
    thumbnailUrl: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=400&h=225&fit=crop",
    videoUrl: video3,
    date: "Janeiro 2026",
    category: "Direito Penal",
  },
];

const VideoSection = () => {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  return (
    <section id="videos" className="py-20 lg:py-32 bg-background relative overflow-hidden">
      {/* ... (mantenha o cabeçalho e decorative elements iguais) ... */}

      <div className="container mx-auto px-4">
        {/* Grid de Vídeos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group cursor-pointer"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="bg-card rounded-2xl overflow-hidden shadow-elegant hover:shadow-card transition-all duration-500 border border-border/50 hover:border-accent/30">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center shadow-gold">
                      <Play className="w-8 h-8 text-primary-foreground fill-current ml-1" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-xs text-accent font-medium mb-2">{video.date}</p>
                  <h3 className="font-serif text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors duration-300">
                    {video.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {video.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Modal Atualizado para arquivos Locais */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedVideo(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-2xl overflow-hidden max-w-4xl w-full shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botão Fechar no Topo */}
            <button 
              onClick={() => setSelectedVideo(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/80 rounded-full text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="aspect-video bg-black flex items-center justify-center">
              {selectedVideo.videoUrl ? (
                <video 
                  src={selectedVideo.videoUrl} 
                  controls 
                  autoPlay 
                  className="w-full h-full"
                >
                  Seu navegador não suporta a tag de vídeo.
                </video>
              ) : (
                <div className="text-center p-8">
                  <Play className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Vídeo em breve</p>
                </div>
              )}
            </div>
            
            <div className="p-6 bg-card border-t border-border/50">
              <span className="text-xs text-accent font-medium px-2 py-1 bg-accent/10 rounded-full">
                {selectedVideo.category}
              </span>
              <h3 className="font-serif text-xl font-bold text-primary mt-3">
                {selectedVideo.title}
              </h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {selectedVideo.description}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default VideoSection;