import { Search, Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { useState } from "react";

const mockNotifications = [
  {
    id: 1,
    title: "Arsenal wins 3-1",
    message: "Arsenal secured a dominant victory against Chelsea",
    time: "5 min ago",
    read: false,
  },
  {
    id: 2,
    title: "Haaland scores hat-trick",
    message: "Manchester City striker continues his impressive form",
    time: "1 hour ago",
    read: false,
  },
  {
    id: 3,
    title: "Transfer News",
    message: "Liverpool interested in signing new midfielder",
    time: "3 hours ago",
    read: true,
  },
];

export default function Navbar() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b backdrop-blur-md bg-background/80">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <div className="h-5 w-5 rounded-full border-2 border-primary-foreground" />
              </div>
              <span className="font-display text-xl font-semibold">StatZone</span>
            </div>
          </Link>

          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search players, teams, leagues..."
                className="w-full rounded-full pl-10"
                data-testid="input-search"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  size="icon"
                  variant="ghost"
                  className="relative"
                  data-testid="button-notifications"
                >
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-destructive text-destructive-foreground text-xs">
                      {unreadCount}
                    </Badge>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-0" align="end">
                <div className="p-4 border-b flex items-center justify-between">
                  <h3 className="font-semibold">Notifications</h3>
                  {unreadCount > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={markAllAsRead}
                      className="text-xs"
                    >
                      Mark all read
                    </Button>
                  )}
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => (
                    <Card
                      key={notification.id}
                      className={`m-2 p-3 cursor-pointer hover-elevate ${
                        !notification.read ? "border-l-4 border-l-primary" : ""
                      }`}
                    >
                      <div className="space-y-1">
                        <h4 className="font-medium text-sm">{notification.title}</h4>
                        <p className="text-xs text-muted-foreground">{notification.message}</p>
                        <p className="text-xs text-muted-foreground">{notification.time}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </PopoverContent>
            </Popover>

            <Link href="/account">
              <div>
                <Button
                  size="icon"
                  variant="ghost"
                  className="rounded-full"
                  data-testid="button-profile"
                >
                  <User className="h-5 w-5" />
                </Button>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
