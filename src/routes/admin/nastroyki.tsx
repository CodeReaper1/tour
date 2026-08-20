import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/admin/nastroyki")({
  component: AdminSettings,
});

function SaveButton() {
  return (
    <Button className="mt-6" onClick={() => toast.success("Настройките са запазени.")}>
      Запази промените
    </Button>
  );
}

function AdminSettings() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Настройки</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Информация за бизнеса, плащания, известия и правила за резервации.
      </p>

      <Tabs defaultValue="biznes" className="mt-8">
        <TabsList className="flex h-auto flex-wrap justify-start">
          <TabsTrigger value="biznes">Информация за бизнеса</TabsTrigger>
          <TabsTrigger value="plashtaniya">Плащания</TabsTrigger>
          <TabsTrigger value="izvestiya">Имейл известия</TabsTrigger>
          <TabsTrigger value="kalendar">Календар</TabsTrigger>
          <TabsTrigger value="pravila">Правила за резервации</TabsTrigger>
          <TabsTrigger value="anulacii">Политика за анулации</TabsTrigger>
          <TabsTrigger value="valuta">Валута</TabsTrigger>
        </TabsList>

        <TabsContent value="biznes" className="rounded-2xl border border-border bg-card p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="name">Име на бизнеса</Label>
              <Input id="name" defaultValue="Venture Tours" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Имейл за контакт</Label>
              <Input id="email" defaultValue="hello@venturetours.com" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Телефон</Label>
              <Input id="phone" defaultValue="+34 600 123 456" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="address">Адрес</Label>
              <Input id="address" defaultValue="Пристанище „Стария кей“" />
            </div>
          </div>
          <SaveButton />
        </TabsContent>

        <TabsContent value="plashtaniya" className="rounded-2xl border border-border bg-card p-6">
          <div className="space-y-4">
            {["Банкова карта", "Apple Pay", "Google Pay", "Revolut Pay"].map((m) => (
              <div key={m} className="flex items-center justify-between gap-4">
                <span className="text-sm">{m}</span>
                <Switch defaultChecked aria-label={`Активирай ${m}`} />
              </div>
            ))}
          </div>
          <SaveButton />
        </TabsContent>

        <TabsContent value="izvestiya" className="rounded-2xl border border-border bg-card p-6">
          <div className="space-y-4">
            {[
              "Потвърждение на резервация до клиента",
              "Известие до гида при нова резервация",
              "Напомняне 24 часа преди тура",
              "Известие при анулация",
            ].map((n) => (
              <div key={n} className="flex items-center justify-between gap-4">
                <span className="text-sm">{n}</span>
                <Switch defaultChecked aria-label={`Активирай: ${n}`} />
              </div>
            ))}
          </div>
          <SaveButton />
        </TabsContent>

        <TabsContent value="kalendar" className="rounded-2xl border border-border bg-card p-6">
          <p className="text-sm text-muted-foreground">
            Синхронизирай резервациите и наличностите си с външния календар от раздел „Календар“.
          </p>
          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="text-sm">Автоматична синхронизация на всеки 15 минути</span>
            <Switch defaultChecked aria-label="Автоматична синхронизация" />
          </div>
          <SaveButton />
        </TabsContent>

        <TabsContent value="pravila" className="rounded-2xl border border-border bg-card p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="capacity">Максимален капацитет на час</Label>
              <Input id="capacity" defaultValue="10" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cutoff">Краен срок за резервация (часове преди тура)</Label>
              <Input id="cutoff" defaultValue="4" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="min">Минимален брой гости</Label>
              <Input id="min" defaultValue="1" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="child">Възраст за детска цена</Label>
              <Input id="child" defaultValue="2 – 12 години" />
            </div>
          </div>
          <SaveButton />
        </TabsContent>

        <TabsContent value="anulacii" className="rounded-2xl border border-border bg-card p-6">
          <div className="grid gap-2">
            <Label htmlFor="policy">Текст на политиката за анулации</Label>
            <Textarea
              id="policy"
              rows={5}
              defaultValue="Безплатна анулация до 24 часа преди началото на тура с пълно възстановяване. При анулация под 24 часа сумата не се възстановява."
            />
          </div>
          <SaveButton />
        </TabsContent>

        <TabsContent value="valuta" className="rounded-2xl border border-border bg-card p-6">
          <div className="grid max-w-xs gap-2">
            <Label htmlFor="currency">Основна валута</Label>
            <Select defaultValue="eur">
              <SelectTrigger id="currency">
                <SelectValue placeholder="Избери валута" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="eur">EUR — евро</SelectItem>
                <SelectItem value="bgn">BGN — лев</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <SaveButton />
        </TabsContent>
      </Tabs>
    </div>
  );
}
