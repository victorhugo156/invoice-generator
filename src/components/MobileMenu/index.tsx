import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Separator } from "@/components/ui/separator"
import { SignOutIcon, UserIcon } from"@phosphor-icons/react"

gsap.registerPlugin(useGSAP)

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/dashboard', label: 'Invoices' },
  { to: '/dashboard', label: 'Reports' },

]

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const menuId = useId()
  const container = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const timeline = useRef<gsap.core.Timeline | null>(null)

  useGSAP(() => {
    timeline.current = gsap.timeline({ paused: true })
      .to('[data-menu-panel]', {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.4,
        ease: 'power3.inOut',
      },0)
      .fromTo(
        '[data-menu-link]',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.25, stagger: 0.07 },
        0.18,
      )
      .to('[data-menu-bar="top"]', {
        y: 6,
        rotation: 45,
        duration: 0.25,
        ease: 'power2.inOut',
      }, 0)
      .to('[data-menu-bar="middle"]', {
        opacity: 0,
        duration: 0.15,
      }, 0)
      .to('[data-menu-bar="bottom"]', {
        y: -6,
        rotation: -45,
        duration: 0.25,
        ease: 'power2.inOut',
      }, 0)
      
  }, { scope: container })

  useEffect(() => {
    const animation = timeline.current
    if (!animation) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animation.progress(isOpen ? 1 : 0).pause()
    } else if (isOpen) {
      animation.play()
    } else {
      animation.reverse()
    }
  }, [isOpen])

  return (
    <div
      ref={container}
      className="md:hidden"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          setIsOpen(false)
          button.current?.focus()
        }
      }}
    >
      <button
        ref={button}
        type="button"
        aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={isOpen}
        aria-controls={menuId}
        className="inline-flex size-11 items-center justify-center rounded-sm
             text-warm-stock focus-visible:outline-2 focus-visible:outline-offset-2"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span aria-hidden="true" className="flex w-5 flex-col gap-1">
          <span data-menu-bar="top" className="h-0.5 w-full rounded-full bg-current" />
          <span data-menu-bar="middle" className="h-0.5 w-full rounded-full bg-current" />
          <span data-menu-bar="bottom" className="h-0.5 w-full rounded-full bg-current" />
        </span>
      </button>

      <nav
        id={menuId}
        data-menu-panel
        aria-label="Main navigation"
        inert={!isOpen}
        className="absolute inset-x-0 top-full z-50 border bg-background p-5
                   text-stone-900 [clip-path:inset(0%_0%_100%_0%)]"
      >
        <ul className="space-y-1">
          {links.map(({ to, label }) => (
            <li key={to} data-menu-link>
              <Link
                to={to}
                className="block rounded-md px-3 py-2"
                onClick={() => setIsOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
          <li className=''>
            <div className='flex flex-col gap-3'>
              <Separator className='mt-10 opacity-10'/>
              <div className='flex items-center gap-0.5'>
                <UserIcon size={12}/>
                Profile
              </div>
              <Separator className='mt-10 opacity-10'/>
              <div className='flex items-center gap-0.5'>
                <SignOutIcon size={12}/>
              <Link to="/">Logout</Link>
              </div>
              
            </div>
          </li>
        </ul>
      </nav>
    </div>
  )
}