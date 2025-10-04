export default function Footer() {
  return (
    <footer className="w-full border-t py-8 mt-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-2 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors" data-testid="link-about">
            About
          </a>
          <span className="hidden md:inline">•</span>
          <a href="#" className="hover:text-foreground transition-colors" data-testid="link-contact">
            Contact
          </a>
          <span className="hidden md:inline">•</span>
          <a href="#" className="hover:text-foreground transition-colors" data-testid="link-api-docs">
            API Docs
          </a>
        </div>
        <div className="text-center mt-4 text-xs text-muted-foreground">
          © 2025 StatZone. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
