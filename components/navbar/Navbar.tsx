import { HomeIcon } from "@primer/octicons-react"
import Link from "next/link"
import { ActiveLink } from "../active-link/ActiveLink"

const navItems = [ 
    { path: '/about', label: 'About' },
    { path: '/pricing', label: 'Pricing' },
    { path: '/contact', label: 'Contact' }
]

export const Navbar = () => {
  return (
    <nav className="flex bg-blue-800  bg-opacity-30 p-2 rouunded">
        <Link href="/" className="flex items-center">
        <HomeIcon className="mr-2"/>
        <span>
            Home
        </span>
        </Link>
        <div className="flex flex-1"></div>

        {navItems.map((item) => (
            <ActiveLink key={item.path} path={item.path} label={item.label} />
        ))}
    </nav>
  )
}

