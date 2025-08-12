const Footer = () => {
  return (
    <footer className="z-10 border-t border-border/40">
      <div className="container py-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Tejeswar Nadisetti. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
