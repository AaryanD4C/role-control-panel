import { useEffect } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { useNavigate } from "react-router-dom";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const navigate = useNavigate();

  useEffect(() => {
    const savedAccent = localStorage.getItem('accent');
    if (savedAccent) {
      document.documentElement.setAttribute('data-accent', savedAccent);
    }
  }, []);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 gap-0 overflow-hidden">
        <Command shouldFilter>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Navigation">
              {[
                { label: 'Dashboard', to: '/admin' },
                { label: 'Users', to: '/admin/users' },
                { label: 'Analytics', to: '/admin/analytics' },
                { label: 'Activity Logs', to: '/admin/activity' },
                { label: 'Settings', to: '/admin/settings' },
              ].map((item) => (
                <CommandItem
                  key={item.to}
                  value={item.label}
                  onSelect={() => {
                    navigate(item.to);
                    onOpenChange(false);
                  }}
                >
                  {item.label}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Theme">
              {[
                { label: 'Light', value: 'light' },
                { label: 'Dark', value: 'dark' },
                { label: 'System', value: 'system' },
              ].map((t) => (
                <CommandItem
                  key={t.value}
                  value={`theme ${t.label.toLowerCase()}`}
                  onSelect={() => {
                    document.documentElement.classList.remove('light', 'dark');
                    if (t.value !== 'system') document.documentElement.classList.add(t.value);
                    localStorage.setItem('theme', t.value);
                    onOpenChange(false);
                  }}
                >
                  Theme: {t.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}


