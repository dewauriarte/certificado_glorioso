export const Footer = () => {
  return (
    <footer className="border-t bg-background">
      <div className="container px-6 py-4">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Sistema de Certificados - Todos los derechos reservados</p>
          <p className="font-medium">v1.0.0</p>
        </div>
      </div>
    </footer>
  );
};
