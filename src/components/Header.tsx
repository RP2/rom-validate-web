import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import ValidationSettings from "./ValidationSettings";
import DATSettings from "./DATSettings";

import { Moon, Sun, Menu, Settings } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [devToolsOpen, setDevToolsOpen] = React.useState(false);
  const [settingsDialogOpen, setSettingsDialogOpen] = React.useState(false);
  const [datSettingsDialogOpen, setDatSettingsDialogOpen] =
    React.useState(false);

  const toggleTheme = () => {
    const html = document.documentElement;
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  };

  const handleScrollTo = (elementId: string) => {
    // Check if we're on the home page (handle both / and trailing slash cases)
    const currentPath = window.location.pathname;
    if (currentPath !== "/" && currentPath !== "") {
      // Navigate to home page with hash
      window.location.href = `/#${elementId}`;
      return;
    }

    // We're on the home page, scroll to element
    const element = document.getElementById(elementId);
    if (element) {
      // Calculate offset to account for sticky header (64px = h-16)
      const headerHeight = 64;
      const elementTop = element.offsetTop - headerHeight;

      window.scrollTo({
        top: elementTop,
        behavior: "smooth",
      });
    }

    // Close mobile menu after navigation
    setMobileMenuOpen(false);
  };

  const handleDevToolsOpenChange = (open: boolean) => {
    setDevToolsOpen(open);
  };

  return (
    <header className="bg-background/95 supports-backdrop-filter:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      <div className="container mx-auto flex h-16 items-center px-4">
        {/* Left side - Logo */}
        <div className="flex items-center space-x-2">
          <div className="bg-primary hidden h-8 w-8 items-center justify-center rounded-md sm:flex">
            <span className="text-primary-foreground text-xs font-bold">
              RV
            </span>
          </div>
          <a
            className="text-lg font-bold hover:underline"
            href="/"
            aria-label="RomVerify home"
          >
            RomVerify
          </a>
        </div>

        {/* Center - Navigation */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 transform items-center space-x-6 md:flex">
          <button
            onClick={() => handleScrollTo("upload")}
            className="text-muted-foreground hover:text-foreground cursor-pointer text-sm font-medium transition-colors"
          >
            Verify
          </button>
          <button
            onClick={() => handleScrollTo("faq")}
            className="text-muted-foreground hover:text-foreground cursor-pointer text-sm font-medium transition-colors"
          >
            FAQ
          </button>
          <a
            href="/about/"
            className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
          >
            About
          </a>
        </nav>

        {/* Right side - Actions */}
        <div className="ml-auto flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="h-9 w-9 cursor-pointer p-0"
          >
            <Sun className="h-4 w-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
            <Moon className="absolute h-4 w-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          <Button variant="ghost" size="sm" asChild className="h-9 w-9 p-0">
            <a
              href="https://github.com/RP2/rom-validate-web"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              <span className="sr-only">View on GitHub</span>
            </a>
          </Button>

          {/* Developer Tools Popover */}
          <Popover open={devToolsOpen} onOpenChange={handleDevToolsOpenChange}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-9 w-9 cursor-pointer p-0"
              >
                <Settings className="h-4 w-4" />
                <span className="sr-only">Developer tools</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56 p-1" align="end">
              <div className="flex flex-col space-y-1">
                <Button
                  variant="ghost"
                  className="cursor-pointer touch-manipulation justify-start px-3"
                  onClick={() => {
                    setDevToolsOpen(false);
                    setDatSettingsDialogOpen(true);
                  }}
                >
                  DAT Settings
                </Button>
                <Button
                  variant="ghost"
                  className="cursor-pointer touch-manipulation justify-start px-3"
                  onClick={() => {
                    setDevToolsOpen(false);
                    setSettingsDialogOpen(true);
                  }}
                >
                  Validation Settings
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          {/* DAT Settings Dialog */}
          <Dialog
            open={datSettingsDialogOpen}
            onOpenChange={setDatSettingsDialogOpen}
          >
            <DialogContent className="flex max-h-[85vh] w-[90vw] max-w-2xl flex-col overflow-hidden">
              <DialogHeader>
                <DialogTitle>DAT Settings</DialogTitle>
              </DialogHeader>
              <div className="flex-1 overflow-y-auto pr-2">
                <DATSettings />
              </div>
            </DialogContent>
          </Dialog>

          <Popover open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <PopoverTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                aria-expanded={mobileMenuOpen}
                className="h-9 w-9 cursor-pointer p-0"
              >
                <Menu className="h-4 w-4" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-48 p-1" align="end">
              <div className="flex flex-col space-y-1">
                <Button
                  variant="ghost"
                  className="justify-start"
                  onClick={() => handleScrollTo("upload")}
                >
                  Verify
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start"
                  onClick={() => handleScrollTo("faq")}
                >
                  FAQ
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    window.location.href = "/about/";
                  }}
                >
                  About
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          {/* Settings Dialog */}
          <Dialog
            open={settingsDialogOpen}
            onOpenChange={setSettingsDialogOpen}
          >
            <DialogContent className="flex max-h-[85vh] w-[90vw] max-w-2xl flex-col overflow-hidden">
              <DialogHeader>
                <DialogTitle>Validation Settings</DialogTitle>
              </DialogHeader>
              <div className="flex-1 overflow-y-auto pr-2">
                <ValidationSettings />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
