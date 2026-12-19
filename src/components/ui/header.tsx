import Link from "next/link";
import { Button, buttonVariants } from "./button";
import Logo from "@/components/ui/logo";
import { ThemeToggle } from "./theme-toggle";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "./navigation-menu";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";
import { Menu, X } from "lucide-react";
import { cn } from "cn";

const navLinks = [
  {
    id: "home",
    label: "Home",
    link: "/",
  },
  {
    id: "schedule",
    label: "Schedule",
    link: "/schedule",
  },
  {
    id: "results",
    label: "Results",
    link: "/results",
  },
  {
    id: "standings",
    label: "Standings",
    link: "/standings",
  },
  {
    id: "news",
    label: "News",
    link: "/news",
  },
  {
    id: "highlights",
    label: "Highlights",
    link: "/highlights",
  },
];

export default function Header() {
  return (
    <header className="flex">
      <nav className="flex flex-1 justify-center items-center bg-primary inset-shadow-y inset-shadow-black/70 dark:bg-secondary dark:border-b-primary dark:border-b dark:shadow-lg dark:shadow-primary/70">
        <div className="mr-8 p-4 w-full md:flex md:flex-1 justify-end ">
          <Logo
            src="/f1_white.png"
            alt="F1 Logo"
            width={64}
            height={64}
            className="dark:hidden"
          />
          <Logo
            src="/f1_red.png"
            alt="F1 Logo"
            width={64}
            height={64}
            className="hidden dark:block"
          />
        </div>
        <NavigationMenu>
          <NavigationMenuList>
            {navLinks.map((navLink) => (
              <NavigationMenuItem key={navLink.id} className={"hidden md:flex"}>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle().concat(
                    " text-white hover:bg-input/20! focus:bg-input/20",
                  )}
                  render={<Link href={navLink.link}>{navLink.label}</Link>}
                />
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="ml-8 p-4 gap-2 w-full flex flex-1 justify-end">
          <Drawer swipeDirection="right">
            <DrawerTrigger
              render={
                <Button
                  variant={"outline"}
                  size={"icon"}
                  className={
                    "bg-primary/20 text-white border border-input/80 hover:bg-input/20 hover:text-white aria-expanded:bg-input/20 aria-expanded:text-white hover:cursor-pointer md:hidden"
                  }
                >
                  <Menu />
                </Button>
              }
            />
            <DrawerContent
              className={
                "bg-primary dark:bg-secondary border border-primary dark:border-secondary"
              }
            >
              <DrawerHeader className="flex flex-row! justify-between items-center">
                <DrawerTitle className={"text-white"}>Menu</DrawerTitle>
                <DrawerClose
                  render={
                    <Button
                      variant={"secondary"}
                      size={"icon"}
                      className={"hover:cursor-pointer"}
                    >
                      <X />
                    </Button>
                  }
                />
              </DrawerHeader>
              <div className="flex-1 p-4">
                <div className="size-full flex flex-col gap-4">
                  {navLinks.map((navLink) => (
                    // <Link
                    //   key={navLink.id}
                    //   href={navLink.link}
                    //   className="flex items-center gap-2 text-2xl font-medium"
                    // >
                    //   {navLink.label}
                    // </Link>
                    <DrawerClose
                      key={navLink.id}
                      nativeButton={false}
                      render={
                        <Link
                          href={navLink.link}
                          className={cn(
                            buttonVariants({
                              variant: "secondary",
                              size: "sm",
                            }),
                            "flex justify-start items-center hover:p-4 gap-2 text-2xl font-medium",
                          )}
                        >
                          {navLink.label}
                        </Link>
                      }
                      className={"p-4"}
                    />
                  ))}
                </div>
              </div>
            </DrawerContent>
          </Drawer>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
