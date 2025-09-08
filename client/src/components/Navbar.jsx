import React, { useState } from "react";
import { assets } from "../assets/assets.js";
import { Link, Outlet, useNavigate } from "react-router-dom";
import logo from "../assets/Trackier_Logo-1.png";
import "../index.css";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { Button } from "./ui/button.jsx";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

const Navbar = () => {
  const navigate = useNavigate();

    // let {
    //   accessToken
    //   } = useContext(AuthContext);
    //   console.log(accessToken);
      
    
     

  return (
    
    <>
      <nav className="navbar">
        <Link to="/" className="flex-none">
          <img src={logo} alt="logo" className="w-50" />
        </Link>

        {/* <Input className={"w-[200px]"} placeholder={"Search..."} /> */}
        <Command>
          <CommandInput
            placeholder="Type a command or search..."
            className={"w-[200px]"}
          />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem>Calendar</CommandItem>
              <CommandItem>Search Emoji</CommandItem>
              <CommandItem>Calculator</CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Settings">
              <CommandItem>Profile</CommandItem>
              <CommandItem>Billing</CommandItem>
              <CommandItem>Settings</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>

        <div className="flex items-center gap-3 md:gap-6 ml-auto">
      
          <Button
            variant={"outline"}
            size={"lg"}
            onClick={() => navigate("/editor")}
          >
            <i className="fi fi-rr-file-edit"></i>
            <p>Write</p>
          </Button>
          
          {/* <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>  */}
          

          <Button size={"lg"} onClick={() => navigate("/signin")}>
            Sign In
          </Button>

          <Button size={"lg"} onClick={() => navigate("/signup")}>
            Sign Up
          </Button>
        </div>
      </nav>

      <Outlet />
    </>
  );
};

export default Navbar;
