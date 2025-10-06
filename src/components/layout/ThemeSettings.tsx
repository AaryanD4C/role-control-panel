import { useEffect, useState } from "react";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose } from "@/components/ui/drawer";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

interface ThemeSettingsProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ThemeSettings({ open, onOpenChange }: ThemeSettingsProps) {
  const [amoled, setAmoled] = useState(false);
  const [blur, setBlur] = useState(12);
  const [animatedGradient, setAnimatedGradient] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('theme-settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setAmoled(!!parsed.amoled);
        setBlur(typeof parsed.blur === 'number' ? parsed.blur : 12);
        setAnimatedGradient(parsed.animatedGradient !== false);
      } catch {}
    }
  }, []);

  useEffect(() => {
    document.documentElement.toggleAttribute('data-amoled', amoled);
    document.documentElement.style.setProperty('--glass-blur', `${blur}px`);
    document.documentElement.toggleAttribute('data-animated-gradient', animatedGradient);
    localStorage.setItem('theme-settings', JSON.stringify({ amoled, blur, animatedGradient }));
  }, [amoled, blur, animatedGradient]);

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <div className="mx-auto w-full max-w-lg">
          <DrawerHeader>
            <DrawerTitle>Theme Settings</DrawerTitle>
            <DrawerDescription>Customize your dark theme experience.</DrawerDescription>
          </DrawerHeader>
          <div className="px-4 py-2 space-y-6">
            <div className="flex items-center justify-between">
              <Label htmlFor="amoled">True black (AMOLED)</Label>
              <Switch id="amoled" checked={amoled} onCheckedChange={setAmoled} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="blur">Glass blur</Label>
                <span className="text-xs text-muted-foreground">{blur}px</span>
              </div>
              <Slider id="blur" min={0} max={24} step={1} value={[blur]} onValueChange={(v) => setBlur(v[0] ?? 12)} />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="animatedGradient">Animated background</Label>
              <Switch id="animatedGradient" checked={animatedGradient} onCheckedChange={setAnimatedGradient} />
            </div>
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="secondary">Close</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}


