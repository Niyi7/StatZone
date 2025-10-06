import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { User, Bell, Shield, Heart } from "lucide-react";

export default function Account() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 md:px-8 py-8 max-w-5xl">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-semibold mb-2">Account Settings</h1>
          <p className="text-muted-foreground">Manage your profile and preferences</p>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="profile" data-testid="tab-profile">
              <User className="h-4 w-4 mr-2" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" data-testid="tab-notifications">
              <Bell className="h-4 w-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="privacy" data-testid="tab-privacy">
              <Shield className="h-4 w-4 mr-2" />
              Privacy
            </TabsTrigger>
            <TabsTrigger value="favorites" data-testid="tab-favorites">
              <Heart className="h-4 w-4 mr-2" />
              Favorites
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card className="p-6">
              <h2 className="font-display text-xl font-semibold mb-6">Personal Information</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    defaultValue="football_fan_2024"
                    data-testid="input-username"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue="fan@statzone.com"
                    data-testid="input-email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    defaultValue="London, UK"
                    data-testid="input-location"
                  />
                </div>
                <Button data-testid="button-save-profile">Save Changes</Button>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-display text-xl font-semibold mb-6">Favorite Team</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="team">Your Team</Label>
                  <Input
                    id="team"
                    defaultValue="Arsenal FC"
                    data-testid="input-favorite-team"
                  />
                </div>
                <Button variant="secondary" data-testid="button-update-team">Update Team</Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card className="p-6">
              <h2 className="font-display text-xl font-semibold mb-6">Notification Preferences</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive notifications about live matches and scores
                    </p>
                  </div>
                  <Switch
                    checked={notificationsEnabled}
                    onCheckedChange={setNotificationsEnabled}
                    data-testid="switch-push-notifications"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Get daily summaries and highlights via email
                    </p>
                  </div>
                  <Switch
                    checked={emailNotifications}
                    onCheckedChange={setEmailNotifications}
                    data-testid="switch-email-notifications"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Match Reminders</Label>
                    <p className="text-sm text-muted-foreground">
                      Remind me 30 minutes before my team plays
                    </p>
                  </div>
                  <Switch defaultChecked data-testid="switch-match-reminders" />
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="privacy" className="space-y-6">
            <Card className="p-6">
              <h2 className="font-display text-xl font-semibold mb-6">Privacy Settings</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Dark Mode</Label>
                    <p className="text-sm text-muted-foreground">
                      Use dark theme across the application
                    </p>
                  </div>
                  <Switch
                    checked={darkMode}
                    onCheckedChange={setDarkMode}
                    data-testid="switch-dark-mode"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Profile Visibility</Label>
                    <p className="text-sm text-muted-foreground">
                      Make your profile visible to other users
                    </p>
                  </div>
                  <Switch defaultChecked data-testid="switch-profile-visibility" />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label>Data Analytics</Label>
                    <p className="text-sm text-muted-foreground">
                      Help improve StatZone by sharing usage data
                    </p>
                  </div>
                  <Switch defaultChecked data-testid="switch-analytics" />
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="favorites" className="space-y-6">
            <Card className="p-6">
              <h2 className="font-display text-xl font-semibold mb-6">Favorite Players</h2>
              <p className="text-muted-foreground mb-4">
                Track your favorite players and get personalized updates
              </p>
              <div className="space-y-3">
                {["Erling Haaland", "Bukayo Saka", "Mohamed Salah"].map((player, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg border"
                  >
                    <span className="font-medium">{player}</span>
                    <Button variant="ghost" size="sm" data-testid={`button-remove-player-${index}`}>
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="mt-4" data-testid="button-add-player">
                Add Player
              </Button>
            </Card>

            <Card className="p-6">
              <h2 className="font-display text-xl font-semibold mb-6">Favorite Leagues</h2>
              <p className="text-muted-foreground mb-4">
                Customize your dashboard by selecting preferred leagues
              </p>
              <div className="space-y-3">
                {["Premier League", "La Liga", "Serie A"].map((league, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg border"
                  >
                    <span className="font-medium">{league}</span>
                    <Button variant="ghost" size="sm" data-testid={`button-remove-league-${index}`}>
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="mt-4" data-testid="button-add-league">
                Add League
              </Button>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
}
