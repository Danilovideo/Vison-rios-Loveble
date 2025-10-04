import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, Users, Video, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Events = () => {
  const { toast } = useToast();

  const handleRegister = (eventName: string) => {
    toast({
      title: "Inscrição confirmada!",
      description: `Você se inscreveu para: ${eventName}`,
    });
  };

  const events = [
    {
      title: "Live: Estratégias de Marketing Digital",
      date: "Hoje às 20h",
      duration: "2 horas",
      type: "Live",
      host: "Maria Santos",
      attendees: 127,
      location: "Online"
    },
    {
      title: "Desafio Semanal: Pitch em 60 segundos",
      date: "Amanhã às 19h",
      duration: "1 hora",
      type: "Desafio",
      host: "Pedro Costa",
      attendees: 85,
      location: "Online"
    },
    {
      title: "Mentoria com Paulo Silva - Investimentos",
      date: "Sex, 15:00",
      duration: "45 minutos",
      type: "Mentoria",
      host: "Paulo Silva",
      attendees: 12,
      location: "Online"
    },
    {
      title: "Workshop: Como Validar Sua Ideia de Negócio",
      date: "Sáb, 14:00",
      duration: "3 horas",
      type: "Workshop",
      host: "Ana Rodrigues",
      attendees: 45,
      location: "Online"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50">
        <div className="container px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Visionários
            </Link>
            <nav className="flex items-center gap-6">
              <Link to="/dashboard" className="text-muted-foreground hover:text-primary transition-colors">Dashboard</Link>
              <Link to="/community" className="text-muted-foreground hover:text-primary transition-colors">Comunidade</Link>
              <Link to="/content" className="text-muted-foreground hover:text-primary transition-colors">Conteúdos</Link>
              <Link to="/profile">
                <Button variant="outline" size="sm">Perfil</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="container px-4 py-12">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Voltar ao Dashboard
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Eventos</h1>
          <p className="text-xl text-muted-foreground">Participe dos encontros e atividades da comunidade</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event, index) => (
            <Card key={index} className="bg-card border-border">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <Badge className="bg-primary/20 text-primary border-primary/30 mb-2">
                      {event.type}
                    </Badge>
                    <CardTitle className="text-xl">{event.title}</CardTitle>
                    <CardDescription className="mt-2">com {event.host}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    Duração: {event.duration}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    {event.attendees} inscritos
                  </div>
                </div>
                <Button 
                  onClick={() => handleRegister(event.title)}
                  className="w-full"
                  variant="default"
                >
                  <Video className="w-4 h-4 mr-2" />
                  Participar
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;
