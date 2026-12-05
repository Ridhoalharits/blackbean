import { useEffect } from "react"
import { NavLink, Route, Routes, useLocation } from "react-router"

import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Toaster } from "@/components/ui/sonner"
import About from "@/pages/About"
import Home from "@/pages/Home"
import Orders from "@/pages/Orders"
import Shop from "@/pages/Shop"

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/shop", label: "Shop" },
  { to: "/orders", label: "Orders" },
]

export default function App() {
  const location = useLocation()

  // The orders table needs more room than the other pages
  const width = location.pathname === "/orders" ? "max-w-5xl" : "max-w-3xl"

  // Start each new page at the top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className={`mx-auto flex ${width} items-center justify-between px-6 py-6`}>
        <NavLink to="/" className="font-semibold tracking-tight">
          Black Bean
        </NavLink>
        <nav className="flex gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) =>
                buttonVariants({ variant: isActive ? "secondary" : "ghost", size: "sm" })
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <Separator />

      <div
        key={location.pathname}
        className="animate-in fade-in slide-in-from-bottom-2 duration-500 ease-out motion-reduce:animate-none"
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </div>

      <Separator />

      <footer className={`mx-auto ${width} px-6 py-8 text-sm text-muted-foreground`}>
        © {new Date().getFullYear()} Black Bean Coffee
      </footer>

      <Toaster theme="light" position="bottom-right" />
    </div>
  )
}
