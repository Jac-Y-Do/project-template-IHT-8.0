import { useEffect, useState } from 'react'
import { Button, ButtonGroup } from '@chakra-ui/react'
import { useTheme } from 'next-themes'
import { LuMoon, LuSun } from 'react-icons/lu'

export function ColorModeToggle () {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // This code runs once, right after the component is shown in the browser
    setMounted(true) // Set the mounted useState value
  }, [])

  // Pick theme if available, otherwise use resolvedTheme
  const current = theme ?? resolvedTheme

  // Helper function, returns true if the button's mode matches current theme
  const isActive = mode => {
    return current === mode
  }

  const isDark = resolvedTheme === 'dark'

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark')
  }

  // If the component is not yet mounted in the browser, don't show anything (return nothing instead of UI).
  if (!mounted) return null

  return (
    <ButtonGroup isAttached size='sm' aria-label='Theme toggle'>
      <Button
        onClick={toggleTheme}
        color='white'
        backgroundColor='#535448'
        _hover={{ bg: '#dadad4', color: 'black' }}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        px={3}
        py={2}
        borderRadius={4}
        h={10}
      >
        {isDark ? <LuSun /> : <LuMoon />}
      </Button>
      <Button
        onClick={() => setTheme('system')}
        variant={
          isActive('system')
            ? 'solid' // if the system theme is active
            : 'ghost' // otherwise show the ghost (greyed out) button
        }
        color='white'
        backgroundColor='#535448'
        _hover={{ bg: '#dadad4', color: 'black' }}
        aria-label='Switch to system theme'
        px={3}
        py={2}
        borderRadius={4}
        h={10}
      >
        System
      </Button>
    </ButtonGroup>
  )
}
